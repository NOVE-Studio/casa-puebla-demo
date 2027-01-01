import { createRoot } from "react-dom/client";
import { useCallback, useEffect, useState } from "react";
import "./index.css";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import RoomsPage from "./pages/RoomsPage";
import GardenPage from "./pages/GardenPage";
import LocationPage from "./pages/LocationPage";
import BookingPage from "./pages/BookingPage";
import { B, emptyBooking, type BookingState, type Lang, type Page } from "./lib/data";

const PAGES: Page[] = ["/", "/cuartos", "/jardin", "/ubicacion", "/reserva"];
const TITLES: Record<Page, { es: string; en: string }> = {
  "/": { es: "Casa Puebla Hotel Temático — Jardín junto a Los Fuertes | Reserva directa", en: "Casa Puebla Themed Hotel — Garden by Los Fuertes | Book direct" },
  "/cuartos": { es: "Cuartos — Casa Puebla Hotel Temático, Puebla", en: "Rooms — Casa Puebla Themed Hotel, Puebla" },
  "/jardin": { es: "Jardín, Spa y Experiencias — Casa Puebla Hotel Temático", en: "Garden, Spa & Experiences — Casa Puebla Themed Hotel" },
  "/ubicacion": { es: "Ubicación y Eventos cerca de Los Fuertes — Casa Puebla", en: "Location & Events near Los Fuertes — Casa Puebla" },
  "/reserva": { es: "Reserva y Contacto — Casa Puebla Hotel Temático", en: "Book & Contact — Casa Puebla Themed Hotel" },
};

function pathToPage(): Page {
  let p = window.location.pathname;
  if (B !== "/" && p.startsWith(B)) p = "/" + p.slice(B.length);
  if (!p.startsWith("/")) p = "/" + p;
  p = p.replace(/\/+$/, "") || "/";
  return (PAGES as string[]).includes(p) ? (p as Page) : "/";
}

// Standalone static site: no server, no auth, no backend needed.
// Client router with clean paths; GitHub Pages serves docs/404.html as SPA fallback.
function App() {
  const [page, setPage] = useState<Page>(() => pathToPage());
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("cp-lang") === "en" ? "en" : "es"));
  const [bk, setBk] = useState<BookingState>(() => emptyBooking());

  const navigate = useCallback((p: Page) => {
    const url = B + (p === "/" ? "" : p.slice(1));
    window.history.pushState({}, "", url);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPop = () => setPage(pathToPage());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    localStorage.setItem("cp-lang", lang);
    document.title = TITLES[page][lang];
    document.documentElement.lang = lang;
  }, [page, lang]);

  return (
    <Layout lang={lang} setLang={setLang} page={page} navigate={navigate}>
      {page === "/" && <HomePage lang={lang} bk={bk} setBk={setBk} navigate={navigate} />}
      {page === "/cuartos" && <RoomsPage lang={lang} bk={bk} setBk={setBk} navigate={navigate} />}
      {page === "/jardin" && <GardenPage lang={lang} navigate={navigate} />}
      {page === "/ubicacion" && <LocationPage lang={lang} bk={bk} setBk={setBk} navigate={navigate} />}
      {page === "/reserva" && <BookingPage lang={lang} bk={bk} setBk={setBk} />}
    </Layout>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
