"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { gerarCurvasTeoricas } from "@/src/analysis/theoreticalCurves";
import type { ClasseComplexidade } from "@/src/analysis/types";
import BackToHomeButton from "@/src/components/BackToHomeButton";
import TheoreticalChartPanel from "./TheoreticalChartPanel";
import TheoreticalControls from "./TheoreticalControls";
import ComplexitySelector from "./ComplexitySelector";
import { COMPLEXIDADES, type EscalaGrafico } from "./theoreticalCurves.config";

export default function TheoreticalCurvesView() {
  const [tamanhoMaximo, setTamanhoMaximo] = useState(20);
  const [escala, setEscala] = useState<EscalaGrafico>("linear");

  const [selecionadas, setSelecionadas] =
    useState<ClasseComplexidade[]>(
      COMPLEXIDADES.map((classe) => classe.id)
    );

  const curvas = useMemo(() => gerarCurvasTeoricas(tamanhoMaximo, 100), [tamanhoMaximo]);

  const curvasVisiveis = useMemo(
    () =>
      curvas.filter((curva) =>
        selecionadas.includes(curva.complexidade)
      ),
    [curvas, selecionadas]
  );

  function alternarCurva(id: ClasseComplexidade) {
    setSelecionadas((atuais) =>
      atuais.includes(id)
        ? atuais.filter((item) => item !== id)
        : [...atuais, id]
    );
  }

  function selecionarTodas() {
    setSelecionadas(COMPLEXIDADES.map((classe) => classe.id));
  }

  function limparSelecao() {
    setSelecionadas([]);
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur">
        <div className="flex items-center gap-3">
          <BackToHomeButton />
          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800" />
          <Link
            href="/"
            aria-label="Voltar para a página inicial"
            title="Voltar para a página inicial"
            className="flex items-center gap-2.5 group select-none"
          >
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
            <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              AlgoMetrics
            </h1>
          </Link>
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

        <TheoreticalControls
          tamanhoMaximo={tamanhoMaximo}
          escala={escala}
          onTamanhoChange={setTamanhoMaximo}
          onEscalaChange={setEscala}
        />

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          <TheoreticalChartPanel
            series={curvasVisiveis}
            escala={escala}
          />
          <ComplexitySelector
            selecionadas={selecionadas}
            onToggle={alternarCurva}
            onSelectAll={selecionarTodas}
            onClear={limparSelecao}
          />
        </section>
      </div>
    </main>
  );
}