# ICA Corp Corporate Website

Enterprise corporate web application for **ICA Corp**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Three.js / React Three Fiber.

## Architecture Overview

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript 5.8
- **3D & Motion**: Three.js, `@react-three/fiber`, custom GLSL Fresnel atmosphere & globe shaders, Framer Motion (with `prefers-reduced-motion` support)
- **Content & Governance Layer**: [src/data/cms.ts](src/data/cms.ts) separates verified content from `pending_verification` items (client logos, D-U-N-S number, Google Cloud partnership designation, and proposed mission/vision statements) so no unverified corporate claim is published prematurely.
- **API Endpoints**:
  - `POST /api/contact` — Business enquiry validation, honeypot spam protection, IP sliding-window rate limiting, and optional webhook forwarding (`CORP_ENQUIRY_WEBHOOK_URL`).
  - `GET /api/health` — Service health check.
- **Security Headers**: Configured in [next.config.mjs](next.config.mjs) (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `poweredByHeader: false`).

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_ENV` | Set to `staging` to disallow search engine indexing via `robots.ts` and metadata |
| `CORP_ENQUIRY_WEBHOOK_URL` | Optional server-side destination webhook for `/api/contact` submissions |
| `CORP_ENQUIRY_WEBHOOK_TOKEN` | Optional Bearer token sent to `CORP_ENQUIRY_WEBHOOK_URL` |

## Pending Stakeholder Verification (CMS Registry)

Before final production sign-off, confirm and update the following entries in [src/data/cms.ts](src/data/cms.ts):

- Approved client organizations (`CLIENT_PORTFOLIO_REGISTRY`: set `status: 'verified'` and `authorizedForPublicDisplay: true` only after authorization)
- Official D-U-N-S registration details (`CREDENTIALS_REGISTRY`)
- Verified Google & Google Cloud relationship designation (`CREDENTIALS_REGISTRY`)
- Official corporate contact mailbox / webhook destination (`CORP_ENQUIRY_WEBHOOK_URL`)
- Mission, vision, and legal policy review (`/privacy`, `/terms`)
