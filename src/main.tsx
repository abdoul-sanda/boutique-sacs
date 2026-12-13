import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CartProvider } from "./context/CartContext";
import App from "./App";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/motion.css";

const racine = document.getElementById("root");

if (!racine) {
  throw new Error("Élément racine #root introuvable dans index.html.");
}

createRoot(racine).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
);
