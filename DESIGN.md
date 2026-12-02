---
name: Dheovan Winata Alvian — Jakarta AI & Software Route Atlas
description: Personal engineering portfolio built as an uncoated Jakarta commuter transit route atlas.
colors:
  map-ground: "#F5F3EE"
  map-surface: "#ECE8DF"
  map-card: "#FAF8F3"
  map-ink: "#181A1F"
  map-ink-soft: "#2D3138"
  map-muted: "#4A4E57"
  transit-emerald: "#008844"
  transit-emerald-action: "#007A3D"
  transit-emerald-action-hover: "#006331"
  transit-red: "#D63329"
  transit-red-text: "#B8251E"
  dark-ground: "#111315"
  dark-surface: "#181B1F"
  dark-card: "#1F2329"
  dark-card-hover: "#262B33"
  dark-ink: "#F2EFE9"
  dark-ink-soft: "#D6D3CD"
  dark-muted: "#A9AFB8"
  dark-emerald-text: "#34D399"
  dark-red-text: "#F87171"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  xs: "2px"
  sm: "4px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.transit-emerald-action}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.transit-emerald-action-hover}"
  button-secondary:
    backgroundColor: "{colors.map-surface}"
    textColor: "{colors.map-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
---

# Design System

## Overview

The portfolio uses a **Jakarta Commuter Route Atlas** visual system: uncoated off-white map stock (`#F5F3EE`) paired with deep charcoal ink (`#181A1F`), GoRide transit emerald (`#008844` / `#007A3D`), and signal red (`#D63329`), plus a **Night Transit Atlas** dark mode (`html[data-color-mode="dark"]`). Projects are represented as interactive transit stations (`ST-01` through `ST-05`), with `?station=ST-0X` URL deep-linking.

## Colors

- **Light Ground & Surfaces:** `#F5F3EE` (`--map-ground`), `#ECE8DF` (`--map-surface`), `#FAF8F3` (`--map-card`).
- **Dark Ground & Surfaces:** `#111315` (`--map-ground`), `#181B1F` (`--map-surface`), `#1F2329` (`--map-card`), `#262B33` (`--map-card-hover`).
- **Ink:** `#181A1F` / `#F2EFE9` (`--map-ink`), `#2D3138` / `#D6D3CD` (`--map-ink-soft`), `#4A4E57` / `#A9AFB8` (`--map-muted`).
- **Transit Accents:** `#008844` (Full-Stack/Field route line), `#007A3D` / `#34D399` (accessible emerald CTA & status text), `#D63329` (AI/ML route line & 2025 Express badges), `#B8251E` / `#F87171` (accessible red text).
- **SVG Variables:** `--svg-node-fill`, `--svg-node-stroke`, `--svg-label-muted` switch cleanly between Light and Dark modes.

## Typography

- **Display & Headings (`Archivo`):** Self-hosted variable sans-serif (`public/fonts/archivo-*.woff2`), tight-tracked (`-0.03em` to `-0.02em`) for wayfinding clarity.
- **Body (`Public Sans`):** Self-hosted variable sans-serif (`public/fonts/public-sans-*.woff2`) at `1rem` with `65ch` max measure for recruiter scanability.
- **Station Codes & Stack Tags (`JetBrains Mono`):** Self-hosted variable monospace (`public/fonts/jetbrains-mono-*.woff2`) with `tabular-nums` at `0.75rem` (`text-xs`) minimum so no micro-text falls below legibility floors.

## Layout

- Max container width `max-w-7xl` (`1280px`) with responsive horizontal padding (`px-4 sm:px-6 lg:px-8`).
- First viewport pairs Dheovan's concise dossier + CTAs (`lg:col-span-5`) with the interactive transit route map (`lg:col-span-7`), where `.atlas-map-grid` is scoped exclusively to the map canvas.
- Mobile viewports (`<640px`) collapse the schematic route SVG into a vertical interactive station list.
- Each section serves one canonical role without repeating project tables or summary cards.

## Elevation & Depth

- Flat tonal layering with hairline `1px` borders (`--map-border`) and alternating `--map-ground` / `--map-surface` / `--map-card` surfaces instead of drop shadows, blur glass, or scroll-hijacking.

## Shapes

- Crisp `4px` (`rounded`) corners on buttons, panels, and station cards; `9999px` circular station rings with `3px` `--svg-node-stroke` borders.

## Components

- **Top Utility Bar:** Sticky `1px`-bordered header with `Dheovan W. Alvian`, Indonesian nav links (`Tentang`, `Proyek (5)`, `Kredensial`, `Kompetisi`, `Kontak`), color-mode toggle, and skip-to-content link.
- **Interactive Route Map (`HeroAbout`):** Decorative schematic SVG paired with accessible HTML `<button aria-pressed>` station overlays (`ST-01`–`ST-05`).
- **Station Inspector (`Projects`):** Filterable station rail (`Semua`, `AI & ML`, `Full-Stack`, `Mobile` via `aria-pressed` filter buttons) paired with the single authoritative Station Dossier (problem, built, outcome, engineering highlights, and stack).
- **Credentials & Competitions (`ExperienceSkills`):** Structured Tech Stack ledger, Certifications & 2025 Competitions split, and Education + Languages ledger.

## Do's and Don'ts

- **Do:** Keep headings free of kickers/eyebrows, preserve `tabular-nums` on station codes/dates, keep UI copy consistently in Indonesian (`lang="id"`), and theme browser surfaces (`::selection`, scrollbars, `:focus-visible`).
- **Don't:** Introduce dark-mode neon gradients, glassmorphism, scroll-hijacking wrappers, one-sided box borders, or emoji icons.
