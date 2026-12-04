# L1N4 Portfolio

A polished, responsive personal portfolio for L1N4, a Full Stack Developer. It presents selected work, technical interests, background, and contact links in English and Khmer.

**Repository:** [github.com/muoylyna/L1N4-Portfolio](https://github.com/muoylyna/L1N4-Portfolio)

## Features

- Responsive portfolio layout with an animated galaxy-inspired project preview.
- English and Khmer language switching.
- About, skills, projects, certificates, and contact sections.
- Project detail dialog with technology tags and optional repository/demo links.
- Accessible navigation, keyboard controls, and reduced-motion support.
- Contact form that opens a prefilled email in the visitor's mail app.

## Technologies

- React 18
- TypeScript
- Vite
- Lucide React
- CSS

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
git clone https://github.com/muoylyna/L1N4-Portfolio.git
cd L1N4-Portfolio
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173/`) when the development server is ready.

## Production build

```bash
npm run build
npm run preview
```

## Project screenshots

Screenshots can be added under `docs/screenshots/` and embedded here when available.

## Portfolio content

- Update bilingual site content and layout in `src/App.tsx`.
- Edit project titles, descriptions, technologies, links, and optional preview images in `src/projects.ts`.
- Store project images under `public/projects/` and reference them with paths such as `/projects/my-project.webp`.
- The profile images are stored in `public/`.

## Author

**L1N4** — [GitHub](https://github.com/muoylyna)
