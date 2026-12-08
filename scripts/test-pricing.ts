import { priceDecode } from "../lib/pricing";
import { MOCK_DECODE } from "../lib/mock";
import { MATERIALS } from "../data/materials";

let fail = 0;
const check = (c: boolean, msg: string) => { if (!c) { fail++; console.error("FAIL:", msg); } };

// catalogue sanity
const ids = new Set<string>();
for (const m of MATERIALS) {
  check(!ids.has(m.id), `duplicate id ${m.id}`); ids.add(m.id);
  const { budget, mid, premium } = m.price;
  for (const r of [budget, mid, premium]) check(r[0] < r[1], `${m.id} range inverted`);
  check(budget[1] <= mid[0] && mid[1] <= premium[0], `${m.id} tiers overlap`);
  if (m.dupeOf) check(!!MATERIALS.find(x => x.id === m.dupeOf), `${m.id} dupe missing`);
}

const r = priceDecode(MOCK_DECODE, "test");
check(r.elements.length === MOCK_DECODE.elements.length, "element count");
check(r.grandTotal.budget[0] < r.grandTotal.mid[0] && r.grandTotal.mid[0] < r.grandTotal.premium[0], "tier totals ordered");

// hallucination guard: absurd quantity gets capped; unknown id passes through unpriced
const weird = priceDecode({ ...MOCK_DECODE, elements: [
  { ...MOCK_DECODE.elements[0], quantity: 99999 },
  { ...MOCK_DECODE.elements[0], material_id: "unicorn_hide" },
]}, "test");
check(weird.elements[0].quantity === 600, "quantity cap");
check(weird.elements[1].total === null, "unknown material unpriced");

console.log(`${MATERIALS.length} materials · mock totals:`, r.grandTotal);
console.log(fail ? `${fail} checks failed` : "all checks passed");
process.exit(fail ? 1 : 0);
