# ChessCast

> Every game deserves a stage.

The complete website for ChessCast — AI-hosted live chess entertainment. It includes a product-led homepage with a real game playing in the hero, the working **Arena**, the Chess Royale and Chess Court modes, pricing with a checkout flow, a partners/API page and an investors page. The interface is in English and prices are in USD.

## Screenshots

| Home — a real game plays in the hero | Arena — Fog of War in play |
| --- | --- |
| ![Home](docs/screenshots/01-home.jpg) | ![Arena](docs/screenshots/05-arena.jpg) |
| **The hosts** | **Chaos Cards** |
| ![Hosts](docs/screenshots/02-hosts.jpg) | ![Chaos Cards](docs/screenshots/03-chaos-cards.jpg) |
| **Chess Court** | **Pricing** |
| ![Court](docs/screenshots/06-court.jpg) | ![Pricing](docs/screenshots/07-pricing.jpg) |

More in [`docs/screenshots/`](docs/screenshots), including the phone layouts.

## Design — “On Air”

A broadcast look built for speed and legibility:

- **Ink stage, ivory type, one volt accent.** The only other hues are the three host colours and the six Chaos Card colours, and they always mean something.
- **Type:** Bricolage Grotesque (display, slightly condensed), Geist (text), Geist Mono (labels, clocks, notation). All self-hosted.
- **A crisp 2D board** with an original piece set drawn for this project. Pieces keep stable ids, so every move is a GPU-friendly CSS transform — no canvas, no WebGL, no loading screen.
- **Accessible by default:** native `<dialog>` modals (focus trap, Esc, inert background), native `<details>` FAQs, visible focus rings, a skip link, labelled controls, keyboard-playable board, `prefers-reduced-motion` respected everywhere, auto-playing demos can be paused.
- **Responsive:** one layout system from 360px phones to wide desktops; the Arena re-flows from three columns to a board with tabbed panels.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero with a live, engine-played game called by the hosts (try three Chaos Cards for free), host ticker, how the show works, the three hosts with sample lines and voices, the Chaos Card deck, modes, memberships, FAQ. |
| `/live` | **Arena**: two bots play real chess (minimax engine), three AI hosts comment with distinct personalities (optional speech), six Chaos Cards that really change the game, hype meter, evaluation bar, chat, tips for roasts, automatic highlight clips, and **Play the bot** mode (`/live?mode=play`). |
| `/royale` | Chess Royale: season countdown, reserve a seat, a 100-player knockout simulation. |
| `/court` | Chess Court: case files, prosecution and defence, the exhibit position, jury voting with a one-time coin reward per case. |
| `/pricing` | Memberships (monthly / yearly), Chaos Coin packs, per-card prices, FAQ. |
| `/partners` | Sponsorship, licence / API (code sample, live webhook stream), contact form. |
| `/investors` | Seed round card, thesis, market, five revenue streams, roadmap, use of funds, team, pitch-deck request form. |
| `/login`, `/checkout/success`, `/terms`, `/privacy` | Magic-link sign-in, payment confirmation, legal. |

Everywhere: ⌘K command menu, wallet drawer (balance, top-up, clips, orders, display name), checkout dialog, toasts.

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css`) · **Motion** (toasts only) · **Lucide** icons
- **Zustand** (wallet, UI state) · **chess.js** (rules)
- **Stripe Checkout** (payments, USD) · **Supabase** (optional accounts and server wallet) · **Claude API** (optional live AI commentary) · **Resend** (optional form email)

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. No environment variables are needed: checkout falls back to **demo mode** and commentary uses the built-in, personality-driven lines.

Production build:

```bash
npm run build && npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required? | Used for |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | To take real payments | Creates Stripe Checkout sessions (USD). Empty = demo mode. |
| `STRIPE_WEBHOOK_SECRET` | When the webhook is enabled | Verifies `POST /api/stripe/webhook`. |
| `NEXT_PUBLIC_SITE_URL` | When deployed | Base URL Stripe redirects back to. |
| `ANTHROPIC_API_KEY` | Optional | Live AI commentary in the Arena (`/api/commentary`). |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL` | Optional | Sends contact / waitlist emails. Empty = log only. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Optional | Sign-in and a server-side wallet. Empty = wallet stays in the browser. |
| `SUPABASE_SECRET_KEY` | With Supabase | Server only. Lets the Stripe webhook credit coins. |

## Deploy (Cloudflare Workers + Supabase)

The app deploys to Cloudflare Workers through `@opennextjs/cloudflare` (`npm run preview`, `npm run deploy`). The database schema is in `supabase/migrations/`. Step-by-step setup: [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Before going live

- **Payments**: add your Stripe keys and point a webhook at `/api/stripe/webhook`.
- **Accounts & database**: with Supabase configured, signed-in purchases are credited server-side by the Stripe webhook. Chaos Cards and tips are charged server-side (`/api/wallet/spend`, priced from the catalog), Court jury rewards are paid once per case (`/api/wallet/court-vote`), and every movement is logged in `coin_ledger`.
- **Content to confirm**: market figures (labelled as estimates), team details, round size, contact emails in `src/lib/site.ts`, prices in `src/lib/catalog.ts`.

## Structure

```
src/
  app/                 # routes + API (checkout, webhook, commentary, contact, waitlist, wallet)
    globals.css        # design tokens, board, dialogs
  components/
    chess/             # Board, FenBoard, the piece set
    arena/             # live game hook + Arena UI (panels, Chaos Cards, chat, tips)
    home/              # homepage sections
    layout/            # header, footer, wallet drawer, checkout, command menu
    pricing/ royale/ court/ partners/
    ui/                # buttons, modal, toasts, FAQ, form fields, host avatar, Chaos Card…
  hooks/               # hydration + media-query helpers
  lib/
    catalog.ts         # single source of truth for prices, plans, Chaos Cards
    hosts.ts           # the three AI hosts + commentary generator
    chess/             # bot engine, piece tracking, Chaos effects
    store.ts           # wallet & UI (Zustand)
    account.ts         # signed-in account + server wallet sync
    supabase/          # browser, server and admin clients
```

Every revenue stream is virtual entertainment — coins can't be exchanged for money and are never used to bet on the outcome of a game.
