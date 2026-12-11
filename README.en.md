<div align="center">

<p align="right">
  <a href="./README.md">🇧🇷 Versão em Português</a> · <strong>🇺🇸 English</strong>
</p>

<a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
  <img src="./.github/assets/readme-banner.png" alt="Laboratório São Lucas — Desktop and Mobile Web Redesign" width="100%" />
</a>

<br /><br />

# Laboratório São Lucas | Redesign & Front-End Case Study

**Diagnostic precision, modern `1440px` visual hierarchy, and instant search across 361 clinical laboratory exams.**

<p>
  <a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/View_Live_Site_%E2%86%97-2BB0ED?style=for-the-badge&logo=netlify&logoColor=081130" alt="View live site at saolucaslaboratorios.netlify.app" />
  </a>
  <a href="https://saolucas.net/site/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Legacy_Site_(Reference)_%E2%86%97-141F48?style=for-the-badge&logo=wordpress&logoColor=2BB0ED" alt="Legacy Site saolucas.net/site" />
  </a>
</p>

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-081130?style=for-the-badge&logo=react&logoColor=2BB0ED" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-081130?style=for-the-badge&logo=typescript&logoColor=2BB0ED" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-081130?style=for-the-badge&logo=tailwindcss&logoColor=2BB0ED" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-081130?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-081130?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Prototype-081130?style=for-the-badge&logo=figma&logoColor=2BB0ED" alt="Figma" /></a>
</p>

<p>
  <a href="#context--problem-solved">Context</a> ·
  <a href="#live-walkthrough">Live Walkthrough</a> ·
  <a href="#before-vs-after">Before vs. After</a> ·
  <a href="#from-figma-to-code">From Figma to Code</a> ·
  <a href="#stack--performance">Stack & Performance</a> ·
  <a href="#running-locally">Run Locally</a>
</p>

</div>

> **Portfolio Context:** This project is a **complete redesign of Laboratório São Lucas's legacy WordPress website ([saolucas.net/site](https://saolucas.net/site/))**, preserving authentic brand photography, 15 insurance partners, and the cleaned official 361-exam manual inside a fast React 19 + TypeScript application.

---

## Context & Problem Solved

**Laboratório São Lucas** has operated in diagnostic medicine in Teresópolis (RJ) since 1980, offering on-site testing, home sample collection, and 15 accepted health plans.

**What this redesign improves over the legacy website:**

- **Turns a dense text dump into a visual searchable directory:** all **361 cleaned clinical exams** from [saolucas.net/site/exames/](https://saolucas.net/site/exames/) are indexed inside `/exames` with real-time search, popular query shortcuts, quick category filters (`Todos`, `Sem jejum`, `Com jejum`, `Sangue`, `Urina`), one-click prep copying, scannable 3-column summary cards, and an accessible detail dialog.
- **Unifies layout inside a `1440px` grid:** clean sticky navbar across 6 core routes (`Sobre nós`, `Unidades`, `Exames`, `Coleta Domiciliar`, `Resultados`, `Convênios`), a direct **Ver resultados** Hero CTA, and an accessible Home **FAQ** section.
- **Highlights active collection units & health plans:** large visual cards spotlighting the two Teresópolis units (**Matriz** and **Shopping Várzea**) with full street addresses, direct **Google Maps** links, and a continuous automatic marquee for all 15 accepted plans.
- **Streamlines home collection requests:** validated patient intake form producing pre-formatted WhatsApp booking payloads.

---

## Live Walkthrough

### New Redesign (`React 19 + Tailwind v4 · 1440px`)

Smooth walkthrough of the redesigned Home page, continuous insurance marquee, unit spotlights, instant `/exames` search, and structured clinical detail modal:

<div align="center">
  <a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
    <img src="./.github/assets/sao-lucas-demo.gif" alt="Walkthrough GIF of the redesigned Laboratório São Lucas website and exam search" width="100%" />
  </a>
</div>

### Legacy Origin Website (`saolucas.net/site/`)

Capture of the original WordPress/Divi production site used as the redesign baseline, showing the older layout and unindexed plain-text exam catalog:

<div align="center">
  <img src="./.github/assets/legacy-demo.gif" alt="Walkthrough GIF of the legacy WordPress website at saolucas.net/site" width="100%" />
</div>

---

## Before vs. After

Side-by-side comparison contrasting the legacy WordPress pages with the Figma-driven React + Tailwind v4 redesign:

<div align="center">
  <img src="./.github/assets/antes-vs-depois.png" alt="Side-by-side comparison between legacy saolucas.net/site and the React 19 redesign" width="100%" />
</div>

| Area | Legacy Site (`saolucas.net/site/`) | New Redesign (`React 19 + Vite 8 + Tailwind v4`) |
| :--- | :--- | :--- |
| **Architecture** | WordPress + Divi coupled page loads | Modular **React 19 + TypeScript** SPA with route-level `React.lazy` on `/exames` |
| **Exam Directory** | Static 370-line text list with no live filter | Cleaned **361-exam** catalog, 3-column cards, prominent search, quick prep/sample filters & copy-prep dialog |
| **Grid & Typeface** | Fragmented WordPress blocks | Consistent **`1440px`** container, unified **Manrope** font (`300–800`), accessible FAQ & `tabular-nums` |
| **Units & Insurances** | Plain text listing including outdated clinic info | Visual showcase for **Matriz** & **Shopping Várzea** with **Google Maps** links + auto-scrolling 15-plan marquee |
| **Booking Flow** | Generic links without pre-validation | Validated home-collection intake generating formatted WhatsApp messages |

---

## From Figma to Code

### Visual Exam Directory (`/exames`)

<div align="center">
  <a href="https://saolucaslaboratorios.netlify.app/" target="_blank" rel="noreferrer">
    <img src="./.github/assets/exames-preview.png" alt="Visual 3-column exam directory with prominent search input" width="100%" />
  </a>
</div>

### Color Palette & Craft Decisions

- **Color tokens:** `#26347A` (Royal Indigo hero & headers), `#081130` (Midnight Navy contrast bands), `#2BB0ED` (Sky Cyan primary CTAs), `#E1F2FE` (Ice Blue service cards), and `#1A9E52` (WhatsApp CTA).
- **Single cohesive typeface:** **Manrope** mapped via Tailwind CSS v4 `@theme` in `src/index.css`, enforcing `≥ 16px` mobile input typography to prevent unwanted iOS zoom.
- **Vector HTML/CSS composition:** the `+40 anos de experiência` reception cutout uses SVG `<clipPath>` + semantic HTML/CSS for crisp scaling.
- **Lean architecture:** TypeScript `strict` mode, modular components without dead code, background `inert` isolation, scroll-lock, focus restoration on `Escape` dismissal, and SPA static host rewrites.

---

## Stack & Performance

- **Core Stack:** React 19, TypeScript, Tailwind CSS v4, Vite 8, Motion (`motion/react` with `<MotionConfig reducedMotion="user">`).
- **Automated Checks:** pure routing, exam/insurance search, and form validation logic verified via `node:test` (`npm test`).

### Running Locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # tsc --noEmit
npm test        # node:test unit suite
npm run build   # production bundle
```

---

## License

Personal portfolio project released under the [`MIT`](./LICENSE) License.
