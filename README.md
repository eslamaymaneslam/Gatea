# Gatea

Module 1 — Foundation for the Gatea educational platform.

## Stack

- React 19 + TypeScript
- TanStack Start + TanStack Router
- TanStack Query foundation
- Tailwind CSS v4
- Supabase Auth client foundation
- Framer Motion
- Sonner
- Lucide
- Zod dependency reserved for form validation modules

## Local setup

1. Install Node.js 22.12+.
2. Copy `.env.example` to `.env.local`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `npm install`.
5. Run `npm run dev`.

No service-role or secret Supabase key belongs in the frontend.

## Module boundary

This branch intentionally stops at Module 1. Database schema, RLS policies, storage policies, complete authentication forms, student features, and admin features are not implemented yet.
