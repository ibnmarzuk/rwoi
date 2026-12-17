"use server";

import { redirect } from "next/navigation";
import { funds, type FundId } from "@/lib/content";

export type FormState = { ok: boolean; message: string } | null;

export type FormKind = "contact" | "referral" | "volunteer" | "partner";

const subjects: Record<FormKind, string> = {
  contact: "General enquiry",
  referral: "Assistance request / referral (CONFIDENTIAL)",
  volunteer: "Volunteer interest",
  partner: "Partnership enquiry",
};

// Fields each form is allowed to submit. Anything else is dropped so we only
// keep the minimum data the brief permits.
const allowed: Record<FormKind, string[]> = {
  contact: ["name", "email", "phone", "subject", "message"],
  referral: ["name", "email", "phone", "relationship", "area", "needType", "urgency", "dependants", "message", "consent"],
  volunteer: ["name", "email", "phone", "area", "skills", "availability", "message"],
  partner: ["name", "organisation", "email", "phone", "message"],
};

const required: Record<FormKind, string[]> = {
  contact: ["name", "email", "message"],
  referral: ["name", "phone", "area", "needType", "message", "consent"],
  volunteer: ["name", "email", "skills"],
  partner: ["name", "organisation", "email", "message"],
};

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function submitForm(kind: FormKind, _prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get("website")) return { ok: true, message: "Thank you. Your message has been received." };

  const data: Record<string, string> = {};
  for (const key of allowed[kind]) {
    const value = String(formData.get(key) ?? "").trim().slice(0, 4000);
    if (value) data[key] = value;
  }

  const missing = required[kind].filter((k) => !data[k]);
  if (missing.length) return { ok: false, message: "Please complete all required fields." };
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO_EMAIL;
  const from = process.env.FORMS_FROM_EMAIL ?? "ROWI Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[form:${kind}]`, data);
      return { ok: true, message: "Thank you. Your message has been received. (Development mode: not emailed.)" };
    }
    console.error(`[form:${kind}] email delivery is not configured`);
    return { ok: false, message: "Sorry, this form is not available yet. Please try again later." };
  }

  const rows = Object.entries(data)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;vertical-align:top"><b>${escape(k)}</b></td><td>${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: data.email,
      subject: `[ROWI website] ${subjects[kind]}`,
      html: `<table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    console.error(`[form:${kind}] email failed`, res.status, await res.text());
    return { ok: false, message: "Sorry, something went wrong. Please try again later." };
  }

  return {
    ok: true,
    message:
      kind === "referral"
        ? "Thank you. Your request has been received confidentially. Our welfare team will review it and may contact you. Submitting a request does not guarantee assistance."
        : "Thank you. Your message has been received and we will respond as soon as we can.",
  };
}

export type DonateState = { error: string } | null;

export async function startDonation(_prev: DonateState, formData: FormData): Promise<DonateState> {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return { error: "Online giving is not open yet." };

  const fund = String(formData.get("fund")) as FundId;
  const amount = Number(formData.get("amount"));
  const email = String(formData.get("email") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim().slice(0, 200);

  if (!funds.some((f) => f.id === fund)) return { error: "Please choose where your donation should go." };
  if (!Number.isFinite(amount) || amount < 100 || amount > 10_000_000) {
    return { error: "Please enter an amount between ₦100 and ₦10,000,000." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email for your receipt." };

  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      amount: Math.round(amount * 100), // kobo
      currency: "NGN",
      callback_url: `${site}/donate/thank-you`,
      metadata: {
        fund,
        donor_name: name || undefined,
        custom_fields: [
          { display_name: "Fund", variable_name: "fund", value: funds.find((f) => f.id === fund)!.name },
        ],
      },
    }),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.status) {
    console.error("[donate] Paystack initialize failed", res.status, json);
    return { error: "We couldn't start the payment. Please try again shortly." };
  }

  redirect(json.data.authorization_url);
}
