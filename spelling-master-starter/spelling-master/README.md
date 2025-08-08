# Spelling Master — Monorepo Starter

Created: 2025-08-08

This is a runnable starter for the AI spelling app. Follow the **Quick Start** below.

## Quick Start

1) **Supabase (local)**
```bash
cd infra/supabase
supabase start
supabase db reset --use-migra
supabase functions deploy generate-daily-test
supabase functions deploy check-spelling
supabase functions deploy word-insights
supabase functions deploy weekly-report
supabase functions deploy tts-prepare
```

2) **Mobile app** (Expo)
```bash
cd apps/mobile
pnpm i
pnpm expo start
```

3) Scan the QR with Expo Go to view the app.