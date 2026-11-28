# Apex Riders

A demo catalog website for a fictional motorbike gear manufacturer and exporter. Built as a portfolio piece by [SZB Labs](https://www.instagram.com/szb_labs) to show a custom-coded export catalog with a quote request flow.

**Live demo:** _add Netlify link here_

> Apex Riders is a fictional brand. All company details, contact info and product data are placeholders.

## Features

- Scroll-expand hero: black title screen that reveals a full-screen image on scroll
- Product catalog with category filter and search
- Product detail pages (12 products)
- Request a Quote form (Formspree)
- WhatsApp contact button
- FAQ accordion, process steps, stats strip
- Subtle motion: heading reveals, staggered card entrance, hover effects
- Respects `prefers-reduced-motion`
- Fully responsive
- Static export, no server needed

## Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [shadcn/ui](https://ui.shadcn.com/) (Radix)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) icons
- Fonts: Barlow Condensed (headings), DM Sans (body)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The site is exported as static files to the `out` folder. To preview the build locally:

```bash
npx serve out
```

## Configuration

Edit `lib/brand.ts` to change:

- Brand name and tagline
- WhatsApp number (international format, no `+` or spaces)
- Contact email and address
- Social links
- Formspree `FORM_ENDPOINT` for the quote form

Edit `lib/products.ts` to change the product list. Product images live in `public/images`.

## Project Structure

```
app/
  page.tsx            Home
  products/           Catalog and product detail pages
  about/              About page
  contact/            Contact page with quote form
components/
  HeroScroll.tsx      Scroll-expand hero
  ProductGrid.tsx     Filter, search and grid
  ProductCard.tsx     Product card
  StaggerGrid.tsx     Staggered entrance animation
  Reveal.tsx          Heading reveal animation
  QuoteForm.tsx       Request a Quote form
  ui/                 shadcn/ui components
lib/
  brand.ts            Brand and contact settings
  products.ts         Product data
public/images/        Hero and product photos
```

## Deploy

The project is a static export, so it works on any static host.

**Netlify**

- Build command: `npm run build`
- Publish directory: `out`

## Design Notes

- Palette: near-black `#111111`, off-white `#F4F1EC`, orange `#E8501A`
- Icons from Lucide only
- Motion is subtle and runs once per element

## Author

Built by Shahzaib, SZB Labs.

Need a website like this for your business? Message [@szb_labs](https://www.instagram.com/szb_labs) on Instagram.
