import { CalendarDays, Users, BedDouble, MapPin, Star, Wifi, Car, PawPrint, Check, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";
import { IMG, ROOMS, REVIEWS, fmt, roomName, B, type Lang, type Page, type BookingState } from "../lib/data";

interface Props { lang: Lang; bk: BookingState; setBk: (b: BookingState) => void; navigate: (p: Page) => void; }

export default function HomePage({ lang, bk, setBk, navigate }: Props) {
  const es = lang === "es";
  const [openFaq, setOpenFaq] = useState(0);
  const go = (p: Page) => (e: React.MouseEvent) => { e.preventDefault(); navigate(p); };

  const faqs = es ? [
    ["¿A qué hora es el check-in y check-out?", "Check-in de 3:00 p.m. a 10:00 p.m. y check-out hasta las 11:00 a.m. Recepción 24 horas."],
    ["¿Puedo llevar mascota?", "Sí, las mascotas son bienvenidas. Pueden aplicar cargos: avísanos al reservar."],
    ["¿Hay estacionamiento y Wi-Fi?", "Sí, estacionamiento y Wi-Fi sin costo para nuestros huéspedes."],
    ["¿Qué métodos de pago aceptan?", "Visa, Mastercard y efectivo. Confirmamos tu reserva por WhatsApp."],
    ["¿Está cerca del Centro Expositor?", "Sí, estamos en la zona de Los Fuertes, a minutos del Centro Expositor, Fuerte de Loreto, Planetario y el centro histórico."],
  ] : [
    ["What are check-in and check-out times?", "Check-in 3:00 p.m. to 10:00 p.m., check-out until 11:00 a.m. 24-hour front desk."],
    ["Can I bring a pet?", "Yes, pets are welcome. Fees may apply — just let us know when booking."],
    ["Is there parking and Wi-Fi?", "Yes, free parking and free Wi-Fi for our guests."],
    ["What payment methods do you accept?", "Visa, Mastercard and cash. We confirm your booking on WhatsApp."],
    ["Is it close to Centro Expositor?", "Yes, we are in the Los Fuertes area, minutes from Centro Expositor, Fuerte de Loreto, the Planetarium and the historic centre."],
  ];

  return (<>
    {/* HERO */}
    <section className="relative">
      <div className="relative h-[560px] md:h-[620px] overflow-hidden">
        <img src={IMG("garden.jpg")} alt="Jardín (foto de referencia del demo)" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-grad" />
        <div className="relative max-w-6xl mx-auto px-4 h-full flex flex-col justify-end pb-10 text-white">
          <p className="tracking-[0.22em] uppercase text-[13px] font-bold text-white/90 mb-3">✦ Puebla · Los Fuertes · Rincón del Bosque</p>
          <h1 className="font-serif-d text-4xl md:text-6xl font-bold leading-[1.05] max-w-2xl">{es ? "Hotel temático en jardín, junto a Los Fuertes" : "Themed garden hotel by Los Fuertes"}</h1>
          <p className="mt-4 text-lg md:text-xl max-w-xl text-white/95">{es ? "Cuartos únicos con tina, terraza y jardín tranquilo — a minutos del Centro Expositor y el centro histórico." : "Unique rooms with tubs, terrace and a quiet garden — minutes from Centro Expositor and the historic centre."}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#2A2A26] rounded-full px-3 py-1.5"><Star size={15} className="text-[#C85A3A] fill-[#C85A3A]" />{es ? "7.5/10 · 676 reseñas en Booking.com" : "7.5/10 · 676 Booking.com reviews"}</span>
            <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#2A2A26] rounded-full px-3 py-1.5"><Check size={15} className="text-[#3A7D44]" />Staff 8.3 · Valor 7.9</span>
          </div>
          <form onSubmit={e => { e.preventDefault(); navigate("/reserva"); }} className="mt-7 bg-[#F6F4EE] text-[#2A2A26] rounded-2xl p-3 md:p-4 shadow-xl grid grid-cols-2 md:grid-cols-5 gap-2 max-w-3xl">
            <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><CalendarDays size={13} />{es ? "Llegada" : "Check-in"}</span><input type="date" value={bk.checkIn} onChange={e => setBk({ ...bk, checkIn: e.target.value })} className="w-full bg-transparent font-semibold outline-none mt-1" /></label>
            <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><CalendarDays size={13} />{es ? "Salida" : "Check-out"}</span><input type="date" value={bk.checkOut} onChange={e => setBk({ ...bk, checkOut: e.target.value })} className="w-full bg-transparent font-semibold outline-none mt-1" /></label>
            <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><Users size={13} />{es ? "Huéspedes" : "Guests"}</span><select value={bk.guests} onChange={e => setBk({ ...bk, guests: +e.target.value })} className="w-full bg-transparent font-semibold outline-none mt-1">{[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} {n === 1 ? (es ? "huésped" : "guest") : (es ? "huéspedes" : "guests")}</option>)}</select></label>
            <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><BedDouble size={13} />{es ? "Cuarto" : "Room"}</span><select value={bk.roomId} onChange={e => setBk({ ...bk, roomId: e.target.value })} className="w-full bg-transparent font-semibold outline-none mt-1">{ROOMS.map(r => <option key={r.id} value={r.id}>{roomName(r, lang).split(" junto")[0]}</option>)}</select></label>
            <button className="bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-xl py-3 col-span-2 md:col-span-1">{es ? "Reservar directo" : "Book direct"}</button>
          </form>
          <p className="mt-3 text-sm font-semibold text-white/95">💚 {es ? "Reserva directo y ahorra la comisión de intermediario." : "Book direct and skip the OTA commission."}</p>
        </div>
      </div>
    </section>

    {/* Trust strip */}
    <section className="border-b border-[#DCD7CD] bg-[#EFEADF]">
      <div className="max-w-6xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-sm font-bold">
        <span className="flex items-center justify-center gap-2"><Wifi size={17} className="text-[#174A82]" />{es ? "Wi-Fi gratis" : "Free Wi-Fi"}</span>
        <span className="flex items-center justify-center gap-2"><Car size={17} className="text-[#174A82]" />{es ? "Estacionamiento" : "Parking"}</span>
        <span className="flex items-center justify-center gap-2"><PawPrint size={17} className="text-[#174A82]" />Pet-friendly</span>
        <span className="flex items-center justify-center gap-2"><Clock size={17} className="text-[#174A82]" />{es ? "Recepción 24 h" : "24-h front desk"}</span>
      </div>
    </section>

    {/* Featured rooms */}
    <section className="max-w-6xl mx-auto px-4 py-14">
      <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {es ? "Nuestros cuartos" : "Our rooms"}</p>
      <h2 className="font-serif-d text-3xl md:text-4xl font-bold text-[#174A82] mt-2">{es ? "Cada cuarto, una pequeña historia" : "Every room, a little story"}</h2>
      <p className="mt-3 text-lg text-[#68655E] max-w-2xl">{es ? "Cada cuarto tiene tema, color y baño propios. Elige por la foto que te enamore — lo que ves es lo que recibes." : "Each room has its own theme, colour and bathroom. Choose the photo you fall for — what you see is what you get."}</p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {ROOMS.map(r => (
          <article key={r.id} className="bg-white rounded-2xl overflow-hidden border border-[#DCD7CD] shadow-sm hover:shadow-lg transition">
            <div className="relative"><img src={r.img} alt={roomName(r, lang)} className="w-full h-52 object-cover" /><span className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: r.color }}>{es ? r.tagEs : r.tagEn}</span></div>
            <div className="p-5">
              <h3 className="font-serif-d text-xl font-bold">{roomName(r, lang)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#68655E]">{es ? r.descEs : r.descEn}</p>
              <p className="mt-3 text-sm font-semibold flex items-center gap-2"><BedDouble size={16} className="text-[#174A82]" />{es ? r.bedEs : r.bedEn} · {es ? r.guestsEs : r.guestsEn}</p>
              <p className="mt-4"><span className="text-sm text-[#68655E]">{es ? "desde " : "from "}</span><span className="text-2xl font-extrabold text-[#AA4B2F]">${fmt(r.price)}</span><span className="text-sm text-[#68655E]"> MXN{es ? "/ noche" : "/ night"}</span></p>
              <button onClick={() => { setBk({ ...bk, roomId: r.id }); navigate("/reserva"); }} className="mt-3 w-full bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-xl py-3">{es ? "Reservar este cuarto" : "Book this room"}</button>
            </div>
          </article>))}
      </div>
      <div className="mt-8 text-center"><a href={`${B}cuartos`} onClick={go("/cuartos")} className="inline-flex bg-[#174A82] hover:bg-[#0F3560] text-white font-bold rounded-full px-6 py-3">{es ? "Ver todos los cuartos →" : "See all rooms →"}</a></div>
      <p className="mt-4 text-sm text-[#68655E] text-center">* {es ? "Demo: precios y fotos de referencia — el hotel confirma precio final, impuestos y disponibilidad por WhatsApp." : "Demo: reference prices and photos — the hotel confirms final price, taxes and availability on WhatsApp."}</p>
    </section>

    {/* Garden teaser */}
    <section className="bg-[#174A82] text-[#F6F4EE]">
      <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#F2B705]">✦ {es ? "El jardín y la terraza" : "The garden & terrace"}</p>
          <h2 className="font-serif-d text-3xl md:text-4xl font-bold mt-2">{es ? "Respira. Cenarás en el jardín." : "Breathe. Dinner is in the garden."}</h2>
          <p className="mt-4 text-lg text-white/90 leading-relaxed">{es ? "Agaves, macetas de barro y rincones para cenar con calma. Spa, sauna y masajes — incluidos los de pareja — para cerrar el día como se debe." : "Agaves, clay pots and corners for a calm dinner. Spa, sauna and massages — couples included — to end the day properly."}</p>
          <div className="grid grid-cols-2 gap-3 mt-6 text-[15px] font-semibold">
            {["🌿 Jardín y terraza", "🧖‍♀️ Sauna y vapor", "💆 Masaje y de pareja", "🍽 Cenas temáticas"].map(x => <span key={x} className="bg-white/10 rounded-xl px-3 py-2.5">{x}</span>)}
          </div>
          <a href={`${B}jardin`} onClick={go("/jardin")} className="inline-flex mt-7 bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-6 py-3">{es ? "Descubrir experiencias →" : "Discover experiences →"}</a>
        </div>
        <img src={IMG("garden.jpg")} alt="Terraza y jardín" className="rounded-2xl w-full h-80 object-cover shadow-2xl" />
      </div>
    </section>

    {/* Location strip */}
    <section className="max-w-6xl mx-auto px-4 py-14">
      <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {es ? "Ubicación: Los Fuertes a tu puerta" : "Location: Los Fuertes at your door"}</p>
      <h2 className="font-serif-d text-3xl md:text-4xl font-bold text-[#174A82] mt-2">{es ? "A minutos de todo, lejos del ruido" : "Minutes from everything, away from the noise"}</h2>
      <p className="mt-3 text-lg text-[#68655E]">{es ? "Base ideal para ferias, congresos, partidos y paseos familiares." : "The perfect base for fairs, congresses, matches and family outings."}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[["Centro Expositor Puebla", es ? "Ferias y congresos en Los Fuertes" : "Fairs & congresses at Los Fuertes", es ? "Minutos" : "Minutes"], ["Fuertes de Loreto + Planetario", es ? "Mirador, museo y paseo familiar" : "Viewpoint, museum & family outing", "≈9 min"], [es ? "Centro histórico y Catedral" : "Historic centre & Cathedral", es ? "Zócalo, museos y Barrio del Artista" : "Main square, museums & Barrio del Artista", es ? "Corto trayecto" : "Short drive"], ["Estadio Cuauhtémoc", es ? "Partidos y eventos" : "Matches & events", es ? "En auto" : "By car"]].map(([a, b, c]) => (
          <div key={a} className="bg-[#EFEADF] border-l-4 border-[#174A82] rounded-r-xl p-5"><MapPin className="text-[#C85A3A] mb-2" /><b className="block">{a}</b><span className="text-sm text-[#68655E] block mt-1">{b}</span><span className="inline-block mt-3 bg-[#174A82] text-white text-xs font-bold rounded-full px-2.5 py-1">{c}</span></div>))}
      </div>
      <div className="mt-6 text-center"><a href={`${B}ubicacion`} onClick={go("/ubicacion")} className="font-bold text-[#174A82] underline">{es ? "Guía completa de ubicación y eventos →" : "Full location & events guide →"}</a></div>
    </section>

    {/* Reviews */}
    <section className="talavera-band">
      <div className="bg-[#0F3560]/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-14 text-white">
          <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#F2B705]">✦ {es ? "Lo que dicen nuestros huéspedes" : "What our guests say"}</p>
          <h2 className="font-serif-d text-3xl md:text-4xl font-bold mt-2">7.5/10 <span className="text-xl font-sans font-semibold text-white/85">· Booking.com · {es ? "676 reseñas" : "676 reviews"}</span></h2>
          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {REVIEWS.map((r, i) => (<figure key={i} className="bg-[#F6F4EE] text-[#2A2A26] rounded-2xl p-6"><div className="flex gap-1 text-[#C85A3A]">{[0, 1, 2, 3, 4].map(s => <Star key={s} size={16} className="fill-[#C85A3A]" />)}</div><blockquote className="mt-3 leading-relaxed">{r.text}</blockquote><figcaption className="mt-4 text-sm font-bold text-[#68655E]">{r.who}</figcaption></figure>))}
          </div>
        </div>
      </div>
    </section>

    {/* FAQ preview */}
    <section className="max-w-3xl mx-auto px-4 py-14">
      <h2 className="font-serif-d text-3xl font-bold text-[#174A82] text-center">{es ? "Preguntas frecuentes" : "Frequently asked questions"}</h2>
      <div className="mt-6 space-y-3">
        {faqs.map(([q, a], i) => (
          <div key={q} className="bg-white border border-[#DCD7CD] rounded-xl overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full flex justify-between items-center gap-3 text-left px-5 py-4 font-bold">{q}<ChevronDown className={`shrink-0 transition ${openFaq === i ? "rotate-180" : ""}`} /></button>
            {openFaq === i && <p className="px-5 pb-5 text-[#68655E] leading-relaxed">{a}</p>}
          </div>))}
      </div>
      <div className="text-center mt-8"><a href={`${B}reserva`} onClick={go("/reserva")} className="inline-flex bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-6 py-3">{es ? "Reservar directo →" : "Book direct →"}</a></div>
    </section>
  </>);
}
