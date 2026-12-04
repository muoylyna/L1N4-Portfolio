# L1N4 — Developer Portfolio

A responsive personal portfolio for L1N4, a Full Stack Developer. The site presents an introduction, skills, selected work, about information, certificates, and contact options in English and Khmer.

## Features

- React, TypeScript, and Vite.
- Responsive layouts for desktop and mobile.
- English and Khmer language switching, with Khmer font support.
- Reduced-motion support and interactive project detail views.
- Editable project data and optional local screenshots.
- Contact links and a form that opens a prefilled email in the visitor's mail app.

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Editing portfolio content

- Update bilingual site content in `src/App.tsx`.
- Add project details, links, technologies, and optional screenshots in `src/projects.ts`.
- Store project screenshots in `public/projects/` and reference them with a public path such as `/projects/my-project.webp`.
- The current project entries are editable placeholders; replace them with verified project information.
- The Hero and About sections use `public/profile-photo-transparent.png`. The original and light-gray photo versions are retained in `public/`.

## Project structure

```text
public/       Static images and project assets
src/          React application, styles, and project data
index.html    Page metadata and font loading
```
