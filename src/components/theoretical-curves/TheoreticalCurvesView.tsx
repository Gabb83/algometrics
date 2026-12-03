"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { gerarCurvasTeoricas } from "@/src/analysis/theoreticalCurves";
import type { ClasseComplexidade } from "@/src/analysis/types";

import TheoreticalChart from "./TheoreticalChart";

const complexidades: {
  id: ClasseComplexidade;
  nome: string;
  descricao: string;
  cor: string;
}[] = [
  {
    id: "O(1)",
    nome: "Constante",
    descricao: "Não depende do tamanho da entrada.",
    cor: "#64748b",
  },
  {
    id: "O(log n)",
    nome: "Logarítmica",
    descricao: "Crescimento muito lento.",
    cor: "#06b6d4",
  },
  {
    id: "O(n)",
    nome: "Linear",
    descricao: "Cresce proporcionalmente à entrada.",
    cor: "#22c55e",
  },
  {
    id: "O(n log n)",
    nome: "Linearítmica",
    descricao: "Crescimento entre linear e quadrático.",
    cor: "#eab308",
  },
  {
    id: "O(n²)",
    nome: "Quadrática",
    descricao: "Crescimento proporcional ao quadrado de n.",
    cor: "#f97316",
  },
  {
    id: "O(2ⁿ)",
    nome: "Exponencial",
    descricao: "Crescimento extremamente acelerado.",
    cor: "#ef4444",
  },
];

const card =
  "rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm";

export default function TheoreticalCurvesView() {
  const [tamanhoMaximo, setTamanhoMaximo] = useState(20);
  const [escala, setEscala] = useState<"linear" | "log">("linear");
  const [selecionadas, setSelecionadas] = useState<ClasseComplexidade[]>(
    complexidades.map((c) => c.id)
  );

  const curvas = useMemo(
    () => gerarCurvasTeoricas(tamanhoMaximo, 100),
    [tamanhoMaximo]
  );

  const curvasVisiveis = curvas.filter((curva) =>
    selecionadas.includes(curva.complexidade)
  );

  function alternarCurva(id: ClasseComplexidade) {
    setSelecionadas((atuais) =>
      atuais.includes(id)
        ? atuais.filter((item) => item !== id)
        : [...atuais, id]
    );
  }

  const progresso = ((tamanhoMaximo - 5) / (30 - 5)) * 100;

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 group select-none">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent group-hover:scale-105 group-hover:shadow-md group-hover:shadow-indigo-600/20">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="4" />
                <line x1="12" y1="20" x2="12" y2="10" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>

            <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">AlgoMetrics</h1>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          Análise teórica
        </span>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-3 space-y-6">
        <section>
          <h2 className="text-3xl font-bold tracking-tight">Análise Assintótica</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-3xl leading-relaxed">
            Explore e compare o comportamento de crescimento das principais
            classes de complexidade algorítmica em função do tamanho da
            entrada.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`${card} p-5`}>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-semibold">Tamanho máximo da entrada</label>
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
              onChange={(e) => setTamanhoMaximo(Number(e.target.value))}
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

          <div className={`${card} p-5`}>
            <label className="text-sm font-semibold block mb-4">
              Escala do gráfico
            </label>

            <div className="flex p-1 gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
              {(
                [
                  { id: "linear", nome: "Linear" },
                  { id: "log", nome: "Logarítmica" },
                ] as const
              ).map((opcao) => (
                <button
                  key={opcao.id}
                  onClick={() => setEscala(opcao.id)}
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

        {/* Gráfico + seleção */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* Gráfico */}
          <div className={`${card} p-6 lg:col-span-2`}>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-6">
              <div>
                <h3 className="font-bold text-lg">Curvas de crescimento</h3>

                <p className="text-xs text-zinc-500 mt-1">
                  Comparação teórica das funções de complexidade
                </p>
              </div>

              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 w-fit">
                {curvasVisiveis.length} de {complexidades.length} curvas
              </span>
            </div>

            {curvasVisiveis.length > 0 ? (
              <TheoreticalChart series={curvasVisiveis} escala={escala} />
            ) : (
              <div className="h-80 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 text-sm text-zinc-400">
                <span className="text-2xl">📈</span>
                Selecione pelo menos uma curva para visualizar o gráfico.
              </div>
            )}
            <section className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-900/40 flex gap-4">
              <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-bold">
                i
              </span>

              <div>
                <h3 className="font-bold text-sm mb-1">
                  Sobre a análise assintótica
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A análise assintótica estuda como o custo de um algoritmo cresce
                  à medida que o tamanho da entrada aumenta. Ela permite comparar
                  algoritmos independentemente da máquina ou do ambiente de
                  execução, destacando seu comportamento em entradas
                  suficientemente grandes.
                </p>
              </div>
            </section>
          </div>

          {/* Seleção das curvas */}
          <div className={`${card} p-6`}>
            <div className="flex justify-between items-start gap-3 mb-5">
              <div>
                <h3 className="font-bold text-lg">Classes de complexidade</h3>

                <p className="text-xs text-zinc-500 mt-1">
                  Selecione as curvas que deseja comparar.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setSelecionadas(complexidades.map((c) => c.id))}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Selecionar todas
              </button>

              <span className="text-zinc-300 dark:text-zinc-700">|</span>

              <button
                onClick={() => setSelecionadas([])}
                className="text-xs font-semibold text-zinc-500 hover:underline cursor-pointer"
              >
                Limpar
              </button>
            </div>

            <div className="flex flex-col gap-2.5 max-h-117.75 overflow-y-auto pr-1 -mr-1">
              {complexidades.map((classe) => {
                const ativa = selecionadas.includes(classe.id);

                return (
                  <button
                    key={classe.id}
                    onClick={() => alternarCurva(classe.id)}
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
        </section>
      </div>
    </main>
  );
}