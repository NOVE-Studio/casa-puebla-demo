import { useState } from "react";
import { BedDouble, Bath, Leaf, Check, Users } from "lucide-react";
import { ROOMS, fmt, roomName, type Lang, type Page, type BookingState } from "../lib/data";

interface Props { lang: Lang; bk: BookingState; setBk: (b: BookingState) => void; navigate: (p: Page) => void; }

export default function RoomsPage({ lang, bk, setBk, navigate }: Props) {
  const es = lang === "es";
  const [filter, setFilter] = useState("todos");
  const cats = [
    { id: "todos", es: "Todos", en: "All" },
    { id: "parejas", es: "Parejas y romántico", en: "Couples & romantic" },
    { id: "jardin", es: "Jardín", en: "Garden" },
    { id: "familiar", es: "Familiar", en: "Family" },
  ];
  const shown = filter === "todos" ? ROOMS : ROOMS.filter(r => r.cat === filter);

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {es ? "Cuartos" : "Rooms"}</p>
      <h1 className="font-serif-d text-4xl md:text-5xl font-bold text-[#174A82] mt-2">{es ? "Elige tu cuarto" : "Choose your room"}</h1>
      <p className="mt-3 text-lg text-[#68655E] max-w-2xl">{es ? "Cada cuarto tiene tema, color y baño propios. Filtra por tipo de viaje y reserva directo — sin comisión de intermediario." : "Each room has its own theme, colour and bathroom. Filter by trip type and book direct — no OTA commission."}</p>

      <div className="flex flex-wrap gap-2 mt-7">
        {cats.map(c => (
          <button key={c.id} onClick={() => setFilter(c.id)} className={`rounded-full px-4 py-2 text-sm font-bold border ${filter === c.id ? "bg-[#174A82] text-white border-[#174A82]" : "bg-white border-[#DCD7CD] hover:border-[#174A82]"}`}>{es ? c.es : c.en}</button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {shown.map(r => (
          <article key={r.id} className="bg-white rounded-2xl overflow-hidden border border-[#DCD7CD] shadow-sm hover:shadow-lg transition flex flex-col">
            <div className="relative"><img src={r.img} alt={roomName(r, lang)} className="w-full h-56 object-cover" /><span className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: r.color }}>{es ? r.tagEs : r.tagEn}</span></div>
            <div className="p-5 flex flex-col flex-1">
              <h2 className="font-serif-d text-xl font-bold">{roomName(r, lang)}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#68655E]">{es ? r.descEs : r.descEn}</p>
              <ul className="mt-3 text-sm font-semibold space-y-1.5">
                <li className="flex gap-2"><BedDouble size={16} className="text-[#174A82] shrink-0" />{es ? r.bedEs : r.bedEn}</li>
                <li className="flex gap-2"><Users size={16} className="text-[#174A82] shrink-0" />{es ? r.guestsEs : r.guestsEn}</li>
                <li className="flex gap-2"><Bath size={16} className="text-[#174A82] shrink-0" />{es ? r.bathEs : r.bathEn}</li>
                <li className="flex gap-2"><Leaf size={16} className="text-[#174A82] shrink-0" />{es ? r.viewEs : r.viewEn}</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(es ? r.perksEs : r.perksEn).map(p => <span key={p} className="inline-flex items-center gap-1 bg-[#EFEADF] text-[12px] font-bold rounded-full px-2.5 py-1"><Check size={12} className="text-[#3A7D44]" />{p}</span>)}
              </div>
              <div className="mt-auto pt-4">
                <p><span className="text-sm text-[#68655E]">{es ? "desde " : "from "}</span><span className="text-2xl font-extrabold text-[#AA4B2F]">${fmt(r.price)}</span><span className="text-sm text-[#68655E]"> MXN{es ? "/ noche" : "/ night"}</span></p>
                <button onClick={() => { setBk({ ...bk, roomId: r.id }); navigate("/reserva"); }} className="mt-3 w-full bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-xl py-3">{es ? "Reservar este cuarto" : "Book this room"}</button>
              </div>
            </div>
          </article>))}
      </div>
      {shown.length === 0 && <p className="mt-10 text-center text-[#68655E] font-semibold">{es ? "No hay cuartos en esta categoría todavía." : "No rooms in this category yet."}</p>}
      <p className="mt-6 text-sm text-[#68655E]">* {es ? "Demo: precios y fotos de referencia — el hotel confirma precio final, impuestos y disponibilidad por WhatsApp." : "Demo: reference prices and photos — the hotel confirms final price, taxes and availability on WhatsApp."}</p>
    </main>
  );
}
