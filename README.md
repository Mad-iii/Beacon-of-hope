# Beacon of Hope

> Website for a therapy and early-intervention centre for children with special needs.

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=nextdotjs&logoColor=white) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## Pages

```mermaid
flowchart TD
    H[Home] --> A[About]
    H --> S[Services] --> S1[Speech, physio, occupational,<br/>behavioural, special education, parent training]
    H --> U[Understanding<br/>guides for parents]
    H --> T[Our team]
    H --> R[Testimonials]
    H --> B[Book a call]
    B --> W[WhatsApp message]
```

Booking a call prepares a WhatsApp message to the centre, so no database is needed.

## Tech stack

Next.js, React, TypeScript, Tailwind CSS

## Getting started

```bash
git clone https://github.com/Mad-iii/Beacon-of-hope.git
cd Beacon-of-hope
npm install
npm run dev        # http://localhost:3000
```

| What to change | Where |
| --- | --- |
| Name, phone, email, address, hours, services | `src/lib/site.ts` |
| Page text | `src/lib/content.ts` |
| Site address for search engines | `NEXT_PUBLIC_SITE_URL` environment variable |

## Status

The email and street address in `src/lib/site.ts` are still placeholders.

## License

MIT. See [LICENSE](LICENSE).
