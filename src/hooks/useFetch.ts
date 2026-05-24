// Implemente useFetch<T>(url: string) com:
// ✓ useState para dados, loading e erro
// ✓ useEffect com AbortController
// ✓ Verificação de res.ok antes de .json()
// ✓ try/catch/finally correto
// ✓ Cleanup: return () => controller.abort()
import { useEffect, useState } from "react";

export function useFetch<T>(url: string) {
  // MISSÃO: implemente os estados e o useEffect
  const [dados, setDados] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function buscarDados(): Promise<void> {
      try {
        setLoading(true);
        setErro(null);
        
        const resposta = await fetch(url, {
          signal: controller.signal,
        });

        if (!resposta.ok) {
          throw new Error("Erro ao buscar dados");
        }

        const json: T = await resposta.json();

        setDados(json);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setErro(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    buscarDados();

    // cleanup
    return () => controller.abort();
  }, [url]);

  return { dados, loading, erro };
}
