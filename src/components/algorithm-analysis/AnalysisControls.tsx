"use client";

import {
  CARD_CLASS,
  CENARIOS_ENTRADA,
  ESCALAS,
  type CenarioEntrada,
  type EscalaGrafico,
} from "./algorithmAnalysis.config";

interface Props {
  tamanhoMaximo: number;
  quantidadePontos: number;
  escala: EscalaGrafico;
  cenario: CenarioEntrada;
  executando: boolean;
  onTamanhoChange: (valor: number) => void;
  onQuantidadePontosChange: (valor: number) => void;
  onEscalaChange: (escala: EscalaGrafico) => void;
  onCenarioChange: (cenario: CenarioEntrada) => void;
  onReexecutar: () => void;
}

const OPCOES_PONTOS = [5, 8, 10, 12];

export default function AnalysisControls({
  tamanhoMaximo,
  quantidadePontos,
  escala,
  cenario,
  executando,
  onTamanhoChange,
  onQuantidadePontosChange,
  onEscalaChange,
  onCenarioChange,
  onReexecutar,
}: Props) {
  const progresso = ((tamanhoMaximo - 20) / (300 - 20)) * 100;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className={`${CARD_CLASS} p-5`}>
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-semibold">
            Entrada máxima
          </label>

          <span className="text-sm font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            n = {tamanhoMaximo}
          </span>
        </div>

        <input
          type="range"
          min="20"
          max="300"
          step="10"
          value={tamanhoMaximo}
          onChange={(e) => onTamanhoChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer accent-indigo-600"
          style={{
            background: `linear-gradient(to right, #4f46e5 ${progresso}%, rgb(161 161 170 / 0.25) ${progresso}%)`,
          }}
        />

        <div className="flex justify-between text-xs text-zinc-400 mt-2">
          <span>20</span>
          <span>300</span>
        </div>
      </div>

      <div className={`${CARD_CLASS} p-5`}>
        <label className="text-sm font-semibold block mb-4">
          Pontos de amostra
        </label>

        <div className="flex p-1 gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
          {OPCOES_PONTOS.map((qtd) => (
            <button
              key={qtd}
              onClick={() => onQuantidadePontosChange(qtd)}
              aria-pressed={quantidadePontos === qtd}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                quantidadePontos === qtd
                  ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {qtd}
            </button>
          ))}
        </div>
      </div>

      <div className={`${CARD_CLASS} p-5`}>
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold">Cenário da entrada</label>
          <button
            onClick={onReexecutar}
            disabled={executando}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-40 cursor-pointer"
          >
            {executando ? "Executando..." : "Nova amostra"}
          </button>
        </div>

        <div className="flex p-1 gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
          {CENARIOS_ENTRADA.map((opcao) => (
            <button
              key={opcao.id}
              onClick={() => onCenarioChange(opcao.id)}
              aria-pressed={cenario === opcao.id}
              className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                cenario === opcao.id
                  ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {opcao.nome}
            </button>
          ))}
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
