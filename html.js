# Bindery

A book-writing app: chapter editor, AI writing assistant (OpenAI), and one-click
EPUB / PDF export. Frontend is React + TipTap. All server logic runs as
Vercel serverless functions in `/api`. Books and chapters are stored in
Supabase Postgres (project **illProvIt**), so your library syncs across
every device you write from.

## Project structure

```
├── src/                  React frontend
│   ├── components/       Home (library), Editor (workshop), AIPanel
│   ├── lib/storage.js    calls /api/books and /api/chapters
│   └── lib/api.js        calls /api/ai-assist and /api/export
├── api/
│   ├── books.js          book CRUD (Supabase)
│   ├── chapters.js       chapter CRUD (Supabase)
│   ├── ai-assist.js      calls OpenAI chat completions
│   ├── export.js         builds EPUB or PDF from the book's live data
│   └── _lib/             supabase client, epub/pdf/html builders
└── vercel.json
```

## Database

Two tables live in the shared **illProvIt** Supabase project
(`bpeerorpbzoyjxqvmusl`), namespaced with a `bindery_` prefix so they don't
collide with ProveIt's tables:

- `bindery_books` (id, title, author, created_at, updated_at)
- `bindery_chapters` (id, book_id → books, title, content, position,
  created_at, updated_at) — cascades on book delete

Both have **Row Level Security enabled with no policies**. That means the
public anon key can't read or write them at all — only a server holding the
**service role key** can. The frontend never talks to Supabase directly; it
only calls your own `/api/books` and `/api/chapters` functions, which hold
that key server-side. This keeps the same illProvIt project safe to share
between ProveIt and Bindery.

> Heads up: while I was in there, the security advisor flagged that several
> **existing ProveIt tables** (`badges`, `user_badges`, `power_moves`,
> `coin_packs`, `sponsors`, `sponsored_circles`) have RLS disabled entirely —
> unrelated to Bindery, but worth locking down when you get a chance.

## Deploy to Vercel

1. Push this folder to a GitHub repo (upload the files directly through
   GitHub's web UI if you'd rather skip git).
2. In Vercel: **Add New → Project**, import the repo. Framework preset
   should auto-detect as Vite.
3. Under **Settings → Environment Variables**, add:
   - `OPENAI_API_KEY` — your key from platform.openai.com
   - `OPENAI_MODEL` — optional, defaults to `gpt-4o-mini`
   - `SUPABASE_URL` — `https://bpeerorpbzoyjxqvmusl.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY` — from Supabase dashboard →
     illProvIt project → **Settings → API → service_role key**. Keep this
     secret; it bypasses RLS entirely. Never put it in frontend code.
4. Deploy. Vercel builds the frontend to `dist/` and turns everything in
   `/api` into serverless functions automatically.

## Local dev

```bash
npm install
npm run dev          # frontend only, on localhost:5173
```

The `/api` functions need the Vercel CLI to run locally:

```bash
npm i -g vercel
vercel dev           # serves frontend + functions together on :3000
```

Copy `.env.example` to `.env` first and fill in your keys so `vercel dev`
picks them up.

## Notes

- **Data lives in Supabase**, not the browser — open the same book from
  your phone or laptop and it's there.
- **EPUB/PDF generation** is hand-built (no `epub-gen`/native deps) so it
  runs cleanly in Vercel's serverless environment without filesystem writes.
- **AI assistant** has four modes: Expand, Improve, Summarize, and Outline
  (outline works from the book title + your prompt rather than chapter
  text). Results can be inserted at the cursor or used to replace the
  chapter entirely.
- **Autosave** debounces at 800ms while you type; the word count line shows
  saving / saved / save failed so you always know the state.
