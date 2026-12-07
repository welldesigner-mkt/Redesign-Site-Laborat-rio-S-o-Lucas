<div align="center">

<h1>Laboratório São Lucas — Redesign Web Experience</h1>

<p>
  <strong>Quality, technology, and compassionate care for a healthier life.</strong><br />
  Complete conceptual redesign of Laboratório São Lucas (Teresópolis/RJ), evolving the legacy WordPress website at <a href="https://saolucas.net/site/">saolucas.net/site</a> into a modern <code>1440px</code> React 19 + TypeScript application with <strong>Manrope</strong> typography and Motion UI.
</p>

<p>
  <a href="./README.md">Português</a> · <strong>English</strong>
</p>

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-26347A?style=for-the-badge&logo=react&logoColor=2BB0ED" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-26347A?style=for-the-badge&logo=typescript&logoColor=2BB0ED" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-26347A?style=for-the-badge&logo=tailwindcss&logoColor=2BB0ED" alt="Tailwind CSS v4" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-26347A?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-26347A?style=for-the-badge&logo=framer&logoColor=FFFFFF" alt="Motion" /></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-Prototype-26347A?style=for-the-badge&logo=figma&logoColor=2BB0ED" alt="Figma" /></a>
</p>

</div>

---

## Redesign Background & Value

**Laboratório São Lucas** has served Teresópolis/RJ since 1980 in diagnostic medicine. This portfolio project is a **complete redesign of the official legacy site ([saolucas.net/site](https://saolucas.net/site/))** originally built with WordPress/Divi, transforming it from a static brochure site into a fast, accessible web experience while keeping authentic brand assets and content.

### Before vs. After Highlights

- **Architecture:** Migrated from monolithic WordPress/Divi pages to a modular **React 19 + TypeScript + Vite 8** SPA with route synchronization and lazy-loaded heavy data (`/exames`).
- **370-Exam Clinical Manual (`/exames`):** Structured and imported all **370 laboratory exams** from [saolucas.net/site/exames/](https://saolucas.net/site/exames/) into a fast A–V indexed, searchable directory with structured preparation, collection, interpretation, and reference ranges.
- **Visual Design & Craft:** Full `1440px` desktop hierarchy modeled after the Figma prototype, unified **Manrope** typeface, pure HTML/CSS/SVG vector composition for the `+40 anos de experiência` showcase, continuous automatic marquee for all 15 accepted health plans, and clean 2-unit spotlight cards (`Matriz` & `Shopping Várzea`).
- **Real Lead Flows & Testing:** Validated home-collection request builder pre-filling WhatsApp messages cleanly and verified routing, filters, and form validation with `node:test`.

### Running Locally

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

## License

Released under the [`MIT`](./LICENSE) License.
