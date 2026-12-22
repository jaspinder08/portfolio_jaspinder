# Jaspinder Kaur Bahara: Portfolio

My personal portfolio, built with [Astro](https://astro.build) and deployed on Vercel.

**Live site:** https://portfolio-jaspinder.vercel.app

## Features

- App-style layout with Home, Projects, Expertise, Experience and Contact screens
- Interactive character that follows the cursor
- Project pages with app screenshots
- Contact forms that send email through [Resend](https://resend.com)
- Command palette, developer terminal and portfolio assistant

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Environment variables

The contact forms need these. Copy `.env.example` to `.env` for local use, and add the same names in Vercel for production. Never commit `.env`.

| Name | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO` | Address that receives messages |
| `CONTACT_FROM` | Optional sender on a domain verified in Resend |

## Project structure

```text
src/pages/index.astro       Home page with all screens
src/pages/work/[slug].astro Project pages
src/pages/api/contact.ts    Contact form endpoint (Vercel function)
src/components/             Character, intro, assistant, terminal and more
src/data/content.ts         Text, projects and experience
public/                     Images, icons and résumé
```

## Deployment

Pushing to `main` deploys to production. Other branches get a preview deployment. Build settings are in `vercel.json`.
