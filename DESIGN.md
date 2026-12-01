---
name: Dheovan Winata Alvian — Jakarta AI & Software Route Atlas
description: Personal engineering portfolio built as an uncoated Jakarta commuter transit route atlas.
colors:
  map-ground: "#F5F3EE"
  map-surface: "#ECE8DF"
  map-card: "#FAF8F3"
  map-ink: "#181A1F"
  map-muted: "#4A4E57"
  transit-emerald: "#008844"
  transit-emerald-action: "#007A3D"
  transit-red: "#D63329"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.35rem"
    fontWeight: 800
    lineHeight: 0.98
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
  tv-display:
    fontFamily: "Anton, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 0.95
  tv-body:
    fontFamily: "Kanit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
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
    backgroundColor: "#006331"
  button-secondary:
    backgroundColor: "{colors.map-surface}"
    textColor: "{colors.map-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
---

# Design System

## Overview

The portfolio uses a **Jakarta Commuter Route Atlas** visual system: uncoated off-white map stock (`#F5F3EE`) paired with deep charcoal ink (`#181A1F`), GoRide transit emerald (`#008844` / `#007A3D`), and signal red (`#D63329`). Projects are represented as interactive transit stations (`ST-01` through `ST-05`), certifications as verified passes, and 2025 competitions as express stops.

## Colors

- **Ground & Surfaces:** `#F5F3EE` (primary map canvas), `#ECE8DF` (secondary section surface and footer), `#FAF8F3` (elevated timetable/dossier panels).
- **Ink:** `#181A1F` (primary ink and structural hairline borders), `#4A4E57` (secondary metadata and coordinates).
- **Transit Accents:** `#008844` (Full-Stack/Field route line), `#007A3D` (accessible emerald CTA fill and active status text), `#D63329` (AI/ML route line and 2025 Express Stops).

## Typography

- **Display & Headings (`Archivo`):** Self-hosted variable sans-serif (`public/fonts/archivo-*.woff2`), uppercase or tight-tracked (`-0.03em` to `-0.02em`) for wayfinding clarity.
- **Body (`Public Sans`):** Self-hosted variable sans-serif (`public/fonts/public-sans-*.woff2`) at `1rem` with `65ch` max measure for recruiter scanability.
- **Station Codes & Coordinates (`JetBrains Mono`):** Self-hosted variable monospace (`public/fonts/jetbrains-mono-*.woff2`) with `tabular-nums` for `ST-01`–`ST-05`, coordinates, and stack tags.

## Layout

- Max container width `max-w-7xl` (`1280px`) with responsive horizontal padding (`px-4 sm:px-6 lg:px-8`).
- First viewport pairs the left dossier + CTA (`lg:col-span-5`) with the interactive transit route diagram (`lg:col-span-7`), anchored by the Measured Coordinate Grid and 2025 Express Stops strip.
- Mobile viewports (`<640px`) collapse the schematic route SVG into a vertical transit station list.

## Elevation & Depth

- Flat tonal layering with hairline `1px` charcoal borders (`rgba(24, 26, 31, 0.15–0.25)`) and alternating `#F5F3EE` / `#ECE8DF` / `#FAF8F3` surfaces instead of drop shadows or blur glass.

## Shapes

- Crisp `4px` (`rounded`) corners on buttons, panels, and timetable containers; `9999px` circular station rings with `3px` `#181A1F` strokes.

## Components

- **Top Utility Bar:** Sticky `1px`-bordered header with line identifier (`DHEOVAN W. ALVIAN · LINE 01`) and `DOSSIER`, `STATIONS (5)`, `CREDENTIALS` links.
- **Station Nodes:** Interactive circular buttons (`ST-01`–`ST-05`) with `route-pulse` ring animation on the active station (`prefers-reduced-motion` respected).
- **Station Dossier & Timetable:** Filterable station selector rail paired with a technical dossier panel and full-scan timetable ledger.

## Do's and Don'ts

- **Do:** Keep headings free of kickers/eyebrows, preserve `tabular-nums` on station codes/coordinates, and theme browser surfaces (`::selection`, scrollbars, `:focus-visible`).
- **Don't:** Introduce dark-mode neon gradients, glassmorphism, one-sided box borders, or emoji icons.
