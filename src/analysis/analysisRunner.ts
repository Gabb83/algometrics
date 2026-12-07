
import type { Algoritmo } from "../hooks/sortingConfig";
import type { BenchmarkSeries } from "./types";
import { executarBenchmark } from "./benchmark";

export interface AnalysisOptions {
  algoritmos: Algoritmo[];
  entrada: number[];
  quantidadePontos?: number;
}

function gerarTamanhos(
  tamanhoMaximo: number,
  quantidadePontos: number
): number[] {
  if (tamanhoMaximo <= 0) return [];

  const tamanhos = new Set<number>();

  for (let i = 1; i <= quantidadePontos; i++) {
    const tamanho = Math.round(
      (tamanhoMaximo * i) / quantidadePontos
    );

    tamanhos.add(Math.max(1, tamanho));
  }

  tamanhos.add(tamanhoMaximo);

  return Array.from(tamanhos).sort((a, b) => a - b);
}

export async function executarAnalise({
  algoritmos,
  entrada,
  quantidadePontos = 5,
}: AnalysisOptions): Promise<BenchmarkSeries[]> {
  if (entrada.length === 0) {
    throw new Error("A entrada não pode estar vazia.");
  }

  if (algoritmos.length === 0) {
    throw new Error("Selecione pelo menos um algoritmo.");
  }

  if (quantidadePontos < 2) {
    throw new Error("A análise precisa de pelo menos dois pontos.");
  }

  const tamanhos = gerarTamanhos(
    entrada.length,
    quantidadePontos
  );

  const resultados: BenchmarkSeries[] = algoritmos.map(
    (algoritmo) => ({
      algoritmo,
      nome: "",
      pontos: [],
    })
  );

  for (const tamanho of tamanhos) {
    const amostra = entrada.slice(0, tamanho);

    for (const serie of resultados) {
      const resultado = await executarBenchmark(
        serie.algoritmo,
        amostra
      );

      serie.nome = resultado.nome;

      serie.pontos.push({
        tamanhoEntrada: resultado.tamanhoEntrada,
        comparacoes: resultado.comparacoes,
        movimentacoes: resultado.movimentacoes,
        tempoMs: resultado.tempoMs,
      });
    }
  }

  return resultados;
}