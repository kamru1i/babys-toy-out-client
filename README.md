# Baby's Toy Out — Curated Collector LEGO Marketplace

> A modern, production-hardened full-stack e-commerce marketplace where collectors and families can discover curated LEGO sets, filter across categories and price ranges, save favorites, read and publish star reviews, manage seller inventory, and complete a server-verified demo checkout.

![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5.8-5A0EF8)
![Firebase](https://img.shields.io/badge/Firebase-Hosting_%26_Auth-FFCA28?logo=firebase&logoColor=black)
![Deploy](https://img.shields.io/github/actions/workflow/status/kamru1i/babys-toy-out-client/firebase-hosting-merge.yml?branch=main&label=Deploy)

### Quick Links

| Resource | URL |
| :--- | :--- |
| **Live Web App** | https://babys-toy-out.web.app |
| **Live Backend API** | https://toy-marketplace-server-side-orpin.vercel.app |
| **API Health Check** | https://toy-marketplace-server-side-orpin.vercel.app/health |
| **Backend Repository** | https://github.com/kamru1i/babys-toy-out-server |

---

## Project Overview

**Baby's Toy Out** solves the end-to-end needs of a niche collector toy marketplace with a fast, responsive storefront and a secure seller workspace:

- **For Buyers**: Browse authentic **LEGO City**, **LEGO Star War**, **LEGO Architecture**, and **LEGO Car** sets with real-time search, multi-facet filtering, sorting, wishlist, persistent shopping cart, customer reviews, and order tracking.
- **For Sellers**: Sign in securely via Firebase Auth (Email/Password, Google, or 1-click Demo Account) to publish new listings, edit pricing/stock/descriptions inline, and delete owned items with server-side JWT ownership enforcement.
- **For Hiring Teams & Clients**: Clean React 19 architecture, measurable WebP and Rolldown bundle optimizations, strict ESLint 10 CI gating, automated Firebase Hosting deployments, and a zero-setup 1-click recruiter demo experience.

---

## Try It in 10 Seconds (Recruiter & Client Walkthrough)

No account signup required — click **"Try Demo Account"** on `/login` (`demo@babystoyout.com` / `Demo Collector`) to test every protected feature immediately:

1. **Explore the Storefront (`/`)** — Switch between Light and Dark themes in the sticky navbar, browse the full-viewport hero banner, and switch across all 4 LEGO category tabs.
2. **Search & Filter (`/allToys`)** — Test 350ms debounced search (e.g. `Ferrari`), category pills, Min/Max price range, sorting (`Price: Low to High`, `Highest Rated`, `Newest`), pagination, and **Grid / Table** view toggle.
3. **Inspect & Review (`/toy/:id`)** — Open any LEGO set publicly while logged out, then sign in with 1 click to post, update, or delete a 5-star customer review (live rating recalculates on the server).
4. **Shop & Demo Checkout (`/wishlist` → `/cart` → `/orders`)** — Heart items to save in Wishlist, add sets to Cart, submit the Demo Checkout form (subtotal, free shipping over `$200`, `8%` tax, and atomic stock decrements are verified server-side), and view your saved order in **Order History**.
5. **Manage Seller Inventory (`/myToys` & `/addToys`)** — Inspect the 4 preloaded `Demo Collector` listings, sort by numeric price, edit pricing/quantity/description in a modal, or add a new LEGO listing.

---

## Live UI Preview

| Full-Viewport Hero Banner | Shop by Category (Lego City) |
| :---: | :---: |
| ![Baby's Toy Out Hero Banner](./docs/screenshots/hero-banner.png) | ![Baby's Toy Out Category Shop](./docs/screenshots/category-shop.png) |

---

## System Architecture

```mermaid
flowchart LR
  User["Browser (React 19 + Vite 8)"] -->|"Static Assets & SPA"| Hosting["Firebase Hosting"]
  User -->|"Email / Google / Demo Login"| Auth["Firebase Auth"]
  User -->|"REST API + Bearer ID Token"| API["Vercel Serverless (Express 5)"]
  API -->|"JWKS Verify via jose"| Auth
  API -->|"Zod v4 + Rate Limit + Helmet"| DB[("MongoDB Atlas (Cluster0)")]
```

- **Frontend Hosting**: Firebase Hosting serves the SPA with strict cache headers (`no-cache` on HTML, `immutable` 1-year caching on Vite content-hashed `/assets/**`).
- **Authentication Flow**: Firebase Auth issues RS256 ID Tokens on the client; `authFetch` attaches `Authorization: Bearer <token>` to every protected request, and the Express 5 server cryptographically verifies tokens against Google's public JWKS endpoint.
- **Asset Reliability**: All 16 product images are mapped through a Vite content-hashed resolver (`src/config/toyImages.js`) with an automatic fallback handler so stale browser caches can never break product thumbnails.

---

## Engineering Highlights & Measurable Benchmarks

| Metric | Before Upgrade | After Upgrade | Impact |
| :--- | :---: | :---: | :--- |
| **`src/assets` Media Weight** | `28.72 MB` (PNG/JPG) | **`1.82 MB` (WebP)** | **-93.7% lighter media** |
| **Main Entry JS Chunk** | `623.41 kB` (monolithic) | **`18.74 kB` (`6.29 kB` gzip)** | **-97% initial entry chunk** |
| **Largest Vendor Chunk** | Single bundle (`>500 kB` warn) | Split (`react-vendor`, `ui-vendor`, `firebase`) | **0 chunk warnings** |
| **Production Build Time** | ~`1.62s` | **`~0.82s` (Vite 8 + Rolldown)** | **2× faster builds** |
| **Security Audit (`npm audit`)** | `35` vulnerabilities | **`0` vulnerabilities** | Clean dependency tree |
| **Linting (`eslint --max-warnings 0`)** | Legacy ESLint 8 errors | **`0` errors, `0` warnings** | Enforced in CI on every push |

---

## Core Features

### Buyer Experience
- **Category Showcase & Quick Actions**: 4-column responsive category tabs on Home with Wishlist heart toggle, Add to Cart toast feedback, and direct product links.
- **Advanced Catalog (`/allToys`)**: Server-side pagination (`8` per page), 350ms debounced search, category pills, Min/Max price filtering, multi-sort options, `Reset Filters`, and Grid/Table layout switch.
- **Public Product Details & Reviews (`/toy/:id`)**: Accessible without login; displays stock status badges, quantity selector, seller info, and authenticated 5-star review CRUD with instant rating recalculation.
- **Persistent Cart, Wishlist & Order History**: `localStorage`-backed Cart and Wishlist (`ShopProvider`) synced with an authenticated server-verified checkout flow (`POST /orders`) and order history view (`/orders`).

### Seller Management
- **Add Toy (`/addToys`)**: React Hook Form validation supporting both `https://` URLs and local `/images/...` paths; `sellerEmail` is enforced server-side from the verified JWT.
- **My Toys (`/myToys`)**: Scoped strictly to the signed-in seller, with numeric price sorting, inline modal editing (`PUT /updateToy/:id`), and confirmation-guarded deletion (`DELETE /deleteToy/:id`).

### Performance, UX & Reliability
- **Dark / Light Theme**: Custom DaisyUI v5 themes (`mytheme` and `mytheme-dark`) with a pre-paint script in `index.html` to eliminate flash-of-wrong-theme on reload.
- **Skeleton Loaders & Lazy Routing**: Route-level code splitting via `React.lazy` + `Suspense` paired with tailored card, table, and detail skeleton placeholders.
- **Local Hero & Lazy Media**: External banner image replaced with local optimized `banner-hero.webp`; gallery and showcase images use `loading="lazy"`.

---

## Routes Map

| Route | Access | Description |
| :--- | :---: | :--- |
| `/` | Public | Full-viewport hero banner, Hot Gallery, Shop by Category tabs, New Arrivals, Instagram stats |
| `/allToys` | Public | Advanced search, filters, sorting, Grid/Table view, and pagination |
| `/toy/:id` | Public | Product details, stock status, Cart/Wishlist actions, and customer reviews (login to post) |
| `/cart` | Public (Checkout requires Auth) | Quantity management, order summary, and Demo Checkout form |
| `/wishlist` | Public | Saved favorite toys with quick Move to Cart or Remove actions |
| `/blogs` | Public | Technical Q&A accordion covering tokens, SQL/NoSQL, Express/NestJS, and MongoDB aggregation |
| `/login` | Public | 1-click **Try Demo Account**, Email/Password login, and Google Sign-In |
| `/register` | Public | Account creation with display name, photo URL, and Google Sign-In |
| `/orders` | Protected | Authenticated order history with status badges and cost breakdown |
| `/myToys` | Protected | Seller's own listings with sorting, edit modal, and delete action |
| `/addToys` | Protected | Create a new LEGO listing tied to the verified seller account |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Build** | React 19.3, Vite 8.4 (Rolldown), React Router 7.18 |
| **Styling & UI** | Tailwind CSS 4.3, DaisyUI 5.8, React Icons, React Tabs, AOS, SweetAlert2 |
| **Forms & Auth** | React Hook Form 7.94, Firebase SDK 13.5 (Email/Password, Google, Demo Auth) |
| **Quality & CI/CD** | ESLint 10 (`--max-warnings 0`), GitHub Actions, Firebase Hosting |

---

## Project Structure

```text
babys-toy-out-client/
├── .github/workflows/
│   ├── firebase-hosting-merge.yml         # Lint, build & auto-deploy main to live
│   └── firebase-hosting-pull-request.yml  # Lint, build & deploy PR preview channels
├── docs/screenshots/
│   ├── hero-banner.png
│   └── category-shop.png
├── public/images/toys/                    # 16 optimized WebP product images (fallback path)
├── src/
│   ├── assets/                            # Optimized WebP media (banner, gallery, new-arrival, follow-us, login)
│   ├── components/
│   │   ├── Skeletons.jsx                  # Card, table, detail & page skeleton loaders
│   │   └── StarRating.jsx                 # Accessible star rating display
│   ├── config/
│   │   ├── api.js                         # API base URL, price helpers & JWT authFetch
│   │   └── toyImages.js                   # Content-hashed Vite WebP resolver + fallback handler
│   ├── firebase/firebase.config.js        # Firebase app initialization from env vars
│   ├── hooks/useTitle.jsx                 # Dynamic document title hook
│   ├── Layout/Main.jsx                    # Sticky NavBar + Outlet + Footer shell
│   ├── Pages/
│   │   ├── AddToy/AddToy.jsx
│   │   ├── AllToys/{AllToys,AllToysCard}.jsx
│   │   ├── Blogs/Blogs.jsx
│   │   ├── Cart/Cart.jsx
│   │   ├── Error/Error.jsx
│   │   ├── FollowUs/FollowUs.jsx
│   │   ├── Home/{Banner,Category,Gallery,Home}/
│   │   ├── Login/{Login,Register}/
│   │   ├── MyToys/MyToys.jsx
│   │   ├── NewArrival/NewArrival.jsx
│   │   ├── Orders/Orders.jsx
│   │   ├── Shared/{Footer,NavBar,ViewDetails}/
│   │   └── Wishlist/Wishlist.jsx
│   ├── Providers/
│   │   ├── AuthContext.js / AuthProvider.jsx
│   │   └── ShopContext.js / ShopProvider.jsx
│   ├── Routers/
│   │   ├── lazyPages.jsx                  # Clean React.lazy route exports
│   │   ├── PrivateRoute.jsx               # Auth route guard with redirect state
│   │   └── Router.jsx
│   ├── index.css                          # Tailwind v4 + DaisyUI v5 light/dark themes
│   └── main.jsx
├── .env.example
├── firebase.json                          # SPA rewrites + strict cache-control headers
├── eslint.config.js                       # ESLint 10 flat config
├── index.html                             # Pre-paint theme script + metadata
└── vite.config.js                         # Rolldown manualChunks vendor splitting
```

---

## Local Setup

### Prerequisites
- Node.js `22+` (recommended `24.x`)
- A Firebase project with **Authentication** (Email/Password and Google providers) enabled

### Installation

```bash
git clone https://github.com/kamru1i/babys-toy-out-client.git
cd babys-toy-out-client
npm install
cp .env.example .env.local
```

### Environment Variables (`.env.local`)

| Variable | Required | Description |
| :--- | :---: | :--- |
| `VITE_apiKey` | Yes | Firebase Web API key |
| `VITE_authDomain` | Yes | Firebase Auth domain (`<project>.firebaseapp.com`) |
| `VITE_projectId` | Yes | Firebase Project ID |
| `VITE_storageBucket` | Yes | Firebase Storage bucket |
| `VITE_messagingSenderId` | Yes | Firebase Messaging Sender ID |
| `VITE_appId` | Yes | Firebase Web App ID |
| `VITE_API_BASE_URL` | Optional | Backend API origin (defaults to the live Vercel API URL) |

```bash
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server |
| `npm run lint` | Run ESLint 10 strict check (`--max-warnings 0`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## CI/CD & Caching Strategy

- **Push to `main`**: GitHub Actions runs `npm ci` → `npm run lint` → `npm run build` (injecting repository secrets) → deploys live to Firebase Hosting via a least-privilege service account.
- **Pull Requests**: Automatically build, lint, and publish isolated Firebase preview channels.
- **Cache Headers (`firebase.json`)**:
  - `/index.html` & `**/*.html`: `no-cache, no-store, must-revalidate` (always serves fresh asset hashes)
  - `/assets/**`: `public, max-age=31536000, immutable` (instant repeat loads)
  - `/images/**`: `public, max-age=86400`

---

## Author

**Kamrul Islam** — Full-Stack Web Developer  
- Portfolio: https://kamrulislam.me  
- GitHub: https://github.com/kamru1i
