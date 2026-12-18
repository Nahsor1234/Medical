# M/s Gayatri Medical Store — website

Single-page React + Vite + Tailwind site for M/s Gayatri Medical Store (24×7 pharmacy), Verma
Diagnostic Centre and M/s Radhika Homeo Pharmacy, Kalchini, Alipurduar.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint     # tsc --noEmit
```

## Where to edit content

All text content lives in `src/data/storeData.ts`: branches, doctors and their visiting days,
helpline numbers and diagnostic services. Doctor counts, the "available today" badges and the
phone numbers shown on the page are derived from that file, so edit it there only.

## Notes

- Images are in `public/images/` (WebP for the large photos).
- The `@google/genai`, `express` and `dotenv` dependencies and `.env.example` are kept for the
  Google AI Studio project this site was created from.
