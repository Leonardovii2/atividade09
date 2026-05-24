// Componente de BarraBusca
import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";

interface Props {
  busca: string;
  setBusca: Dispatch<SetStateAction<string>>;
  filtroStatus: string;
}

function BarraBusca({ busca, setBusca, filtroStatus }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [filtroStatus]);

  return (
    <input
      ref={inputRef}
      type="text"
      className="campo-busca"
      placeholder="🔍 Buscar personagem..."
      value={busca}
      onChange={(e) => setBusca(e.target.value)}
    />
  );
}

export default BarraBusca;
