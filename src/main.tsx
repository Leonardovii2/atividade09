import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { FavoritosProvider } from "./contexts/FavoritosContext";
import { TemaProvider } from "./contexts/TemaContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TemaProvider>
      <FavoritosProvider>
        <App />
      </FavoritosProvider>
    </TemaProvider>
  </StrictMode>,
);
