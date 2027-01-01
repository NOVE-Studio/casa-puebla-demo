import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, ChevronDown, Clock, CreditCard, PawPrint, Car } from "lucide-react";
import BookingForm from "../components/BookingForm";
import { WA, PHONE_DISPLAY, EMAIL, ADDRESS, type Lang, type BookingState } from "../lib/data";

interface Props { lang: Lang; bk: BookingState; setBk: (b: BookingState) => void; }

export default function BookingPage({ lang, bk, setBk }: Props) {
  const es = lang === "es";
  const [openFaq, setOpenFaq] = useState(0);
  const waHello = encodeURIComponent(es ? "Hola Casa Puebla 🌿 Tengo una pregunta sobre mi estancia." : "Hello Casa Puebla 🌿 I have a question about my stay.");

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

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {es ? "Reserva y Contacto" : "Book & Contact"}</p>
      <h1 className="font-serif-d text-4xl md:text-5xl font-bold text-[#174A82] mt-2">{es ? "Reserva en 1 minuto" : "Book in 1 minute"}</h1>
      <p className="mt-3 text-lg text-[#68655E] max-w-2xl">{es ? "Sin registros eternos. Precio total visible y confirmación por WhatsApp." : "No endless forms. Total price upfront, confirmation on WhatsApp."}</p>

      <div className="grid lg:grid-cols-5 gap-8 mt-10">
        <div className="lg:col-span-2 space-y-6">
          <ol className="space-y-4 font-semibold">
            <li className="flex gap-3 items-start"><span className="w-8 h-8 shrink-0 rounded-full grid place-items-center text-white bg-[#C85A3A]">1</span>{es ? "Elige fechas y cuarto" : "Pick dates & room"}</li>
            <li className="flex gap-3 items-start"><span className="w-8 h-8 shrink-0 rounded-full grid place-items-center text-white bg-[#C85A3A]">2</span>{es ? "Confirma con precio total visible" : "Confirm with total price upfront"}</li>
            <li className="flex gap-3 items-start"><span className="w-8 h-8 shrink-0 rounded-full grid place-items-center text-white bg-[#3A7D44]">3</span>{es ? "Te confirmamos por WhatsApp" : "We confirm on WhatsApp"}</li>
          </ol>
          <div className="bg-[#EFEADF] rounded-xl p-5 text-[15px] leading-relaxed space-y-1.5">
            <p className="flex items-center gap-2"><Clock size={16} className="text-[#174A82]" /><b>Check-in:</b> 3:00–10:00 p.m. · <b>Check-out:</b> 11:00 a.m.</p>
            <p className="flex items-center gap-2"><CreditCard size={16} className="text-[#174A82]" />Visa · Mastercard · {es ? "Efectivo" : "Cash"}</p>
            <p className="flex items-center gap-2"><PawPrint size={16} className="text-[#174A82]" />Pets OK</p>
            <p className="flex items-center gap-2"><Car size={16} className="text-[#174A82]" />{es ? "Estacionamiento incluido" : "Parking included"}</p>
          </div>
          <div className="bg-white border border-[#DCD7CD] rounded-xl p-5 space-y-3">
            <p className="font-bold">{es ? "Contacto directo" : "Direct contact"}</p>
            <p className="flex items-center gap-2"><Phone size={16} className="text-[#174A82]" /> {PHONE_DISPLAY}</p>
            <p className="flex items-center gap-2"><Mail size={16} className="text-[#174A82]" /> <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></p>
            <p className="flex items-center gap-2"><MapPin size={16} className="text-[#174A82]" /> {ADDRESS}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href="tel:+522228626707" className="inline-flex items-center gap-1.5 bg-[#174A82] text-white font-bold rounded-full px-4 py-2 text-sm"><Phone size={15} />{es ? "Llamar" : "Call"}</a>
              <a href={`https://wa.me/${WA}?text=${waHello}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[#3A7D44] text-white font-bold rounded-full px-4 py-2 text-sm"><MessageCircle size={15} />WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3 bg-white border border-[#DCD7CD] rounded-2xl shadow-sm p-5 md:p-7 h-fit">
          <BookingForm lang={lang} bk={bk} setBk={setBk} />
        </div>
      </div>

      <section className="max-w-3xl mx-auto pt-14">
        <h2 className="font-serif-d text-3xl font-bold text-[#174A82] text-center">{es ? "Preguntas frecuentes" : "Frequently asked questions"}</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="bg-white border border-[#DCD7CD] rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full flex justify-between items-center gap-3 text-left px-5 py-4 font-bold">{q}<ChevronDown className={`shrink-0 transition ${openFaq === i ? "rotate-180" : ""}`} /></button>
              {openFaq === i && <p className="px-5 pb-5 text-[#68655E] leading-relaxed">{a}</p>}
            </div>))}
        </div>
      </section>
    </main>
  );
}
