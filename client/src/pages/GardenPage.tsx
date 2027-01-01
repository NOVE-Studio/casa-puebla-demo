import { Leaf, Flame, Heart, UtensilsCrossed, PawPrint, Sparkles } from "lucide-react";
import { IMG, B, type Lang, type Page } from "../lib/data";

interface Props { lang: Lang; navigate: (p: Page) => void; }

export default function GardenPage({ lang, navigate }: Props) {
  const es = lang === "es";
  const go = (p: Page) => (e: React.MouseEvent) => { e.preventDefault(); navigate(p); };

  const blocks = [
    { icon: Leaf, titleEs: "Jardín y terraza", titleEn: "Garden & terrace", textEs: "Agaves, macetas de barro, string lights y rincones para cenar con calma o leer sin prisa. El corazón tranquilo de la casa.", textEn: "Agaves, clay pots, string lights and corners for a calm dinner or an unhurried read. The quiet heart of the house." },
    { icon: Flame, titleEs: "Sauna y vapor", titleEn: "Sauna & steam", textEs: "Cierra el día de feria o de paseo como se debe: calor, vapor y descanso profundo antes de dormir.", textEn: "End a fair day or a day out properly: heat, steam and deep rest before sleep." },
    { icon: Heart, titleEs: "Masaje y de pareja", titleEn: "Massage & couples", textEs: "Masajes relajantes, incluidos los de pareja, para dos. Avisa al reservar y lo coordinamos con tu llegada.", textEn: "Relaxing massages, couples included. Tell us when you book and we will coordinate with your arrival." },
    { icon: UtensilsCrossed, titleEs: "Cenas temáticas", titleEn: "Themed dinners", textEs: "El jardín se presta para cenar distinto: ambiente poblano, luz cálida y mesas entre plantas. Pregunta por disponibilidad.", textEn: "The garden lends itself to dining differently: Poblano atmosphere, warm light and tables among the plants. Ask about availability." },
    { icon: Sparkles, titleEs: "La tina romántica", titleEn: "The romantic tub", textEs: "Nuestra firma: una tina amplia junto a la ventana, textiles mexicanos y luz cálida. El detalle que los huéspedes más recuerdan.", textEn: "Our signature: a large tub by the window, Mexican textiles and warm light. The detail guests remember most." },
    { icon: PawPrint, titleEs: "Pet-friendly", titleEn: "Pet-friendly", textEs: "Tu mascota también descansa en el jardín. Pueden aplicar cargos: avísanos en tu nota de reserva.", textEn: "Your pet rests in the garden too. Fees may apply — mention it in your booking note." },
  ];

  return (
    <main>
      <section className="relative">
        <img src={IMG("garden.jpg")} alt="Jardín (foto de referencia del demo)" className="w-full h-[380px] md:h-[440px] object-cover" />
        <div className="absolute inset-0 hero-grad" />
        <div className="absolute inset-0 max-w-6xl mx-auto px-4 flex flex-col justify-end pb-10 text-white">
          <p className="tracking-[0.22em] uppercase text-[13px] font-bold text-white/90 mb-2">✦ {es ? "Jardín, Spa y Experiencias" : "Garden, Spa & Experiences"}</p>
          <h1 className="font-serif-d text-4xl md:text-5xl font-bold max-w-2xl">{es ? "Respira. Cenarás en el jardín." : "Breathe. Dinner is in the garden."}</h1>
          <p className="mt-3 text-lg text-white/95 max-w-xl">{es ? "Esto es lo que hace a Casa Puebla distinta a un hotel más junto a la feria: una casa con jardín, tema y calma." : "This is what makes Casa Puebla different from just another hotel by the fairground: a house with garden, theme and calm."}</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blocks.map(b => (
            <article key={b.titleEs} className="bg-white border border-[#DCD7CD] rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
              <span className="w-12 h-12 rounded-full bg-[#EFEADF] grid place-items-center text-[#174A82]"><b.icon size={22} /></span>
              <h2 className="font-serif-d text-xl font-bold mt-4">{es ? b.titleEs : b.titleEn}</h2>
              <p className="mt-2 text-[#68655E] leading-relaxed">{es ? b.textEs : b.textEn}</p>
            </article>))}
        </div>
      </section>

      <section className="bg-[#174A82] text-[#F6F4EE]">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
          <img src={IMG("room.jpg")} alt="Cuarto temático (foto de referencia del demo)" className="rounded-2xl w-full h-80 object-cover shadow-2xl" />
          <div>
            <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#F2B705]">✦ {es ? "Un cuarto con historia" : "A room with a story"}</p>
            <h2 className="font-serif-d text-3xl md:text-4xl font-bold mt-2">{es ? "Cada visita, un detalle distinto" : "A different detail on every stay"}</h2>
            <p className="mt-4 text-lg text-white/90 leading-relaxed">{es ? "Textiles mexicanos, color poblano y rincones pensados para descansar. Elige tu tema en Cuartos y vive la experiencia completa del jardín." : "Mexican textiles, Poblano colour and corners made for rest. Pick your theme under Rooms and live the full garden experience."}</p>
            <a href={`${B}reserva`} onClick={go("/reserva")} className="inline-flex mt-7 bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-6 py-3">{es ? "Quiero esta experiencia" : "I want this experience"}</a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-3 gap-4">
          <img src={IMG("garden-card.jpg")} alt="Jardín (demo)" className="rounded-2xl w-full h-56 object-cover" />
          <img src={IMG("room-card.jpg")} alt="Cuarto (demo)" className="rounded-2xl w-full h-56 object-cover" />
          <img src={IMG("talavera-card.jpg")} alt="Talavera (demo)" className="rounded-2xl w-full h-56 object-cover" />
        </div>
        <p className="mt-3 text-sm text-[#68655E] text-center">{es ? "Fotos de referencia del demo — el hotel confirmará con una sesión de fotos real antes del lanzamiento." : "Demo reference photos — the hotel will confirm with a real photo shoot before launch."}</p>
      </section>
    </main>
  );
}
