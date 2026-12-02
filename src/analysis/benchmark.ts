import type { Algoritmo } from "@/src/hooks/sortingConfig";
import type { SortingContext } from "@/src/algoritms/types/SortingContext";
import type { BenchmarkResult } from "./types";

import { bubbleSort } from "@/src/algoritms/bubbleSort";
import { selectionSort } from "@/src/algoritms/selectionSort";
import { insertionSort } from "@/src/algoritms/insertionSort";
import { cocktailSort } from "@/src/algoritms/cocktailSort";
import { mergeSort } from "@/src/algoritms/mergeSort";
import { quickSort } from "@/src/algoritms/quickSort";
import { heapSort } from "@/src/algoritms/heapSort";
import { shellSort } from "@/src/algoritms/shellSort";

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
  let trocas = 0;

  const contexto: SortingContext = {
    array: [...entrada],
    velocidade: 0,
    sleep: async () => {},
    shouldStop: () => false,
    onCompare: async () => { comparacoes++ },
    onSwap: () => { trocas++ },
    onUpdate: () => {},
  };

  await algoritmos[algoritmo](contexto);

  return {
    algoritmo,
    tamanhoEntrada: entrada.length,
    comparacoes,
    trocas,
  };
}