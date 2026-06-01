/**
 * main.jsx — Point d'entrée React
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/css/global.css"; /* Nouveau CSS Global */
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
