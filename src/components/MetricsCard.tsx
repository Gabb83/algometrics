"use client";

import { useState } from "react";
import type { InfoComplexidade } from "@/src/hooks/sortingConfig";

type MetricsCardsProps = {
  nomeAlgoritmo: string;
  tempo: number;
  complexidade: InfoComplexidade;
  comparacoes: number;
  trocas: number;
};

export default function MetricsCards({
  nomeAlgoritmo, tempo, complexidade, comparacoes, trocas,
}: MetricsCardsProps) {
  const [tooltipAtivo, setTooltipAtivo] = useState<string | null>(null);

  const cards = [
    {
      titulo: "Algoritmo",
      valor: nomeAlgoritmo,
      descricao: "Algoritmo de ordenação atualmente selecionado ou em execução.",
      cardClass: "bg-white dark:bg-zinc-900",
      dotClass: "bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]",
      valorClass: "text-sm font-extrabold text-indigo-600 dark:text-indigo-400 truncate mt-2",
      barClass: "bg-indigo-500/40 dark:bg-indigo-500/30",
      tooltipAlign: "sm:left-0 sm:translate-x-0",
    },
    {
      titulo: "Tempo",
      valor: `${tempo.toFixed(2)}s`,
      descricao: "Tempo decorrido da execução visual na velocidade selecionada.",
      cardClass: "bg-white dark:bg-zinc-900",
      dotClass: "bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]",
      valorClass: "text-sm font-mono font-bold text-cyan-600 dark:text-cyan-400 mt-2",
      barClass: "bg-cyan-500/40 dark:bg-cyan-500/30",
      tooltipAlign: "sm:left-1/2 sm:-translate-x-1/2",
    },
    {
      titulo: "Pior Caso",
      valor: complexidade.piorCaso,
      descricao: "Complexidade de tempo no pior cenário possível (ex.: array invertido), em notação Big-O.",
      cardClass: "bg-white dark:bg-zinc-900",
      dotClass: "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]",
      valorClass: "text-sm font-mono font-bold text-rose-500 mt-2",
      barClass: "bg-rose-500/40 dark:bg-rose-500/30",
      tooltipAlign: "sm:left-1/2 sm:-translate-x-1/2",
    },
    {
      titulo: "Melhor Caso",
      valor: complexidade.melhorCaso,
      descricao: "Complexidade de tempo no melhor cenário possível (ex.: array já ordenado), em notação Big-O.",
      cardClass: "bg-white dark:bg-zinc-900",
      dotClass: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]",
      valorClass: "text-sm font-mono font-bold text-emerald-500 mt-2",
      barClass: "bg-emerald-500/40 dark:bg-emerald-500/30",
      tooltipAlign: "sm:left-1/2 sm:-translate-x-1/2",
    },
    {
      titulo: "Espaço",
      valor: complexidade.espaco,
      descricao: "Memória extra que o algoritmo usa para ordenar. O(1) não cria listas auxiliares; O(n) cria estruturas extras.",
      cardClass: "bg-white dark:bg-zinc-900",
      dotClass: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]",
      valorClass: "text-sm font-mono font-bold text-blue-500 mt-2",
      barClass: "bg-blue-500/40 dark:bg-blue-500/30",
      tooltipAlign: "sm:left-1/2 sm:-translate-x-1/2",
    },
    {
      titulo: "Comparações",
      valor: comparacoes,
      descricao: "Quantidade de vezes que dois elementos do array foram comparados durante a execução.",
      cardClass: "bg-zinc-100/40 dark:bg-zinc-900/40",
      dotClass: "bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]",
      valorClass: "text-sm font-bold font-mono text-zinc-800 dark:text-zinc-100 mt-2",
      barClass: "bg-amber-500/30 dark:bg-amber-500/20",
      tooltipAlign: "sm:left-1/2 sm:-translate-x-1/2",
    },
    {
      titulo: "Trocas (Swaps)",
      valor: trocas,
      descricao: "Quantidade de vezes que elementos mudaram de posição no array durante a ordenação.",
      cardClass: "bg-zinc-100/40 dark:bg-zinc-900/40",
      dotClass: "bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]",
      valorClass: "text-sm font-bold font-mono text-zinc-800 dark:text-zinc-100 mt-2",
      barClass: "bg-indigo-500/30 dark:bg-indigo-500/20",
      tooltipAlign: "sm:left-auto sm:right-0 sm:translate-x-0",
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 w-full">
        {cards.map((card, index) => {
          const aberto = tooltipAtivo === card.titulo;
          const ehUltimo = index === cards.length - 1;
          const mobileAlign = ehUltimo
            ? "left-1/2 -translate-x-1/2"
            : index % 2 === 0
              ? "left-0 translate-x-0"
              : "right-0 left-auto translate-x-0";

          return (
            <div
              key={card.titulo}
              className={`group relative ${
                ehUltimo
                  ? "col-span-2 sm:col-span-1 w-[calc(50%-0.375rem)] sm:w-full mx-auto"
                  : ""
              }`}
              onClick={() =>
                setTooltipAtivo((atual) =>
                  atual === card.titulo ? null : card.titulo
                )
              }
            >
              <div className={`${card.cardClass} border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between relative overflow-hidden shadow-xs cursor-help`}>
                <div className="flex justify-between items-center w-full">
                  <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">{card.titulo}</p>
                  <div className={`w-1.5 h-1.5 rounded-full ${card.dotClass}`} />
                </div>
                <p className={card.valorClass}>{card.valor}</p>
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${card.barClass}`} />
              </div>

              <div
                role="tooltip"
                className={`pointer-events-none ${
                  aberto ? "opacity-100" : "opacity-0"
                } group-hover:opacity-100 transition-opacity duration-150 absolute top-full mt-2 z-30 w-52 sm:w-56 ${mobileAlign} ${card.tooltipAlign} rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 shadow-lg`}
              >
                {card.descricao}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}