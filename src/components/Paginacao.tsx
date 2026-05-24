// Componente de Paginação
import type { Dispatch, SetStateAction } from "react";
import type { ApiInfo } from "../types/rickandmorty";

interface Props {
  info: ApiInfo;
  pagina: number;
  setPagina: Dispatch<SetStateAction<number>>;
}

function Paginacao({ info, pagina, setPagina }: Props) {
  return (
    <div className="paginacao">
      <span className="pag-info">
        Página {pagina} de {info.pages}
      </span>

      <div className="pag-botoes">
        <button
          className="btn-pag"
          disabled={!info.prev}
          onClick={() => setPagina((p) => p - 1)}
        >
          ← Anterior
        </button>

        <button
          className="btn-pag"
          disabled={!info.next}
          onClick={() => setPagina((p) => p + 1)}
        >
          Próxima →
        </button>
      </div>
    </div>
  );
}

export default Paginacao;
