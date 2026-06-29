# Nexus Studio

A production-ready, premium digital studio website built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🏗️ Build for Production

```bash
npm run build
```

## 📦 Deploy to Vercel

1. Push this repository to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy — **zero configuration required**

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles + Tailwind
│   ├── about/page.tsx      # About page
│   ├── work/page.tsx       # Portfolio / Work page
│   └── contact/page.tsx    # Contact page
├── components/             # React components
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── FeaturedWork.tsx
│   ├── Testimonials.tsx
│   ├── Footer.tsx
│   ├── PageHeader.tsx
│   ├── PortfolioGrid.tsx
│   └── ContactForm.tsx
├── public/                 # Static assets
│   ├── favicon.svg
│   └── images/             # SVG illustrations
├── lib/
│   └── utils.ts
├── styles/
│   └── animations.css
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## ✨ Features

- **4 Pages**: Home, About, Work, Contact
- **Fully Responsive**: Mobile, tablet, and desktop
- **Premium Dark UI**: Glassmorphism, gradients, refined typography
- **Zero External Dependencies**: No databases, no auth, no APIs, no env vars
- **Self-Contained**: All assets stored locally in `public/`
- **Static Generation**: All pages prerendered for optimal performance
- **Accessible**: Semantic HTML, focus states, keyboard navigation

## 🛠️ Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 3.4
- CSS Animations (no heavy JS animation libraries)

## 📝 Notes

- `favicon.svg` is used instead of `favicon.ico`. SVG favicons are natively supported by all modern browsers and are the recommended approach for Next.js 15 App Router.
- All visual assets are SVG-based and stored in `public/images/` — no external image URLs or placeholder services are used.
