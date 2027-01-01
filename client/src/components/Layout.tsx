import type { ReactNode } from "react";
import { Phone, MessageCircle, MapPin, Heart, Sparkles } from "lucide-react";
import { WA, B, PHONE_DISPLAY, EMAIL, ADDRESS, type Lang, type Page } from "../lib/data";

export const NAV: { path: Page; es: string; en: string }[] = [
  { path: "/", es: "Inicio", en: "Home" },
  { path: "/cuartos", es: "Cuartos", en: "Rooms" },
  { path: "/jardin", es: "Jardín", en: "Garden" },
  { path: "/ubicacion", es: "Ubicación", en: "Location" },
  { path: "/reserva", es: "Reserva", en: "Book" },
];

interface Props {
  lang: Lang; setLang: (l: Lang) => void; page: Page; navigate: (p: Page) => void; children: ReactNode;
}

export default function Layout({ lang, setLang, page, navigate, children }: Props) {
  const es = lang === "es";
  const waHello = encodeURIComponent(es ? "Hola Casa Puebla 🌿 Tengo una pregunta sobre mi estancia." : "Hello Casa Puebla 🌿 I have a question about my stay.");
  const go = (p: Page) => (e: React.MouseEvent) => { e.preventDefault(); navigate(p); };

  return (
    <div className={`min-h-screen bg-[#F6F4EE] text-[#2A2A26] ${B !== "/" ? "gh-pages" : ""}`}>
      <div className="pattern-strip" />
      <header className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur border-b border-[#DCD7CD]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <a href={`${B}`} onClick={go("/")} className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 rounded-full bg-[#174A82] text-[#F6F4EE] grid place-items-center font-serif-d text-xl">✦</span>
            <span className="leading-none"><span className="font-serif-d font-bold text-lg text-[#174A82] block">Casa Puebla</span><span className="text-[11px] tracking-[0.18em] uppercase text-[#68655E]">Hotel Temático</span></span>
          </a>
          <nav className="hidden lg:flex gap-6 text-[15px] font-semibold">
            {NAV.map(n => (
              <a key={n.path} href={`${B}${n.path === "/" ? "" : n.path.slice(1)}`} onClick={go(n.path)} className={page === n.path ? "text-[#C85A3A]" : "hover:text-[#174A82]"}>{es ? n.es : n.en}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(es ? "en" : "es")} className="text-sm font-bold border border-[#DCD7CD] rounded-full px-3 py-1.5 bg-white">{es ? "EN" : "ES"}</button>
            <a href={`https://wa.me/${WA}?text=${waHello}`} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold border border-[#3A7D44] text-[#3A7D44] rounded-full px-3 py-1.5 bg-white"><MessageCircle size={16} />{es ? "WhatsApp" : "WhatsApp"}</a>
            <a href={`${B}reserva`} onClick={go("/reserva")} className="bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-4 py-2 text-sm">{es ? "Reservar directo" : "Book direct"}</a>
          </div>
        </div>
        {/* mobile page nav */}
        <nav className="lg:hidden flex gap-1 px-3 pb-2 overflow-x-auto text-[13px] font-bold">
          {NAV.map(n => (
            <a key={n.path} href={`${B}${n.path === "/" ? "" : n.path.slice(1)}`} onClick={go(n.path)} className={`whitespace-nowrap rounded-full px-3 py-1.5 ${page === n.path ? "bg-[#174A82] text-white" : "bg-white border border-[#DCD7CD] text-[#2A2A26]"}`}>{es ? n.es : n.en}</a>
          ))}
        </nav>
      </header>

      {children}

      <footer className="bg-[#0F3560] text-white">
        <div className="pattern-strip" />
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-serif-d text-2xl font-bold">Casa Puebla ✦</p>
            <p className="mt-2 text-white/80 leading-relaxed">{es ? "Hotel temático en jardín, junto a Los Fuertes. Cuartos únicos, terraza y calma poblana." : "Themed garden hotel by Los Fuertes. Unique rooms, terrace and Puebla calm."}</p>
          </div>
          <div className="text-white/90 space-y-2">
            <p className="font-bold text-white">{es ? "Contacto directo" : "Direct contact"}</p>
            <p className="flex items-center gap-2"><Phone size={16} /> {PHONE_DISPLAY}</p>
            <p>✉ <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></p>
            <p className="flex items-center gap-2"><MapPin size={16} /> {ADDRESS}</p>
          </div>
          <div>
            <p className="font-bold">{es ? "Reserva directa = mejor precio" : "Direct booking = best price"}</p>
            <p className="mt-2 text-white/80">{es ? "Reserva directo y ahorra la comisión de intermediario." : "Book direct and skip the OTA commission."}</p>
            <a href={`${B}reserva`} onClick={go("/reserva")} className="inline-block mt-4 bg-[#C85A3A] font-bold rounded-full px-5 py-2.5">{es ? "Reservar directo" : "Book direct"}</a>
          </div>
        </div>
        <div className="border-t border-white/20 py-4 text-center text-sm text-white/70 px-4">© 2027 Casa Puebla Hotel Temático · {es ? "Demo de diseño — precios y fotos a confirmar con el hotel" : "Design demo — prices & photos to be confirmed with the hotel"} · <Heart size={13} className="inline text-[#F2B705] fill-[#F2B705]" /> Puebla</div>
      </footer>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#DCD7CD] grid grid-cols-3 text-center text-[13px] font-bold">
        <a href="tel:+522228626707" className="py-3 flex flex-col items-center gap-0.5 text-[#174A82]"><Phone size={18} />{es ? "Llamar" : "Call"}</a>
        <a href={`https://wa.me/${WA}?text=${waHello}`} target="_blank" rel="noreferrer" className="py-3 flex flex-col items-center gap-0.5 text-[#3A7D44]"><MessageCircle size={18} />WhatsApp</a>
        <a href={`${B}reserva`} onClick={go("/reserva")} className="py-3 flex flex-col items-center gap-0.5 bg-[#C85A3A] text-white"><Sparkles size={18} />{es ? "Reservar" : "Book"}</a>
      </div>
      <div className="h-14 md:hidden" />
    </div>
  );
}
