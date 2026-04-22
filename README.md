# NovaCart E-Commerce Platform

A production-ready e-commerce platform built with Next.js 16 App Router, TypeScript, tRPC v11, next-auth v5, Zustand, and Tailwind CSS v4.

## Contents

- [Getting Started](#getting-started)
  - [Environment Variables](#environment-variables)
  - [Development Server](#development-server)
- [Project Scripts](#project-scripts)
- [Branch Structure](#branch-structure)
- [Pull Requests](#pull-requests)
- [Project Structure](#project-structure)
  - [Root Directory (`/src`)](#root-directory-src)
  - [Feature Modules (`/src/features`)](#feature-modules-srcfeatures)
- [Architecture Decisions](#architecture-decisions)
- [Rendering Strategy by Route](#rendering-strategy-by-route)
- [Best Practices](#best-practices)
- [Core Technologies](#core-technologies)

## Getting Started

To set up the project, follow these steps:

```bash
git clone https://github.com/Ahmed-kazi29/e-commerce-nextJS-trpc.git
cd e-commerce
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
AUTH_SECRET=your_secret_here
NEXTAUTH_URL=http://localhost:3000
AUTH_USER_EMAIL=user@demo.com
AUTH_USER_PASSWORD=demo1234
```

### Development Server

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project Scripts

- `npm run dev`: Start development server.
- `npm run build`: Build for production.
- `npm run start`: Start production server.
- `npm run lint`: Run ESLint checks.
- `npm run typecheck`: Run TypeScript type checking.

## Branch Structure

The project follows a structured branching strategy:

1. **Main Branch**: Stable, production-ready code.
2. **Feature Branches**: `feature/{short-description}` for new development.
3. **Bug Fix Branches**: `bugfix/{short-description}` for resolving issues.

## Pull Requests

All changes must be merged via pull request:

- Provide a clear, descriptive title.
- Include a detailed description of changes.
- Ensure all quality checks (lint, typecheck) pass.

## Project Structure

The project follows a modular, feature-based architecture pattern.

### Root Directory (`/src`)

- `/app`: Next.js App Router (RSC and Client components).
- `/components`: Reusable, global UI components.
- `/features`: Isolated feature-specific code (Domain-driven).
- `/lib`: Shared utilities and client configurations (tRPC, Auth).
- `/server`: Server-side logic, tRPC routers, and mock data.
- `/types`: Global TypeScript definitions.

### Feature Modules (`/src/features`)

Groups code by business domain (e.g., `cart`, `checkout`, `products`).
Each feature folder typically contains:

- `/components`: Feature-specific React components.
- `/hooks`: Custom hooks related to the feature.
- `/store`: State management (Zustand) if applicable.
- `/types`: Local type definitions.

## Architecture Decisions

- App Router + Server Components are used by default.
- Home uses ISR-style caching with tagged data and `revalidateTag("featured")`.
- Products list and product detail use SSR with no-store behavior for fresh data.
- Cart is pure CSR using Zustand persisted state (no server cart state).
- Server components use tRPC `createCallerFactory` through `serverCaller` for zero HTTP roundtrip.
- Client-side mutations use tRPC `httpBatchLink` to `/api/trpc`.
- React `cache()` deduplicates server data access for product detail and metadata.
- next-auth v5 `auth()` handles server session checks (checkout protection).
- Orders are stored in a file-based mock store (`src/server/mock/orders.json`) via `fs`.
- Tailwind v4 uses config-free setup with `@import "tailwindcss"` and `@theme` in CSS.
- Codebase follows a feature-based folder structure under `src/features`.

## Rendering Strategy by Route

- `/`: **ISR** - Featured products and navigation.
- `/products`: **SSR** - List with URL-driven filtering.
- `/products/[id]`: **SSR** - Detailed view with SEO metadata.
- `/cart`: **CSR** - Client-side state only.
- `/checkout`: **SSR** - Auth-guarded checkout flow.
- `/account`: **SSR** - Protected user profile and order history.
- `/order-success`: **SSR** - Server auth guard + order ownership check.
- `/login`: **SSR** - Auth wrapper and client form.
- `not-found`: **Static** - Custom 404 page for non-existent routes.

## Best Practices

1. **Component Design**: Keep global components in `/src/components` and business logic in `/src/features`.
2. **Data Fetching**: Use tRPC for all server communication (Queries/Mutations).
3. **Type Safety**: Leverage Zod schemas for runtime validation and strict TypeScript for compile-time safety.

## Core Technologies

- **[Next.js 16](https://nextjs.org/)**: React Framework for production.
- **[tRPC v11](https://trpc.io/)**: End-to-end type-safe APIs.
- **[Zustand](https://zustand.docs.pmnd.rs/)**: Lightweight state management.
- **[NextAuth.js v5](https://authjs.dev/)**: Flexible authentication.
- **[Tailwind CSS v4](https://tailwindcss.com/)**: Modern utility-first CSS.
