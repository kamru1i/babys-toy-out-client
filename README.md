<div align="center">

# Baby's Toy Out

**A full-stack curated LEGO marketplace where collectors and families browse sets, filter by theme and price, publish 5-star reviews, manage seller inventory, and complete a server-verified demo checkout.**

<p>
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19.3.1" />
  <img src="https://img.shields.io/badge/Vite-8.4.6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8.4.6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3.5" />
  <img src="https://img.shields.io/badge/DaisyUI-5.8.3-5A0EF8?style=flat-square" alt="DaisyUI 5.8.3" />
  <img src="https://img.shields.io/badge/Firebase-13.5.1-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase 13.5.1" />
  <img src="https://img.shields.io/badge/Hosting-Firebase_Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase Hosting" />
  <img src="https://img.shields.io/badge/npm_audit-0_vulnerabilities-22C55E?style=flat-square" alt="npm audit 0 vulnerabilities" />
  <img src="https://img.shields.io/github/actions/workflow/status/kamru1i/babys-toy-out-client/firebase-hosting-merge.yml?branch=main&style=flat-square&label=Deploy" alt="Firebase Hosting Deploy Status" />
</p>

<p>
  <a href="https://babys-toy-out.web.app"><strong>Live App</strong></a>
  &nbsp;·&nbsp;
  <a href="https://toy-marketplace-server-side-orpin.vercel.app"><strong>Live REST API</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/kamru1i/babys-toy-out-server"><strong>Backend Repository</strong></a>
</p>

</div>

---

![Baby's Toy Out desktop preview](./docs/preview.png)

> **30-Second Reviewer Quick Tour**
>
> 1. **Storefront (`/`)** — Toggle Light/Dark mode in the sticky navbar, view the full-viewport hero banner (`calc(100svh - 74px)`), and switch across all 4 **Shop by Category** tabs (`Lego City`, `Lego Star War`, `Lego Architecture`, `Lego Car`).
> 2. **Catalog & Filtering (`/allToys`)** — Try 350ms debounced search (e.g., `Ferrari`), category pills, Min/Max price bounds, sort (`Price: Low to High`, `Highest Rated`, `Newest`), pagination, and **Grid / Table** view toggle.
> 3. **1-Click Demo Login (`/login`)** — Click **"Try Demo Account"** (`demo@babystoyout.com` / `Demo Collector`) — no signup required!
> 4. **Reviews & Checkout (`/toy/:id` → `/wishlist` → `/cart` → `/orders`)** — Open any toy publicly while logged out, then sign in to post/update/delete a 5-star review, move items from Wishlist to Cart, place a server-verified **Demo Order**, and inspect it in **Order History**.
> 5. **Seller CRUD (`/myToys` & `/addToys`)** — View the 4 preloaded `Demo Collector` sets, sort numerically by price, edit items inline in a modal, or add a new LEGO listing.

## Table of Contents

- [Overview & System Architecture](#overview--system-architecture)
- [Key Features](#key-features)
- [Application Routes](#application-routes)
- [Performance & Security Highlights](#performance--security-highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development Setup](#local-development-setup)
- [CI/CD & Deployment](#cicd--deployment)
- [Author](#author)

---

## Overview & System Architecture

**Baby's Toy Out** demonstrates production full-stack frontend engineering: upgrading a legacy React/Vite/Tailwind/Firebase app to modern releases (`React 19`, `Vite 8`, `Tailwind v4`, `DaisyUI v5`, `React Router v7`, `Firebase v13`, `ESLint 10`), shrinking asset weight by **93.7%**, splitting bundles with Rolldown, and integrating tightly with a JWT-verified Express 5 + MongoDB Atlas API.

```mermaid
flowchart LR
  User["Browser Client (React 19 + Vite 8)"] -->|"Static Assets & SPA"| Hosting["Firebase Hosting"]
  User -->|"Email / Google / Demo Auth"| Auth["Firebase Auth"]
  User -->|"REST API + Bearer ID Token"| API["Vercel Serverless (Express 5)"]
  API -->|"JWKS Verify via jose"| Auth
  API -->|"Zod v4 + Rate Limit + Helmet"| DB[("MongoDB Atlas")]
  GHA["GitHub Actions CI/CD"] -->|"Lint, Build & Deploy"| Hosting
  GHA -->|"Test & Trigger Deploy"| API
```

---

## Key Features

| Area | Capabilities | Engineering Highlights |
| :--- | :--- | :--- |
| **Storefront & Theming** | Full-viewport hero banner, Hot Gallery, 4-tab Category Shop, New Arrivals, Instagram stats | Local WebP `banner-hero.webp`, pre-paint `data-theme` script in `index.html`, DaisyUI v5 `mytheme` / `mytheme-dark` |
| **Catalog Discovery** | Server-side pagination (`8`/page), debounced search (`350ms`), category pills, Min/Max price, sort, Grid/Table toggle | `AbortController` request cancellation, clean `react-hooks/set-state-in-effect` compliance, reset filters |
| **Product Details & Reviews** | Public toy details, stock status badge, quantity selector, Cart/Wishlist buttons, 5-star review CRUD | Live server-recalculated `rating` & `reviewCount`, owner-only review deletion |
| **Cart, Wishlist & Orders** | `localStorage`-persisted cart & wishlist, live shipping/tax summary, Demo Checkout, order history | `ShopProvider` React Context with memoized totals; server-authoritative pricing & stock decrement on `POST /orders` |
| **Seller Workspace** | Create listings, view owned toys, numeric price sort, modal editing, confirmation-guarded deletion | React Hook Form validation (`https://` or `/images/...`), JWT `authFetch`, strict ownership enforcement |
| **Authentication** | Email/Password, Google Sign-In, **1-click Demo Login** | `AuthProvider` with automatic demo account provisioning (`Demo Collector`) & return-route redirect state |

---

## Application Routes

| Route | Layout | Access | Description |
| :--- | :---: | :---: | :--- |
| `/` | `Main` | Public | Hero banner, Hot Gallery, Shop by Category tabs, New Arrivals, Instagram stats |
| `/allToys` | `Main` | Public | Paginated catalog with search, category pills, price filters, sort, Grid/Table toggle |
| `/toy/:id` | `Main` | Public | Toy details loaded via route `loader`, Cart/Wishlist actions, and customer reviews (auth required to post) |
| `/cart` | `Main` | Public *(checkout requires Auth)* | Cart item controls, cost breakdown (`Free` shipping at `$200+`, `8%` tax), Demo Checkout form |
| `/wishlist` | `Main` | Public | Saved favorite sets with Move to Cart and Remove actions |
| `/blogs` | `Main` | Public | Technical Q&A accordion (tokens, SQL vs NoSQL, Express vs NestJS, MongoDB aggregation) |
| `/login` | `Main` | Public | 1-click **Try Demo Account**, Email/Password form, and Google Sign-In |
| `/register` | `Main` | Public | New user registration with display name, photo URL, and Google Sign-In |
| `/orders` | `Main` | Protected (`PrivateRoute`) | Authenticated order history with status badges and itemized receipts |
| `/myToys` | `Main` | Protected (`PrivateRoute`) | Current seller's listings with numeric sort, edit modal, and delete button |
| `/addToys` | `Main` | Protected (`PrivateRoute`) | Add a new LEGO listing tied to the verified seller email |
| `*` / error | `Main` | Public | Custom 404 / error boundary (`Error.jsx`) with Back to Home link |

---

## Performance & Security Highlights

- **Verified Production Build (`vite build` — `816ms`)**:
  - `index.js`: **`18.74 kB`** (`6.29 kB` gzip) — down from `623.41 kB` monolithic entry bundle (**-97%**)
  - Vendor chunks via Rolldown `manualChunks`: `react-vendor` (`308.47 kB` / `97.60 kB` gzip), `ui-vendor` (`157.84 kB` / `49.12 kB` gzip), `firebase` (`115.95 kB` / `34.18 kB` gzip) — **zero `>500 kB` chunk warnings**
  - Route-level code splitting via `src/Routers/lazyPages.jsx` + `<Suspense fallback={<PageSkeleton />}>`
- **Asset Optimization & Reliability**:
  - `src/assets` shrunk from **`28.72 MB` → `1.82 MB`** (**-93.7%**) in WebP format (`banner-hero.webp` `59.9 KB`).
  - All 16 product images resolve through content-hashed Vite imports in `src/config/toyImages.js` with `handleToyImageError` fallback — preventing broken images from stale SPA rewrite caches.
  - Gallery, New Arrival, Follow Us, and card images use `loading="lazy"`.
- **Security & Code Quality**:
  - **`npm audit`**: **`0 vulnerabilities`**
  - **ESLint 10 (`npm run lint`)**: **`0 errors, 0 warnings`** (`--max-warnings 0`, enforced in CI before build)
  - **`authFetch`**: Attaches fresh Firebase ID Tokens (`Authorization: Bearer <token>`) to all protected API calls.
  - **`PrivateRoute`**: Guards `/orders`, `/myToys`, and `/addToys` with loading spinner, SweetAlert notice, and redirect state.
  - **Input / URL Validation**: `AddToy` and `toyImages.js` only accept `https://`, `http://`, or `/images/...` image paths.

---

## Tech Stack

| Layer | Packages / Tools |
| :--- | :--- |
| **Core & Routing** | React `19.3.1`, React DOM `19.3.1`, React Router DOM `7.18.8` |
| **Build & Tooling** | Vite `8.4.6` (Rolldown), `@vitejs/plugin-react` `6.4.0`, ESLint `10.17.0` |
| **Styling & UI** | Tailwind CSS `4.3.5` (`@tailwindcss/vite`), DaisyUI `5.8.3`, React Icons `5.7.0`, React Tabs `6.1.3`, React Spinners `0.20.0`, AOS `2.3.4`, SweetAlert2 `11.27.0` |
| **Forms & Auth** | React Hook Form `7.94.0`, Firebase SDK `13.5.1` |
| **Hosting & CI/CD** | Firebase Hosting, GitHub Actions |

---

## Project Structure

```text
babys-toy-out-client/
├── .github/workflows/
│   ├── firebase-hosting-merge.yml         # Lint, build & auto-deploy main to live
│   └── firebase-hosting-pull-request.yml  # Lint, build & deploy PR preview channels
├── docs/
│   └── preview.png                        # 1280×900 desktop preview screenshot
├── public/images/toys/                    # 16 optimized WebP product images
├── src/
│   ├── assets/                            # WebP media (banner-hero, gallery, new-arrival, follow-us, login, error-404, toy-logo.svg)
│   ├── components/
│   │   ├── Skeletons.jsx                  # Card, table, detail & page skeleton loaders
│   │   └── StarRating.jsx                 # Accessible star rating renderer
│   ├── config/
│   │   ├── api.js                         # API_BASE_URL, price helpers & JWT authFetch
│   │   └── toyImages.js                   # Content-hashed Vite WebP resolver + fallback handler
│   ├── firebase/firebase.config.js        # Firebase initialization from VITE_* env vars
│   ├── hooks/useTitle.jsx                 # Dynamic document title hook
│   ├── Layout/Main.jsx                    # Sticky NavBar + Outlet + Footer wrapper
│   ├── Pages/
│   │   ├── AddToy/AddToy.jsx              # Create listing form (JWT protected)
│   │   ├── AllToys/{AllToys,AllToysCard}.jsx
│   │   ├── Blogs/Blogs.jsx
│   │   ├── Cart/Cart.jsx                  # Cart + server-verified Demo Checkout
│   │   ├── Error/Error.jsx
│   │   ├── FollowUs/FollowUs.jsx
│   │   ├── Home/{Banner,Category,Gallery,Home}/
│   │   ├── Login/{Login,Register}/
│   │   ├── MyToys/MyToys.jsx              # Seller inventory table + edit modal (JWT protected)
│   │   ├── NewArrival/NewArrival.jsx
│   │   ├── Orders/Orders.jsx              # Order history (JWT protected)
│   │   ├── Shared/{Footer,NavBar,ViewDetails}/
│   │   └── Wishlist/Wishlist.jsx
│   ├── Providers/
│   │   ├── AuthContext.js / AuthProvider.jsx
│   │   └── ShopContext.js / ShopProvider.jsx
│   ├── Routers/
│   │   ├── lazyPages.jsx                  # React.lazy route exports
│   │   ├── PrivateRoute.jsx               # Route guard with login redirect
│   │   └── Router.jsx
│   ├── index.css                          # Tailwind v4 + DaisyUI v5 light/dark themes
│   └── main.jsx
├── .env.example                           # Environment variable template
├── eslint.config.js                       # ESLint 10 flat configuration
├── firebase.json                          # SPA rewrites + cache-control headers
├── index.html                             # Pre-paint theme script + metadata
├── package.json
└── vite.config.js                         # Rolldown manualChunks config
```

---

## Local Development Setup

### Prerequisites
- **Node.js `22+`** (recommended `24.x`)
- A **Firebase** project with Email/Password and Google Authentication enabled

### Steps

```bash
git clone https://github.com/kamru1i/babys-toy-out-client.git
cd babys-toy-out-client
npm install
cp .env.example .env.local
# Populate VITE_* values in .env.local
npm run dev
```

Verification commands:

```bash
npm run lint     # Strict ESLint 10 check (--max-warnings 0)
npm run build    # Production build into dist/
npm run preview  # Serve dist/ locally
```

### Environment Variables (`.env.local`)

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_apiKey` | Firebase Web API key | *(from Firebase Console)* |
| `VITE_authDomain` | Firebase Auth domain | `<project>.firebaseapp.com` |
| `VITE_projectId` | Firebase Project ID | `babys-toy-out` |
| `VITE_storageBucket` | Firebase Storage bucket | `<project>.appspot.com` |
| `VITE_messagingSenderId` | Firebase Messaging Sender ID | *(numeric ID)* |
| `VITE_appId` | Firebase Web App ID | `1:<sender>:web:<id>` |
| `VITE_API_BASE_URL` | Backend REST API origin | `https://toy-marketplace-server-side-orpin.vercel.app` |

---

## CI/CD & Deployment

- **Production (`firebase-hosting-merge.yml`)**: Every push to `main` runs on Node `24` (`npm ci` → `npm run lint` → `npm run build` with GitHub repository secrets) and deploys to Firebase Hosting (`live` channel, project `babys-toy-out`).
- **Pull Requests (`firebase-hosting-pull-request.yml`)**: Same lint/build pipeline deploys isolated preview channels on same-repo PRs.
- **Caching Strategy (`firebase.json`)**:
  - `/index.html` and `**/*.html`: `no-cache, no-store, must-revalidate`
  - `/assets/**`: `public, max-age=31536000, immutable`
  - `/images/**`: `public, max-age=86400`

---

## Author

**Kamrul Islam** (`@kamru1i`) — Full-Stack Web Developer  
- GitHub: https://github.com/kamru1i  
- Portfolio: https://kamrulislam.me  
- Live App: https://babys-toy-out.web.app  
- Companion Backend Repo: https://github.com/kamru1i/babys-toy-out-server
