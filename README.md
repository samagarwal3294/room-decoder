# Room Decoder — Week 1

Upload any room photo → get every material, India price ranges (budget / mid / premium),
what to ask your carpenter for, and a cheaper material that gives the same look.

## Run locally (5 min)

```bash
npm install
cp .env.example .env.local      # add GEMINI_API_KEY (free: https://aistudio.google.com/apikey)
npm run dev                     # http://localhost:3000
```

No key? It still runs in **demo mode** with a sample result, so you can work on the UI.

## Deploy free (Vercel)

1. Push to a GitHub repo
2. vercel.com → New Project → import the repo
3. Settings → Environment Variables → add `GEMINI_API_KEY` (and optionally `OPENROUTER_API_KEY`)
4. Deploy

## How it works

```
browser ──(resized JPEG)──▶ /api/decode ──▶ Gemini (free) ──fallback──▶ OpenRouter (free)
                                  │
                                  ▼
                 lib/pricing.ts: map material_id → data/materials.ts
                 qty × ₹ range per tier, caps absurd quantities
```

| File | What it does |
|---|---|
| `data/materials.ts` | **The moat.** ~48 materials with ₹ ranges, "ask for" tips, watch-outs, dupes |
| `lib/prompt.ts` | Vision prompt + JSON schema (model must pick ids from the catalogue) |
| `lib/providers.ts` | Gemini → OpenRouter → demo fallback chain |
| `lib/pricing.ts` | Turns the model's guess into priced, capped, totalled cards |
| `app/page.tsx` | Upload, results, tier toggle |
| `scripts/test-pricing.ts` | `npm run test:pricing` — catalogue + pricing sanity checks |

## Free-tier notes
- Gemini free tier: prompts may be used by Google to improve products — fine for a public tool, mention it in a privacy line.
- Free model names change; if you get a 404, update `GEMINI_MODEL` / `OPENROUTER_MODEL` in env.
- The per-IP limit (`RATE_LIMIT_PER_HOUR`) protects your quota if a reel goes viral.

## Week 1 checklist
- [ ] Get a Gemini key, run 10 real Pinterest photos, note where it's wrong
- [ ] Verify prices in `data/materials.ts` against real shop quotes
- [ ] Tune the prompt for the mistakes you see (look-alikes are the hard part)
- [ ] Deploy, post the first reel

## Next weeks
2. Budget tiers → full "₹ for the whole room" view with room-size input
3. Similar designs: curate ~200 Indian rooms, auto-tag with this decoder, embed, nearest-match
4. Shops: "available near you" + WhatsApp, starting with local partners
