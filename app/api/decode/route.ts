import { NextResponse } from "next/server";
import { decodeImage } from "../../../lib/providers";
import { priceDecode } from "../../../lib/pricing";

export const runtime = "nodejs";
export const maxDuration = 60;

// Best-effort per-IP limit to protect the free API quota (resets on cold start — fine for v0)
const hits = new Map<string, number[]>();
const LIMIT = Number(process.env.RATE_LIMIT_PER_HOUR || 15);

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many tries — give it an hour and come back." }, { status: 429 });
  }

  let body: { image?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(body.image ?? "");
  if (!match) return NextResponse.json({ error: "Please upload a JPG, PNG or WebP image." }, { status: 400 });
  const [, mimeType, base64] = match;
  if (base64.length > 4_000_000) {
    return NextResponse.json({ error: "Image too large." }, { status: 413 });
  }

  try {
    const { raw, provider } = await decodeImage(base64, mimeType);
    const result = priceDecode(raw, provider);
    if (!result.is_interior) {
      return NextResponse.json({ error: "That doesn't look like a room. Try an interior photo." }, { status: 422 });
    }
    return NextResponse.json(result);
  } catch (e) {
    console.error("decode failed:", e);
    return NextResponse.json(
      { error: "Couldn't decode this one right now. Try again in a minute." },
      { status: 502 },
    );
  }
}
