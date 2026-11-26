import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: "Add OPENAI_API_KEY to your Vercel environment variables." }, { status: 500 });
    const { image, hint } = await req.json();
    if (typeof image !== "string" || !image.startsWith("data:image/") || image.length > 5_500_000) {
      return NextResponse.json({ error: "Upload a valid image smaller than 4 MB." }, { status: 400 });
    }
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: `You are a fashion inventory assistant. Inspect the image of a clothing item, shoe, accessory, or its label/tag. Use visible evidence only. Read brand and material from a tag if legible; do not guess. If the image shows a label rather than the full item, use the label details and infer category/color only when reasonably clear. Return ONLY valid JSON with keys: name, category, color, brand, material, fit, season, notes. category must be one of: Tops, Bottoms, Outerwear, Shoes, Accessories, Bags, Activewear, Formalwear, Other. season should be a concise value such as All-season, Spring/Summer, Fall/Winter, or Unknown. Use empty strings for unknown fields. Name should be a concise useful item name. notes may mention uncertainty.`,
      input: [{ role: "user", content: [{ type: "input_text", text: `Identify this wardrobe item. User note: ${String(hint || "No extra details")}` }, { type: "input_image", image_url: image, detail: "high" }] }],
    });
    const raw = response.output_text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const item = JSON.parse(raw);
    return NextResponse.json({ item });
  } catch (error) {
    console.error("/api/analyze-item error", error);
    return NextResponse.json({ error: "I couldn't read that image. Try a clearer photo of the item or tag." }, { status: 500 });
  }
}
