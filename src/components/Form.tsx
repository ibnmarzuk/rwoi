"use client";

import { useActionState, type ReactNode } from "react";
import { submitForm, type FormKind } from "@/app/actions";

export function Form({ kind, children, submitLabel = "Send" }: { kind: FormKind; children: ReactNode; submitLabel?: string }) {
  const [state, action, pending] = useActionState(submitForm.bind(null, kind), null);

  if (state?.ok) {
    return (
      <div role="status" className="rounded-xl bg-green-50 p-6 text-green-900">
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      {/* Honeypot for spam bots */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {children}
      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn-green" disabled={pending}>
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  hint,
  rows,
  options,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  hint?: string;
  rows?: number;
  options?: string[];
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </label>
      {options ? (
        <select id={id} name={name} required={required} className="field" defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : rows ? (
        <textarea id={id} name={name} required={required} rows={rows} className="field" maxLength={4000} />
      ) : (
        <input id={id} name={name} type={type} required={required} className="field" autoComplete={autoComplete} maxLength={300} />
      )}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
