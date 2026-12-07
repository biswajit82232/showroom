import { connection } from "next/server";
import { SiteFrame } from "@/components/SiteFrame";
import { formatInr } from "@/lib/format";
import { listModels } from "@/lib/models";

export default async function HomePage() {
  await connection();
  const models = await listModels();

  return (
    <SiteFrame home>
      <header className="intro">
        <h1 className="wordmark">BISWAJIT POWER HUB</h1>
        <p className="lede">A low-speed electric scooty showroom in Berhampore.</p>
      </header>
      <h2 className="section-title">Models</h2>
      {models.length === 0 ? (
        <p className="lede">No scooties listed yet.</p>
      ) : (
        <ul className="grid">
          {models.map((model, index) => (
            <li key={model.id}>
              <a className="card" href={`/models/${model.id}`}>
                <div className="frame">
                  <img
                    src={model.imageUrl}
                    alt=""
                    decoding="async"
                    loading={index < 2 ? "eager" : "lazy"}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="card-body">
                  <p className="eyebrow">{model.brand}</p>
                  <h2>{model.name}</h2>
                  <p className="price">{formatInr(model.priceInr)}</p>
                  <p className="meta">
                    {model.motor} · {model.rangeKm} km · {model.color}
                  </p>
                  <p className="blurb">{model.description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </SiteFrame>
  );
}
