# Casa Puebla — Architecture (5-page site)

## Design Movement
Modern Talavera Garden Boutique — the approved Design A. A warm, editorial boutique-hotel site that feels like walking through a Puebla garden house: Talavera cobalt and terracotta on warm plaster, large photography, serif headlines, tile-pattern accents.

## Core Principles
- Sell the feeling first (garden, tina, calm), prove it second (7.5/10 · 676 reviews, staff 8.3).
- One-tap direct booking everywhere; WhatsApp confirmation, no OTA commission.
- Spanish-first with ES/EN toggle persisted across all pages.
- Mobile-first; fast, static, no backend.

## Color Philosophy
Talavera cobalt #174A82 (trust, Puebla tiles), deep #0F3560 (reviews band/footer), terracotta #C85A3A (booking actions, warmth), garden green #3A7D44 (WhatsApp/success), plaster #F6F4EE background.

## Layout Paradigm
Editorial walk-through: hero → story sections with alternating full-bleed color bands (cobalt garden, Talavera reviews), asymmetric card grids, generous whitespace. Each page has its own hero band so navigation feels like rooms in a house.

## Signature Elements
- Talavera tile pattern strip (header/footer divider) and tile-textured reviews band.
- Terracotta pill CTAs + green WhatsApp pills; serif Lora headlines with ✦ eyebrow labels.
- Proof chips in hero; trust strip (Wi-Fi/parking/pets/24h).

## Interaction Philosophy
Booking is the hero interaction: validated 2-step form, live total, capacity checks, WhatsApp deep-link with pre-written reservation. Room cards pre-select the room and jump to Reserva. Room filters on Cuartos page.

## Typography
Lora (display serif) + Source Sans 3 (body/UI). Eyebrows uppercase tracked terracotta.

## Brand Essence
"A quiet themed garden house by Los Fuertes" — for couples, families and event visitors who want calm near the action. Warm, romantic, proudly poblano.

## Routing
Client-side router with clean paths: `/`, `/cuartos`, `/jardin`, `/ubicacion`, `/reserva` (relative to Vite base). On GitHub Pages, `docs/404.html` (copy of index) provides SPA fallback so deep links/refreshes load the app instead of a 404.

## Stack
React 19 + Vite + Tailwind 4, static. No server/database. Images: existing client/public/img only (no new generation).
