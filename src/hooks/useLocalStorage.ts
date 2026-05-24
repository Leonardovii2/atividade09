// Implemente useLocalStorage<T>(chave, valorInicial)
// ✓ useState com lazy initializer lendo localStorage
// ✓ Função de set que persiste ao mesmo tempo
// ✓ Suporte a setter funcional: setValor(prev => ...)
// ✓ Retorno 'as const' para tipagem correta
import { useState } from "react";

export function useLocalStorage<T>(chave: string, valorInicial: T) {
  // MISSÃO: implemente aqui
  const [valor, setValor] = useState<T>(() => {
    const valorSalvo = localStorage.getItem(chave);

    if (valorSalvo !== null) {
      return JSON.parse(valorSalvo) as T;
    }

    return valorInicial;
  });

  function setValorEPersistir(novoValor: T | ((valorAnterior: T) => T)): void {
    const valorAtualizado =
      novoValor instanceof Function ? novoValor(valor) : novoValor;

    setValor(valorAtualizado);
    localStorage.setItem(chave, JSON.stringify(valorAtualizado));
  }

  return [valor, setValorEPersistir] as const;
}
