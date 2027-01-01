import { useMemo, useState } from "react";
import { CalendarDays, Users, BedDouble, MapPin, Star, Wifi, Car, PawPrint, Sparkles, Phone, MessageCircle, ChevronDown, Check, Clock, Heart, Leaf, Bath } from "lucide-react";

const WA = "5212228626707";
const B = import.meta.env.BASE_URL || "/";
const IMG = (n:string)=>`${B}img/${n}`;
const fmt = (n:number)=> n.toLocaleString("es-MX");

const ROOMS = [
 {id:"tina", name:"Cuarto con tina junto a la ventana", tag:"Romántico", color:"#174A82", img:IMG("room-card.jpg"), bed:"King + sofá cama", guests:"2–4 huéspedes", bath:"Tina grande + regadera", view:"Vista a la montaña", price:890, desc:"El favorito de las parejas: tina amplia, textiles mexicanos y luz cálida al despertar. Cada visita, un detalle distinto."},
 {id:"jardin", name:"Cuarto jardín", tag:"Jardín y terraza", color:"#3A7D44", img:IMG("garden-card.jpg"), bed:"Queen", guests:"2 huéspedes", bath:"Regadera amplia", view:"Salida al jardín", price:690, desc:"Para descansar sin prisa: sales del cuarto directo a la terraza, entre agaves y string lights al caer la tarde."},
 {id:"talavera", name:"Cuarto Talavera familiar", tag:"Familiar", color:"#C85A3A", img:IMG("talavera-card.jpg"), bed:"2 camas dobles", guests:"4 huéspedes", bath:"Baño completo", view:"Jardín / montaña", price:790, desc:"Color poblano y espacio para todos. Práctico para ferias, partidos y fines de semana en familia."},
];

const REVIEWS = [
 {text:"“The place has very cozy rooms… The room was big, nice and the tub was great. The staff are the best and the value is awesome.”", who:"Sandra · México — Booking.com"},
 {text:"“Beautiful themed rooms, we got it for an amazing price. Staff were lovely. The shower was huge too. The rooftop was beautiful.”", who:"Ella · Canadá — Booking.com"},
 {text:"“La ubicación fue espectacular, súper cerca de los Fuertes. El personal fue muy amable todo el tiempo. La habitación, súper cool.”", who:"Germancho · Colombia — Booking.com"},
];

export default function Home(){
 const [lang,setLang]=useState<"es"|"en">("es");
 const [checkIn,setCheckIn]=useState("");
 const [checkOut,setCheckOut]=useState("");
 const [guests,setGuests]=useState(2);
 const [roomId,setRoomId]=useState("tina");
 const [name,setName]=useState("");
 const [phone,setPhone]=useState("");
 const [notes,setNotes]=useState("");
const [step,setStep]=useState(1);
const [sent,setSent]=useState(false);
const [openFaq,setOpenFaq]=useState(0);
 const [touched,setTouched]=useState<Record<string,boolean>>({});
 const [attempted,setAttempted]=useState(false);

 const room = ROOMS.find(r=>r.id===roomId) || ROOMS[0];
 const parseD=(v:string)=>{ const m=v.match(/^(\d{4})-(\d{2})-(\d{2})$/); if(!m) return null; const dt=new Date(+m[1],+m[2]-1,+m[3]); return (dt.getFullYear()==+m[1]&&dt.getMonth()==+m[2]-1&&dt.getDate()==+m[3])?dt:null; };
 const nightsRaw = useMemo(()=>{ const a=parseD(checkIn), b=parseD(checkOut); if(!a||!b) return 0; return Math.round((b.getTime()-a.getTime())/86400000); },[checkIn,checkOut]);
 const nights = nightsRaw>0?nightsRaw:1;
 const total = room.price*nightsRaw;
 const _now=new Date(); const todayStr=`${_now.getFullYear()}-${String(_now.getMonth()+1).padStart(2,"0")}-${String(_now.getDate()).padStart(2,"0")}`;
 const maxGuestsRoom = room.id==="talavera"?4:room.id==="tina"?4:2;
 const phoneDigits = phone.replace(/\D/g,"");
 const errs = {
   checkIn: !checkIn ? "req" : !parseD(checkIn) ? "invalid" : checkIn < todayStr ? "past" : "",
   checkOut: !checkOut ? "req" : !parseD(checkOut) ? "invalid" : checkIn && checkOut<=checkIn ? "order" : nightsRaw>30 ? "long" : "",
   guests: guests>maxGuestsRoom ? "cap" : guests<1 ? "req" : "",
   name: name.trim().length<2 ? "req" : "",
   phone: phoneDigits.length<10 ? "short" : phoneDigits.length>15 ? "long" : "",
 };
 const step1Valid = !errs.checkIn && !errs.checkOut && !errs.guests;
 const step2Valid = !errs.name && !errs.phone;
 const showErr = (k:string)=> (touched[k]||attempted);
 const errMsg = (k:string)=>{
   const es = lang==="es";
   const map:Record<string,Record<string,string>>={
     checkIn:{req:es?"Elige tu llegada":"Pick check-in", past:es?"La fecha ya pasó":"Date is in the past", invalid:es?"Fecha no válida":"Invalid date"},
     checkOut:{req:es?"Elige tu salida":"Pick check-out", order:es?"La salida debe ser después de la llegada":"Check-out must be after check-in", long:es?"Máximo 30 noches en línea — llámanos para estancias largas":"Max 30 nights online — call us for longer stays", invalid:es?"Fecha no válida":"Invalid date"},
     guests:{cap:es?`Este cuarto acepta máximo ${maxGuestsRoom} huéspedes`:`This room sleeps max ${maxGuestsRoom}`, req:es?"Elige huéspedes":"Pick guests"},
     name:{req:es?"Escribe tu nombre":"Enter your name"},
     phone:{short:es?"Escribe un WhatsApp válido (10+ dígitos)":"Enter a valid WhatsApp (10+ digits)", long:es?"Número demasiado largo":"Number too long"},
   };
   const code = (errs as any)[k]; return code ? (map[k]?.[code]||"") : "";
 };
 const tryStep1=()=>{ setAttempted(true); if(step1Valid){ setStep(2); setAttempted(false);} };
 const touch=(k:string)=>setTouched(p=>({...p,[k]:true}));
 const resetAll=()=>{ setCheckIn("");setCheckOut("");setGuests(2);setRoomId("tina");setName("");setPhone("");setNotes("");setTouched({});setAttempted(false);setStep(1);setSent(false); };
 const waHello = encodeURIComponent(lang==="es"?"Hola Casa Puebla 🌿 Tengo una pregunta sobre mi estancia.":"Hello Casa Puebla 🌿 I have a question about my stay.");
 const waMsg = encodeURIComponent(`Hola Casa Puebla 🌿 Quiero reservar directo:\n• Cuarto: ${room.name}\n• Llegada: ${checkIn||"—"} · Salida: ${checkOut||"—"} (${nightsRaw} noche${nightsRaw!==1?"s":""})\n• Huéspedes: ${guests}\n• Total estimado: $${fmt(total)} MXN\n• Nombre: ${name||"—"} · WhatsApp: ${phone||"—"}${notes?`\n• Nota: ${notes}`:""}`);

 const t = lang==="es" ? {
   tagline:"Hotel temático en jardín, junto a Los Fuertes", heroSub:"Cuartos únicos con tina, terraza y jardín tranquilo — a minutos del Centro Expositor y el centro histórico.",
   book:"Reservar directo", arrive:"Llegada", depart:"Salida", who:"Huéspedes", roomL:"Cuarto", save:"Reserva directo y ahorra la comisión de intermediario.",
   rooms:"Nuestros cuartos", roomsSub:"Cada cuarto tiene tema, color y baño propios. Elige por la foto que te enamore — lo que ves es lo que recibes.",
   from:"desde", perNight:"/ noche", bookThis:"Reservar este cuarto",
   garden:"El jardín y la terraza", gardenP:"Agaves, macetas de barro y rincones para cenar con calma. Spa, sauna y masajes — incluidos los de pareja — para cerrar el día como se debe.",
   loc:"Ubicación: Los Fuertes a tu puerta", locSub:"Base ideal para ferias, congresos, partidos y paseos familiares.",
   reviews:"Lo que dicen nuestros huéspedes", faq:"Preguntas frecuentes", direct:"Reserva en 1 minuto", directSub:"Sin registros eternos. Precio total visible y confirmación por WhatsApp.",
   wa:"Confirmar por WhatsApp", call:"Llamar", yourName:"Tu nombre", yourWa:"Tu WhatsApp", notesL:"Nota (llegada tarde, mascota…)",
   continue:"Continuar", back:"Volver", confirm:"Confirmar y enviar por WhatsApp", totalL:"Total estimado",
 } : {
   tagline:"Themed garden hotel by Los Fuertes", heroSub:"Unique rooms with tubs, terrace and a quiet garden — minutes from Centro Expositor and the historic centre.",
   book:"Book direct", arrive:"Check-in", depart:"Check-out", who:"Guests", roomL:"Room", save:"Book direct and skip the OTA commission.",
   rooms:"Our rooms", roomsSub:"Each room has its own theme, colour and bathroom. Choose the photo you fall for — what you see is what you get.",
   from:"from", perNight:"/ night", bookThis:"Book this room",
   garden:"The garden & terrace", gardenP:"Agaves, clay pots and corners for a calm dinner. Spa, sauna and massages — couples included — to end the day properly.",
   loc:"Location: Los Fuertes at your door", locSub:"The perfect base for fairs, congresses, matches and family outings.",
   reviews:"What our guests say", faq:"Frequently asked questions", direct:"Book in 1 minute", directSub:"No endless forms. Total price upfront, confirmation on WhatsApp.",
   wa:"Confirm on WhatsApp", call:"Call", yourName:"Your name", yourWa:"Your WhatsApp", notesL:"Note (late arrival, pet…)",
   continue:"Continue", back:"Back", confirm:"Confirm & send on WhatsApp", totalL:"Estimated total",
 };

 const faqs = lang==="es" ? [
  ["¿A qué hora es el check-in y check-out?","Check-in de 3:00 p.m. a 10:00 p.m. y check-out hasta las 11:00 a.m. Recepción 24 horas."],
  ["¿Puedo llevar mascota?","Sí, las mascotas son bienvenidas. Pueden aplicar cargos: avísanos al reservar."],
  ["¿Hay estacionamiento y Wi-Fi?","Sí, estacionamiento y Wi-Fi sin costo para nuestros huéspedes."],
  ["¿Qué métodos de pago aceptan?","Visa, Mastercard y efectivo. Confirmamos tu reserva por WhatsApp."],
  ["¿Está cerca del Centro Expositor?","Sí, estamos en la zona de Los Fuertes, a minutos del Centro Expositor, Fuerte de Loreto, Planetario y el centro histórico."],
 ] : [
  ["What are check-in and check-out times?","Check-in 3:00 p.m. to 10:00 p.m., check-out until 11:00 a.m. 24-hour front desk."],
  ["Can I bring a pet?","Yes, pets are welcome. Fees may apply — just let us know when booking."],
  ["Is there parking and Wi-Fi?","Yes, free parking and free Wi-Fi for our guests."],
  ["What payment methods do you accept?","Visa, Mastercard and cash. We confirm your booking on WhatsApp."],
  ["Is it close to Centro Expositor?","Yes, we are in the Los Fuertes area, minutes from Centro Expositor, Fuerte de Loreto, the Planetarium and the historic centre."],
 ];

 const pickRoom=(id:string)=>{setRoomId(id); document.getElementById("reserva")?.scrollIntoView({behavior:"smooth"});};

 return (
 <div className={`min-h-screen bg-[#F6F4EE] text-[#2A2A26] ${B!=="/"?"gh-pages":""}`}>
  {/* pattern strip */}
  <div className="pattern-strip"/>
  {/* Header */}
  <header className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur border-b border-[#DCD7CD]">
   <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
    <a href="#inicio" className="flex items-center gap-2">
      <span className="w-9 h-9 rounded-full bg-[#174A82] text-[#F6F4EE] grid place-items-center font-serif-d text-xl">✦</span>
      <span className="leading-none"><span className="font-serif-d font-bold text-lg text-[#174A82] block">Casa Puebla</span><span className="text-[11px] tracking-[0.18em] uppercase text-[#68655E]">Hotel Temático</span></span>
    </a>
    <nav className="hidden md:flex gap-6 text-[15px] font-semibold">
      <a href="#cuartos" className="hover:text-[#174A82]">{t.rooms}</a><a href="#jardin" className="hover:text-[#174A82]">{lang==="es"?"Jardín":"Garden"}</a><a href="#ubicacion" className="hover:text-[#174A82]">{lang==="es"?"Ubicación":"Location"}</a><a href="#opiniones" className="hover:text-[#174A82]">{lang==="es"?"Opiniones":"Reviews"}</a>
    </nav>
    <div className="flex items-center gap-2">
      <button onClick={()=>setLang(lang==="es"?"en":"es")} className="text-sm font-bold border border-[#DCD7CD] rounded-full px-3 py-1.5 bg-white">{lang==="es"?"EN":"ES"}</button>
      <a href={`https://wa.me/${WA}?text=${waHello}`} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold border border-[#3A7D44] text-[#3A7D44] rounded-full px-3 py-1.5 bg-white"><MessageCircle size={16}/>{t.wa}</a>
      <a href="#reserva" className="bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-4 py-2 text-sm">{t.book}</a>
    </div>
   </div>
  </header>

  {/* HERO — wireframe section 1 */}
  <section id="inicio" className="relative">
   <div className="relative h-[560px] md:h-[620px] overflow-hidden">
    <img src={IMG("garden.jpg")} alt="Jardín (foto de referencia del demo)" className="absolute inset-0 w-full h-full object-cover"/>
    <div className="absolute inset-0 hero-grad"/>
    <div className="relative max-w-6xl mx-auto px-4 h-full flex flex-col justify-end pb-10 text-white">
      <p className="tracking-[0.22em] uppercase text-[13px] font-bold text-white/90 mb-3">✦ Puebla · Los Fuertes · Rincón del Bosque</p>
      <h1 className="font-serif-d text-4xl md:text-6xl font-bold leading-[1.05] max-w-2xl">{t.tagline}</h1>
      <p className="mt-4 text-lg md:text-xl max-w-xl text-white/95">{t.heroSub}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-bold">
        <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#2A2A26] rounded-full px-3 py-1.5"><Star size={15} className="text-[#C85A3A] fill-[#C85A3A]"/>{lang==="es"?"7.5/10 · 676 reseñas en Booking.com":"7.5/10 · 676 Booking.com reviews"}</span>
        <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#2A2A26] rounded-full px-3 py-1.5"><Check size={15} className="text-[#3A7D44]"/>Staff 8.3 · Valor 7.9</span>
      </div>
      {/* Booking bar */}
      <form onSubmit={e=>{e.preventDefault();document.getElementById("reserva")?.scrollIntoView({behavior:"smooth"});}} className="mt-7 bg-[#F6F4EE] text-[#2A2A26] rounded-2xl p-3 md:p-4 shadow-xl grid grid-cols-2 md:grid-cols-5 gap-2 max-w-3xl">
        <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><CalendarDays size={13}/>{t.arrive}</span><input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)} className="w-full bg-transparent font-semibold outline-none mt-1"/></label>
        <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><CalendarDays size={13}/>{t.depart}</span><input type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)} className="w-full bg-transparent font-semibold outline-none mt-1"/></label>
        <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><Users size={13}/>{t.who}</span><select value={guests} onChange={e=>setGuests(+e.target.value)} className="w-full bg-transparent font-semibold outline-none mt-1">{[1,2,3,4].map(n=><option key={n} value={n}>{n} {n===1?(lang==="es"?"huésped":"guest"):(lang==="es"?"huéspedes":"guests")}</option>)}</select></label>
        <label className="block"><span className="text-[11px] font-bold tracking-wider uppercase text-[#68655E] flex items-center gap-1"><BedDouble size={13}/>{t.roomL}</span><select value={roomId} onChange={e=>setRoomId(e.target.value)} className="w-full bg-transparent font-semibold outline-none mt-1">{ROOMS.map(r=><option key={r.id} value={r.id}>{r.name.split(" junto")[0]}</option>)}</select></label>
        <button className="bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-xl py-3 col-span-2 md:col-span-1">{t.book}</button>
      </form>
      <p className="mt-3 text-sm font-semibold text-white/95">💚 {t.save}</p>
    </div>
   </div>
  </section>

  {/* Trust strip */}
  <section className="border-b border-[#DCD7CD] bg-[#EFEADF]">
   <div className="max-w-6xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-sm font-bold">
    <span className="flex items-center justify-center gap-2"><Wifi size={17} className="text-[#174A82]"/>{lang==="es"?"Wi-Fi gratis":"Free Wi-Fi"}</span>
    <span className="flex items-center justify-center gap-2"><Car size={17} className="text-[#174A82]"/>{lang==="es"?"Estacionamiento":"Parking"}</span>
    <span className="flex items-center justify-center gap-2"><PawPrint size={17} className="text-[#174A82]"/>Pet-friendly</span>
    <span className="flex items-center justify-center gap-2"><Clock size={17} className="text-[#174A82]"/>{lang==="es"?"Recepción 24 h":"24-h front desk"}</span>
   </div>
  </section>

  {/* ROOMS — wireframe section 2 */}
  <section id="cuartos" className="max-w-6xl mx-auto px-4 py-14">
   <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {t.rooms}</p>
   <h2 className="font-serif-d text-3xl md:text-4xl font-bold text-[#174A82] mt-2">{lang==="es"?"Cada cuarto, una pequeña historia":"Every room, a little story"}</h2>
   <p className="mt-3 text-lg text-[#68655E] max-w-2xl">{t.roomsSub}</p>
   <div className="grid md:grid-cols-3 gap-6 mt-8">
    {ROOMS.map(r=>(
     <article key={r.id} className="bg-white rounded-2xl overflow-hidden border border-[#DCD7CD] shadow-sm hover:shadow-lg transition">
      <div className="relative"><img src={r.img} alt={r.name} className="w-full h-52 object-cover"/><span className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full" style={{background:r.color}}>{r.tag}</span></div>
      <div className="p-5">
       <h3 className="font-serif-d text-xl font-bold">{r.name}</h3>
       <p className="mt-2 text-[15px] leading-relaxed text-[#68655E]">{r.desc}</p>
       <ul className="mt-3 text-sm font-semibold space-y-1.5">
        <li className="flex gap-2"><BedDouble size={16} className="text-[#174A82]"/>{r.bed} · {r.guests}</li>
        <li className="flex gap-2"><Bath size={16} className="text-[#174A82]"/>{r.bath}</li>
        <li className="flex gap-2"><Leaf size={16} className="text-[#174A82]"/>{r.view}</li>
       </ul>
       <div className="flex items-end justify-between mt-4"><p><span className="text-sm text-[#68655E]">{t.from} </span><span className="text-2xl font-extrabold text-[#AA4B2F]">${fmt(r.price)}</span><span className="text-sm text-[#68655E]"> MXN{t.perNight}</span></p></div>
       <button onClick={()=>pickRoom(r.id)} className="mt-3 w-full bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-xl py-3">{t.bookThis}</button>
      </div>
     </article>))}
   </div>
   <p className="mt-4 text-sm text-[#68655E]">* {lang==="es"?"Demo: precios y fotos de referencia — el hotel confirma precio final, impuestos y disponibilidad por WhatsApp.":"Demo: reference prices and photos — the hotel confirms final price, taxes and availability on WhatsApp."}</p>
  </section>

  {/* GARDEN / SPA — wireframe section 3 */}
  <section id="jardin" className="bg-[#174A82] text-[#F6F4EE]">
   <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
    <div><p className="tracking-[0.2em] uppercase text-xs font-bold text-[#F2B705]">✦ {t.garden}</p>
     <h2 className="font-serif-d text-3xl md:text-4xl font-bold mt-2">{lang==="es"?"Respira. Cenarás en el jardín.":"Breathe. Dinner is in the garden."}</h2>
     <p className="mt-4 text-lg text-white/90 leading-relaxed">{t.gardenP}</p>
     <div className="grid grid-cols-2 gap-3 mt-6 text-[15px] font-semibold">
      {["🌿 Jardín y terraza","🧖‍♀️ Sauna y vapor","💆 Masaje y de pareja","🍽 Cenas temáticas"].map(x=><span key={x} className="bg-white/10 rounded-xl px-3 py-2.5">{x}</span>)}
     </div>
     <a href="#reserva" className="inline-flex mt-7 bg-[#C85A3A] hover:bg-[#AA4B2F] text-white font-bold rounded-full px-6 py-3">{lang==="es"?"Quiero esta experiencia":"I want this experience"}</a>
    </div>
    <img src={IMG("garden.jpg")} alt="Terraza y jardín" className="rounded-2xl w-full h-80 object-cover shadow-2xl"/>
   </div>
  </section>

  {/* LOCATION — wireframe section 4 */}
  <section id="ubicacion" className="max-w-6xl mx-auto px-4 py-14">
   <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {t.loc}</p>
   <h2 className="font-serif-d text-3xl md:text-4xl font-bold text-[#174A82] mt-2">{lang==="es"?"A minutos de todo, lejos del ruido":"Minutes from everything, away from the noise"}</h2>
   <p className="mt-3 text-lg text-[#68655E]">{t.locSub}</p>
   <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
    {[["Centro Expositor Puebla","Ferias y congresos en Los Fuertes","Minutos"],["Fuertes de Loreto + Planetario","Mirador, museo y paseo familiar","≈9 min"],["Centro histórico y Catedral","Zócalo, museos y Barrio del Artista","Corto trayecto"],["Estadio Cuauhtémoc","Partidos y eventos","En auto"]].map(([a,b,c])=>(
     <div key={a} className="bg-[#EFEADF] border-l-4 border-[#174A82] rounded-r-xl p-5"><MapPin className="text-[#C85A3A] mb-2"/><b className="block">{a}</b><span className="text-sm text-[#68655E] block mt-1">{b}</span><span className="inline-block mt-3 bg-[#174A82] text-white text-xs font-bold rounded-full px-2.5 py-1">{c}</span></div>))}
   </div>
   <div className="mt-6 bg-white border border-[#DCD7CD] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
     <p className="font-semibold">📍 Calzada de los Fuertes, Col. Rincón del Bosque, 72290 Puebla</p>
     <a className="font-bold text-[#174A82] underline" href="https://www.google.com/maps/search/?api=1&query=Hotel+Tem%C3%A1tico+Casa+Puebla+Los+Fuertes+Puebla" target="_blank" rel="noreferrer">{lang==="es"?"Cómo llegar →":"Get directions →"}</a>
   </div>
  </section>

  {/* REVIEWS — wireframe section 5 */}
  <section id="opiniones" className="talavera-band">
   <div className="bg-[#0F3560]/80 backdrop-blur-sm">
   <div className="max-w-6xl mx-auto px-4 py-14 text-white">
    <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#F2B705]">✦ {t.reviews}</p>
    <h2 className="font-serif-d text-3xl md:text-4xl font-bold mt-2">7.5/10 <span className="text-xl font-sans font-semibold text-white/85">· Booking.com · {lang==="es"?"676 reseñas":"676 reviews"}</span></h2>
    <div className="grid md:grid-cols-3 gap-5 mt-8">
     {REVIEWS.map((r,i)=>(<figure key={i} className="bg-[#F6F4EE] text-[#2A2A26] rounded-2xl p-6"><div className="flex gap-1 text-[#C85A3A]">{[0,1,2,3,4].map(s=><Star key={s} size={16} className="fill-[#C85A3A]"/>)}</div><blockquote className="mt-3 leading-relaxed">{r.text}</blockquote><figcaption className="mt-4 text-sm font-bold text-[#68655E]">{r.who}</figcaption></figure>))}
    </div>
   </div></div>
  </section>

  {/* BOOKING — wireframe section 6 */}
  <section id="reserva" className="max-w-6xl mx-auto px-4 py-14">
   <div className="grid lg:grid-cols-5 gap-8">
    <div className="lg:col-span-2">
     <p className="tracking-[0.2em] uppercase text-xs font-bold text-[#C85A3A]">✦ {t.direct}</p>
     <h2 className="font-serif-d text-3xl md:text-4xl font-bold text-[#174A82] mt-2">{lang==="es"?"Tu cuarto, en tres pasos":"Your room, in three steps"}</h2>
     <p className="mt-3 text-lg text-[#68655E]">{t.directSub}</p>
     <ol className="mt-6 space-y-4 font-semibold">
      <li className="flex gap-3"><span className={`w-8 h-8 rounded-full grid place-items-center text-white ${step>=1?"bg-[#C85A3A]":"bg-[#DCD7CD]"}`}>1</span>{lang==="es"?"Elige fechas y cuarto":"Pick dates & room"}</li>
      <li className="flex gap-3"><span className={`w-8 h-8 rounded-full grid place-items-center text-white ${step>=2?"bg-[#C85A3A]":"bg-[#DCD7CD]"}`}>2</span>{lang==="es"?"Confirma con precio total visible":"Confirm with total price upfront"}</li>
      <li className="flex gap-3"><span className={`w-8 h-8 rounded-full grid place-items-center text-white ${step>=3?"bg-[#3A7D44]":"bg-[#DCD7CD]"}`}>3</span>{lang==="es"?"Te confirmamos por WhatsApp":"We confirm on WhatsApp"}</li>
     </ol>
     <div className="mt-7 bg-[#EFEADF] rounded-xl p-5 text-[15px] leading-relaxed"><b>Check-in:</b> 3:00–10:00 p.m. · <b>Check-out:</b> 11:00 a.m.<br/>💳 Visa · Mastercard · Efectivo &nbsp;·&nbsp; 🐾 Pets OK &nbsp;·&nbsp; 🅿 {lang==="es"?"Estacionamiento incluido":"Parking included"}</div>
    </div>

    <div className="lg:col-span-3 bg-white border border-[#DCD7CD] rounded-2xl shadow-sm p-5 md:p-7">
     {sent ? (
      <div className="text-center py-10">
       <div className="w-16 h-16 mx-auto rounded-full bg-[#3A7D44] text-white grid place-items-center text-3xl">✓</div>
       <h3 className="font-serif-d text-2xl font-bold mt-4">{lang==="es"?"¡Listo! Tu mensaje está preparado":"Done! Your message is ready"}</h3>
       <p className="mt-2 text-[#68655E] max-w-md mx-auto">{lang==="es"?"Se abrió WhatsApp con tu reserva escrita. Envíalo y el hotel te confirma en minutos.":"WhatsApp opened with your booking written. Send it and the hotel confirms within minutes."}</p>
       <a href={`https://wa.me/${WA}?text=${waMsg}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-6 bg-[#3A7D44] text-white font-bold rounded-full px-6 py-3"><MessageCircle/>{t.wa}</a>
       <button onClick={resetAll} className="block mx-auto mt-4 font-bold text-[#174A82] underline">{lang==="es"?"Hacer otra reserva":"Make another booking"}</button>
      </div>
     ) : step===1 ? (
      <div>
       <h3 className="font-serif-d text-2xl font-bold text-[#174A82]">1 · {lang==="es"?"Fechas y cuarto":"Dates & room"}</h3>
       <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.arrive}</span><input type="date" min={todayStr} value={checkIn} onChange={e=>setCheckIn(e.target.value)} onBlur={()=>touch("checkIn")} className={`mt-1.5 w-full border rounded-xl px-3 py-3 bg-[#F6F4EE] ${showErr("checkIn")&&errs.checkIn?"border-red-500 ring-2 ring-red-100":"border-[#DCD7CD]"}`}/>{showErr("checkIn")&&errMsg("checkIn")&&<span className="text-red-600 text-sm font-semibold block mt-1">⚠ {errMsg("checkIn")}</span>}</label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.depart}</span><input type="date" min={checkIn||todayStr} value={checkOut} onChange={e=>setCheckOut(e.target.value)} onBlur={()=>touch("checkOut")} className={`mt-1.5 w-full border rounded-xl px-3 py-3 bg-[#F6F4EE] ${showErr("checkOut")&&errs.checkOut?"border-red-500 ring-2 ring-red-100":"border-[#DCD7CD]"}`}/>{showErr("checkOut")&&errMsg("checkOut")&&<span className="text-red-600 text-sm font-semibold block mt-1">⚠ {errMsg("checkOut")}</span>}</label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.who}</span><select value={guests} onChange={e=>setGuests(+e.target.value)} onBlur={()=>touch("guests")} className={`mt-1.5 w-full border rounded-xl px-3 py-3 bg-[#F6F4EE] ${showErr("guests")&&errs.guests?"border-red-500 ring-2 ring-red-100":"border-[#DCD7CD]"}`}>{[1,2,3,4].map(n=><option key={n} value={n}>{n}</option>)}</select>{showErr("guests")&&errMsg("guests")&&<span className="text-red-600 text-sm font-semibold block mt-1">⚠ {errMsg("guests")}</span>}</label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.roomL}</span><select value={roomId} onChange={e=>setRoomId(e.target.value)} className="mt-1.5 w-full border border-[#DCD7CD] rounded-xl px-3 py-3 bg-[#F6F4EE]">{ROOMS.map(r=><option key={r.id} value={r.id}>{r.name} — ${fmt(r.price)}</option>)}</select></label>
       </div>
       <div className="mt-5 bg-[#EFEADF] rounded-xl p-4 flex justify-between items-center"><span className="font-semibold">{room.name} × {nightsRaw>0?nightsRaw:0} {nightsRaw!==1?(lang==="es"?"noches":"nights"):(lang==="es"?"noche":"night")}</span><b className="text-xl text-[#AA4B2F]">{nightsRaw>0?`$${fmt(total)} MXN`:(lang==="es"?"Elige fechas":"Pick dates")}</b></div>
       {step1Valid && <p className="mt-3 text-sm font-semibold text-[#3A7D44]">✓ {lang==="es"?`Resumen: ${nightsRaw} noche${nightsRaw>1?"s":""} · ${fmt(total)} MXN (precio demo, sin impuestos)`:`Summary: ${nightsRaw} night${nightsRaw>1?"s":""} · ${fmt(total)} MXN (demo price, taxes extra)`}</p>}
       <button onClick={tryStep1} className={`mt-4 w-full font-bold rounded-xl py-3.5 ${step1Valid?"bg-[#C85A3A] hover:bg-[#AA4B2F] text-white":"bg-[#EFEADF] text-[#68655E] border border-[#DCD7CD]"}`}>{t.continue} →</button>
      </div>
     ) : (
      <div>
       <h3 className="font-serif-d text-2xl font-bold text-[#174A82]">2 · {lang==="es"?"Tus datos y precio total":"Your details & total price"}</h3>
       <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.yourName} *</span><input value={name} onChange={e=>setName(e.target.value)} onBlur={()=>touch("name")} placeholder="María González" className={`mt-1.5 w-full border rounded-xl px-3 py-3 bg-[#F6F4EE] ${showErr("name")&&errs.name?"border-red-500 ring-2 ring-red-100":"border-[#DCD7CD]"}`}/>{showErr("name")&&errMsg("name")&&<span className="text-red-600 text-sm font-semibold block mt-1">⚠ {errMsg("name")}</span>}</label>
        <label className="block"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.yourWa} *</span><input value={phone} onChange={e=>setPhone(e.target.value)} onBlur={()=>touch("phone")} inputMode="tel" placeholder="222 000 0000" className={`mt-1.5 w-full border rounded-xl px-3 py-3 bg-[#F6F4EE] ${showErr("phone")&&errs.phone?"border-red-500 ring-2 ring-red-100":"border-[#DCD7CD]"}`}/>{showErr("phone")&&errMsg("phone")&&<span className="text-red-600 text-sm font-semibold block mt-1">⚠ {errMsg("phone")}</span>}{phoneDigits.length>=10&&!errs.phone&&<span className="text-[#3A7D44] text-sm font-semibold block mt-1">✓ WhatsApp válido</span>}</label>
        <label className="block sm:col-span-2"><span className="text-xs font-bold uppercase tracking-wider text-[#68655E]">{t.notesL}</span><input value={notes} onChange={e=>setNotes(e.target.value)} maxLength={120} placeholder={lang==="es"?"Llego 9 p.m., traigo un perrito":"Arriving 9 p.m., bringing a small dog"} className="mt-1.5 w-full border border-[#DCD7CD] rounded-xl px-3 py-3 bg-[#F6F4EE]"/></label>
       </div>
       <div className="mt-5 bg-[#EFEADF] rounded-xl p-4 text-[15px] leading-relaxed">
        <p>🛏 <b>{room.name}</b> · {nights} {nights>1?(lang==="es"?"noches":"nights"):(lang==="es"?"noche":"night")} · {guests} {lang==="es"?"huéspedes":"guests"}</p>
        <p className="mt-1">{checkIn||"—"} → {checkOut||"—"}</p>
        {name.trim()&&<p className="mt-1">👤 {name.trim()} · 📱 {phone}</p>}
        <p className="mt-2 text-lg">{t.totalL}: <b className="text-[#AA4B2F] text-xl">${fmt(total)} MXN</b> <span className="text-[#68655E] text-sm">({lang==="es"?"precio demo, impuestos no incluidos":"demo price, taxes not included"})</span></p>
       </div>
       <div className="flex gap-3 mt-5">
        <button onClick={()=>{setStep(1);setAttempted(false);}} className="px-5 rounded-xl border border-[#DCD7CD] font-bold bg-white">{t.back}</button>
        {step2Valid ? <a href={`https://wa.me/${WA}?text=${waMsg}`} target="_blank" rel="noreferrer" onClick={()=>{setStep(3);setSent(true);}} className="flex-1 text-center bg-[#3A7D44] hover:bg-[#2f6536] text-white font-bold rounded-xl py-3.5 inline-flex items-center justify-center gap-2"><MessageCircle size={18}/>{t.confirm}</a>
        : <button onClick={()=>setAttempted(true)} className="flex-1 bg-[#EFEADF] text-[#68655E] border border-[#DCD7CD] font-bold rounded-xl py-3.5 inline-flex items-center justify-center gap-2"><MessageCircle size={18}/>{t.confirm}</button>}
       </div>
       {!step2Valid && attempted && <p className="mt-3 text-sm font-semibold text-red-600">⚠ {lang==="es"?"Completa nombre y un WhatsApp válido para continuar.":"Complete your name and a valid WhatsApp to continue."}</p>}
      </div>
     )}
    </div>
   </div>
  </section>

  {/* FAQ — wireframe section 7 */}
  <section className="max-w-3xl mx-auto px-4 pb-16">
   <h2 className="font-serif-d text-3xl font-bold text-[#174A82] text-center">{t.faq}</h2>
   <div className="mt-6 space-y-3">
    {faqs.map(([q,a],i)=>(
     <div key={q} className="bg-white border border-[#DCD7CD] rounded-xl overflow-hidden">
      <button onClick={()=>setOpenFaq(openFaq===i?-1:i)} className="w-full flex justify-between items-center gap-3 text-left px-5 py-4 font-bold">{q}<ChevronDown className={`shrink-0 transition ${openFaq===i?"rotate-180":""}`}/></button>
      {openFaq===i && <p className="px-5 pb-5 text-[#68655E] leading-relaxed">{a}</p>}
     </div>))}
   </div>
  </section>

  {/* Footer */}
  <footer className="bg-[#0F3560] text-white">
   <div className="pattern-strip"/>
   <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
    <div><p className="font-serif-d text-2xl font-bold">Casa Puebla ✦</p><p className="mt-2 text-white/80 leading-relaxed">{lang==="es"?"Hotel temático en jardín, junto a Los Fuertes. Cuartos únicos, terraza y calma poblana.":"Themed garden hotel by Los Fuertes. Unique rooms, terrace and Puebla calm."}</p></div>
    <div className="text-white/90 space-y-2"><p className="font-bold text-white">{lang==="es"?"Contacto directo":"Direct contact"}</p>
     <p className="flex items-center gap-2"><Phone size={16}/> +52 222 862 6707</p>
     <p>✉ casapuebla.hotelboutique@gmail.com</p>
     <p className="flex items-center gap-2"><MapPin size={16}/> Calzada de los Fuertes, Rincón del Bosque, 72290 Puebla</p></div>
    <div><p className="font-bold">{lang==="es"?"Reserva directa = mejor precio":"Direct booking = best price"}</p><p className="mt-2 text-white/80">{t.save}</p>
     <a href="#reserva" className="inline-block mt-4 bg-[#C85A3A] font-bold rounded-full px-5 py-2.5">{t.book}</a></div>
   </div>
   <div className="border-t border-white/20 py-4 text-center text-sm text-white/70 px-4">© 2027 Casa Puebla Hotel Temático · {lang==="es"?"Demo de diseño — precios y fotos a confirmar con el hotel":"Design demo — prices & photos to be confirmed with the hotel"} · <Heart size={13} className="inline text-[#F2B705] fill-[#F2B705]"/> Puebla</div>
  </footer>

  {/* Mobile sticky bar */}
  <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#DCD7CD] grid grid-cols-3 text-center text-[13px] font-bold">
   <a href="tel:+522228626707" className="py-3 flex flex-col items-center gap-0.5 text-[#174A82]"><Phone size={18}/>{t.call}</a>
   <a href={`https://wa.me/${WA}?text=${waHello}`} target="_blank" rel="noreferrer" className="py-3 flex flex-col items-center gap-0.5 text-[#3A7D44]"><MessageCircle size={18}/>WhatsApp</a>
   <a href="#reserva" className="py-3 flex flex-col items-center gap-0.5 bg-[#C85A3A] text-white"><Sparkles size={18}/>{t.book}</a>
  </div>
  <div className="h-14 md:hidden"/>
 </div>);
}
