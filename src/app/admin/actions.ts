"use server";

import { redirect } from "next/navigation";
import { clientKey, isAdmin, loginWithPassword, logoutAdmin } from "@/lib/auth";
import { logDbError } from "@/lib/db";
import { insertModel, removeModel, updateModel } from "@/lib/models";
import type { FormState } from "@/lib/types";
import { isModelId, parseModel } from "@/lib/validate";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = typeof formData.get("password") === "string" ? String(formData.get("password")) : "";
  const result = await loginWithPassword(password, await clientKey());
  if (!result.ok) return { error: result.error };
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await logoutAdmin();
  redirect("/admin/login");
}

export async function createModelAction(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAdmin())) return { error: "Sign in again." };
  const parsed = parseModel(formData);
  if ("error" in parsed) return parsed;
  try {
    const result = await insertModel(parsed.data);
    if (result === "full") return { error: "The list is full (100 models)." };
  } catch (error) {
    logDbError(error);
    return { error: "Could not save. Try again." };
  }
  redirect("/admin");
}

export async function updateModelAction(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!(await isAdmin())) return { error: "Sign in again." };
  if (!isModelId(id)) return { error: "That model is no longer listed." };
  const parsed = parseModel(formData);
  if ("error" in parsed) return parsed;
  try {
    const saved = await updateModel(id, parsed.data);
    if (!saved) return { error: "That model is no longer listed." };
  } catch (error) {
    logDbError(error);
    return { error: "Could not save. Try again." };
  }
  redirect("/admin");
}

export async function deleteModelAction(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAdmin())) return { error: "Sign in again." };
  const id = typeof formData.get("id") === "string" ? String(formData.get("id")) : "";
  if (formData.get("confirm") !== "yes") return { error: "Tick the box to remove this model." };
  try {
    const removed = await removeModel(id);
    if (!removed) return { error: "That model is no longer listed." };
  } catch (error) {
    logDbError(error);
    return { error: "Could not delete. Try again." };
  }
  redirect("/admin");
}
