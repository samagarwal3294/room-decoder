import { RESPONSE_SCHEMA, SYSTEM_PROMPT } from "./prompt";
import { MOCK_DECODE } from "./mock";
import type { RawDecode } from "./types";

// Provider order: Gemini (free tier) → OpenRouter (free router) → mock demo.
// Set keys in .env.local. Model names are env-configurable because free models change often.

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || "openrouter/free";

function extractJson(text: string): RawDecode {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("Model did not return JSON");
  return JSON.parse(text.slice(start, end + 1));
}

async function callGemini(base64: string, mimeType: string): Promise<RawDecode> {
  const key = process.env.GEMINI_API_KEY!;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [
      {
        role: "user",
        parts: [
          { inlineData: { mimeType, data: base64 } },
          { text: "Decode this room." },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
    },
  });

  // Free tier is often busy: retry 429/500/503 after 1s, 3s, 6s
  const waits = [1000, 3000, 6000];
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body,
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
      return extractJson(text);
    }
    const retryable = [429, 500, 503].includes(res.status);
    if (!retryable || attempt >= waits.length) {
      throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    console.warn(`Gemini ${res.status}, retrying in ${waits[attempt] / 1000}s…`);
    await new Promise((r) => setTimeout(r, waits[attempt]));
  }
}

async function callOpenRouter(base64: string, mimeType: string): Promise<RawDecode> {
  const key = process.env.OPENROUTER_API_KEY!;
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
      "X-Title": "Room Decoder",
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      temperature: 0.2,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            { type: "text", text: "Decode this room. JSON only." },
            { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64}` } },
          ],
        },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  return extractJson(data?.choices?.[0]?.message?.content ?? "");
}

export async function decodeImage(
  base64: string,
  mimeType: string,
): Promise<{ raw: RawDecode; provider: string }> {
  const errors: string[] = [];

  if (process.env.GEMINI_API_KEY) {
    try {
      return { raw: await callGemini(base64, mimeType), provider: `gemini:${GEMINI_MODEL}` };
    } catch (e) {
      errors.push(String(e));
    }
  }
  if (process.env.OPENROUTER_API_KEY) {
    try {
      return { raw: await callOpenRouter(base64, mimeType), provider: `openrouter:${OPENROUTER_MODEL}` };
    } catch (e) {
      errors.push(String(e));
    }
  }
  if (errors.length) throw new Error(errors.join(" | "));

  // No keys configured → demo mode so the UI still works
  return { raw: MOCK_DECODE, provider: "demo (no API key set)" };
}
