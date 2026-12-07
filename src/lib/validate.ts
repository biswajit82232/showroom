import type { ModelInput } from "@/lib/types";

export const LIMITS = {
  name: 60,
  brand: 40,
  motor: 40,
  color: 30,
  description: 240,
  imageUrl: 400,
} as const;

const ID_RE = /^[a-zA-Z0-9-]{1,80}$/;

export function isModelId(id: string): boolean {
  return ID_RE.test(id);
}

export function parseModel(formData: FormData): { data: ModelInput } | { error: string } {
  const name = text(formData.get("name"), LIMITS.name);
  if (!name) return { error: "Enter a name (up to 60 characters)." };

  const brand = text(formData.get("brand"), LIMITS.brand);
  if (!brand) return { error: "Enter a brand (up to 40 characters)." };

  const priceRaw = stringField(formData.get("priceInr"));
  if (!/^\d+$/.test(priceRaw)) return { error: "Enter the price in rupees, digits only." };
  const priceInr = Number(priceRaw);
  if (!Number.isSafeInteger(priceInr) || priceInr < 1 || priceInr > 5_000_000) {
    return { error: "Enter a price between 1 and 50,00,000 rupees." };
  }

  const motor = text(formData.get("motor"), LIMITS.motor);
  if (!motor) return { error: "Enter the motor spec (up to 40 characters)." };

  const rangeRaw = stringField(formData.get("rangeKm"));
  if (!/^\d+$/.test(rangeRaw)) return { error: "Enter the range in kilometres, digits only." };
  const rangeKm = Number(rangeRaw);
  if (!Number.isSafeInteger(rangeKm) || rangeKm < 1 || rangeKm > 400) {
    return { error: "Enter a range between 1 and 400 km." };
  }

  const color = text(formData.get("color"), LIMITS.color);
  if (!color) return { error: "Enter a color (up to 30 characters)." };

  const description = text(formData.get("description"), LIMITS.description);
  if (!description) return { error: "Enter a short description (up to 240 characters)." };

  const imageUrl = stringField(formData.get("imageUrl"));
  if (!isSafeImageUrl(imageUrl)) {
    return { error: "Use an image path like /scooters/plain.svg or an http(s) link." };
  }

  return { data: { name, brand, priceInr, motor, rangeKm, color, description, imageUrl } };
}

function stringField(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function text(value: FormDataEntryValue | null, max: number): string | null {
  const trimmed = stringField(value).replace(/\s+/g, " ");
  if (trimmed.length === 0 || trimmed.length > max) return null;
  if (/[\u0000-\u001f]/.test(trimmed)) return null;
  return trimmed;
}

export function isSafeImageUrl(value: string): boolean {
  if (value.length === 0 || value.length > LIMITS.imageUrl) return false;
  if (/\s/.test(value)) return false;
  if (value.startsWith("/")) {
    return !value.startsWith("//") && /^\/[a-zA-Z0-9._~/-]+$/.test(value);
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return false;
  if (url.username !== "" || url.password !== "") return false;
  return true;
}
