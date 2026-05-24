// Refatore App.tsx para que:
// ✓ Não tenha mais fetch manual — use useFetch
// ✓ Busca com useDebounce (400ms)
// ✓ Filtro com useMemo
// ✓ BarraBusca, BotoesStatus e Paginacao como componentes
// ✓ Lifting State Up: busca e filtro no App, passados via props
// ✓ totalFavoritos no header via useFavoritos()
// ✓ App.tsx com no máximo 60 linhas
// ✓ main.tsx com FavoritosProvider envolvendo App
import { useCallback, useMemo, useState } from "react";
import "./App.css";
import BarraBusca from "./components/BarraBusca";
import BotoesStatus from "./components/BotoesStatus";
import CartaoPersonagem from "./components/CartaoPersonagem";
import Paginacao from "./components/Paginacao";
import { useDebounce } from "./hooks/useDebounce";
import { useFetch } from "./hooks/useFetch";
import { useFavoritos } from "./contexts/FavoritosContext";
import { useTema } from "./contexts/TemaContext";

import type {
  FiltroStatus,
  Personagem,
  RespostaAPI,
} from "./types/rickandmorty";

function App() {
  const [pagina, setPagina] = useState(1);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("all");
  const [mostrarFavoritos, setMostrarFavoritos] = useState(false);

  const buscaDebounced = useDebounce(busca, 400);

  const { favoritos, totalFavoritos } = useFavoritos();
  const { tema, toggleTema } = useTema();

  const url = mostrarFavoritos
    ? `https://rickandmortyapi.com/api/character/[${favoritos.join(",")}]`
    : filtroStatus === "all"
      ? `https://rickandmortyapi.com/api/character?page=${pagina}`
      : `https://rickandmortyapi.com/api/character?page=${pagina}&status=${filtroStatus}`;

  const { dados, loading, erro } = useFetch<RespostaAPI | Personagem[]>(url);

  const personagens = useMemo(() => {
    const lista = Array.isArray(dados) ? dados : (dados?.results ?? []);

    return lista.filter((p) =>
      p.name.toLowerCase().includes(buscaDebounced.toLowerCase()),
    );
  }, [dados, buscaDebounced]);

  const handleFiltroChange = useCallback((status: FiltroStatus) => {
    setFiltroStatus(status);
    setPagina(1);
  }, []);

  return (
    <div className={`app ${tema}`}>
      <header className="header">
        <div>
          <h1>🧬 Painel de Personagens</h1>

          <p className="subtitulo">Favoritos: {totalFavoritos}</p>
        </div>

        <button className="btn-tema" onClick={toggleTema}>
          {tema === "claro" ? "🌙" : "☀️"}
        </button>
      </header>

      <div className="controles">
        <BarraBusca
          busca={busca}
          setBusca={setBusca}
          filtroStatus={filtroStatus}
        />

        <BotoesStatus
          filtroStatus={filtroStatus}
          onFiltroChange={handleFiltroChange}
        />

        <button
          className="btn-favoritos"
          onClick={() => setMostrarFavoritos(!mostrarFavoritos)}
        >
          {mostrarFavoritos ? "🤍" : "❤️"}
        </button>
      </div>

      {loading && (
        <p id="status-mensagem" className="loading">
          Carregando...
        </p>
      )}

      {erro && (
        <p id="status-mensagem" className="erro">
          {erro}
        </p>
      )}

      <div className="grid">
        {personagens.length > 0 ? (
          personagens.map((p: Personagem) => (
            <CartaoPersonagem key={p.id} personagem={p} />
          ))
        ) : (
          <div className="vazio">Nenhum personagem encontrado.</div>
        )}
      </div>

      {!mostrarFavoritos && dados && !Array.isArray(dados) && (
        <Paginacao info={dados.info} pagina={pagina} setPagina={setPagina} />
      )}
    </div>
  );
}

export default App;
