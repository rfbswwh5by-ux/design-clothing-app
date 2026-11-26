# FORME — AI Personal Stylist

A Vercel-ready Next.js app with an AI stylist, local weather awareness, season/time awareness, and a digital wardrobe that can be populated by photographing an item or its clothing tag.

## Included
- AI chat that receives the user's closet inventory, preferred style direction, current local time/season, and live weather.
- Weather via Open-Meteo (free, no API key); browser location permission is requested.
- Photo/tag analysis using OpenAI vision through a server-side route.
- Add, edit-before-saving, filter, search, and remove wardrobe items.
- Closet metadata and compressed thumbnails persist in this browser's localStorage.
- Responsive desktop/mobile UI.

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your OpenAI API key.
4. Run `npm run dev` and open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. In Project Settings → Environment Variables, add `OPENAI_API_KEY` and optionally `OPENAI_MODEL`.
4. Deploy. Vercel detects Next.js automatically.

## Important production notes
- The OpenAI key is only read by server routes; never prefix it with `NEXT_PUBLIC_`.
- Weather requires the user to grant location permission. If they decline, the app does not silently guess their location.
- This starter stores wardrobe data in the current browser only. It is not yet synced across devices or user accounts. For a multi-user commercial launch, add authentication and a database/storage provider (for example Supabase or Neon + object storage), then move closet records and photos out of localStorage.
- Users should photograph the item itself as well as the tag when possible. A tag alone may not reveal the item's color, cut, or appearance. AI-extracted details are editable before saving.
- OpenAI usage is billed to the API account associated with the key. Add rate limiting and user authentication before opening this publicly to prevent API abuse.
- The app uses Open-Meteo's public forecast endpoint. Review its current terms and attribution requirements before commercial use.

## Main routes
- `/api/chat` — receives a prompt and wardrobe/weather context.
- `/api/analyze-item` — accepts a compressed image data URL and returns structured item details.
