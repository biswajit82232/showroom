"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { emptyFormState } from "@/lib/types";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, emptyFormState);

  return (
    <form action={action} className="stack">
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      <label className="field">
        <span>Password</span>
        <input
          name="password"
          type="password"
          required
          maxLength={200}
          autoComplete="current-password"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </label>
      <button className="btn primary full" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
