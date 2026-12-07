"use client";

import { useActionState } from "react";
import { deleteModelAction } from "@/app/admin/actions";
import { emptyFormState } from "@/lib/types";

export function DeleteForm({ id, name }: { id: string; name: string }) {
  const [state, action, pending] = useActionState(deleteModelAction, emptyFormState);

  return (
    <form action={action} className="stack narrow">
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      <input type="hidden" name="id" value={id} />
      <label className="check">
        <input type="checkbox" name="confirm" value="yes" required />
        <span>Remove {name} from the showroom</span>
      </label>
      <button className="btn danger full desk-auto" type="submit" disabled={pending}>
        {pending ? "Removing…" : "Delete model"}
      </button>
    </form>
  );
}
