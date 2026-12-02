import type { SortingContext } from "../algoritms/types/SortingContext";
import type { Algoritmo } from "../hooks/sortingConfig";
import { CONFIG_ALGORITMOS } from "../hooks/sortingConfig";
import type { BenchmarkResult } from "./types";

import { bubbleSort } from "../algoritms/bubbleSort";
import { selectionSort } from "../algoritms/selectionSort";
import { insertionSort } from "../algoritms/insertionSort";
import { cocktailSort } from "../algoritms/cocktailSort";
import { mergeSort } from "../algoritms/mergeSort";
import { quickSort } from "../algoritms/quickSort";
import { heapSort } from "../algoritms/heapSort";
import { shellSort } from "../algoritms/shellSort";

type SortingFunction = (ctx: SortingContext) => Promise<void>;

const algoritmos: Record<Algoritmo, SortingFunction> = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  cocktail: cocktailSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
  shell: shellSort,
};

export async function executarBenchmark(
  algoritmo: Algoritmo, entrada: number[]
): Promise<BenchmarkResult> {
  let comparacoes = 0;
  let movimentacoes = 0;

  const contexto: SortingContext = {
    array: [...entrada],
    velocidade: 0,
    sleep: async () => {},
    shouldStop: () => false,
    onCompare: async () => { comparacoes++ },
    onSwap: () => { movimentacoes++ },
    onUpdate: () => {},
  };

  const inicio = performance.now();
  await algoritmos[algoritmo](contexto);
  const fim = performance.now();

  return {
    algoritmo,
    nome: CONFIG_ALGORITMOS[algoritmo].nome,
    tamanhoEntrada: entrada.length,
    comparacoes,
    movimentacoes,
    tempoMs: fim - inicio,
  };
}
