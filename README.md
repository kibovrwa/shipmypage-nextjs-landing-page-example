# ShipMyPage Next.js Landing Page Example

This is a sanitized public example of the kind of source package a ShipMyPage landing page export can resemble.

It is intentionally small:

- One editable landing page
- Next.js App Router
- TypeScript
- Plain CSS
- SEO metadata
- Sitemap and robots files
- JSON-LD structured data

This repository does not contain ShipMyPage product source code, payment logic, publishing infrastructure, private templates, internal prompts, API keys, or customer data.

## Demo Content

The page uses a fictional product named **Northstar CRM** so the example can be shared publicly without exposing real customer or ShipMyPage implementation details.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit The Page

Most content lives in:

```text
app/page.tsx
```

Global styles live in:

```text
app/globals.css
```

SEO defaults live in:

```text
app/layout.tsx
app/sitemap.ts
app/robots.ts
```

## Deploy

This example can be deployed to Vercel or any platform that supports a standard Next.js app.

```bash
npm run build
npm run start
```

## What ShipMyPage Adds

ShipMyPage helps founders and small teams create, publish, manage, and export focused landing pages from a product brief. This repository is a public, simplified source-code example for SEO and buyer evaluation.

## Related Tools

- ShipMyPage: https://shipmypage.com
- ShipMyMark: https://shipmymark.com
