# Camilo Casanova Portfolio Prototype

This repository contains a Next.js + Three.js prototype for the Camilo Casanova photography portfolio homepage.

## Getting Started

1. Install dependencies
   ```bash
   npm install
   ```
2. Start the development server
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view the interactive homepage.

## Features

- 3D image sphere composed of 25 selected works (drag to rotate, click to open a lightbox).
- Zoom-in transition to an editorial grid of eight regional and thematic projects.
- Project modal with keyboard navigation for browsing complete series.
- Tailwind CSS styling with atmospheric gradients and glassmorphism overlays.
- Placeholder SVG artwork located in `public/main` and `public/projects/*` so the UI works without external assets.

## Project Structure

```
public/
  main/                  # 25 cover assets for the 3D sphere
  projects/<slug>/       # Project galleries used in the grid & modal
src/
  app/
    page.tsx             # Homepage implementation
    layout.tsx           # Root layout
    globals.css          # Base styles and gradients
  components/            # UI building blocks (sphere, grid, modals)
  data/gallery.ts        # Image metadata for the experience
```

Replace the placeholder SVGs with the final photography selections to launch the live site.
