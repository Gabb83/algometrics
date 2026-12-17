"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/src/components/Button";
import Footer from "@/src/components/Footer";
import MetricsCards from "@/src/components/MetricsCard";
import SortingVisualizer from "@/src/components/SortingVisualizer";
import type { Algoritmo } from "@/src/hooks/sortingConfig";
import type { useSorting } from "@/src/hooks/useSorting";
import AlgorithmInfo from "@/src/components/AlgorithmInfo";

interface SingleModeViewProps {
  sorting: ReturnType<typeof useSorting>;
}

export default function SingleModeView({
  sorting,
}: SingleModeViewProps) {
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  const isAlgorithmDisabled = (algoritmo: Algoritmo) =>
    sorting.estaOrdenando ||
    (sorting.estaPausado && sorting.algoritmoSelecionado !== algoritmo);

  const renderMenuConteudo = (
    incluirIdsTutorial: boolean,
    aoSelecionar?: () => void
  ) => {
    const executar = (fn: () => void) => () => {
      aoSelecionar?.();
      fn();
    };

    return (
      <>
        <div id={incluirIdsTutorial ? "tutorial-menu-algoritmos" : undefined}>
          <h2 className="text-xs font-semibold text-zinc-400 uppercase mb-3">
            Algoritmos Simples
          </h2>

          <div className="flex flex-col gap-2.5">
            <Button
              onClick={executar(sorting.executarBubbleSort)}
              disabled={isAlgorithmDisabled("bubble")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Bubble Sort"
              }
              label="Bubble Sort"
            />
            <Button
              onClick={executar(sorting.executarSelectionSort)}
              disabled={isAlgorithmDisabled("selection")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Selection Sort"
              }
              label="Selection Sort"
            />
            <Button
              onClick={executar(sorting.executarInsertionSort)}
              disabled={isAlgorithmDisabled("insertion")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Insertion Sort"
              }
              label="Insertion Sort"
            />
            <Button
              onClick={executar(sorting.executarCocktailSort)}
              disabled={isAlgorithmDisabled("cocktail")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Cocktail Sort"
              }
              label="Cocktail Sort"
            />
          </div>

          <h2 className="text-xs font-semibold text-zinc-400 uppercase mt-8 mb-3">
            Algoritmos Avançados
          </h2>

          <div className="flex flex-col gap-2.5">
            <Button
              onClick={executar(sorting.executarMergeSort)}
              disabled={isAlgorithmDisabled("merge")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Merge Sort"
              }
              label="Merge Sort"
            />
            <Button
              onClick={executar(sorting.executarQuickSort)}
              disabled={isAlgorithmDisabled("quick")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Quick Sort"
              }
              label="Quick Sort"
            />
            <Button
              onClick={executar(sorting.executarHeapSort)}
              disabled={isAlgorithmDisabled("heap")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Heap Sort"
              }
              label="Heap Sort"
            />
            <Button
              onClick={executar(sorting.executarShellSort)}
              disabled={isAlgorithmDisabled("shell")}
              status={
                sorting.estaOrdenando &&
                sorting.nomeAlgoritmo === "Shell Sort"
              }
              label="Shell Sort"
            />
          </div>
        </div>

        <div
          id={incluirIdsTutorial ? "tutorial-menu-analises" : undefined}
          className="mt-8"
        >
          <h2 className="text-xs font-semibold text-zinc-400 uppercase mb-3">
            Análises
          </h2>

          <div className="flex flex-col gap-2.5">
            <Link
              href="/algorithm-analysis"
              onClick={aoSelecionar}
              className="group w-full px-5 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-between transition-all duration-200 active:scale-[0.98] bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/20 dark:hover:bg-indigo-500/5 shadow-2xs"
            >
              <span>Análise Experimental</span>
              <span className="text-zinc-300 dark:text-zinc-700 font-normal group-hover:text-indigo-400 transition-colors">
                →
              </span>
            </Link>

            <Link
              href="/theoretical-curves"
              onClick={aoSelecionar}
              className="group w-full px-5 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-between transition-all duration-200 active:scale-[0.98] bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/20 dark:hover:bg-indigo-500/5 shadow-2xs"
            >
              <span>Curvas Teóricas</span>
              <span className="text-zinc-300 dark:text-zinc-700 font-normal group-hover:text-indigo-400 transition-colors">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xs font-semibold text-zinc-400 uppercase mb-3">Sobre</h2>

          <div className="flex flex-col gap-2.5">
            <Link
              href="/authors"
              onClick={aoSelecionar}
              className="group w-full px-5 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-between transition-all duration-200 active:scale-[0.98] bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/20 dark:hover:bg-indigo-500/5 shadow-2xs"
            >
              <span>Autores</span>
              <span className="text-zinc-300 dark:text-zinc-700 font-normal group-hover:text-indigo-400 transition-colors">
                →
              </span>
            </Link>
          </div>
        </div>
      </>
    );
  };

  return (
    <main className="grid grid-cols-1 md:grid-cols-10 flex-1 md:overflow-hidden">
      <section className="hidden md:block md:col-span-2 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-6 overflow-y-auto">
        {renderMenuConteudo(true)}
      </section>

      {menuMobileAberto && (
        <div
          className="fixed inset-0 z-40 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de algoritmos e análises"
        >
          <div
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs"
            onClick={() => setMenuMobileAberto(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-5 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-sm font-bold text-zinc-900 dark:text-white">
                Algoritmos &amp; Análises
              </span>
              <button
                type="button"
                onClick={() => setMenuMobileAberto(false)}
                aria-label="Fechar menu"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </div>
            {renderMenuConteudo(false, () => setMenuMobileAberto(false))}
          </aside>
        </div>
      )}

      <section className="col-span-1 md:col-span-8 p-4 md:p-5 flex flex-col gap-4 md:gap-5 md:overflow-y-auto">
        <button
          type="button"
          onClick={() => setMenuMobileAberto(true)}
          className="md:hidden flex items-center justify-between w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-semibold text-zinc-700 dark:text-zinc-200 shadow-xs active:scale-[0.99] transition cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            <svg
              className="w-4 h-4 text-indigo-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            Escolher algoritmo ou análise
          </span>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Abrir →
          </span>
        </button>

        <div id="tutorial-visualizacao-metricas" className="flex flex-col gap-4 md:gap-5">
          <MetricsCards
            nomeAlgoritmo={sorting.nomeAlgoritmo}
            tempo={sorting.tempo}
            complexidade={sorting.complexidade}
            comparacoes={sorting.comparacoes}
            trocas={sorting.trocas}
          />

          <SortingVisualizer
            array={sorting.array}
            comparando={sorting.comparando}
          />
        </div>

        <AlgorithmInfo algoritmo={sorting.algoritmoSelecionado} />
        
        <Footer />
      </section>
    </main>
  );
}