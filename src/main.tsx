import { createRoot } from "react-dom/client";
import App from "./App.tsx";
// Fonts served from our own site (faster than Google Fonts, and one copy only).
import "./fonts.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
