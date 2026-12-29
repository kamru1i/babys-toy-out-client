# Baby's Toy Out — Curated LEGO Marketplace

Full-stack **React 19 + Vite 8 + Express 5 + MongoDB Atlas + Firebase Auth** e-commerce marketplace featuring WebP-optimized assets, dark/light theming, server-side pagination & filtering, JWT-authenticated CRUD, customer reviews, wishlist, cart, and demo checkout with order history.

![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5.8-5A0EF8)
![Firebase](https://img.shields.io/badge/Firebase-Hosting_%26_Auth-FFCA28?logo=firebase&logoColor=black)
![Deploy](https://img.shields.io/github/actions/workflow/status/kamru1i/babys-toy-out-client/firebase-hosting-merge.yml?branch=main&label=Deploy)

- **Live Site**: https://babys-toy-out.web.app
- **Live API**: https://toy-marketplace-server-side-orpin.vercel.app
- **Server Repository**: https://github.com/kamru1i/babys-toy-out-server

## Architecture

```mermaid
flowchart LR
  User["Browser (React 19 + Vite 8)"] -->|"Static Assets & SPA"| Hosting["Firebase Hosting"]
  User -->|"Email / Google / Demo Login"| Auth["Firebase Auth"]
  User -->|"REST API + Bearer ID Token"| API["Vercel Serverless (Express 5)"]
  API -->|"JWKS Verify via jose"| Auth
  API -->|"Zod v4 + Rate Limit + Helmet"| DB[("MongoDB Atlas (Cluster0)")]
```

## Key Features

- **1-Click Recruiter Demo Login**: Instantly explore protected seller routes, reviews, and checkout with preloaded listings (`demo@babystoyout.com`).
- **Advanced Catalog (`/allToys`)**: Debounced search (350ms), category pills, price range filters, multi-sort (Price, Rating, Newest), Grid/Table toggle, and server-side pagination.
- **Public Product Details & Reviews (`/toy/:id`)**: Stock badges, quantity selector, wishlist/cart actions, and interactive 5-star review CRUD with live rating recalculation.
- **Shopping Cart, Wishlist & Demo Checkout (`/cart`, `/wishlist`, `/orders`)**: `localStorage`-persisted cart & wishlist, server-verified subtotal/shipping/tax computation, atomic inventory decrement, and authenticated order history.
- **Seller Management (`/addToys`, `/myToys`)**: JWT-authenticated CRUD with strict ownership checks and inline modal editing.
- **Performance & UX**: WebP-optimized media (**93%+ asset size reduction**, from 28.7 MB to 1.8 MB), lazy-loaded routes (`React.lazy` + `Suspense`), Rolldown vendor chunking, skeleton loaders, and persistent Dark/Light mode (`mytheme` / `mytheme-dark`).

## Local Setup

```bash
npm install
cp .env.example .env.local
# Fill in your Firebase web config values and VITE_API_BASE_URL
npm run dev
```

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run lint` — ESLint 10 strict check (`--max-warnings 0`)
- `npm run build` — Production build with Rolldown vendor splitting
- `npm run preview` — Preview production bundle locally

## CI/CD

Pushes to `main` automatically run `npm ci`, `npm run lint`, and `npm run build`, then deploy to Firebase Hosting via GitHub Actions. Pull requests automatically build and deploy preview channels.
