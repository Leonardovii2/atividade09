//Implemente tema claro/escuro com um segundo contexto TemaContext
//o toggle deve persistir via useLocalStorage.
//Aplique classes CSS condicionais baseadas no tema.
import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

type Tema = "claro" | "escuro";

interface TemaContextType {
  tema: Tema;
  toggleTema: () => void;
}

const TemaContext = createContext<TemaContextType | null>(null);

export function TemaProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useLocalStorage<Tema>("tema", "claro");

  function toggleTema() {
    setTema((prev) => (prev === "claro" ? "escuro" : "claro"));
  }

  return (
    <TemaContext.Provider
      value={{
        tema,
        toggleTema,
      }}
    >
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  const context = useContext(TemaContext);

  if (!context) {
    throw new Error("useTema deve ser usado dentro do TemaProvider");
  }

  return context;
}
