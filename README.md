# Casa Puebla Hotel Temático — Demo

A mobile-first demo website for **Hotel Temático Casa Puebla** (Los Fuertes, Puebla, Mexico), built to present to the hotel owner. Spanish-first with an English toggle. Talavera boutique aesthetic: cobalt blue `#174A82`, terracotta `#C85A3A`, warm plaster `#F6F4EE`.

## What the demo includes

- Hero garden section with live booking bar (dates / guests / room) and review proof (7.5/10 Booking.com)
- Themed room cards (tina, jardín, Talavera familiar) — clicking a card pre-selects that room in the booking form
- Garden & spa section, Los Fuertes location cards, real Booking.com review quotes, FAQ accordions
- **Interactive 2-step direct booking with validation:** check-in cannot be in the past; check-out must be after check-in; invalid dates rejected; max 30 nights online; guest count checked against each room's capacity; name required; WhatsApp validated by digit count (10–15); inline errors and live total (demo prices, taxes excluded — hotel confirms final price); final step opens WhatsApp to the hotel (+52 222 862 6707) with the full reservation pre-written
- Mobile sticky bottom bar: Call / WhatsApp / Reservar

## Honest demo notes

- Room prices ($690–$890 MXN/night) and photos are **placeholders** — the hotel must confirm real rates, taxes and a daylight photo shoot of the actual rooms before launch.
- Header/mobile WhatsApp buttons send a short hello message; the full booking message is only sent from the validated booking form.

## Run it

```bash
pnpm install
pnpm dev:static   # static demo on http://localhost:3000
pnpm check        # TypeScript check
pnpm build:static # production build
```

Stack: React 19 + Vite + Tailwind CSS 4 (web-db-user template, static mode — no server/database needed for the demo).
