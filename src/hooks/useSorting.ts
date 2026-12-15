"use client";

import { useState, useRef } from "react";

import type { SortingContext } from "../algoritms/types/SortingContext";
import { CONFIG_ALGORITMOS, type InfoComplexidade, type Algoritmo } from "./sortingConfig";
import { useSortingArray } from "./useSortingArray";
import { useSortingTimer } from "./useSortingTimer";

import { bubbleSort } from "../algoritms/bubbleSort";
import { selectionSort } from "../algoritms/selectionSort";
import { insertionSort } from "../algoritms/insertionSort";
import { cocktailSort } from "../algoritms/cocktailSort";
import { mergeSort } from "../algoritms/mergeSort";
import { quickSort } from "../algoritms/quickSort";
import { heapSort } from "../algoritms/heapSort";
import { shellSort } from "../algoritms/shellSort";

export function useSorting() {
  const [comparando, setComparando] = useState<number[]>([]);
  const [estaOrdenando, setEstaOrdenando] = useState<boolean>(false);
  const [estaPausado, setEstaPausado] = useState<boolean>(false);
  const {
    array,
    setArray,
    gerarNovoArray: gerarArrayBase,
    definirArray: definirArrayBase,
    restaurarArray,
  } = useSortingArray();
  
  const [velocidade, setVelocidade] = useState<number>(50);
  const [nomeAlgoritmo, setNomeAlgoritmo] = useState<string>("Selecionar");
  const [algoritmoSelecionado, setAlgoritmoSelecionado] = useState<Algoritmo | null>(null);
  const [complexidade, setComplexidade] = useState<InfoComplexidade>({
    piorCaso: "N/D",
    medioCaso: "N/D",
    melhorCaso: "N/D",
    espaco: "N/D",
  });
  
  const [comparacoes, setComparacoes] = useState<number>(0);
  const [trocas, setTrocas] = useState<number>(0);
  const devePararRef = useRef<boolean>(false);
  const pausadoRef = useRef<boolean>(false);
  const runIdRef = useRef<number>(0);

  const configurarAlgoritmo = (algoritmo: Algoritmo) => {
  const config = CONFIG_ALGORITMOS[algoritmo];

  setAlgoritmoSelecionado(algoritmo);
  setNomeAlgoritmo(config.nome);
  setComplexidade(config.complexidade);
};

  const aguardarAbaVisivel = (): Promise<void> => {
    if (typeof document === "undefined" || !document.hidden) {
      return Promise.resolve();
    }

    return new Promise<void>((resolve) => {
      const handleVisibilityChange = () => {
        if (!document.hidden) {
          document.removeEventListener("visibilitychange", handleVisibilityChange);
          resolve();
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);
    });
  };

  const sleep = async (ms: number): Promise<void> => {
    await aguardarAbaVisivel();
    await new Promise<void>((resolve) => {
      setTimeout(resolve, ms);
    });
    await aguardarAbaVisivel();
  };

  const {
    tempo,
    velocidadeRef,  
    iniciarCronometro,
    pararCronometro,
    resetarCronometro,
  } = useSortingTimer(velocidade);

  const gerarNovoArray = () => {
    if (estaOrdenando) return;

    gerarArrayBase();
    setComparando([]);
    devePararRef.current = false;
    pausadoRef.current = false;
    setEstaPausado(false);
    setComparacoes(0);
    setTrocas(0);
    resetarCronometro();
  };

  const pararOrdenacao = () => {
    runIdRef.current += 1;
    devePararRef.current = true;
    pausadoRef.current = true;
    setEstaPausado(true);
    pararCronometro();
    setComparando([]);
    setEstaOrdenando(false);
  };

  const resetarVisualizador = () => {
    pararOrdenacao();
    pausadoRef.current = false;
    setEstaPausado(false);
    restaurarArray();
    setNomeAlgoritmo("Nenhum Selecionado");
    setAlgoritmoSelecionado(null);
    setComplexidade({ piorCaso: "N/D", medioCaso: "N/D", melhorCaso: "N/D", espaco: "N/D" });
    setComparacoes(0);
    setTrocas(0);
    resetarCronometro();
  };
  
  const executarBubbleSort = () =>
    executarAlgoritmo("bubble", bubbleSort);
  const executarSelectionSort = () =>
    executarAlgoritmo("selection", selectionSort);
  const executarInsertionSort = () =>
    executarAlgoritmo("insertion", insertionSort);
  const executarCocktailSort = () =>
    executarAlgoritmo("cocktail", cocktailSort);
  const executarMergeSort = () =>
    executarAlgoritmo("merge", mergeSort);
  const executarQuickSort = () =>
    executarAlgoritmo("quick", quickSort);
  const executarHeapSort = () =>
    executarAlgoritmo("heap", heapSort);
  const executarShellSort = () =>
    executarAlgoritmo("shell", shellSort);

  const definirArray = (novoArray: number[]) => {
    if (estaOrdenando) return;

    definirArrayBase(novoArray);
    setComparando([]);
    devePararRef.current = false;
    pausadoRef.current = false;
    setEstaPausado(false);
    setComparacoes(0);
    setTrocas(0);
    resetarCronometro();
  };

  const finalizarOrdenacao = () => {
    pararCronometro();
    setComparando([]);
    setEstaOrdenando(false);
  };

  type FuncaoOrdenacao = (ctx: SortingContext) => Promise<void>;
  const executarAlgoritmo = async (algoritmo: Algoritmo, funcaoOrdenacao: FuncaoOrdenacao) => {
    if (estaOrdenando) return;

    const runId = ++runIdRef.current;
    const continuar = pausadoRef.current && algoritmo === algoritmoSelecionado;
    pausadoRef.current = false;
    setEstaPausado(false);
    configurarAlgoritmo(algoritmo);
    if (!continuar) {
      setComparacoes(0);
      setTrocas(0);
    }
    setComparando([]);
    devePararRef.current = false;
    setEstaOrdenando(true);
    iniciarCronometro(continuar);

    const contexto: SortingContext = {
      array: [...array],
      get velocidade() {
        return velocidadeRef.current;
      },
      shouldStop: () => devePararRef.current,
      sleep,

      onCompare: async (i, j) => {
        setComparando([i, j]);
        setComparacoes((prev) => prev + 1);
        await sleep(velocidadeRef.current);
      },
      onSwap: () => {
        setTrocas((prev) => prev + 1);
      },
      onUpdate: (novoArray) => {
        setArray(novoArray);
      },
    };

    try {
      await funcaoOrdenacao(contexto);
    } finally {
      if (runIdRef.current === runId) {
        finalizarOrdenacao();
      }
    }
  };

  return {
    array,
    comparando,
    estaOrdenando,
    estaPausado,
    velocidade,
    setVelocidade,
    nomeAlgoritmo,
    algoritmoSelecionado,
    complexidade,
    comparacoes,
    trocas,
    tempo,
    gerarNovoArray,
    definirArray,
    pararOrdenacao,
    resetarVisualizador,
    executarBubbleSort,
    executarSelectionSort,
    executarInsertionSort,
    executarCocktailSort,
    executarMergeSort,
    executarQuickSort,
    executarHeapSort,
    executarShellSort,
  };
}