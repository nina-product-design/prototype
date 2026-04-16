# Prose Design System

You are setting up or working in a Prose design system prototype. Follow every rule below.

## Project Setup

If this folder does NOT already have a `package.json` with Vite configured:
1. Scaffold a new Vite + React + Tailwind project in the current folder
2. Add the @font-face declarations from the Fonts section below into `src/index.css` (fonts load from cdn2.prose.com — no download needed)
3. Replace `tailwind.config.js` with the Tailwind Config below
4. Run `npm install`
5. Start the dev server and give the user the localhost URL

If the project is already set up, skip straight to building.

---

## Design Personality

Prose has an **editorial, warm, premium** aesthetic — upscale magazine, not SaaS dashboard.

- **Saol Text** serif headings: elegant, editorial character
- Warm neutral palette (creams and tans, never cool grays)
- **Simplon Mono** uppercase labels: structured, typographic contrast
- Coral accent (`#F69371`): single pop of energy, reserve for primary CTAs
- Generous whitespace — never cram elements
- One subtle shadow only — restraint is the default

---

## Typography

Three font families only. Never use any others.

### Font Families
| Role     | Family            | Tailwind Class  |
|----------|-------------------|-----------------|
| Headings | **Saol Text**     | `font-heading`  |
| Body     | **Simplon Norm**  | `font-body`     |
| Labels   | **Simplon Mono**  | `font-label`    |

### Headings — Saol Text, weight 300 (light)
Always light weight. Never bold headings. Tight negative letter-spacing.

| Level | Size  | Line Height    | Letter Spacing | Tailwind                    |
|-------|-------|----------------|----------------|-----------------------------|
| H1    | 48px  | 110% (52.8px)  | -1.44px        | `font-heading text-5xl`     |
| H2    | 40px  | 110% (44px)    | -1.2px         | `font-heading text-4xl`     |
| H3    | 32px  | 110% (35.2px)  | -0.96px        | `font-heading text-3xl`     |
| H4    | 24px  | 110% (26.4px)  | -0.72px        | `font-heading text-2xl`     |
| H5    | 20px  | 120% (24px)    | -0.6px         | `font-heading text-xl`      |
| H6    | 16px  | 120% (19.2px)  | -0.48px        | `font-heading text-base`    |

### Body — Simplon Norm (Regular 400, Medium 500, Italic)
| Token  | Size | Line Height   | Letter Spacing (reg) | Tailwind                 |
|--------|------|---------------|----------------------|--------------------------|
| body-1 | 24px | 150% (36px)   | 0.48px               | `font-body text-2xl`     |
| body-2 | 20px | 150% (30px)   | 0.4px                | `font-body text-xl`      |
| body-3 | 16px | 150% (24px)   | 0.32px               | `font-body text-base`    |
| body-4 | 14px | 150% (21px)   | 0.28px               | `font-body text-sm`      |
| body-5 | 12px | 150% (18px)   | 0.24px               | `font-body text-xs`      |
| body-6 | 10px | 150% (15px)   | 0.2px                | `font-body text-[10px]`  |

### Labels — Simplon Mono, ALWAYS UPPERCASE
| Token   | Size | Line Height    | Letter Spacing | Tailwind                                          |
|---------|------|----------------|----------------|---------------------------------------------------|
| label-1 | 14px | 120% (16.8px)  | 1.12px         | `font-label text-sm uppercase tracking-wider`     |
| label-2 | 12px | 120% (14.4px)  | 0.96px         | `font-label text-xs uppercase tracking-wide`      |
| label-3 | 10px | 120% (12px)    | 0.8px          | `font-label text-[10px] uppercase tracking-wide`  |

---

## Colors

Always use Tailwind token classes. Never raw hex. Never default Tailwind colors.

### Primary (olive green)
| Token       | Hex       | Tailwind          | Use                                    |
|-------------|-----------|--------------------|----------------------------------------|
| primary-100 | `#DCE0D2` | `bg-primary-100`   | Light background highlights            |
| primary-200 | `#B9C2A6` | `bg-primary-200`   | Hover states on light primary bg       |
| primary-300 | `#4D523C` | `bg-primary-300`   | Primary button backgrounds, icons      |
| primary-400 | `#323429` | `bg-primary-400`   | Darkest green, high-contrast text      |

### Neutral (warm grays + cream)
| Token       | Hex       | Tailwind           | Use                                     |
|-------------|-----------|---------------------|-----------------------------------------|
| neutral-100 | `#FFFFFF` | `bg-neutral-100`    | Card/panel backgrounds, button text     |
| neutral-200 | `#F9F7F2` | `bg-neutral-200`    | **Page background** (never pure white)  |
| neutral-300 | `#F1ECE0` | `bg-neutral-300`    | Card backgrounds, secondary panels      |
| neutral-400 | `#E2D9C2` | `bg-neutral-400`    | Borders, dividers (warm)                |
| neutral-500 | `#C8BFA8` | `bg-neutral-500`    | Disabled/muted borders                  |
| neutral-600 | `#EAEAEA` | `bg-neutral-600`    | Light dividers (cool gray)              |
| neutral-700 | `#A6A6A6` | `text-neutral-700`  | Placeholder text, disabled icons        |
| neutral-800 | `#6C6C6C` | `text-neutral-800`  | Secondary text                          |
| neutral-900 | `#161716` | `text-neutral-900`  | Primary text (near-black)               |

### Accent (coral / salmon)
| Token      | Hex       | Tailwind         | Use                                |
|------------|-----------|-------------------|------------------------------------|
| accent-100 | `#FCDED3` | `bg-accent-100`  | Light accent background            |
| accent-200 | `#F69371` | `bg-accent-200`  | **Primary CTA buttons**, links     |
| accent-300 | `#C5765A` | `bg-accent-300`  | Hover/pressed on accent            |

### Secondary (steel blue)
| Token          | Hex       | Tailwind            | Use                         |
|----------------|-----------|----------------------|-----------------------------|
| secondary-100  | `#D0E2E8` | `bg-secondary-100`  | Info panel backgrounds      |
| secondary-200  | `#A2C6D1` | `bg-secondary-200`  | Secondary buttons, borders  |
| secondary-300  | `#88ACB7` | `bg-secondary-300`  | Hover/active on secondary   |

### Tertiary (lavender)
| Token          | Hex       | Tailwind            | Use                         |
|----------------|-----------|----------------------|-----------------------------|
| tertiary-100   | `#F9F9FE` | `bg-tertiary-100`   | Light purple background     |
| tertiary-200   | `#EAD7F3` | `bg-tertiary-200`   | Purple highlights, tags     |
| tertiary-300   | `#BBACC2` | `bg-tertiary-300`   | Purple borders, muted text  |

### Highlight (lime)
| Token          | Hex       | Tailwind            | Use                     |
|----------------|-----------|----------------------|-------------------------|
| highlight-100  | `#F6FFCD` | `bg-highlight-100`  | Highlight background    |
| highlight-200  | `#ECFF92` | `bg-highlight-200`  | Strong highlight, badges|

### Success / Error
| Token       | Hex       | Tailwind           | Use                             |
|-------------|-----------|---------------------|---------------------------------|
| success-100 | `#BED9C7` | `bg-success-100`   | Success background              |
| success-200 | `#2E844A` | `text-success-200` | Success text, checkmarks        |
| error-100   | `#E8CAC6` | `bg-error-100`     | Error background                |
| error-200   | `#B45446` | `text-error-200`   | Error text, destructive actions |

### Common Pairings
| Context           | Background    | Text/Icon     | Border        |
|-------------------|---------------|---------------|---------------|
| Page              | neutral-200   | neutral-900   | —             |
| Card              | neutral-100   | neutral-900   | neutral-400   |
| Primary button    | primary-300   | neutral-100   | —             |
| Accent CTA        | accent-200    | neutral-100   | —             |
| Disabled          | —             | neutral-700   | neutral-500   |

---

## Spacing

4px base grid. Only these values.

| Value | Tailwind | Use                          |
|-------|----------|------------------------------|
| 0     | `0`      | No spacing                   |
| 4px   | `1`      | Tight internal padding       |
| 8px   | `2`      | Compact gaps, icon spacing   |
| 12px  | `3`      | Default inner padding        |
| 16px  | `4`      | Standard gap                 |
| 24px  | `6`      | Card padding, section gaps   |
| 32px  | `8`      | Large section spacing        |
| 48px  | `12`     | Major section breaks         |
| 64px  | `16`     | Hero/page-level breaks       |
| 80px  | `20`     | Largest spacing              |

---

## Border Radius

| Value  | Tailwind             | Use                           |
|--------|----------------------|-------------------------------|
| 0      | `rounded-none`       | Sharp corners                 |
| 4px    | `rounded`            | Small chips, tags             |
| 10px   | `rounded-[10px]`     | Buttons, inputs               |
| 12px   | `rounded-xl`         | Cards, panels                 |
| 20px   | `rounded-[20px]`     | Large cards, modals           |
| 60px   | `rounded-[60px]`     | Pills, badges                 |
| 400px  | `rounded-full`       | Avatars, circular buttons     |

---

## Shadow

One shadow only. Use sparingly: `shadow-[2px_2px_3px_#eaeaea]`

---

## Grid & Layout

| Breakpoint | Columns | Gutter | Side Padding | Tailwind                         |
|------------|---------|--------|--------------|----------------------------------|
| Large      | 12      | 24px   | 48px         | `grid grid-cols-12 gap-6 px-12` |
| Medium     | 6       | 16px   | 20px         | `grid grid-cols-6 gap-4 px-5`   |
| Small      | 4       | 16px   | 24px         | `grid grid-cols-4 gap-4 px-6`   |

Page wrapper: `mx-auto min-w-[960px] max-w-[1440px] px-8`

---

## Tailwind Config

Use this exact config for `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      primary: { 100: "#DCE0D2", 200: "#B9C2A6", 300: "#4D523C", 400: "#323429" },
      neutral: { 100: "#FFFFFF", 200: "#F9F7F2", 300: "#F1ECE0", 400: "#E2D9C2", 500: "#C8BFA8", 600: "#EAEAEA", 700: "#A6A6A6", 800: "#6C6C6C", 900: "#161716" },
      accent: { 100: "#FCDED3", 200: "#F69371", 300: "#C5765A" },
      secondary: { 100: "#D0E2E8", 200: "#A2C6D1", 300: "#88ACB7" },
      tertiary: { 100: "#F9F9FE", 200: "#EAD7F3", 300: "#BBACC2" },
      highlight: { 100: "#F6FFCD", 200: "#ECFF92" },
      success: { 100: "#BED9C7", 200: "#2E844A" },
      error: { 100: "#E8CAC6", 200: "#B45446" },
    },
    fontFamily: {
      heading: ['"Saol Text"', "serif"],
      body: ['"Simplon Norm"', "sans-serif"],
      label: ['"Simplon Mono"', "monospace"],
    },
    extend: {
      boxShadow: { prose: "2px 2px 3px #eaeaea" },
      borderRadius: { 10: "10px", 12: "12px", 20: "20px", 60: "60px" },
    },
  },
  plugins: [],
};
```

---

## Fonts — CDN (no download needed)

Fonts load directly from cdn2.prose.com. No local font files required.

### @font-face declarations for src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Saol Text — Headings */
@font-face { font-family: "Saol Text"; src: url("https://cdn2.prose.com/build/client/fonts/saol-text-light.woff2") format("woff2"); font-weight: 300; font-style: normal; font-display: swap; }

/* Simplon Norm — Body */
@font-face { font-family: "Simplon Norm"; src: url("https://cdn2.prose.com/build/client/fonts/SimplonNorm-Light-WebS.woff2") format("woff2"); font-weight: 300; font-style: normal; font-display: swap; }
@font-face { font-family: "Simplon Norm"; src: url("https://cdn2.prose.com/build/client/fonts/SimplonNorm-Regular-WebS.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: "Simplon Norm"; src: url("https://cdn2.prose.com/build/client/fonts/SimplonNorm-Medium-WebS.woff2") format("woff2"); font-weight: 500; font-style: normal; font-display: swap; }
@font-face { font-family: "Simplon Norm"; src: url("https://cdn2.prose.com/build/client/fonts/SimplonNorm-Bold-WebS.woff2") format("woff2"); font-weight: 700; font-style: normal; font-display: swap; }

/* Simplon Mono — Labels (ALWAYS UPPERCASE) */
@font-face { font-family: "Simplon Mono"; src: url("https://cdn2.prose.com/build/client/fonts/SimplonMono-Regular-WebS.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: "Simplon Mono"; src: url("https://cdn2.prose.com/build/client/fonts/SimplonMono-Medium-WebS.woff2") format("woff2"); font-weight: 500; font-style: normal; font-display: swap; }

body {
  background-color: #F9F7F2;
  color: #161716;
  font-family: "Simplon Norm", sans-serif;
}
```

---

## Buttons

All buttons use **Simplon Mono** (font-label), 12px, weight 500, uppercase, tracking 0.96px. Pill-shaped with `rounded-[60px]`. Height 44px, padding `px-8 py-3.5`.

### Appearances (exact Figma values)

| Appearance | Default | Hover | Disabled |
|---|---|---|---|
| **Primary Light** | `bg-primary-400 text-neutral-100` | `bg-primary-300 text-neutral-100` | `bg-neutral-800 text-neutral-100` |
| **Primary Dark** | `bg-neutral-100 text-primary-400` | `bg-primary-100 text-primary-400` | `bg-neutral-800 text-neutral-100` |
| **Secondary Light** (outlined) | `border border-primary-400 text-primary-400` | `bg-primary-300 text-neutral-100` (fills solid) | `border border-neutral-700 text-neutral-700` |
| **Secondary Dark** (outlined, for dark bgs) | `border border-neutral-100 text-neutral-100` | `bg-neutral-100 text-primary-400` (fills solid) | `border border-neutral-700 text-neutral-700` |
| **Accent** | `bg-accent-200 text-primary-400` | `bg-accent-300 text-neutral-100` | — |
| **Destructive** (outlined) | `border border-error-200 text-error-200` | `bg-error-200 text-neutral-100` (fills solid) | — |

### Loading State
`bg-neutral-800` with a white spinning icon replacing the label text.

### Sizes
- **Fit content**: `w-auto h-[44px] px-8 py-3.5`
- **Full width**: `w-full h-[44px] px-8 py-3.5`

### Floating
Add `shadow-[2px_2px_3px_#eaeaea]` to any button for the floating variant.

### Button base classes
```
font-label text-xs font-medium uppercase tracking-[0.96px] rounded-[60px] h-[44px] px-8 py-3.5 transition-colors
```

---

## Logo

The Prose wordmark is available as an inline SVG component at `src/components/Logo/Logo.tsx`.

### Usage
```tsx
import { Logo } from "../components/Logo";

<Logo variant="dark" height={32} />
<Logo variant="light" height={24} />
```

### Props
| Prop      | Type              | Default  | Description                                      |
|-----------|-------------------|----------|--------------------------------------------------|
| variant   | `"dark" \| "light"` | `"dark"` | Dark (primary-400) for light bgs, Light (neutral-100) for dark bgs |
| height    | `number`          | `32`     | Height in px — width scales proportionally (≈3.46:1 aspect ratio) |
| className | `string`          | `""`     | Additional classes                               |

### Color mapping
| Variant | Token used       | Hex       | Use on                |
|---------|------------------|-----------|-----------------------|
| dark    | `primary-400`    | `#323429` | Light/neutral backgrounds |
| light   | `neutral-100`    | `#FFFFFF` | Dark/primary backgrounds  |

The SVG uses `currentColor` so it inherits from the Tailwind text color class applied by the variant.

---

## Hard Rules

1. Never use default Tailwind colors (blue-500, slate-300, etc.)
2. Never use arbitrary values (w-[347px], text-[15px], p-[13px])
3. Never bold headings — always font-weight 300
4. Never use sans-serif for headings — always Saol Text
5. Never forget uppercase on labels — ALWAYS uppercase
6. Never use cool/blue-gray neutrals — warm cream tones only
7. Never skip letter-spacing on body text and labels
8. Never invent a second shadow
9. Never use pure white as page background — always neutral-200
10. Never use raw hex in components — always Tailwind token classes
