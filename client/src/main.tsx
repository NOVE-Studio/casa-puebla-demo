import { createRoot } from "react-dom/client";
import "./index.css";
import Home from "./pages/Home";

// Standalone static demo: no server, no auth, no backend needed.
createRoot(document.getElementById("root")!).render(<Home />);
