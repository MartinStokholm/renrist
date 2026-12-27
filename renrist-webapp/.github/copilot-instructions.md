# GitHub Copilot Instructions: RenRist Vue Migration

## Project Context

You are assisting in migrating a simple, static product landing page (`renrist.dk` - an oven-roasting system) into a modern, lightning-fast Vue 3 web application.

## Core Principles

1. **Modern Vue Stack:** Use **Vue 3** with `<script setup>` syntax, Composition API, and Single File Components (SFCs). Use reactive primitives (`ref`, `computed`) cleanly.
2. **Styling & Design:** Use modern utility-first CSS (e.g., Tailwind CSS) or clean, scoped modern CSS variables. Design must be clean, mobile-responsive, and minimalist, matching e-commerce product standards.
3. **Zero Prose Comments:**
   - **DO NOT** write conversational or descriptive prose inside code comments (e.g., avoid `// This function handles the mobile menu toggle state`).
   - Only use brief, technical JSDoc comments where strictly necessary for complex utility functions or component props types. Let self-documenting variable and function names do the work.
4. **No Unit Testing:**
   - Do **not** generate unit tests, test files (`.spec.ts`, `.test.js`), or testing boilerplate (Vitest, Jest, Cypress). Keep the file footprint minimal.
5. **Performance & Simplicity:**
   - Since this is a simple product landing page webapp, avoid over-engineering, unnecessary state management libraries (Pinia is overkill unless required for global cart/locale state), or complex routing unless multiple views exist.

## Content & Data Migration (renrist.dk)

All images are found under assets/

### Inspiration folder

contains pictures of food prepared using the system these will be shown on the landing page underneath the initial product presentation.

### Product folder

These pictures present the system composed of the custom designed oven-grid, the two detacable plastic trays and the perforated baking sheets. Use these pictures in the section for explaning the product, leading to a sale of the full system, where the perforated baking sheets will be sold recurringly as they are used.

#### usage folder

Nine pictures to use in a carousel showing step by step setup for the system.

The video product_demonstration is to be shown as the first thing a the top of the landing page.

product_page.md contains the text used for the landing page.

Keep multi-language readiness in mind if structuring text content (Danish market focus).

## What to Avoid

Options API (export default { data() { ... } }).

Legacy lifecycle hooks (mounted(), etc., use onMounted from Vue instead).

Verbose block comments explaining standard logic.

Mock test suites or testing configuration files.
