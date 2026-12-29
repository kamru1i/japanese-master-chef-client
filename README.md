<div align="center">

# Japanese Master Chef — Client

**A modern full-stack Japanese culinary showcase featuring server-side chef & recipe exploration, interactive Cooking Mode with serving-size scaling, persistent Saved Cookbook PDF export, zero-flash Dark/Light mode, 1-Click Demo Reviewer login, gallery lightbox, and live dining reviews.**

[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![React Router 7](https://img.shields.io/badge/React%20Router-7.18-CA4245?style=flat-square&logo=reactrouter&logoColor=fff)](https://reactrouter.com/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![DaisyUI 5](https://img.shields.io/badge/DaisyUI-5.8-5A0EF8?style=flat-square&logo=daisyui&logoColor=fff)](https://daisyui.com/)
[![Firebase 13](https://img.shields.io/badge/Firebase-Auth%20%26%20Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=000)](https://firebase.google.com/)
[![Security Audit](https://img.shields.io/badge/npm%20audit-0%20vulnerabilities-success?style=flat-square)](./package.json)

**[Live App](https://japanese-master-chef.web.app/)** · **[Live REST API](https://japanese-master-chef-server.vercel.app/)** · **[Backend Repository](https://github.com/kamru1i/japanese-master-chef-server)**

</div>

---

![Japanese Master Chef — Live Preview](./docs/preview.png)

> **Quick Tour for Clients & Hiring Teams (30 seconds, no sign-up required):**
> 1. Open **[japanese-master-chef.web.app](https://japanese-master-chef.web.app/)**, toggle **Dark / Light Mode** in the navbar, and browse the **Food Gallery Lightbox** (keyboard arrows & `Esc` supported).
> 2. Filter master chefs by specialty (`Sushi`, `Kaiseki`, `Fusion`, `Satoyama`), search dishes/ingredients, sort by **Likes / Experience / Recipes / Rating**, and like any chef live.
> 3. Open **[Recipes Explorer (`/recipes`)](https://japanese-master-chef.web.app/recipes)** to search all 18 recipes with ingredient/category/difficulty filters, pagination, and **Cook Mode** (`1x–4x` serving scaler, checklists, share link, PDF export).
> 4. Bookmark dishes and visit **Saved (`/favorites`)** to export your personal **Cookbook PDF** (`japanese-master-chef-cookbook.pdf`).
> 5. Click **View Recipes** on any chef → press **Try Demo Reviewer Account (1-Click)** on `/login` to preview protected chef profiles and publish a live dining review without creating an account.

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

| Feature | Highlights |
| :--- | :--- |
| **1-Click Demo Reviewer Login** | Session-scoped demo access (`sessionStorage`) lets recruiters explore protected `/chef/:id` pages and post reviews immediately — zero hardcoded passwords |
| **Server-Side Search, Filter & Sort** | Debounced search, specialty filter pills, and sorting on `/`; full `/recipes` Explorer with ingredient, category, difficulty, sort, URL query sync, and pagination |
| **Saved Cookbook (`/favorites`)** | Persistent `localStorage` cookbook with live navbar badge count, remove/clear actions, and full **Cookbook PDF export** |
| **Zero-Flash Dark / Light Mode** | DaisyUI 5 `mytheme` & `mytheme-dark` themes with pre-paint inline `<script>` in `index.html` preventing white flash on reload |
| **Interactive Cooking Mode Modal** | `1x–4x` serving-size scaler (scales measured quantities automatically), ingredient prep checklist, step-by-step progress bar, 1-click Share link, and single-recipe PDF export |
| **Food Gallery Lightbox & Authentic Chefs** | Full-screen lightbox with keyboard navigation (`ArrowLeft` / `ArrowRight` / `Escape`), Michelin badges, regions, and authentic master chefs (*Takashi Saito*, *Yoshihiro Murata*, *Nobu Matsuhisa*, *Masaharu Morimoto*, *Jiro Ono*, *Yoshihiro Narisawa*) |
| **Live Interactive Actions** | Chef Like toggle (`POST /allChefData/:id/like`), authenticated dining review submission (`POST /reviews`), newsletter (`POST /newsletter`), and contact form (`POST /contact`) backed by Zod validation & rate limiting |
| **Performance, SEO & Quality** | `React.lazy` route code splitting, shimmer skeleton loaders, dynamic page titles, Open Graph meta tags, and `0`-vulnerability dependency tree |

---

## Application Routes

| Route | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Hero banner, special dishes, gallery lightbox, searchable chefs, news, reviews + submission form, newsletter, team & contact |
| `/recipes` | Public | Filterable, sortable, paginated Recipes Explorer across all 18 dishes |
| `/favorites` | Public | Persistent Saved Cookbook with full PDF export |
| `/chef/:id` | **Protected** (`PrivateRoute`) | Selected master chef profile and signature recipes with Cook Mode |
| `/blog` | Public | React & Node.js Q&A accordion with lazy-loaded PDF export |
| `/login` | Public | 1-Click Demo Reviewer, Email/Password, Google & GitHub sign-in |
| `/register` | Public | Account creation with validated photo URL & instant profile sync |
| `*` | Public | Friendly 404 error page |

---

## Performance & Security Highlights

- **Code Splitting (`vite build` in `1.02s`, Rolldown):**
  - Entry chunk (`index`): **`15.59 kB`** (`4.84 kB` gzip) — down from `97.81 kB`
  - Lazy route chunks: `RecipesExplorer` (`6.74 kB`), `SingleChefCard` (`4.40 kB`), `Favorites` (`4.18 kB`), `Login` (`4.05 kB`), `Blog` (`3.91 kB`), `Register` (`3.00 kB`), `Error` (`1.08 kB`)
  - `pdf-vendor` (`jsPDF`): dynamically imported only when exporting PDFs
- **Security & Tooling:**
  - `npm audit`: **`0 vulnerabilities`**
  - `npm run lint` (`eslint src --max-warnings 0`): **`0 errors, 0 warnings`**
  - Open-redirect protection on post-login return paths and `http(s)` validation on registration photo URLs

---

## Local Development Setup

```bash
git clone https://github.com/kamru1i/japanese-master-chef-client.git
cd japanese-master-chef-client
npm install
cp .env.example .env.local
# Fill in your Firebase Web App credentials in .env.local
npm run dev
```

### Verification Commands

```bash
npm run lint    # ESLint 10 flat config (--max-warnings 0)
npm run build   # Production Vite 8 build
npm run preview # Preview dist/ locally
```

---

## Environment Variables

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `VITE_APIKEY` | Firebase Web App API Key | `your_firebase_api_key` |
| `VITE_AUTHDOMAIN` | Firebase Auth Domain | `your_project_id.firebaseapp.com` |
| `VITE_PROJECTID` | Firebase Project ID | `your_project_id` |
| `VITE_STORAGEBUCKET` | Firebase Storage Bucket | `your_project_id.firebasestorage.app` |
| `VITE_MESSAGINGSENDERID` | Firebase Messaging Sender ID | `your_messaging_sender_id` |
| `VITE_APPID` | Firebase Web App ID | `your_firebase_app_id` |
| `VITE_API_BASE_URL` | Backend REST API base URL | `https://japanese-master-chef-server.vercel.app` |

---

## Author

**Kamrul Islam** — Full-Stack Web Developer
- GitHub: [@kamru1i](https://github.com/kamru1i)
- Live App: [japanese-master-chef.web.app](https://japanese-master-chef.web.app/)
- Companion API Repo: [japanese-master-chef-server](https://github.com/kamru1i/japanese-master-chef-server)
