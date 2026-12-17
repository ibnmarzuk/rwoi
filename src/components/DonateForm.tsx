"use client";

import { useActionState, useState } from "react";
import { startDonation } from "@/app/actions";
import { funds, suggestedAmounts, type FundId } from "@/lib/content";

export function DonateForm({ defaultFund }: { defaultFund: FundId }) {
  const [state, action, pending] = useActionState(startDonation, null);
  const [amount, setAmount] = useState("");

  return (
    <form action={action} className="space-y-7">
      <fieldset>
        <legend className="label">Where should your donation go?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {funds.map((f) => (
            <label
              key={f.id}
              className="flex cursor-pointer gap-3 rounded-xl border border-green-900/15 p-4 has-checked:border-green-700 has-checked:bg-green-50"
            >
              <input type="radio" name="fund" value={f.id} defaultChecked={f.id === defaultFund} className="mt-1 accent-green-800" />
              <span>
                <span className="block font-semibold text-green-950">{f.name}</span>
                <span className="block text-sm text-muted">{f.use}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="amount" className="label">
          Amount (₦)
        </label>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Suggested amounts">
          {suggestedAmounts.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAmount(String(a))}
              aria-pressed={amount === String(a)}
              className="rounded-full border border-green-900/20 px-4 py-2 text-sm aria-pressed:border-green-800 aria-pressed:bg-green-800 aria-pressed:text-white"
            >
              ₦{a.toLocaleString("en-NG")}
            </button>
          ))}
        </div>
        <input
          id="amount"
          name="amount"
          type="number"
          min={100}
          step={1}
          required
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="field mt-3 max-w-xs"
          placeholder="Any amount"
        />
        <p className="mt-1 text-xs text-muted">Suggested amounts are optional. Every contribution, however small, is valued.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            Name <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="name" name="name" className="field" autoComplete="name" maxLength={200} />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email for your receipt <span className="text-gold-600">*</span>
          </label>
          <input id="email" name="email" type="email" required className="field" autoComplete="email" />
        </div>
      </div>

      {state?.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </p>
      )}

      <button type="submit" className="btn-primary px-8 text-base" disabled={pending}>
        {pending ? "Redirecting to secure payment…" : "Continue to secure payment"}
      </button>
      <p className="text-xs text-muted">Payments are processed securely by Paystack. ROWI never sees your card details.</p>
    </form>
  );
}
