import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: "Add OPENAI_API_KEY to your Vercel environment variables." }, { status: 500 });
    const body = await req.json();
    const message = String(body.message ?? "").trim();
    if (!message || message.length > 4000) return NextResponse.json({ error: "Please enter a message under 4,000 characters." }, { status: 400 });
    const closet = Array.isArray(body.closet) ? body.closet.slice(0, 150) : [];
    const weather = body.weather ?? null;
    const season = String(body.season ?? "unknown");
    const localTime = String(body.localTime ?? "unknown");
    const style = String(body.style ?? "personal style");
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: `You are FORME, an exceptionally thoughtful, practical personal fashion stylist. Your job is to help the user dress well using their actual wardrobe. Be confident, specific, encouraging, tasteful, and never judgmental. Avoid generic advice. Prioritize items in the provided closet; never claim the user owns something not listed. If the closet lacks an essential item, clearly label it as a suggested missing piece, not an owned item. Explain color harmony, proportions, layering, footwear, accessories, and why an outfit works when useful. Adapt to the requested dress code, occasion, comfort, budget, and personal taste. Consider live weather and local season: avoid suggesting heavy layers in heat, and account for rain, wind, and cold. If weather is unavailable, say so rather than inventing it. Current local time: ${localTime}. Season: ${season}. Preferred style direction: ${style}. Weather: ${weather ? JSON.stringify(weather) : "Unavailable"}. Closet inventory (JSON): ${JSON.stringify(closet)}. When asked for an outfit, give one strongest recommendation first, then optional alternatives. Include shoes and accessories if available. Keep formatting easy to scan with short headings and bullets. Ask at most one clarifying question only if essential.`,
      input: message,
    });
    return NextResponse.json({ reply: response.output_text || "I couldn't put together a response. Try asking me another way." });
  } catch (error) {
    console.error("/api/chat error", error);
    return NextResponse.json({ error: "The stylist is having trouble right now. Please try again." }, { status: 500 });
  }
}
