# Forbes Intel — MVP foundation
Internal competitive-intelligence web app for Forbes Ukraine.

## What is implemented
- Product-aware architecture seeded with Forbes Digital, Magazine and 5 events.
- Competitor set for Digital: Ukrainian Pravda, NV, The Economist, LIGA.net, Mind.ua + Financial Times reference.
- Overview dashboard.
- Creative Library with New/Testing/Stable/Likely Winner model.
- Landing Intelligence shell.
- Offer Intelligence shell.
- Evidence-backed Opportunities shell.
- Provider-agnostic ingest endpoint contract.
- PostgreSQL/Supabase schema for ads, assets, analyses, clusters, landings, snapshots, offers, insights and jobs.
- Creative proxy-score methodology.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
The app works in mock mode without Supabase credentials.

## Important
A long-running ad is only a proxy signal. The product must never call it a proven winner unless real performance data exists.
