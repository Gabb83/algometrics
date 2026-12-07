"use client";

import type { ClasseComplexidade } from "@/src/analysis/types";
import { CARD_CLASS, COMPLEXIDADES } from "./theoreticalCurves.config";

interface Props {
  selecionadas: ClasseComplexidade[];
  onToggle: (id: ClasseComplexidade) => void;
  onSelectAll: () => void;
  onClear: () => void;
}

export default function ComplexitySelector({
  selecionadas, onToggle, onSelectAll, onClear,
}: Props) {
  return (
    <div className={`${CARD_CLASS} p-6`}>
      <div className="mb-5">
        <h3 className="font-bold text-lg">Classes de complexidade</h3>
        <p className="text-xs text-zinc-500 mt-1">Selecione as curvas que deseja comparar.</p>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={onSelectAll}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          Selecionar todas
        </button>

        <span className="text-zinc-300 dark:text-zinc-700">|</span>

        <button
          onClick={onClear}
          className="text-xs font-semibold text-zinc-500 hover:underline cursor-pointer"
        >
          Limpar
        </button>
      </div>

      <div className="flex flex-col gap-2.5 max-h-117.75 overflow-y-auto pr-1 -mr-1">
        {COMPLEXIDADES.map((classe) => {
          const ativa = selecionadas.includes(classe.id);
          return (
            <button
              key={classe.id}
              onClick={() => onToggle(classe.id)}
              aria-pressed={ativa}
              className={`group flex items-start gap-3 p-3.5 rounded-xl cursor-pointer border text-left transition ${
                ativa
                  ? "border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-500/5"
                  : "border-zinc-200 dark:border-zinc-800 opacity-60 hover:opacity-100"
              }`}
            >
              <span
                className="w-3 h-3 rounded-full mt-1 shrink-0 ring-4 ring-transparent group-hover:ring-zinc-100 dark:group-hover:ring-zinc-800 transition"
                style={{ backgroundColor: classe.cor }}
              />

              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-sm font-mono">
                    {classe.id}
                  </span>

                  <span className="text-xs font-medium text-zinc-500">
                    {classe.nome}
                  </span>
                </div>

                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  {classe.descricao}
                </p>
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