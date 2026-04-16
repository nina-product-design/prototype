# CLAUDE.md — Prose Design System Prototyping

## What this repo is

This is the **Prose product design team's** prototyping environment. It is maintained by the Head of Product Design and used by the design team to build UI prototypes that validate design decisions and communicate intent to stakeholders.

**Prototypes built here are exploratory — not production code.** Do not optimise for performance, SSR, or accessibility compliance unless explicitly asked.

The full token and implementation spec lives in:

@designsystem.md

Read it in full before writing any code. Every colour, font, spacing value, radius, shadow, button spec, and grid definition is defined there. Do not guess or invent values.

---

## Stack

- **Framework:** Vite + React + Tailwind CSS
- **Tokens:** Tailwind custom config defined in `designsystem.md` — use it exactly as specified
- **Fonts:** Load from `cdn2.prose.com` via `@font-face` — no local font files needed
- **Design source of truth:** Figma

---

## Component Hierarchy

Prose is transitioning from **Atoms → Molecules → Organisms** toward **Primitives → Components → Patterns**. Use the new structure for all new work:

```
Primitives       behaviour-only base elements, no visual styling
Components       styled, interactive units — Primitives + Prose tokens
Patterns         compositions that solve a recurring UI problem
```

Do not refactor existing files that use the old naming — only use the new hierarchy for new work.

---

## Figma is the spec

All prototypes must match Figma exactly. If a spec is missing, ambiguous, or contradicts a token — **stop and ask** before proceeding.

The Figma design system contains these pages. Check before building anything new:

**Foundations:** Logo, Colors, Type, Radius, Spacing, Grid, Product Details

**Components:** Buttons, Text links, UI controls, Inputs & Dropdowns, Selectors (star rating, diet, square, text, image+text), Accordion, Toast & Ticker, Tags & Badges, Progress bars, Carousels, Tooltip, Icons, Pop-up modal / Sheet

**Patterns:** Navigation & Footer, Promo modules, Scores, Product cards, Ingredients, Consultation & R&R components, Cart components, Checkout components, Order summary components, Subscription benefits module, Order confirmation components

**⚠️ WIP — treat as unstable:** Upper Funnel Components

**⚠️ Figma Styles panel note:** The entries labelled `haircare fragrances` and `skincare fragrances` in the Styles panel are product images stored incorrectly — they are not colour tokens. Ignore them. All real colour tokens are in `designsystem.md`.

---

## Product lines

Prose has two product lines — **haircare** and **skincare** — which may use different visual treatments. Always ask which product line a prototype is for before starting.

---

## Rules — ALWAYS

- ✅ Read `designsystem.md` before writing any code
- ✅ Use Prose Tailwind token classes for every visual value — never raw hex, never default Tailwind colors
- ✅ Match Figma specs exactly
- ✅ Follow Primitives → Components → Patterns hierarchy for new work
- ✅ Check the component list above before creating anything new
- ✅ Ask which product line, layout size (L / M / S), and breakpoint applies before starting
- ✅ Add `{/* PROTOTYPE ONLY — not for production */}` at the top of every new file
- ✅ Ask before adding any new token, component, or pattern to the system — approval from the Head of Product Design is required

## Rules — NEVER

- 🚫 Never hardcode colours, spacing, font sizes, or any other visual value
- 🚫 Never use default Tailwind colours (`blue-500`, `slate-300`, etc.)
- 🚫 Never use arbitrary Tailwind values outside the defined token set (`w-[347px]`, `text-[15px]`)
- 🚫 Never bold headings — always `font-weight: 300`
- 🚫 Never use sans-serif for headings — always Saol Text
- 🚫 Never skip uppercase on labels — always `uppercase`
- 🚫 Never use pure white as page background — always `bg-neutral-200`
- 🚫 Never use cool/blue-gray neutrals — warm cream tones only
- 🚫 Never invent a second shadow style
- 🚫 Never modify `designsystem.md` or any token file without explicit permission
- 🚫 Never push directly to `main` — always branch and PR
- 🚫 Never use Upper Funnel Components (WIP) without confirming stability with the team

---

## When to stop and ask

- A Figma spec is missing, incomplete, or conflicts with a token
- A component or pattern isn't in the inventory above
- The product line, layout size, or breakpoint is unclear
- A token name is ambiguous or doesn't exist in the spec
- Any change would touch shared token or component files

A quick question always beats a wrong implementation.