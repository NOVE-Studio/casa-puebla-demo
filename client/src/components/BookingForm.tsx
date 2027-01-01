import { useMemo, useState } from "react";
import { CalendarDays, Users, BedDouble, MessageCircle } from "lucide-react";
import { WA, ROOMS, fmt, roomName, parseD, todayStr, nightsBetween, type BookingState, type Lang } from "../lib/data";

interface Props { lang: Lang; bk: BookingState; setBk: (b: BookingState) => void; }

export default function BookingForm({ lang, bk, setBk }: Props) {
  const es = lang === "es";
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [attempted, setAttempted] = useState(false);

  const room = ROOMS.find(r => r.id === bk.roomId) || ROOMS[0];
  const nightsRaw = useMemo(() => nightsBetween(bk.checkIn, bk.checkOut), [bk.checkIn, bk.checkOut]);
  const nights = nightsRaw > 0 ? nightsRaw : 1;
  const total = room.price * nightsRaw;
  const tStr = todayStr();
  const maxG = room.maxGuests;
  const phoneDigits = bk.phone.replace(/\D/g, "");

  const errs = {
    checkIn: !bk.checkIn ? "req" : !parseD(bk.checkIn) ? "invalid" : bk.checkIn < tStr ? "past" : "",
    checkOut: !bk.checkOut ? "req" : !parseD(bk.checkOut) ? "invalid" : bk.checkIn && bk.checkOut <= bk.checkIn ? "order" : nightsRaw > 30 ? "long" : "",
    guests: bk.guests > maxG ? "cap" : bk.guests < 1 ? "req" : "",
    name: bk.name.trim().length < 2 ? "req" : "",
    phone: phoneDigits.length < 10 ? "short" : phoneDigits.length > 15 ? "long" : "",
  };
  const step1Valid = !errs.checkIn && !errs.checkOut && !errs.guests;
  const step2Valid = !errs.name && !errs.phone;
  const showErr = (k: string) => !!(touched[k] || attempted);
  const errMsg = (k: string) => {
    const map: Record<string, Record<string, string>> = {
      checkIn: { req: es ? "Elige tu llegada" : "Pick check-in", past: es ? "La fecha ya pasó" : "Date is in the past", invalid: es ? "Fecha no válida" : "Invalid date" },
      checkOut: { req: es ? "Elige tu salida" : "Pick check-out", order: es ? "La salida debe ser después de la llegada" : "Check-out must be after check-in", long: es ? "Máximo 30 noches en línea — llámanos para estancias largas" : "Max 30 nights online — call us for longer stays", invalid: es ? "Fecha no válida" : "Invalid date" },
      guests: { cap: es ? `Este cuarto acepta máximo ${maxG} huéspedes` : `This room sleeps max ${maxG}`, req: es ? "Elige huéspedes" : "Pick guests" },
      name: { req: es ? "Escribe tu nombre" : "Enter your name" },
      phone: { short: es ? "Escribe un WhatsApp válido (10+ dígitos)" : "Enter a valid WhatsApp (10+ digits)", long: es ? "Número demasiado largo" : "Number too long" },
    };
    const code = (errs as Record<string, string>)[k];
    return code ? (map[k]?.[code] || "") : "";
  };
  const touch = (k: string) => setTouched(p => ({ ...p, [k]: true }));
  const set = (patch: Partial<BookingState>) => setBk({ ...bk, ...patch });
  const tryStep1 = () => { setAttempted(true); if (step1Valid) { setStep(2); setAttempted(false); } };
  const resetAll = () => { setBk({ checkIn: "", checkOut: "", guests: 2, roomId: "tina", name: "", phone: "", notes: "" }); setTouched({}); setAttempted(false); setStep(1); setSent(false); };

  const waMsg = encodeURIComponent(`Hola Casa Puebla 🌿 Quiero reservar directo:\n• Cuarto: ${roomName(room, lang)}\n• Llegada: ${bk.checkIn || "—"} · Salida: ${bk.checkOut || "—"} (${nightsRaw} noche${nightsRaw !== 1 ? "s" : ""})\n• Huéspedes: ${bk.guests}\n• Total estimado: $${fmt(total)} MXN\n• Nombre: ${bk.name || "—"} · WhatsApp: ${bk.phone || "—"}${bk.notes ? `\n• Nota: ${bk.notes}` : ""}`);

  const L = {
    arrive: es ? "Llegada" : "Check-in", depart: es ? "Salida" : "Check-out", who: es ? "Huéspedes" : "Guests", roomL: es ? "Cuarto" : "Room",
    yourName: es ? "Tu nombre" : "Your name", yourWa: es ? "Tu WhatsApp" : "Your WhatsApp", notesL: es ? "Nota (llegada tarde, mascota…)" : "Note (late arrival, pet…)",
    cont: es ? "Continuar" : "Continue", back: es ? "Volver" : "Back", confirm: es ? "Confirmar y enviar por WhatsApp" : "Confirm & send on WhatsApp",
    totalL: es ? "Total estimado" : "Estimated total", wa: es ? "Confirmar por WhatsApp" : "Confirm on WhatsApp",
  };

  const inputCls = (k: string) => `mt-1.5 w-full border rounded-xl px-3 py-3 bg-[#F6F4EE] ${showErr(k) && (errs as Record<string, string>)[k] ? "border-red-500 ring-2 ring-red-100" : "border-[#DCD7CD]"}`;
  const Err = ({ k }: { k: string }) => showErr(k) && errMsg(k) ? <span className="text-red-600 text-sm font-semibold block mt-1">⚠ {errMsg(k)}</span> : null;

  if (sent) return (
    <div className="text-center py-10">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#3A7D44] text-white grid place-items-center text-3xl">✓</div>
      <h3 className="font-serif-d text-2xl font-bold mt-4">{es ? "¡Listo! Tu mensaje está preparado" : "Done! Your message is ready"}</h3>
      <p className="mt-2 text-[#68655E] max-w-md mx-auto">{es ? "Se abrió WhatsApp con tu reserva escrita. Envíalo y el hotel te confirma en minutos." : "WhatsApp opened with your booking written. Send it and the hotel confirms within minutes."}</p>
      <a href={`https://wa.me/${WA}?text=${waMsg}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-6 bg-[#3A7D44] text-white font-bold rounded-full px-6 py-3"><MessageCircle />{L.wa}</a>
      <button onClick={resetAll} className="block mx-auto mt-4 font-bold text-[#174A82] underline">{es ? "Hacer otra reserva" : "Make another booking"}</button>
    </div>
  );

  if (step === 1) return (
    <div>
      <h3 className="font-serif-d text-2xl font-bold text-[#174A82]">1 · {es ? "Fechas y cuarto" : "Dates & room"}</h3>
      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E] flex items-center gap-1"><CalendarDays size={13} />{L.arrive}</span><input type="date" min={tStr} value={bk.checkIn} onChange={e => set({ checkIn: e.target.value })} onBlur={() => touch("checkIn")} className={inputCls("checkIn")} /><Err k="checkIn" /></label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E] flex items-center gap-1"><CalendarDays size={13} />{L.depart}</span><input type="date" min={bk.checkIn || tStr} value={bk.checkOut} onChange={e => set({ checkOut: e.target.value })} onBlur={() => touch("checkOut")} className={inputCls("checkOut")} /><Err k="checkOut" /></label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E] flex items-center gap-1"><Users size={13} />{L.who}</span><select value={bk.guests} onChange={e => set({ guests: +e.target.value })} onBlur={() => touch("guests")} className={inputCls("guests")}>{[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}</select><Err k="guests" /></label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E] flex items-center gap-1"><BedDouble size={13} />{L.roomL}</span><select value={bk.roomId} onChange={e => set({ roomId: e.target.value })} className={inputCls("room")}>{ROOMS.map(r => <option key={r.id} value={r.id}>{roomName(r, lang)} — ${fmt(r.price)}</option>)}</select></label>
      </div>
      <div className="mt-5 bg-[#EFEADF] rounded-xl p-4 flex justify-between items-center"><span className="font-semibold">{roomName(room, lang)} × {nightsRaw} {nightsRaw !== 1 ? (es ? "noches" : "nights") : (es ? "noche" : "night")}</span><b className="text-xl text-[#AA4B2F]">{nightsRaw > 0 ? `$${fmt(total)} MXN` : (es ? "Elige fechas" : "Pick dates")}</b></div>
      {step1Valid && <p className="mt-3 text-sm font-semibold text-[#3A7D44]">✓ {es ? `Resumen: ${nightsRaw} noche${nightsRaw > 1 ? "s" : ""} · ${fmt(total)} MXN (precio demo, sin impuestos)` : `Summary: ${nightsRaw} night${nightsRaw > 1 ? "s" : ""} · ${fmt(total)} MXN (demo price, taxes extra)`}</p>}
      <button onClick={tryStep1} className={`mt-4 w-full font-bold rounded-xl py-3.5 ${step1Valid ? "bg-[#C85A3A] hover:bg-[#AA4B2F] text-white" : "bg-[#EFEADF] text-[#68655E] border border-[#DCD7CD]"}`}>{L.cont} →</button>
    </div>
  );

  return (
    <div>
      <h3 className="font-serif-d text-2xl font-bold text-[#174A82]">2 · {es ? "Tus datos y precio total" : "Your details & total price"}</h3>
      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{L.yourName} *</span><input value={bk.name} onChange={e => set({ name: e.target.value })} onBlur={() => touch("name")} placeholder="María González" className={inputCls("name")} /><Err k="name" /></label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{L.yourWa} *</span><input value={bk.phone} onChange={e => set({ phone: e.target.value })} onBlur={() => touch("phone")} inputMode="tel" placeholder="222 000 0000" className={inputCls("phone")} /><Err k="phone" />{phoneDigits.length >= 10 && !errs.phone && <span className="text-[#3A7D44] text-sm font-semibold block mt-1">✓ WhatsApp válido</span>}</label>
        <label className="block sm:col-span-2"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{L.notesL}</span><input value={bk.notes} onChange={e => set({ notes: e.target.value })} maxLength={120} placeholder={es ? "Llego 9 p.m., traigo un perrito" : "Arriving 9 p.m., bringing a small dog"} className={inputCls("notes")} /></label>
      </div>
      <div className="mt-5 bg-[#EFEADF] rounded-xl p-4 text-[15px] leading-relaxed">
        <p>🛏 <b>{roomName(room, lang)}</b> · {nights} {nights > 1 ? (es ? "noches" : "nights") : (es ? "noche" : "night")} · {bk.guests} {es ? "huéspedes" : "guests"}</p>
        <p className="mt-1">{bk.checkIn || "—"} → {bk.checkOut || "—"}</p>
        {bk.name.trim() && <p className="mt-1">👤 {bk.name.trim()} · 📱 {bk.phone}</p>}
        <p className="mt-2 text-lg">{L.totalL}: <b className="text-[#AA4B2F] text-xl">${fmt(total)} MXN</b> <span className="text-[#68655E] text-sm">({es ? "precio demo, impuestos no incluidos" : "demo price, taxes not included"})</span></p>
      </div>
      <div className="flex gap-3 mt-5">
        <button onClick={() => { setStep(1); setAttempted(false); }} className="px-5 rounded-xl border border-[#DCD7CD] font-bold bg-white">{L.back}</button>
        {step2Valid
          ? <a href={`https://wa.me/${WA}?text=${waMsg}`} target="_blank" rel="noreferrer" onClick={() => { setStep(3); setSent(true); }} className="flex-1 text-center bg-[#3A7D44] hover:bg-[#2f6536] text-white font-bold rounded-xl py-3.5 inline-flex items-center justify-center gap-2"><MessageCircle size={18} />{L.confirm}</a>
          : <button onClick={() => setAttempted(true)} className="flex-1 bg-[#EFEADF] text-[#68655E] border border-[#DCD7CD] font-bold rounded-xl py-3.5 inline-flex items-center justify-center gap-2"><MessageCircle size={18} />{L.confirm}</button>}
      </div>
      {!step2Valid && attempted && <p className="mt-3 text-sm font-semibold text-red-600">⚠ {es ? "Completa nombre y un WhatsApp válido para continuar." : "Complete your name and a valid WhatsApp to continue."}</p>}
    </div>
  );
}
