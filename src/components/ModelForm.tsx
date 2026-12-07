"use client";

import { useActionState } from "react";
import { LIMITS } from "@/lib/validate";
import { emptyFormState, type FormState, type Scooty } from "@/lib/types";

type ModelAction = (prev: FormState, formData: FormData) => Promise<FormState>;

export function ModelForm({
  action,
  model,
  submitLabel,
}: {
  action: ModelAction;
  model?: Scooty;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, emptyFormState);

  return (
    <form action={formAction} className="stack narrow">
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required maxLength={LIMITS.name} defaultValue={model?.name ?? ""} autoComplete="off" />
      </label>
      <label className="field">
        <span>Brand</span>
        <input name="brand" required maxLength={LIMITS.brand} defaultValue={model?.brand ?? ""} autoComplete="off" />
      </label>
      <label className="field">
        <span>Price (₹)</span>
        <input
          name="priceInr"
          required
          inputMode="numeric"
          pattern="[0-9]+"
          defaultValue={model ? String(model.priceInr) : ""}
          autoComplete="off"
        />
      </label>
      <label className="field">
        <span>Motor</span>
        <input name="motor" required maxLength={LIMITS.motor} defaultValue={model?.motor ?? ""} autoComplete="off" />
      </label>
      <label className="field">
        <span>Range (km)</span>
        <input
          name="rangeKm"
          required
          inputMode="numeric"
          pattern="[0-9]+"
          defaultValue={model ? String(model.rangeKm) : ""}
          autoComplete="off"
        />
      </label>
      <label className="field">
        <span>Color</span>
        <input name="color" required maxLength={LIMITS.color} defaultValue={model?.color ?? ""} autoComplete="off" />
      </label>
      <label className="field">
        <span>Description</span>
        <textarea
          name="description"
          required
          maxLength={LIMITS.description}
          defaultValue={model?.description ?? ""}
        />
      </label>
      <label className="field">
        <span>Image URL</span>
        <input
          name="imageUrl"
          required
          maxLength={LIMITS.imageUrl}
          defaultValue={model?.imageUrl ?? "/scooters/plain.svg"}
          autoComplete="off"
          spellCheck={false}
        />
      </label>
      <button className="btn primary full desk-auto" type="submit" disabled={pending}>
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
