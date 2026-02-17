# SmartPSS Lite

## Overview
A React + TypeScript frontend application built with Vite, featuring a landing page for "SmartPSS Lite" software. Uses Tailwind CSS v4, Radix UI, MUI, and various other UI libraries.

## Project Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin), Emotion (for MUI)
- **UI Libraries**: Radix UI, MUI, shadcn/ui components, Lucide icons
- **Routing**: React Router v7
- **Animation**: Motion (Framer Motion successor)

## Project Structure
```
src/
  main.tsx              - App entry point
  styles/               - Global styles (fonts, theme, tailwind)
  app/
    App.tsx             - Root component
    routes.ts           - Route definitions
    components/         - Reusable components (Navbar, Hero, Features, Footer, modals, etc.)
    components/ui/      - shadcn/ui primitives
    components/figma/   - Figma-generated components
    context/            - React context providers (Admin, Analytics, Settings, Support)
    pages/              - Page components (Home, Admin)
```

## Development
- **Dev server**: `npm run dev` (Vite on port 5000, host 0.0.0.0)
- **Build**: `npm run build` (outputs to dist/)
- **Deployment**: Static site deployment from dist/

## Recent Changes
- Configured Vite for Replit environment (port 5000, allowedHosts)
- Added .gitignore
- Added @types/node for TypeScript support
