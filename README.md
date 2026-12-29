<div align="center">

# Japanese Master Chef — Client

**A modern full-stack Japanese culinary showcase featuring master chef profiles, protected signature recipes, favorites persistence, client reviews carousel, React/Node Q&A PDF export, and Firebase Authentication.**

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

## Project Overview

**Japanese Master Chef** is a portfolio showcase web application celebrating traditional and contemporary Japanese cuisine. It pairs an upgraded **React 19 + Vite 8 + Tailwind CSS v4 + DaisyUI v5** single-page application (this repository) with a hardened **Express 5** REST API ([japanese-master-chef-server](https://github.com/kamru1i/japanese-master-chef-server)) deployed on **Vercel**.

---

## System Architecture

```mermaid
flowchart LR
    U["Visitor / Browser"] --> FH["Firebase Hosting CDN\n(japanese-master-chef-client)"]
    FH -->|"REST JSON (CORS enabled)"| VA["Vercel Serverless API\n(Express 5 — japanese-master-chef-server)"]
    FH -->|"Email / Google / GitHub Auth"| FA["Firebase Authentication"]
    FH --> LS["localStorage\n(Favorite Recipes)"]
    GH1["GitHub: client (main)"] -->|"GitHub Actions CI/CD"| FH
    GH2["GitHub: server (main)"] -->|"Vercel Git Integration"| VA
```

---

## Key Features

- **Master Chefs Showcase:** Dynamic grid of 6 Japanese master chefs with experience years, recipe counts, formatted likes, native lazy-loaded portraits, and graceful image fallbacks.
- **Protected Signature Recipes (`/chef/:id`):** Authenticated route displaying each chef's full bio and signature dishes with structured ingredient lists, cooking methods, accessible half-star ratings, and persistent **favorite recipe toggling** (`localStorage`).
- **Editorial Home Sections:** Hero banner with smooth scroll navigation, Special Japanese Recipes highlights, responsive Food Gallery, Recent News linked to chef profiles, interactive **Swiper 14** Client Reviews carousel, Team showcase with initials fallback avatars, Mobile App preview, Newsletter Subscription with email validation, and Contact form with Lottie animation.
- **Authentication:** Firebase v13 Auth supporting Email/Password, Google, and GitHub sign-in with open-redirect protection, friendly error messages, and immediate profile updates.
- **Blog & Vector PDF Export (`/blog`):** Accordion-based React & Node.js Q&A page with clean client-side PDF generation powered by **jsPDF** (`japanese-master-chef-qa.pdf`).
- **Responsive & Accessible:** Mobile-first layouts across every route, proper semantic HTML, ARIA labels, custom SVG favicon, and friendly 404 error page with Go Back / Go Home actions.

---

## Application Routes

| Route | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Home page with hero banner, special recipes, gallery, chefs, news, reviews, newsletter, team & contact |
| `/chef/:id` | **Protected** (`PrivateRoute`) | Selected master chef profile and signature recipes |
| `/blog` | Public | React & Node.js Q&A accordion with downloadable PDF export |
| `/login` | Public | Email/password, Google, and GitHub sign-in |
| `/register` | Public | Account registration with display name & optional validated photo URL |
| `*` | Public | Friendly 404 error page |

---

## Tech Stack

- **Core:** React 19.3, Vite 8.4 (`@vitejs/plugin-react`), Rolldown chunk splitting
- **Routing:** React Router v7 (`createBrowserRouter`, `ScrollRestoration`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), DaisyUI v5
- **UI & Utilities:** React Icons 5, React Hot Toast 2, React Hook Form 7, Swiper 14, Lottie React 3, jsPDF 4
- **Auth & Hosting:** Firebase v13 (`firebase/auth`), Firebase Hosting (`japanese-master-chef`)
- **Tooling:** ESLint 10 flat config (`--max-warnings 0`), GitHub Actions CI/CD

---

## Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v20.19+ or v22.12+ (recommended: Node.js 22+)
- npm

### Steps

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
npm run lint    # ESLint with --max-warnings 0
npm run build   # Production Vite build
npm run preview # Preview production build locally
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

## Author

**Kamrul Islam** — Full-Stack Web Developer
- GitHub: [@kamru1i](https://github.com/kamru1i)
- Live App: [japanese-master-chef.web.app](https://japanese-master-chef.web.app/)
- Companion API Repo: [japanese-master-chef-server](https://github.com/kamru1i/japanese-master-chef-server)
