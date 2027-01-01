# Casa Puebla — Requirements

## Product
5-page direct-booking website demo for Hotel Temático Casa Puebla, Puebla (Los Fuertes), to present to the hotel. Spanish-first, ES/EN toggle on every page.

## Pages
1. **Inicio (`/`)** — hero + booking bar, trust strip, featured rooms, garden teaser, location strip, reviews, CTA.
2. **Cuartos (`/cuartos`)** — all rooms, category filters (Todos/Parejas/Jardín/Familiar), details (bed, bath, view, capacity, amenities), price desde, book-this-room.
3. **Jardín y Experiencias (`/jardin`)** — garden/terrace, sauna/vapor, massage & couples massage, themed dinners, pet-friendly; gallery.
4. **Ubicación y Eventos (`/ubicacion`)** — Centro Expositor, Fuertes/Planetario/Museo, Centro Histórico, Estadio Cuauhtémoc; directions, parking, transport; event WhatsApp CTA.
5. **Reserva y Contacto (`/reserva`)** — validated 2-step booking → WhatsApp +52 222 114 7154, policies (check-in 3–10pm, check-out 11am, Visa/MC/cash), FAQ, contact cards.

## Rules carried over from 1-page demo (must not regress)
- Booking validation: no past dates, checkout after checkin, invalid dates rejected, max 30 nights, per-room guest capacity (jardín max 2, others max 4), name ≥2 chars, WhatsApp 10–15 digits, inline errors, live total, honest "demo price, taxes extra" labelling.
- Header/mobile WhatsApp = short hello; full booking message only from validated form.
- Prices/photos are labelled demo placeholders.
- No new image generation; reuse existing photos only.
- GitHub Pages: VITE_BASE=/casa-puebla-demo/ build into docs/ + 404.html fallback; workflow publishing (build_type=workflow) — do not touch Pages settings.

## Success criteria
- All 5 routes render in Preview and on GitHub Pages (incl. direct deep-link refresh).
- tsc clean, build clean, all nav/CTAs work, booking flow validated end-to-end, mobile sticky bar works.
