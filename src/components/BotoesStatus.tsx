// Componente de BotoesStatus
import { memo } from "react";

import type { FiltroStatus } from "../types/rickandmorty";

interface Props {
  filtroStatus: FiltroStatus;

  onFiltroChange: (status: FiltroStatus) => void;
}

const filtros: FiltroStatus[] = ["all", "alive", "dead", "unknown"];

const BotoesStatus = memo(function BotoesStatus({
  filtroStatus,
  onFiltroChange,
}: Props) {
  console.log("Renderizou BotoesStatus");

  return (
    <div className="filtros">
      {filtros.map((status) => (
        <button
          key={status}
          className={`btn-filtro ${filtroStatus === status ? "ativo" : ""}`}
          onClick={() => onFiltroChange(status)}
        >
          {status === "all" ? "Todos" : status}
        </button>
      ))}
    </div>
  );
});

export default BotoesStatus;
