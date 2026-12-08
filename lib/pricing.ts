import { MATERIAL_BY_ID, type Range, type Tier } from "../data/materials";
import type { DecodeResult, PricedElement, RawDecode } from "./types";

const TIERS: Tier[] = ["budget", "mid", "premium"];

// Sanity caps so a hallucinated "5000 sqft TV wall" can't blow up totals
const MAX_QTY: Record<string, number> = { sqft: 600, rft: 120, piece: 30 };

const roundTo = (n: number, step: number) => Math.round(n / step) * step;
const roundRupees = (n: number) => (n >= 100000 ? roundTo(n, 5000) : n >= 10000 ? roundTo(n, 500) : roundTo(n, 50));

function mul(r: Range, q: number): Range {
  return [roundRupees(r[0] * q), roundRupees(r[1] * q)];
}

export function priceDecode(raw: RawDecode, provider: string): DecodeResult {
  const elements: PricedElement[] = (raw.elements ?? []).map((el) => {
    const m = MATERIAL_BY_ID[el.material_id];
    if (!m) {
      return {
        ...el, material_name: null, unit: null, unitPrice: null, total: null,
        askFor: null, watchOut: null, dupe: null,
      };
    }
    const qty = Math.max(0, Math.min(Number(el.quantity) || 0, MAX_QTY[m.unit]));
    const total = qty > 0
      ? (Object.fromEntries(TIERS.map((t) => [t, mul(m.price[t], qty)])) as Record<Tier, Range>)
      : null;
    const dCandidate = m.dupeOf ? MATERIAL_BY_ID[m.dupeOf] : undefined;
    // only suggest a "same look for less" if it really is cheaper
    const d = dCandidate && dCandidate.price.mid[1] < m.price.mid[1] ? dCandidate : undefined;
    return {
      ...el,
      quantity: qty,
      confidence: Math.max(0, Math.min(1, Number(el.confidence) || 0)),
      material_name: m.name,
      unit: m.unit,
      unitPrice: m.price,
      total,
      askFor: m.askFor,
      watchOut: m.watchOut ?? null,
      dupe: d ? { id: d.id, name: d.name, unitPrice: d.price } : null,
    };
  });

  const grandTotal = Object.fromEntries(
    TIERS.map((t) => {
      const lo = elements.reduce((s, e) => s + (e.total?.[t][0] ?? 0), 0);
      const hi = elements.reduce((s, e) => s + (e.total?.[t][1] ?? 0), 0);
      return [t, [roundRupees(lo), roundRupees(hi)]];
    }),
  ) as Record<Tier, Range>;

  return {
    is_interior: raw.is_interior !== false,
    room_type: raw.room_type ?? "Room",
    style_tags: raw.style_tags ?? [],
    palette: (raw.palette ?? []).filter((p) => /^#?[0-9a-f]{6}$/i.test(p.hex?.trim() ?? ""))
      .map((p) => ({ name: p.name, hex: p.hex.startsWith("#") ? p.hex : `#${p.hex}` })),
    summary: raw.summary ?? "",
    elements,
    grandTotal,
    provider,
  };
}
