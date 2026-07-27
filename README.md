# Copy this to .env for local dev with `vercel dev`, or set these
# in Vercel → Project → Settings → Environment Variables for deploys.

OPENAI_API_KEY=sk-...
# Optional - defaults to gpt-4o-mini if not set
OPENAI_MODEL=gpt-4o-mini

# Supabase (illProvIt project)
SUPABASE_URL=https://bpeerorpbzoyjxqvmusl.supabase.co
# From Supabase dashboard -> illProvIt -> Settings -> API -> service_role key
# Keep this secret. It bypasses Row Level Security.
SUPABASE_SERVICE_ROLE_KEY=
