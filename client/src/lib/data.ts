export const WA = "5212221147154";
export const PHONE_DISPLAY = "+52 222 114 7154";
export const EMAIL = "casapuebla.hotelboutique@gmail.com";
export const ADDRESS = "Calzada de los Fuertes, Col. Rincón del Bosque, 72290 Puebla";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Hotel+Tem%C3%A1tico+Casa+Puebla+Los+Fuertes+Puebla";
export const B = import.meta.env.BASE_URL || "/";
export const IMG = (n: string) => `${B}img/${n}`;
export const fmt = (n: number) => n.toLocaleString("es-MX");

export type Lang = "es" | "en";
export type Page = "/" | "/cuartos" | "/jardin" | "/ubicacion" | "/reserva";

export interface Room {
  id: string; cat: string; nameEs: string; nameEn: string; tagEs: string; tagEn: string;
  color: string; img: string; bedEs: string; bedEn: string; guestsEs: string; guestsEn: string;
  bathEs: string; bathEn: string; viewEs: string; viewEn: string; price: number; maxGuests: number;
  descEs: string; descEn: string; perksEs: string[]; perksEn: string[];
}

export const ROOMS: Room[] = [
  { id: "tina", cat: "parejas", nameEs: "Cuarto con tina junto a la ventana", nameEn: "Room with tub by the window", tagEs: "Romántico", tagEn: "Romantic", color: "#174A82", img: IMG("room-card.jpg"),
    bedEs: "King + sofá cama", bedEn: "King + sofa bed", guestsEs: "2–4 huéspedes", guestsEn: "2–4 guests", bathEs: "Tina grande + regadera", bathEn: "Large tub + shower", viewEs: "Vista a la montaña", viewEn: "Mountain view", price: 890, maxGuests: 4,
    descEs: "El favorito de las parejas: tina amplia, textiles mexicanos y luz cálida al despertar. Cada visita, un detalle distinto.", descEn: "Couples' favourite: a big tub, Mexican textiles and warm light on waking. A different detail on every stay.",
    perksEs: ["Tina junto a la ventana", "King + sofá cama", "Textiles mexicanos", "Ideal para parejas"], perksEn: ["Tub by the window", "King + sofa bed", "Mexican textiles", "Ideal for couples"] },
  { id: "jardin", cat: "jardin", nameEs: "Cuarto jardín", nameEn: "Garden room", tagEs: "Jardín y terraza", tagEn: "Garden & terrace", color: "#3A7D44", img: IMG("garden-card.jpg"),
    bedEs: "Queen", bedEn: "Queen", guestsEs: "2 huéspedes", guestsEn: "2 guests", bathEs: "Regadera amplia", bathEn: "Large shower", viewEs: "Salida al jardín", viewEn: "Direct garden access", price: 690, maxGuests: 2,
    descEs: "Para descansar sin prisa: sales del cuarto directo a la terraza, entre agaves y string lights al caer la tarde.", descEn: "For slow mornings: step straight from your room onto the terrace, among agaves and string lights at dusk.",
    perksEs: ["Salida directa al jardín", "Terraza y rincones de cena", "La opción más tranquila", "Ideal para parejas"], perksEn: ["Direct garden access", "Terrace & dinner corners", "The calmest option", "Ideal for couples"] },
  { id: "talavera", cat: "familiar", nameEs: "Cuarto Talavera familiar", nameEn: "Talavera family room", tagEs: "Familiar", tagEn: "Family", color: "#C85A3A", img: IMG("talavera-card.jpg"),
    bedEs: "2 camas dobles", bedEn: "2 double beds", guestsEs: "4 huéspedes", guestsEn: "4 guests", bathEs: "Baño completo", bathEn: "Full bathroom", viewEs: "Jardín / montaña", viewEn: "Garden / mountain", price: 790, maxGuests: 4,
    descEs: "Color poblano y espacio para todos. Práctico para ferias, partidos y fines de semana en familia.", descEn: "Poblano colour and room for everyone. Practical for fairs, matches and family weekends.",
    perksEs: ["2 camas dobles", "Espacio para 4", "Perfecto para eventos", "Familias y grupos"], perksEn: ["2 double beds", "Room for 4", "Perfect for events", "Families & groups"] },
];

export const REVIEWS = [
  { text: "“The place has very cozy rooms… The room was big, nice and the tub was great. The staff are the best and the value is awesome.”", who: "Sandra · México — Booking.com" },
  { text: "“Beautiful themed rooms, we got it for an amazing price. Staff were lovely. The shower was huge too. The rooftop was beautiful.”", who: "Ella · Canadá — Booking.com" },
  { text: "“La ubicación fue espectacular, súper cerca de los Fuertes. El personal fue muy amable todo el tiempo. La habitación, súper cool.”", who: "Germancho · Colombia — Booking.com" },
];

export const roomName = (r: Room, lang: Lang) => (lang === "es" ? r.nameEs : r.nameEn);

export interface BookingState {
  checkIn: string; checkOut: string; guests: number; roomId: string;
  name: string; phone: string; notes: string;
}
export const emptyBooking = (): BookingState => ({ checkIn: "", checkOut: "", guests: 2, roomId: "tina", name: "", phone: "", notes: "" });

export function parseD(v: string): Date | null {
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!m) return null;
  const dt = new Date(+m[1], +m[2] - 1, +m[3]);
  return dt.getFullYear() === +m[1] && dt.getMonth() === +m[2] - 1 && dt.getDate() === +m[3] ? dt : null;
}
export function todayStr(): string {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
}
export function nightsBetween(a: string, b: string): number {
  const da = parseD(a), db = parseD(b); if (!da || !db) return 0;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
