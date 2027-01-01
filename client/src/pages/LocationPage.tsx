import { MapPin, Car, Bus, Ticket, Navigation, MessageCircle } from "lucide-react";
import { WA, MAPS_URL, ADDRESS, B, type Lang, type Page, type BookingState } from "../lib/data";

interface Props { lang: Lang; bk: BookingState; setBk: (b: BookingState) => void; navigate: (p: Page) => void; }

export default function LocationPage({ lang, bk, setBk, navigate }: Props) {
  const es = lang === "es";
  const go = (p: Page) => (e: React.MouseEvent) => { e.preventDefault(); navigate(p); };
  const eventWa = encodeURIComponent(es ? "Hola Casa Puebla 🌿 Voy a un evento en Los Fuertes y quiero reservar directo. ¿Tienen disponibilidad?" : "Hello Casa Puebla 🌿 I am attending an event at Los Fuertes and would like to book direct. Any availability?");

  const places = [
    { name: "Centro Expositor Puebla", timeEs: "Minutos", timeEn: "Minutes", textEs: "Ferias, congresos y exposiciones en la zona de Los Fuertes. Nuestra ubicación pensada para quien viene a trabajar o a vender.", textEn: "Fairs, congresses and exhibitions in the Los Fuertes area. Our location is made for those who come to work or sell." },
    { name: es ? "Fuertes de Loreto + Planetario" : "Fuerte de Loreto + Planetarium", timeEs: "≈9 min", timeEn: "≈9 min", textEs: "Mirador, museos y el paseo familiar clásico de Puebla, con la vista al volcán.", textEn: "Viewpoint, museums and Puebla's classic family outing, with the volcano view." },
    { name: es ? "Museo de la Evolución" : "Evolution Museum", timeEs: "En la zona", timeEn: "In the area", textEs: "Ideal para una tarde familiar sin manejar lejos.", textEn: "Perfect for a family afternoon without driving far." },
    { name: es ? "Centro histórico y Catedral" : "Historic centre & Cathedral", timeEs: es ? "Corto trayecto" : "Short drive", textEs: "Zócalo, museos, mercados y el Barrio del Artista a un corto trayecto.", textEn: "Main square, museums, markets and the Barrio del Artista a short drive away." },
    { name: "Estadio Cuauhtémoc", timeEs: es ? "En auto" : "By car", textEs: "Partidos y eventos con regreso tranquilo al jardín, sin pelear con el tráfico del centro.", textEn: "Matches and events with a calm return to the garden, without fighting downtown traffic." },
    { name: es ? "Barrio del Artista" : "Barrio del Artista", timeEs: es ? "Corto trayecto" : "Short drive", textEs: "Calles de colores, talleres y cafés para cerrar el día poblano.", textEn: "Colourful streets, workshops and cafés to close a Poblano day." },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {es ? "Ubicación y Eventos" : "Location & Events"}</p>
      <h1 className="font-serif-d text-4xl md:text-5xl font-bold text-[#174A82] mt-2">{es ? "A minutos de todo, lejos del ruido" : "Minutes from everything, away from the noise"}</h1>
      <p className="mt-3 text-lg text-[#68655E] max-w-2xl">{es ? "Base ideal para ferias, congresos, partidos y paseos familiares. Duermes tranquilo en el jardín; llegas rápido a todo." : "The perfect base for fairs, congresses, matches and family outings. Sleep calmly in the garden; reach everything fast."}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {places.map(p => (
          <div key={p.name} className="bg-[#EFEADF] border-l-4 border-[#174A82] rounded-r-xl p-5">
            <MapPin className="text-[#C85A3A] mb-2" /><b className="block">{p.name}</b>
            <span className="text-sm text-[#68655E] block mt-1 leading-relaxed">{es ? p.textEs : p.textEn}</span>
            <span className="inline-block mt-3 bg-[#174A82] text-white text-xs font-bold rounded-full px-2.5 py-1">{es ? p.timeEs : p.timeEn}</span>
          </div>))}
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-8">
        <div className="bg-white border border-[#DCD7CD] rounded-2xl p-6"><Car className="text-[#174A82] mb-3" size={26} /><h2 className="font-serif-d text-lg font-bold">{es ? "En auto" : "By car"}</h2><p className="mt-2 text-[#68655E] leading-relaxed">{es ? "Estacionamiento sin costo en el hotel. Llega, estaciónate y camina a Los Fuertes." : "Free parking at the hotel. Arrive, park, and walk to Los Fuertes."}</p></div>
        <div className="bg-white border border-[#DCD7CD] rounded-2xl p-6"><Bus className="text-[#174A82] mb-3" size={26} /><h2 className="font-serif-d text-lg font-bold">{es ? "En transporte" : "By public transport"}</h2><p className="mt-2 text-[#68655E] leading-relaxed">{es ? "Rutas locales te dejan en la zona de Los Fuertes; el centro histórico está a un corto trayecto. Pídenos la ruta exacta por WhatsApp." : "Local routes drop you in the Los Fuertes area; the historic centre is a short ride. Ask us for the exact route on WhatsApp."}</p></div>
        <div className="bg-white border border-[#DCD7CD] rounded-2xl p-6"><Ticket className="text-[#174A82] mb-3" size={26} /><h2 className="font-serif-d text-lg font-bold">{es ? "¿Vienes a un evento?" : "Coming for an event?"}</h2><p className="mt-2 text-[#68655E] leading-relaxed">{es ? "Reserva directo y evita la comisión: precio total visible y confirmación por WhatsApp en minutos." : "Book direct and skip the commission: total price upfront and WhatsApp confirmation in minutes."}</p></div>
      </div>

      <div className="mt-8 bg-white border border-[#DCD7CD] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold flex items-center gap-2"><MapPin className="text-[#C85A3A]" />{ADDRESS}</p>
        <div className="flex flex-wrap gap-3">
          <a className="inline-flex items-center gap-1.5 font-bold text-[#174A82] underline" href={MAPS_URL} target="_blank" rel="noreferrer"><Navigation size={16} />{es ? "Cómo llegar →" : "Get directions →"}</a>
          <a href={`https://wa.me/${WA}?text=${eventWa}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[#3A7D44] text-white font-bold rounded-full px-4 py-2"><MessageCircle size={16} />{es ? "Reservar para mi evento" : "Book for my event"}</a>
        </div>
      </div>

      <div className="text-center mt-10">
        <a href={`${B}reserva`} onClick={e => { e.preventDefault(); setBk({ ...bk, notes: es ? "Viajo por un evento en Los Fuertes" : "Travelling for an event at Los Fuertes" }); navigate("/reserva"); }} className="inline-flex bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-6 py-3">{es ? "Reservar mi estancia →" : "Book my stay →"}</a>
      </div>
    </main>
  );
}
