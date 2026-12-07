import { notFound, redirect } from "next/navigation";
import { DeleteForm } from "@/components/DeleteForm";
import { ModelForm } from "@/components/ModelForm";
import { updateModelAction } from "@/app/admin/actions";
import { isAdmin } from "@/lib/auth";
import { getModel } from "@/lib/models";

export default async function EditModelPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { id } = await params;
  const model = await getModel(id);
  if (!model) notFound();

  return (
    <div className="stack">
      <p className="back-row">
        <a href="/admin">All models</a>
      </p>
      <h1 className="model-name">Edit {model.name}</h1>
      <div className="frame preview narrow">
        <img src={model.imageUrl} alt="" referrerPolicy="no-referrer" />
      </div>
      <ModelForm action={updateModelAction.bind(null, model.id)} model={model} submitLabel="Save changes" />
      <section className="remove narrow">
        <h2>Remove</h2>
        <DeleteForm id={model.id} name={model.name} />
      </section>
    </div>
  );
}
