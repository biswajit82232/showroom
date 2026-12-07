import { redirect } from "next/navigation";
import { ModelForm } from "@/components/ModelForm";
import { createModelAction } from "@/app/admin/actions";
import { isAdmin } from "@/lib/auth";

export default async function NewModelPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="stack">
      <p className="back-row">
        <a href="/admin">All models</a>
      </p>
      <h1 className="model-name">Add model</h1>
      <ModelForm action={createModelAction} submitLabel="Add model" />
    </div>
  );
}
