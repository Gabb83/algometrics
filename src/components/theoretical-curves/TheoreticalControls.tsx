"use client";

import { CARD_CLASS, ESCALAS, type EscalaGrafico } from "./theoreticalCurves.config";

interface Props {
  tamanhoMaximo: number;
  escala: EscalaGrafico;
  onTamanhoChange: (valor: number) => void;
  onEscalaChange: (escala: EscalaGrafico) => void;
}

export default function TheoreticalControls({
  tamanhoMaximo, escala, onTamanhoChange, onEscalaChange,
}: Props) {
  const progresso = ((tamanhoMaximo - 5) / (30 - 5)) * 100;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className={`${CARD_CLASS} p-5`}>
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-semibold">
            Tamanho máximo da entrada
          </label>

          <span className="text-sm font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            n = {tamanhoMaximo}
          </span>
        </div>
        <input
          type="range"
          min="5"
          max="30"
          step="1"
          value={tamanhoMaximo}
          onChange={(e) => onTamanhoChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer accent-indigo-600"
          style={{
            background: `linear-gradient(to right, #4f46e5 ${progresso}%, rgb(161 161 170 / 0.25) ${progresso}%)`,
          }}
        />
        <div className="flex justify-between text-xs text-zinc-400 mt-2">
          <span>5</span>
          <span>30</span>
        </div>
      </div>

      <div className={`${CARD_CLASS} p-5`}>
        <label className="text-sm font-semibold block mb-4">
          Escala do gráfico
        </label>

        <div className="flex p-1 gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
          {ESCALAS.map((opcao) => (
            <button
              key={opcao.id}
              onClick={() => onEscalaChange(opcao.id)}
              aria-pressed={escala === opcao.id}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                escala === opcao.id
                  ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {opcao.nome}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}