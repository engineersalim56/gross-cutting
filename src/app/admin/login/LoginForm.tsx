"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const input = "mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3 text-charcoal";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className="block text-sm font-semibold text-forest">
        Email
        <input name="email" type="email" autoComplete="username" required className={input} />
      </label>
      <label className="block text-sm font-semibold text-forest">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={input} />
      </label>
      <p role="alert" aria-live="polite" className="min-h-5 text-sm font-semibold text-red-700">
        {state.error}
      </p>
      <button type="submit" disabled={pending} className="min-h-11 rounded-full bg-forest px-6 font-semibold text-white disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
