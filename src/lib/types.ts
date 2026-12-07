export type Scooty = {
  id: string;
  name: string;
  brand: string;
  priceInr: number;
  motor: string;
  rangeKm: number;
  color: string;
  description: string;
  imageUrl: string;
};

export type ModelInput = Omit<Scooty, "id">;

export type FormState = { error: string };

export const emptyFormState: FormState = { error: "" };
