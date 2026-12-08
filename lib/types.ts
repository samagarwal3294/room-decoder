import type { Range, Tier, Unit } from "../data/materials";

// What the vision model returns
export interface RawElement {
  element: string; // "TV wall", "Wardrobe shutters", "Floor"
  material_id: string; // id from the catalogue, or "other"
  material_label: string; // human description of what it sees
  finish: string; // "matte", "fluted", "polished"...
  colour: string; // "walnut brown", "sage green"
  quantity: number; // rough estimate in the material's unit
  confidence: number; // 0..1
  note: string; // short visual reasoning
}

export interface RawDecode {
  is_interior: boolean;
  room_type: string;
  style_tags: string[];
  palette: { name: string; hex: string }[];
  summary: string;
  elements: RawElement[];
}

// What we send to the UI
export interface PricedElement extends RawElement {
  material_name: string | null;
  unit: Unit | null;
  unitPrice: Record<Tier, Range> | null;
  total: Record<Tier, Range> | null;
  askFor: string | null;
  watchOut: string | null;
  dupe: { id: string; name: string; unitPrice: Record<Tier, Range> } | null;
}

export interface DecodeResult {
  is_interior: boolean;
  room_type: string;
  style_tags: string[];
  palette: { name: string; hex: string }[];
  summary: string;
  elements: PricedElement[];
  grandTotal: Record<Tier, Range>;
  provider: string;
}
