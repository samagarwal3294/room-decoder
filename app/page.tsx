"use client";

import { useCallback, useRef, useState } from "react";
import type { DecodeResult, PricedElement } from "../lib/types";
import type { Range, Tier } from "../data/materials";

const TIER_LABEL: Record<Tier, string> = { budget: "Budget", mid: "Mid", premium: "Premium" };

function inr(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(n >= 1000000 ? 0 : 1).replace(/\.0$/, "")}L`;
  return `₹${n.toLocaleString("en-IN")}`;
}
const range = (r: Range) => `${inr(r[0])} – ${inr(r[1])}`;

// Downscale in the browser: faster upload, fewer tokens, fits API body limits
async function resizeToDataUrl(file: File, max = 1280): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.85);
}

function Confidence({ v }: { v: number }) {
  const label = v >= 0.75 ? "Sure" : v >= 0.5 ? "Likely" : "Guess";
  return <span className={`conf conf-${label.toLowerCase()}`}>{label}</span>;
}

function ElementCard({ el, tier }: { el: PricedElement; tier: Tier }) {
  return (
    <article className="card">
      <header className="card-head">
        <div>
          <p className="eyebrow">{el.element.replace(/_/g, " ")}</p>
          <h3>{el.material_name ?? el.material_label}</h3>
        </div>
        <Confidence v={el.confidence} />
      </header>

      <p className="seen">
        {el.material_label}
        {el.finish && el.finish !== "—" ? ` · ${el.finish}` : ""}
        {el.colour ? ` · ${el.colour}` : ""}
      </p>

      {el.unitPrice && el.unit ? (
        <div className="price-row">
          <div>
            <span className="k">Rate</span>
            <span className="v">{range(el.unitPrice[tier])} / {el.unit}</span>
          </div>
          {el.total ? (
            <div>
              <span className="k">~{el.quantity} {el.unit} in photo</span>
              <span className="v strong">{range(el.total[tier])}</span>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="muted small">Not in our price list yet.</p>
      )}

      {el.askFor ? (
        <p className="ask"><strong>Ask for:</strong> {el.askFor}</p>
      ) : null}
      {el.watchOut ? <p className="watch">⚠ {el.watchOut}</p> : null}
      {el.dupe ? (
        <p className="dupe">
          💡 Same look for less: <strong>{el.dupe.name}</strong> at {range(el.dupe.unitPrice[tier])}
        </p>
      ) : null}
      <p className="why">{el.note}</p>
    </article>
  );
}

export default function Home() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DecodeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tier, setTier] = useState<Tier>("mid");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("That's not an image.");
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const dataUrl = await resizeToDataUrl(file);
      setPreview(dataUrl);
      const res = await fetch("/api/decode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">Room Decoder · beta</p>
        <h1>What is this room <em>actually</em> made of?</h1>
        <p className="lede">
          Drop in any dream-room photo — Pinterest, Instagram, a friend&apos;s flat. We&apos;ll tell you every
          material, what it costs in India, and the budget version that looks almost the same.
        </p>
      </section>

      <section
        className={`drop ${dragging ? "drag" : ""} ${preview ? "has" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Your room" />
        ) : (
          <div className="drop-empty">
            <span className="plus">+</span>
            <p><strong>Upload a room photo</strong></p>
            <p className="muted small">or drag it here · JPG / PNG / WebP</p>
          </div>
        )}
        {loading ? <div className="scan"><span>Decoding materials…</span></div> : null}
      </section>

      {preview && !loading ? (
        <p className="again"><button className="link" onClick={() => inputRef.current?.click()}>Try another photo</button></p>
      ) : null}

      {error ? <p className="error">{error}</p> : null}

      {result ? (
        <section className="results">
          <div className="overview">
            <div>
              <p className="eyebrow">{result.room_type}</p>
              <h2>{result.summary}</h2>
              <div className="tags">
                {result.style_tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
            {result.palette.length ? (
              <div className="palette" aria-label="Colour palette">
                {result.palette.map((p) => (
                  <div key={p.hex + p.name} className="swatch">
                    <span style={{ background: p.hex }} />
                    <small>{p.name}</small>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="total-bar">
            <div className="tiers" role="tablist">
              {(Object.keys(TIER_LABEL) as Tier[]).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tier === t}
                  className={tier === t ? "on" : ""}
                  onClick={() => setTier(t)}
                >
                  {TIER_LABEL[t]}
                </button>
              ))}
            </div>
            <div className="total">
              <span className="k">Ballpark for what&apos;s visible</span>
              <span className="big">{range(result.grandTotal[tier])}</span>
            </div>
          </div>

          <div className="grid">
            {result.elements.map((el, i) => <ElementCard key={i} el={el} tier={tier} />)}
          </div>

          <p className="fine">
            Indicative installed prices (material + labour), metro rates — smaller cities are often 10–20% lower.
            Quantities are estimated from the photo. Always get a local quote. · <span className="muted">{result.provider}</span>
          </p>
        </section>
      ) : null}
    </main>
  );
}
