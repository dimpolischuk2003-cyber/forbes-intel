# Next implementation steps
1. Create Supabase project and run `supabase/migrations/001_initial.sql`.
2. Add `.env.local` from `.env.example`.
3. Choose first real ad-data provider for commercial Meta ads; connect it behind the provider contract.
4. Implement landing crawler worker (Playwright) on Railway/Cloud Run/Render, not a Vercel function.
5. Add AI pipeline: transcript → visual/copy analysis → normalized tags → clustering → score.
6. Add daily scheduler + Telegram/Slack alert.
7. Replace mock cards with DB queries, keeping mock fallback for development.
