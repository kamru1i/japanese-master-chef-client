<div align="center">

# Japanese Master Chef — Client

**A modern full-stack Japanese culinary showcase featuring server-side chef & recipe exploration, interactive Cooking Mode with serving-size scaling, persistent Saved Cookbook PDF export, zero-flash Dark/Light mode, 1-Click Demo Reviewer access, gallery lightbox, and live dining reviews.**

[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![React Router 7](https://img.shields.io/badge/React%20Router-7.18-CA4245?style=flat-square&logo=reactrouter&logoColor=fff)](https://reactrouter.com/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![DaisyUI 5](https://img.shields.io/badge/DaisyUI-5.8-5A0EF8?style=flat-square&logo=daisyui&logoColor=fff)](https://daisyui.com/)
[![Firebase 13](https://img.shields.io/badge/Firebase-Auth%20%26%20Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=000)](https://firebase.google.com/)
[![Security Audit](https://img.shields.io/badge/npm%20audit-0%20vulnerabilities-success?style=flat-square)](./package.json)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Firebase%20Hosting-b91c1c?style=flat-square)](https://japanese-master-chef.web.app/)

**[Live App](https://japanese-master-chef.web.app/)** · **[Live REST API](https://japanese-master-chef-server.vercel.app/)** · **[Backend Repository](https://github.com/kamru1i/japanese-master-chef-server)**

</div>

---

![Japanese Master Chef — Live Preview](./docs/preview.png)

> **Quick Tour for Clients & Hiring Teams (30 seconds, no sign-up required):**
> 1. Open **[japanese-master-chef.web.app](https://japanese-master-chef.web.app/)**, toggle **Dark / Light Mode** in the navbar, and click **Scroll to explore** on the full-screen `100vh` hero banner.
> 2. Browse the **Food Gallery Lightbox** (use `ArrowLeft`, `ArrowRight`, or `Esc` keys), filter master chefs by specialty (`Sushi`, `Kaiseki`, `Fusion`, `Satoyama`), search dishes/ingredients, sort by **Likes / Experience / Recipes / Rating**, and toggle a chef's live **Like** counter.
> 3. Visit **[Recipes Explorer (`/recipes`)](https://japanese-master-chef.web.app/recipes)** to filter all 18 recipes by ingredient, category, or difficulty with pagination, then open **Cook Mode** (`1x–4x` serving scaler, checklists, share link, single-recipe PDF export).
> 4. Bookmark dishes and open **[Saved (`/favorites`)](https://japanese-master-chef.web.app/favorites)** to export your personal **Cookbook PDF** (`japanese-master-chef-cookbook.pdf`).
> 5. Click **View Recipes** on any chef → press **Try Demo Reviewer Account (1-Click)** on `/login` to explore protected chef pages and publish a live dining review immediately without creating an account.

---

## Table of Contents

- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Key Features](#key-features)
- [Application Routes](#application-routes)
- [Performance & Security Highlights](#performance--security-highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [CI/CD & Deployment](#cicd--deployment)
- [Author](#author)

---

## Project Overview

**Japanese Master Chef** is a full-stack culinary portfolio application designed to demonstrate modern frontend engineering, clean API integration, thoughtful UX polish, and production-ready security hygiene. It pairs a fast, code-split **React 19 + Vite 8 + Tailwind CSS v4 + DaisyUI v5** single-page application (this repository) with a security-hardened **Express 5** REST API ([japanese-master-chef-server](https://github.com/kamru1i/japanese-master-chef-server)) deployed on **Vercel**.

The project demonstrates:
- End-to-end **client–server data flow** for chef search/filtering/sorting, paginated recipe exploration, live chef likes, dining review submission, newsletter subscriptions, and contact inquiries.
- **Authentication & route protection** using Firebase v13 Auth (Email/Password, Google, GitHub) alongside a zero-credential, session-scoped **Demo Reviewer** login for frictionless portfolio review.
- **Rich interactive culinary UX**: full-screen `100vh` hero, Cooking Mode modal with dynamic quantity scaling, persistent Saved Cookbook with lazy-loaded vector PDF generation, Food Gallery lightbox, and theme-matched Tokyo Culinary Studio contact card.
- **Performance & quality discipline**: `React.lazy` route splitting, shimmer skeleton loaders, zero-flash Dark/Light theming, ESLint 10 (`--max-warnings 0`), and `0` npm vulnerabilities.

---

## System Architecture

```mermaid
flowchart LR
    U["Visitor / Reviewer Browser"] --> FH["Firebase Hosting CDN\n(japanese-master-chef-client)"]
    FH -->|"REST JSON (CORS + Rate Limited)"| VA["Vercel Serverless API\n(Express 5 — japanese-master-chef-server)"]
    VA --> DB["Dual Persistence\n(MongoDB Atlas / Seeded In-Memory)"]
    FH -->|"Email / Google / GitHub Auth"| FA["Firebase Authentication"]
    FH --> LS["localStorage / sessionStorage\n(Theme, Saved Cookbook, Likes, Demo Session)"]
    GH1["GitHub: client (main)"] -->|"GitHub Actions CI/CD"| FH
    GH2["GitHub: server (main)"] -->|"Vercel Git Integration"| VA
```

---

## Key Features

| Area | Capabilities | Engineering Highlights |
| :--- | :--- | :--- |
| **1-Click Demo Reviewer Login** | Instant access to protected `/chef/:id` recipe pages and live review submission without registration | Session-scoped `sessionStorage` demo identity with `Demo` badge in navbar; zero hardcoded passwords or credentials |
| **Server-Side Search, Filter & Sort** | Live chef search, specialty pills (`Sushi`, `Kaiseki`, `Fusion`, `Satoyama`), multi-mode sorting, plus dedicated `/recipes` Explorer with ingredient, category, difficulty & pagination controls | `280ms` debounced queries, URL query-param synchronization (`useSearchParams`), `AbortController` cleanup, shimmer skeleton loading states |
| **Interactive Cooking Mode Modal** | Dish details modal with `1x–4x` serving-size scaler, checkable ingredient prep list, step-by-step progress bar, 1-click Share link, and single-recipe PDF export | Regex-based numeric/fraction quantity scaling, keyboard `Escape` handling, body scroll lock, Web Share / Clipboard fallback, dynamic `import("jspdf")` |
| **Saved Cookbook (`/favorites`)** | Bookmark recipes from any chef profile or Explorer page, live navbar badge count, remove/clear actions, and full printable Cookbook PDF export | Dedicated `FavoritesProvider` synced to `localStorage` (`jmc_favorite_recipes_v2`); vector multi-page PDF generation via `jsPDF` |
| **Zero-Flash Dark / Light Mode** | Seamless switching between custom light (`mytheme`) and dark (`mytheme-dark`) palettes across every card, modal, carousel, and form | DaisyUI 5 `@plugin "daisyui/theme"` definitions + pre-paint inline `<script>` in `index.html` preventing white flash on reload |
| **Editorial Showcase & Lightbox** | `100vh` sushi hero with scroll cue, Special Japanese Recipes cards, 11-dish **Food Gallery Lightbox**, authentic master chefs with Michelin badges, **Swiper 14** reviews carousel, team grid, and Tokyo Culinary Studio contact card | Full-screen lightbox with `ArrowLeft` / `ArrowRight` / `Escape` navigation, graceful image fallbacks & initials avatars, lightweight zero-warning build (no Lottie runtime overhead) |
| **Live API Interactions** | Interactive chef Like toggle, authenticated dining review form (`1–5` clickable stars), validated newsletter subscription, and contact inquiry form | Centralized `fetchJson` / `postJson` helpers in `src/config/api.js` talking to Zod-validated, rate-limited Express 5 endpoints |
| **SEO, Accessibility & Routing** | Dynamic per-page titles, Open Graph & Twitter meta tags, semantic landmarks, custom SVG favicon, and friendly 404 screen | `useDocumentTitle` hook, ARIA labels/roles (`dialog`, `aria-pressed`, `aria-busy`), `<ScrollRestoration />`, and protected-route return redirects |

---

## Application Routes

| Route | Layout | Access | Description |
| :--- | :--- | :--- | :--- |
| `/` | `App` | Public | `100vh` hero, special recipes, gallery lightbox, searchable chefs, news, reviews + submission form, mobile preview, newsletter, team & Tokyo studio contact |
| `/recipes` | `App` | Public | Filterable, sortable, paginated Recipes Explorer across all 18 dishes |
| `/favorites` | `App` | Public | Persistent Saved Cookbook with full Cookbook PDF export |
| `/chef/:id` | `App` | **Protected** (`PrivateRoute`) | Selected master chef profile banner (bio, region, Michelin stars) and signature recipes with Cook Mode |
| `/blog` | `App` | Public | React & Node.js Q&A accordion with lazy-loaded PDF export (`japanese-master-chef-qa.pdf`) |
| `/login` | `App` | Public | 1-Click Demo Reviewer, Email/Password, Google & GitHub sign-in |
| `/register` | `App` | Public | Account creation with validated optional photo URL & instant profile sync |
| `*` | `ErrorPage` | Public | Standalone 404 error page with Go Back / Go Home actions |

---

## Performance & Security Highlights

- **Production Bundle Splitting (`vite build` in `841ms`, zero warnings, Rolldown):**
  - Entry chunk (`index`): **`15.59 kB`** (`4.84 kB` gzip)
  - Lazy route chunks: `Home` (`34.73 kB` / `10.30 kB` gzip), `RecipesExplorer` (`6.74 kB`), `SingleChefCard` (`4.40 kB`), `Favorites` (`4.18 kB`), `Login` (`4.05 kB`), `Blog` (`3.91 kB`), `Register` (`3.00 kB`), `Error` (`1.08 kB`)
  - Shared UI & framework chunks: `ui-vendor` (`166.33 kB` / `55.03 kB` gzip), `firebase` (`115.95 kB` / `34.19 kB` gzip), `react-vendor` (`312.20 kB` / `98.96 kB` gzip)
  - Lazy-loaded PDF export chunk: `pdf-vendor` (`399.73 kB` — loaded only when exporting a PDF)
- **Security & Code Quality:**
  - `npm audit`: **`0 vulnerabilities`** across all 318 installed packages
  - `npm run lint` (`eslint src --max-warnings 0`): **`0 errors, 0 warnings`**
  - Open-redirect sanitization on post-login return paths (`startsWith("/") && !startsWith("//")`)
  - Strict `http:` / `https:` URL validation on registration avatar URLs
  - Zero credential/password logging; `.env.local` and `.firebase/` gitignored

---

## Tech Stack

- **Core:** React `19.3.1`, Vite `8.4.6` (`@vitejs/plugin-react`), Rolldown manual chunk splitting
- **Routing:** React Router `7.18.8` (`createBrowserRouter`, `React.lazy` + `Suspense`, `ScrollRestoration`)
- **Styling & UI:** Tailwind CSS `4.3.5` (`@tailwindcss/vite`), DaisyUI `5.8.3`, React Icons `5.7.0`, Swiper `14.5.0`, React Hot Toast `2.6.1`, React Hook Form `7.94.0`, `jsPDF 4.2.1`
- **Auth & Persistence:** Firebase `13.5.1` (`firebase/auth`), `localStorage` (theme, saved cookbook, liked chefs), `sessionStorage` (demo reviewer session)
- **Tooling & Hosting:** ESLint `10.17.0` flat config, GitHub Actions CI/CD, Firebase Hosting (`japanese-master-chef`)

---

## Project Structure

```text
japanese-master-chef-client/
├── .github/workflows/
│   ├── firebase-hosting-merge.yml        # CI build/lint & live deploy hook on push to main
│   └── firebase-hosting-pull-request.yml # CI build/lint & PR preview deploy hook
├── docs/
│   └── preview.png                       # 1280×900 live site preview screenshot
├── public/
│   ├── banner-bg.jpg                     # Hero banner background photography
│   ├── error-image.jpg                   # 404 page illustration
│   └── favicon.svg                       # Custom brand SVG favicon
├── src/
│   ├── assets/
│   │   ├── food-gallery/                 # 11 curated gallery photographs
│   │   ├── recipe/                       # 3 special recipe showcase images
│   │   └── mobile-app.png                # Mobile app preview graphic
│   ├── components/
│   │   ├── ChefCard/                     # ChefCard (live likes) & SingleChefCard (protected view)
│   │   ├── RecipeCard/                   # RecipeCard with badges, bookmark & Cook Mode trigger
│   │   ├── RecipeModal/                  # RecipeDetailModal (scaler, checklists, share, PDF)
│   │   └── common/                       # LoadingSpinner, SkeletonCards, StarRating
│   ├── config/
│   │   └── api.js                        # Centralized fetchJson / postJson API helpers
│   ├── firebase/
│   │   └── firebase.config.js            # Env-driven Firebase initialization & guard
│   ├── hooks/
│   │   └── useDocumentTitle.js           # Dynamic browser tab title hook
│   ├── layouts/
│   │   ├── BannerForChef/                # Protected chef profile hero banner
│   │   └── BannerForHome/                # Full-screen 100vh landing hero banner
│   ├── pages/
│   │   ├── AboutUs/                      # Brand story section
│   │   ├── Blog/                         # React/Node Q&A accordion + lazy jsPDF export
│   │   ├── Error/                        # Standalone 404 page
│   │   ├── Favorites/                    # Saved Cookbook (/favorites) + Cookbook PDF export
│   │   ├── Home/                         # Home, Recipes, FoodGallery Lightbox, Reviews,
│   │   │                                 # MobileApp, QnA Newsletter, OurTeam & ContactUs
│   │   ├── Login/                        # Login (with 1-Click Demo) & Register pages
│   │   ├── News/                         # Recent recipe news highlights
│   │   ├── RecipesExplorer/              # /recipes search, filters, sort & pagination
│   │   └── shared/                       # NavBar (dark/light, badge, theme toggle) & Footer
│   ├── providers/                        # Auth, Theme & Favorites contexts and providers
│   ├── routes/                           # PrivateRoute guard & lazy-loaded Routes router
│   ├── App.jsx                           # Root layout with Toaster & ScrollRestoration
│   ├── index.css                         # Tailwind v4 + DaisyUI v5 themes & shimmer utility
│   └── main.jsx                          # App root mounting providers & router
├── .env.example                          # Environment variable template
├── .firebaserc                           # Default Firebase project alias
├── eslint.config.js                      # ESLint 10 flat configuration
├── firebase.json                         # Firebase Hosting SPA rewrite config
├── index.html                            # OG meta tags & zero-flash theme pre-paint script
├── package.json
└── vite.config.js                        # Rolldown chunk-splitting configuration
```

---

## Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v20.19+ or v22.12+ (recommended: Node.js 22+)
- npm

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kamru1i/japanese-master-chef-client.git
   cd japanese-master-chef-client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` from the template:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Firebase Web App credentials (see [Environment Variables](#environment-variables) below).

4. **Run locally:**
   ```bash
   npm run dev
   ```

5. **Lint, build & preview:**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

---

## Environment Variables

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_APIKEY` | Firebase Web App API Key | `your_firebase_api_key` |
| `VITE_AUTHDOMAIN` | Firebase Auth Domain | `your_project_id.firebaseapp.com` |
| `VITE_PROJECTID` | Firebase Project ID | `your_project_id` |
| `VITE_STORAGEBUCKET` | Firebase Storage Bucket | `your_project_id.firebasestorage.app` |
| `VITE_MESSAGINGSENDERID` | Firebase Messaging Sender ID | `your_messaging_sender_id` |
| `VITE_APPID` | Firebase Web App ID | `your_firebase_app_id` |
| `VITE_API_BASE_URL` | Backend REST API base URL | `https://japanese-master-chef-server.vercel.app` |

---

## CI/CD & Deployment

- **GitHub Actions CI:** Every push to `main` triggers [`.github/workflows/firebase-hosting-merge.yml`](./.github/workflows/firebase-hosting-merge.yml), running `npm ci`, `npm run lint`, and `npm run build` with GitHub repository `VITE_*` secrets (PRs run [`.github/workflows/firebase-hosting-pull-request.yml`](./.github/workflows/firebase-hosting-pull-request.yml)).
- **Firebase Hosting Auto-Deploy:** When `FIREBASE_SERVICE_ACCOUNT_JAPANESE_MASTER_CHEF` is configured as a repository secret, both workflows automatically publish live (`main`) and preview (PR) channels to Firebase Hosting (`japanese-master-chef`).
- **Manual Deploy:**
  ```bash
  npm run build
  npx -y firebase-tools@latest deploy --only hosting --project japanese-master-chef --non-interactive
  ```

---

## Author

**Kamrul Islam** — Full-Stack Web Developer
- GitHub: [@kamru1i](https://github.com/kamru1i)
- Live App: [japanese-master-chef.web.app](https://japanese-master-chef.web.app/)
- Companion API Repo: [japanese-master-chef-server](https://github.com/kamru1i/japanese-master-chef-server)
