import "server-only";
import { sql } from "@/lib/db";
import type { ModelInput, Scooty } from "@/lib/types";
import { isModelId } from "@/lib/validate";

const MAX_MODELS = 100;

type Row = {
  id: string;
  name: string;
  brand: string;
  price_inr: number | string;
  motor: string;
  range_km: number | string;
  color: string;
  description: string;
  image_url: string;
};

export async function listModels(): Promise<Scooty[]> {
  const rows = await sql<Row>(
    "select id, name, brand, price_inr, motor, range_km, color, description, image_url from models order by name asc",
  );
  return rows.map(mapRow);
}

export async function getModel(id: string): Promise<Scooty | null> {
  if (!isModelId(id)) return null;
  const rows = await sql<Row>(
    "select id, name, brand, price_inr, motor, range_km, color, description, image_url from models where id = $1",
    [id],
  );
  const row = rows[0];
  return row ? mapRow(row) : null;
}

export async function insertModel(input: ModelInput): Promise<"ok" | "full"> {
  const countRows = await sql<{ n: number | string }>("select count(*)::int as n from models");
  if (Number(countRows[0]?.n ?? 0) >= MAX_MODELS) return "full";
  await sql(
    `insert into models (id, name, brand, price_inr, motor, range_km, color, description, image_url)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      crypto.randomUUID(),
      input.name,
      input.brand,
      input.priceInr,
      input.motor,
      input.rangeKm,
      input.color,
      input.description,
      input.imageUrl,
    ],
  );
  return "ok";
}

export async function updateModel(id: string, input: ModelInput): Promise<boolean> {
  if (!isModelId(id)) return false;
  const rows = await sql<{ id: string }>(
    `update models
     set name = $2, brand = $3, price_inr = $4, motor = $5, range_km = $6, color = $7, description = $8, image_url = $9
     where id = $1
     returning id`,
    [id, input.name, input.brand, input.priceInr, input.motor, input.rangeKm, input.color, input.description, input.imageUrl],
  );
  return rows.length > 0;
}

export async function removeModel(id: string): Promise<boolean> {
  if (!isModelId(id)) return false;
  const rows = await sql<{ id: string }>("delete from models where id = $1 returning id", [id]);
  return rows.length > 0;
}

function mapRow(row: Row): Scooty {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    priceInr: Number(row.price_inr),
    motor: row.motor,
    rangeKm: Number(row.range_km),
    color: row.color,
    description: row.description,
    imageUrl: row.image_url,
  };
}
