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

## Architecture

- **Routing**: `src/App.tsx` defines all routes with `react-router-dom` (`BrowserRouter`/`Routes`/`Route`) and the top-level nav inline in the same file. New pages need a route added here.
- **Pages** live in `src/pages/` (one file per route: `Home`, `Products`, `Process`, `Contact`, `Feedback`, `ProfilePage`, `CustomCookie`). Route path `/about` maps to `Process.tsx`, and `/profile` maps to `ProfilePage.tsx` — names don't always match routes 1:1.
- **Shared components** live in `src/components/` (e.g. `Banner`, `WhyUs`), each paired with its own co-located CSS file (`Banner.tsx` + `Banner.css`).
- **Styling**: plain CSS files imported per-component/page, plus `src/App.css` and `src/index.css` for global styles — no CSS-in-JS or utility framework.
- **Build tooling**: Vite config (`vite.config.ts`) wires up `@vitejs/plugin-react` and the React Compiler (via `@rolldown/plugin-babel` + `reactCompilerPreset`). The React Compiler is enabled, which affects how memoization/effects are optimized at build time.
- **TypeScript**: project-references setup — `tsconfig.json` points to `tsconfig.app.json` (src, DOM libs, bundler resolution, strict unused-locals/params checks) and `tsconfig.node.json` (build tooling). `noUnusedLocals`/`noUnusedParameters` are enforced.
- **Linting**: Oxlint (`.oxlintrc.json`) with `react`, `typescript`, and `oxc` plugins; `react/rules-of-hooks` is an error. Type-aware linting is not currently enabled (would require `oxlint-tsgolint`).
