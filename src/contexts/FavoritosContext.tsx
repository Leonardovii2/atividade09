// Crie o contexto com:
// ✓ Interface FavoritosContextType:
//     favoritos: number[]
//     toggleFavorito: (id: number) => void
//     isFavorito: (id: number) => boolean
//     totalFavoritos: number
// ✓ createContext + FavoritosProvider com useLocalStorage
// ✓ Hook useFavoritos com validação (throw se fora do Provider)
import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface FavoritosContextType {
  favoritos: number[];
  toggleFavorito: (id: number) => void;
  isFavorito: (id: number) => boolean;
  totalFavoritos: number;
}

const FavoritosContext = createContext<FavoritosContextType | null>(null);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  // MISSÃO: implemente o Provider
  const [favoritos, setFavoritos] = useLocalStorage<number[]>("favoritos", []);

  function toggleFavorito(id: number): void {
    setFavoritos((prev) => {
      if (prev.includes(id)) {
        return prev.filter((favId) => favId !== id);
      }

      return [...prev, id];
    });
  }

  function isFavorito(id: number): boolean {
    return favoritos.includes(id);
  }

  const totalFavoritos = favoritos.length;

  return (
    <FavoritosContext.Provider
      value={{
        favoritos,
        toggleFavorito,
        isFavorito,
        totalFavoritos,
      }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  // MISSÃO: implemente o hook de consumo
  const context = useContext(FavoritosContext);

  if (!context) {
    throw new Error("useFavoritos deve ser usado dentro de FavoritosProvider");
  }

  return context;
}
