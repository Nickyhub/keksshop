# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

"Die Keksmanufaktur" (keksshop) — a React + TypeScript + Vite storefront for a handmade-cookie business. UI copy is in German. This is an early-stage scaffold: most pages currently render placeholder content only.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — type-check via `tsc -b` then production build via `vite build`
- `npm run lint` — run Oxlint
- `npm run preview` — preview the production build locally

There is no test runner configured in this project.

## Collaboration style

The user is building this project partly to learn web development. When implementing something, briefly explain the *architectural* choice being made and why (e.g. "using Context here instead of prop-drilling because...") inline as you go — a couple sentences, not a lecture. Don't go into deep detail unless asked; if asked, feel free to go deep. Prioritize teaching moments around: routing/state-management decisions, i18n setup, auth patterns, payment integration, and DB/schema design — the recurring architectural themes of this project.

## Product vision / roadmap

Beyond the current placeholder scaffold, the intended feature set (rough priority order, subject to change):

1. **Content pages**: Products page listing the cookie catalog (currently: Classic, Hazelnut, Macadamia), and a "Why us" page/section explaining the business (copy to be supplied by the user later).
2. **i18n**: UI must be multi-language with a user-facing language switcher (German is the baseline language).
3. **Cookie customizer**: users configure chocolate type, nuts, and filling, and choose a size (100g or 200g).
4. **Accounts**: user signup/login; profile page showing recent orders and favorite products.
5. **Cart & checkout**: Amazon-style shopping basket/order flow.
6. **Payments**: support multiple methods — Klarna, PayPal, Venmo, Google Pay.
7. **Persistence**: orders and user data (recent orders, favorites) stored in a database — this is a later-phase concern; no backend/DB exists yet.

The homepage banner (`Banner` component) already exists and should stay visually strong ("beautiful banner") as other sections are built out around it.

## Architecture

- **Routing**: `src/App.tsx` defines all routes with `react-router-dom` (`BrowserRouter`/`Routes`/`Route`) and the top-level nav inline in the same file. New pages need a route added here.
- **Pages** live in `src/pages/` (one file per route: `Home`, `Products`, `Process`, `Contact`, `Feedback`, `ProfilePage`, `CustomCookie`). Route path `/about` maps to `Process.tsx`, and `/profile` maps to `ProfilePage.tsx` — names don't always match routes 1:1.
- **Shared components** live in `src/components/` (e.g. `Banner`, `WhyUs`), each paired with its own co-located CSS file (`Banner.tsx` + `Banner.css`).
- **Styling**: plain CSS files imported per-component/page, plus `src/App.css` and `src/index.css` for global styles — no CSS-in-JS or utility framework.
- **Build tooling**: Vite config (`vite.config.ts`) wires up `@vitejs/plugin-react` and the React Compiler (via `@rolldown/plugin-babel` + `reactCompilerPreset`). The React Compiler is enabled, which affects how memoization/effects are optimized at build time.
- **TypeScript**: project-references setup — `tsconfig.json` points to `tsconfig.app.json` (src, DOM libs, bundler resolution, strict unused-locals/params checks) and `tsconfig.node.json` (build tooling). `noUnusedLocals`/`noUnusedParameters` are enforced.
- **Linting**: Oxlint (`.oxlintrc.json`) with `react`, `typescript`, and `oxc` plugins; `react/rules-of-hooks` is an error. Type-aware linting is not currently enabled (would require `oxlint-tsgolint`).
