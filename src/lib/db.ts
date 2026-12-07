import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
let pool: pg.Pool | undefined;

const globalForDb = globalThis as unknown as { showroomLocal?: Promise<PGlite> };

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    pool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await pool.query(text, params)).rows as T[];
  }
  globalForDb.showroomLocal ??= startLocal().catch((error: unknown) => {
    globalForDb.showroomLocal = undefined;
    throw error;
  });
  return (await (await globalForDb.showroomLocal).query<T>(text, params)).rows;
}

async function startLocal(): Promise<PGlite> {
  const db = new PGlite();
  const dir = path.join(process.cwd(), "migrations");
  const files = (await readdir(dir).catch(() => [])).filter((file) => file.endsWith(".sql")).sort();
  for (const file of files) {
    await db.exec(await readFile(path.join(dir, file), "utf8"));
  }
  return db;
}

export function logDbError(error: unknown): void {
  const message = error instanceof Error ? error.message : "";
  if (/postgres(ql)?:\/\//i.test(message) || /password/i.test(message) || /DATABASE_URL/i.test(message)) {
    console.error("database error");
    return;
  }
  console.error(message || "database error");
}
