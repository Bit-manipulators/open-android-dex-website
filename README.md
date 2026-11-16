# Open Android DeX — Official Product Website

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black.svg?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-blue.svg?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3.3-38bdf8.svg?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-green.svg?style=flat-square)](https://github.com/Bit-manipulators/open-android-dex/blob/main/LICENSE)

Official website for **Open Android DeX** — an open-source desktop environment that transforms Android devices into a multi-window workstation under **Windows 11** and **Linux** (Wayland & X11).

Official Product Repository: [Bit-manipulators/open-android-dex](https://github.com/Bit-manipulators/open-android-dex)

---

## 🚀 Features & Architecture

* **Framework:** Next.js (App Router with Partial Prerendering & Turbopack)
* **Styling:** Tailwind CSS v4 with custom dark design system inspired by Linear and Raycast
* **Components:** Reusable, fully typed UI primitives (Button, Card, Badge, Section, Container, Modal)
* **Real GitHub Releases API:** Dynamically queries release tags, real binary sizes, release notes, and verifiable SHA-256 checksums from the GitHub API with resilient fallbacks
* **Strict Platform Compliance:** Explicitly tailored for Windows 11 (x64) and Linux (x86_64); strictly excludes macOS
* **Authentic Media:** Uses real product captures and live demonstration GIFs from the open-source repository
* **SEO & Social Optimization:** Dynamic sitemap, robots.txt, Open Graph image cards, Twitter cards, and structured semantic HTML
* **Accessibility (a11y):** Full keyboard navigation, visible focus rings, ARIA dialogs, and reduced-motion support

---

## 📁 Routes & Structure

```
src/
├── app/
│   ├── about/            # Project vision, clean-room philosophy & tech stack
│   ├── changelog/        # Version history & release notes
│   ├── documentation/    # Windows, Linux, Wireless ADB & architecture guides
│   ├── downloads/        # Official Windows (Setup/ZIP) & Linux (AppImage) downloads
│   ├── faq/              # Searchable & categorized technical FAQ
│   ├── screenshots/      # Product gallery & interactive lightbox
│   ├── error.tsx         # Global error boundary
│   ├── globals.css       # Design system tokens, utilities & animations
│   ├── layout.tsx        # Root layout with metadata and Navbar/Footer
│   ├── loading.tsx       # Loading animation state
│   ├── not-found.tsx     # Custom 404 page
│   ├── page.tsx          # Comprehensive homepage
│   ├── robots.ts         # Dynamic robots.txt
│   └── sitemap.ts        # Dynamic sitemap.xml
├── components/
│   ├── home/             # Homepage feature and preview sections
│   ├── layout/           # Navbar, Footer, MainLayout
│   └── ui/               # Reusable primitives (Button, Card, Badge, etc.)
├── lib/
│   └── github.ts         # Centralized GitHub API integration & utilities
└── types/
    └── github.ts         # Strict TypeScript definitions for release data
```

---

## 🛠️ Local Development

### Prerequisites

* **Node.js:** v18.17+ or v20+ (tested on Node v24)
* **npm:** v9+

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Bit-manipulators/open-android-dex-website.git
   cd open-android-dex-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run code quality checks:**
   ```bash
   # Run ESLint validation
   npm run lint

   # Test production build
   npm run build
   ```

---

## 🌐 Deployment to Vercel

This Next.js App Router application is optimized for zero-configuration deployment on the **Vercel Platform**.

### Option A: Deploy via Vercel CLI

1. Install the Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. Authenticate and deploy preview:
   ```bash
   vercel
   ```

3. Deploy to production:
   ```bash
   vercel --prod
   ```

### Option B: Deploy via Vercel Web Dashboard (Git Integration)

1. Push your changes to GitHub:
   ```bash
   git push origin main
   ```
2. In the [Vercel Dashboard](https://vercel.com/new), click **Add New > Project**.
3. Import the `open-android-dex-website` repository.
4. Leave build settings as default:
   * **Framework Preset:** Next.js
   * **Root Directory:** `./`
   * **Build Command:** `next build`
   * **Output Directory:** `.next`
5. *(Optional)* Add the environment variable:
   * `NEXT_PUBLIC_SITE_URL` = `https://your-custom-domain.com` (defaults to Vercel deployment URL if unset).
6. Click **Deploy**.

---

## 📜 License & Provenance

© 2026 Bit-manipulators. All rights reserved.

The Open Android DeX website source code and the upstream application are licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See the [LICENSE](LICENSE) file for the full license text.

All product media, documentation, and official release packages are maintained by the **[Bit-manipulators](https://github.com/Bit-manipulators)** organization.
