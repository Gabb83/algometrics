"use client";

import { CONFIG_ALGORITMOS, type Algoritmo } from "@/src/hooks/sortingConfig";
import {
  CARD_CLASS,
  CATEGORIA_ALGORITMO,
  CORES_ALGORITMOS,
  TODOS_ALGORITMOS,
} from "./algorithmAnalysis.config";

interface Props {
  selecionados: Algoritmo[];
  onToggle: (id: Algoritmo) => void;
  onSelectAll: () => void;
  onClear: () => void;
}

export default function AlgorithmSelector({
  selecionados,
  onToggle,
  onSelectAll,
  onClear,
}: Props) {
  return (
    <div className={`${CARD_CLASS} p-6`}>
      <div className="mb-4">
        <h3 className="font-bold text-lg">Algoritmos</h3>
        <p className="text-xs text-zinc-500 mt-1">
          Selecione os algoritmos para o experimento.
        </p>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={onSelectAll}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          Selecionar todos
        </button>

        <span className="text-zinc-300 dark:text-zinc-700">|</span>

        <button
          onClick={onClear}
          className="text-xs font-semibold text-zinc-500 hover:underline cursor-pointer"
        >
          Limpar
        </button>
      </div>

      <div className="flex flex-col gap-2.5 max-h-120 overflow-y-auto pr-1 -mr-1">
        {TODOS_ALGORITMOS.map((id) => {
          const info = CONFIG_ALGORITMOS[id];
          const ativa = selecionados.includes(id);
          const cor = CORES_ALGORITMOS[id];
          const categoria = CATEGORIA_ALGORITMO[id];

          return (
            <button
              key={id}
              onClick={() => onToggle(id)}
              aria-pressed={ativa}
              className={`group flex items-start gap-3 p-3.5 rounded-xl cursor-pointer border text-left transition ${
                ativa
                  ? "border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-500/5"
                  : "border-zinc-200 dark:border-zinc-800 opacity-60 hover:opacity-100"
              }`}
            >
              <span
                className="w-3 h-3 rounded-full mt-1 shrink-0 ring-4 ring-transparent group-hover:ring-zinc-100 dark:group-hover:ring-zinc-800 transition"
                style={{ backgroundColor: cor }}
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-sm">{info.nome}</span>
                  <span className="text-[11px] font-medium text-zinc-400">
                    {categoria}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                  <span>Médio: {info.complexidade.medioCaso}</span>
                  <span>Pior: {info.complexidade.piorCaso}</span>
                </div>
              </div>

              <span
                className={`ml-auto shrink-0 flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold transition ${
                  ativa
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-300 dark:border-zinc-700 text-transparent"
                }`}
              >
                ✓
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
