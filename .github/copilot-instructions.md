# Kaya Atelier - AI Coding Guidelines

## Project Overview
Kaya Atelier is a Next.js 16 e-commerce site for sterling silver jewelry using the App Router. It features static product data, client-side cart interactions, and Tailwind CSS v4 for styling.

## Architecture
- **Routing**: App Router with dynamic routes (`/product/[slug]`)
- **Data Layer**: Static product array in `lib/products.ts` with `Product` type
- **Components**: Server components by default; client components only for interactivity (e.g., `app/product/[slug]/page.tsx`)
- **Styling**: Tailwind CSS v4 with custom CSS variables in `app/globals.css`

## Development Workflow
- **Start dev server**: `npm run dev` (runs on http://localhost:3000)
- **Build**: `npm run build`
- **Lint**: `npm run lint` (ESLint with Next.js config)
- **No tests configured** - add Jest/Cypress if implementing testing

## Code Patterns
- **Path aliases**: Use `@/*` for imports (configured in `tsconfig.json`)
- **Product display**: Grid layouts (`grid grid-cols-3 gap-10`) for product cards
- **Image handling**: Placeholder images at `/product-placeholder.jpg` in `public/`
- **Hover effects**: `hover:shadow-md transition` on cards, `group-hover:scale-105` on images
- **Client components**: Mark with `"use client"` only when using hooks/state (e.g., `useState`, `useParams`)

## File Structure Conventions
- **Pages**: `app/` directory (home: `page.tsx`, shop: `shop/page.tsx`, products: `product/[slug]/page.tsx`)
- **Components**: `components/` folder (e.g., `Header.tsx`, `ProductCard.tsx`)
- **Utilities/Data**: `lib/` folder (e.g., `products.ts`)
- **Styling**: `app/globals.css` for global styles, component-level classes

## Key Files
- `lib/products.ts`: Product data and types
- `components/ProductCard.tsx`: Reusable product display component
- `app/layout.tsx`: Root layout with Header
- `package.json`: Scripts and dependencies (Next.js 16, React 19, Tailwind v4)</content>
<parameter name="filePath">/Users/bhargav/Documents/kaya-atelier/.github/copilot-instructions.md