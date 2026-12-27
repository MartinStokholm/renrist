# GitHub Copilot Instructions: RenRist Vue Migration

## Project Context

You are assisting in migrating a static product landing page (`renrist.dk` — an oven-roasting system) into a fast Vue 3 + TypeScript web application deployed to **GitHub Pages**.

## Core Principles

1. **Modern Vue Stack:** Use **Vue 3** with `<script setup lang="ts">`, Composition API, and Single File Components (SFCs). Use reactive primitives (`ref`, `computed`) and strict TypeScript types (`defineProps<{ ... }>`, `defineEmits<{ ... }>`).
2. **Styling & UI Components:**
   - Use **Tailwind CSS v4** (`@import "tailwindcss";` via `@tailwindcss/vite`) and clean, scoped CSS variables where needed.
   - Use **shadcn-vue** components (`@/components/ui/...`) with `lucide-vue-next` for icons. Check `src/components/ui/` before creating custom UI primitives.
   - Do not edit `shadcn-vue` primitives directly for one-off page styling; pass classes via `class` / `cn()` (`@/lib/utils`) or wrap in a component under `src/components/`.
   - Prefer semantic theme tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border`, `bg-primary`) over hardcoded hex/RGB colors.
   - Keep the layout mobile-responsive, minimalist, and e-commerce ready.
3. **Zero Prose Comments:**
   - Do **not** write conversational or descriptive prose inside code comments (e.g., avoid `// This function handles the mobile menu toggle state`).
   - Only use brief technical JSDoc where strictly necessary for complex utilities or exported types.
4. **No Unit Testing:** Do **not** generate test files (`.spec.ts`, `.test.ts`) or testing boilerplate (Vitest, Jest, Cypress).
5. **Performance & Simplicity:** Avoid over-engineering, Pinia, or complex routing unless multi-view navigation or global cart/locale state is explicitly requested.

## Deployment (GitHub Pages)

- The app builds to a static bundle and is hosted on **GitHub Pages** (potentially under a repository subpath).
- Configure Vite's `base` appropriately and reference media via ES imports or `import.meta.env.BASE_URL` rather than hardcoded root paths (`/assets/...`).
- Do not add server-side endpoints, SSR assumptions, or secret-dependent runtime logic.
- If routing is added later, prefer hash history unless a SPA fallback is configured.

## Content & Data Migration (renrist.dk)

- `product_page.md` is the source copy for the landing page. Structure text cleanly for a Danish (`da-DK`) market with multi-language readiness.
- Keep product specs (e.g., sizes like `465 x 360 mm`, `454 x 360 mm`, and brand compatibility like Siemens, AEG, Miele) in typed data modules rather than hardcoding everything in templates.
- Media under `assets/` (confirm exact path: `src/assets/` for bundled imports or `public/assets/`):
  - **Hero video (`product_demonstration`):** Render first at the top of the landing page with a poster frame and mobile-friendly playback attributes.
  - **`Inspiration/`:** Food photos prepared with the system; place underneath the initial product presentation.
  - **`Product/`:** Shows the custom oven grid, two detachable plastic trays, and perforated baking sheets; use in the product breakdown section leading to full-system purchase and recurring perforated-sheet refills.
  - **`Product/usage/` (9 images):** Use in a step-by-step setup carousel.

## What to Avoid

- Options API (`export default { data() { ... } }`).
- Legacy lifecycle hooks (`mounted()`, etc. — use `onMounted`).
- Tailwind v3 directives (`@tailwind base;`) or `tailwind.config.js` assumptions.
- React `shadcn/ui` imports, JSX syntax, or `lucide-react` (use Vue SFCs and `lucide-vue-next`).
- Hardcoded `/...` root asset paths that break on GitHub Pages subpaths.
- Verbose comments explaining standard logic.
- Mock test suites or testing configuration files.
