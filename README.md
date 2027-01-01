# Casa Puebla Hotel Temático — Demo (5 páginas)

A mobile-first, 5-page demo website for **Hotel Temático Casa Puebla** (Los Fuertes, Puebla, Mexico), built to present to the hotel owner. Spanish-first with an English toggle. Talavera boutique aesthetic (Design A — Modern Talavera Garden Boutique): cobalt blue `#174A82`, terracotta `#C85A3A`, warm plaster `#F6F4EE`, Lora + Source Sans 3.

Live demo: https://nove-studio.github.io/casa-puebla-demo/

## Pages

1. **Inicio (`/`)** — hero garden + booking bar, trust strip (7.5/10 · 676 Booking.com reviews), featured rooms, garden teaser, location strip, reviews, FAQ.
2. **Cuartos (`/cuartos`)** — all themed rooms with category filters (Parejas / Jardín / Familiar), bed/bath/view/capacity details, perks, "desde" prices, book-this-room.
3. **Jardín y Experiencias (`/jardin`)** — garden & terrace, sauna/steam, massage & couples massage, themed dinners, romantic tub, pet-friendly + gallery.
4. **Ubicación y Eventos (`/ubicacion`)** — Centro Expositor, Fuertes de Loreto/Planetario, Museo de la Evolución, Centro Histórico, Estadio Cuauhtémoc; car/transport tips, directions, event WhatsApp CTA.
5. **Reserva y Contacto (`/reserva`)** — validated 2-step direct booking → WhatsApp, policies (check-in 3–10 p.m., check-out 11 a.m., Visa/Mastercard/cash), FAQ, contact cards.

## Booking validation (unchanged from the 1-page demo)

Check-in cannot be in the past; check-out must be after check-in; invalid dates rejected; max 30 nights online; guest count checked against each room's capacity (jardín max 2, others max 4); name required; WhatsApp validated by digit count (10–15); inline errors and live total (demo prices, taxes excluded — hotel confirms final price); final step opens WhatsApp to the hotel (+52 222 114 7154) with the full reservation pre-written. Header/mobile WhatsApp buttons send a short hello only.

## Honest demo notes

- Room prices ($690–$890 MXN/night) and photos are **placeholders** — the hotel must confirm real rates, taxes and a daylight photo shoot of the actual rooms before launch.
- Routing is a small client router with clean paths; GitHub Pages serves per-route `index.html` copies plus `404.html` SPA fallback in `docs/`, so deep links and refreshes work.

## Run it

```bash
pnpm install
pnpm dev:static   # static demo on http://localhost:3000
pnpm check        # TypeScript check
VITE_BASE=/casa-puebla-demo/ pnpm build:static  # GitHub Pages build -> dist/public, copy to docs/
```

Stack: React 19 + Vite + Tailwind CSS 4 (static mode — no server/database needed).
