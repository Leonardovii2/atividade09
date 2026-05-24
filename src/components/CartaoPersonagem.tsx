// Atualize CartaoPersonagem para:
// ✓ Usar React.memo
// ✓ Usar useFavoritos() — sem prop onFavoritar!
// ✓ Botão ❤️/🤍 que chama toggleFavorito(id)
// ✓ Borda/destaque visual quando for favorito
import { memo } from "react";
import type { Personagem } from "../types/rickandmorty";
import { useFavoritos } from "../contexts/FavoritosContext";
import "../styles/CartaoPersonagem.css";

interface Props {
  personagem: Personagem;
  onClick?: () => void;
}

const CartaoPersonagem = memo(function CartaoPersonagem({
  personagem,
  onClick,
}: Props) {
  const { toggleFavorito, isFavorito } = useFavoritos();
  const favorito = isFavorito(personagem.id);

  const classeBadge =
    personagem.status === "Alive"
      ? "badge-alive"
      : personagem.status === "Dead"
        ? "badge-dead"
        : "badge-unknown";

  return (
    <div
      className={`card ${favorito ? "card-favorito" : ""}`}
      onClick={onClick}
    >
      <img src={personagem.image} alt={personagem.name} className="card-img" />

      <div className="card-body">
        <div className="card-topo">
          <h2 className="card-nome">{personagem.name}</h2>
          <button
            className="btn-favorito"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorito(personagem.id);
            }}
          >
            {favorito ? "❤️" : "🤍"}
          </button>
        </div>
        <p className="card-especie">{personagem.species}</p>
        <span className={`badge ${classeBadge}`}>{personagem.status}</span>
      </div>
    </div>
  );
});

export default CartaoPersonagem;
