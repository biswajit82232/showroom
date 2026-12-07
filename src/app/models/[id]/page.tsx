import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/SiteFrame";
import { formatInr } from "@/lib/format";
import { getModel } from "@/lib/models";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const model = await getModel(id);
  if (!model) return { title: "Model · BISWAJIT POWER HUB" };
  return { title: `${model.name} · BISWAJIT POWER HUB` };
}

export default async function ModelPage({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const model = await getModel(id);
  if (!model) notFound();

  return (
    <SiteFrame>
      <p className="back-row">
        <a href="/">All models</a>
      </p>
      <article className="detail">
        <div className="frame">
          <img
            src={model.imageUrl}
            alt={model.name}
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <p className="eyebrow">{model.brand}</p>
          <h1 className="model-name">{model.name}</h1>
          <p className="price">{formatInr(model.priceInr)}</p>
          <dl className="specs">
            <div>
              <dt>Motor</dt>
              <dd>{model.motor}</dd>
            </div>
            <div>
              <dt>Range</dt>
              <dd>{model.rangeKm} km</dd>
            </div>
            <div>
              <dt>Color</dt>
              <dd>{model.color}</dd>
            </div>
          </dl>
          <p className="description">{model.description}</p>
        </div>
      </article>
    </SiteFrame>
  );
}
