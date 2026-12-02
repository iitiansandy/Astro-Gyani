# Astro Gyani

Personal astrology landing page for V1: explain the practice, and collect consultation requests.

## Run locally

```bash
cd Astro-Gyani/frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` when you want to override the public site URL, WhatsApp numbers, email, or social links. Prices live in `src/data/consultations.ts`. The published WhatsApp numbers are in `src/config/site.ts`.

The consultation form saves a lead through the NestJS API in `../backend`. From that folder, run `npm run db` and then `npm run dev`. The API listens on port 3001 and writes to the `consultation_requests` table.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

The consultation form validates input and stores a lead. The Kundali form is still a preview and does not store what you type.
