"use client";

import { useEffect, useRef, useState } from "react";
import AlgoMetricsLogo from "@/src/components/AlgoMetricsLogo";
import BackToHomeButton from "@/src/components/BackToHomeButton";
import type { CenarioEntrada } from "@/src/components/algorithm-analysis/algorithmAnalysis.config";

const OPCOES_EMBARALHAR: {
  id: CenarioEntrada;
  nome: string;
  descricao: string;
}[] = [
  { id: "aleatorio", nome: "Aleatório", descricao: "Ordem aleatória" },
  { id: "ordenado", nome: "Ordenado", descricao: "Ordem crescente" },
  { id: "reverso", nome: "Reverso", descricao: "Ordem decrescente" },
];

type HeaderProps = {
  velocidade: number
  setVelocidade: (v: number) => void;
  tamanhoAmostra: number;
  onAlterarTamanhoAmostra: (tamanho: number) => void;
  disabled: boolean;
  cenarioEntrada: CenarioEntrada;
  onEmbaralhar: (cenario: CenarioEntrada) => void;
  onParar: () => void;
  onResetar: () => void;
  viewMode: "single" | "compare";
  onAlternarModoComparar: () => void;
  onVoltarInicio?: () => void;
  onAbrirTutorial?: () => void;
}

export default function Header({
  velocidade, setVelocidade, tamanhoAmostra, onAlterarTamanhoAmostra, disabled, cenarioEntrada, onEmbaralhar, onParar, onResetar, viewMode, onAlternarModoComparar, onVoltarInicio, onAbrirTutorial
}: HeaderProps) {
  const [menuEmbaralharAberto, setMenuEmbaralharAberto] = useState(false);
  const menuEmbaralharRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuEmbaralharAberto) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuEmbaralharRef.current &&
        !menuEmbaralharRef.current.contains(event.target as Node)
      ) {
        setMenuEmbaralharAberto(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuEmbaralharAberto(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuEmbaralharAberto]);

  const handleSelecionarCenario = (cenario: CenarioEntrada) => {
    setMenuEmbaralharAberto(false);
    onEmbaralhar(cenario);
  };

  return (
    <header className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 py-3 sm:py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 gap-3 sm:gap-4 z-10 shadow-xs">
      <div className="flex items-center gap-3">
        {viewMode === "compare" && onVoltarInicio && (
          <>
            <BackToHomeButton
              onClick={onVoltarInicio}
              label="Voltar para a página inicial"
            />
            <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800" />
          </>
        )}

        <button
          type="button"
          onClick={onVoltarInicio}
          aria-label="Voltar para a página inicial"
          title="Voltar para a página inicial"
          className="flex items-center gap-2.5 group select-none cursor-pointer"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent group-hover:scale-105 group-hover:shadow-md group-hover:shadow-indigo-600/20">
            <AlgoMetricsLogo className="w-5 h-5" />
          </div>

          <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">AlgoMetrics</h1>
        </button>
      </div>

      <div id="tutorial-controles-cabecalho" className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 sm:gap-4 w-full sm:w-auto">
        <div className="flex items-center justify-between sm:justify-start gap-3 text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3.5 sm:px-4 py-2 rounded-xl w-full sm:w-auto">
          <span className="text-zinc-500 dark:text-zinc-400">Velocidade:</span>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={velocidade}
            onChange={(e) => setVelocidade(Number(e.target.value))}
            className="accent-indigo-600 cursor-pointer h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none flex-1 sm:flex-none"
          />
          <span className="text-xs text-indigo-600 dark:text-indigo-400 w-12 text-right">{velocidade}ms</span>
        </div>

        <div className={`flex items-center justify-between sm:justify-start gap-3 text-sm font-medium bg-zinc-100 dark:bg-zinc-800 px-3.5 sm:px-4 py-2 rounded-xl transition-opacity w-full sm:w-auto ${disabled ? "opacity-50" : ""}`}>
          <span className="text-zinc-500 dark:text-zinc-400">Amostra:</span>
          <input
            type="range"
            min="5"
            max="36"
            step="1"
            value={tamanhoAmostra}
            disabled={disabled}
            onChange={(e) => onAlterarTamanhoAmostra(Number(e.target.value))}
            className="accent-indigo-600 cursor-pointer disabled:cursor-not-allowed h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none flex-1 sm:flex-none"
          />
          <span className="text-xs text-indigo-600 dark:text-indigo-400 w-8 text-right">{tamanhoAmostra}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 w-full sm:w-auto">
          <div ref={menuEmbaralharRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuEmbaralharAberto((aberto) => !aberto)}
              disabled={disabled}
              aria-expanded={menuEmbaralharAberto}
              aria-haspopup="menu"
              className="group flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/30 dark:hover:bg-indigo-500/5 transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:pointer-events-none shadow-xs cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-zinc-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-transform duration-500 group-hover:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M21 24v-5h-.581m0 0a8.003 8.003 0 11-15.357-2" />
              </svg>
              Embaralhar
              <svg
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${menuEmbaralharAberto ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {menuEmbaralharAberto && !disabled && (
              <div
                role="menu"
                className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-48 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 shadow-xl z-40"
              >
                {OPCOES_EMBARALHAR.map((opcao) => {
                  const ativo = cenarioEntrada === opcao.id;

                  return (
                    <button
                      key={opcao.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelecionarCenario(opcao.id)}
                      className={`w-full flex flex-col items-start px-3 py-2 rounded-lg text-left transition cursor-pointer ${
                        ativo
                          ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
                          : "text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      }`}
                    >
                      <span className="text-xs font-semibold flex items-center gap-2">
                        {opcao.nome}
                        {ativo && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        )}
                      </span>
                      <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                        {opcao.descricao}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            onClick={onAlternarModoComparar}
            disabled={disabled}
            className={`group flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:pointer-events-none shadow-xs cursor-pointer
              ${viewMode === "compare"
                ? "bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-900/60 text-indigo-600 dark:text-indigo-400"
                : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/30 dark:hover:bg-indigo-500/5"
              }`}
          >
            <svg
              className="w-4 h-4 text-zinc-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
            </svg>

            {viewMode === "compare" ? "Modo Único" : "Comparar"}
          </button>

          <button
            onClick={disabled ? onParar : onResetar}
            className="group flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-zinc-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200 active:scale-95 shadow-xs cursor-pointer"
          >
            {disabled ? (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v6h6M5.5 15a7 7 0 1 0 1.5-7"
                />
              </svg>
            )}
            {disabled ? "Parar" : "Resetar"}
          </button>

          {onAbrirTutorial && (
            <button
              type="button"
              onClick={onAbrirTutorial}
              aria-label="Abrir tutorial de boas-vindas"
              title="Abrir tutorial de boas-vindas"
              className="group flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/30 dark:hover:bg-indigo-500/5 transition-all duration-200 active:scale-95 shadow-xs cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-zinc-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Tutorial
            </button>
          )}
        </div>
      </div>
    </header>
  );
}