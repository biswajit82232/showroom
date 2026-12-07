import { connection } from "next/server";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { formatInr } from "@/lib/format";
import { listModels } from "@/lib/models";

export default async function AdminPage() {
  await connection();
  if (!(await isAdmin())) redirect("/admin/login");
  const models = await listModels();

  return (
    <div className="stack">
      <p className="eyebrow">Staff</p>
      <h1 className="model-name">Models</h1>
      <p className="toolbar">
        <a className="btn primary" href="/admin/new">
          Add model
        </a>
      </p>
      {models.length === 0 ? (
        <p className="lede">No models yet.</p>
      ) : (
        <ul className="admin-list">
          {models.map((model) => (
            <li key={model.id}>
              <div>
                <strong>{model.name}</strong>
                <span className="eyebrow">
                  {model.brand} · {formatInr(model.priceInr)}
                </span>
              </div>
              <div className="row-actions">
                <a className="btn" href={`/models/${model.id}`}>
                  View
                </a>
                <a className="btn" href={`/admin/${model.id}/edit`}>
                  Edit
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
