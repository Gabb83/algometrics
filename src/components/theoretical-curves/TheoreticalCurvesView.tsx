"use client";

import { useMemo, useState } from "react";

import { gerarCurvasTeoricas } from "@/src/analysis/theoreticalCurves";
import type { ClasseComplexidade } from "@/src/analysis/types";
import AnalysisHeader from "@/src/components/AnalysisHeader";
import WelcomeTutorial from "@/src/components/WelcomeTutorial";
import {
  THEORETICAL_TUTORIAL_STORAGE_KEY,
  theoreticalTutorialSteps,
} from "@/src/data/tutorialSteps";
import { useWelcomeTutorial } from "@/src/hooks/useWelcomeTutorial";
import TheoreticalChartPanel from "./TheoreticalChartPanel";
import TheoreticalControls from "./TheoreticalControls";
import ComplexitySelector from "./ComplexitySelector";
import { COMPLEXIDADES, type EscalaGrafico } from "./theoreticalCurves.config";

export default function TheoreticalCurvesView() {
  const { mostrarTutorial, abrirTutorial, fecharTutorial } =
    useWelcomeTutorial(THEORETICAL_TUTORIAL_STORAGE_KEY);
  const [tamanhoMaximo, setTamanhoMaximo] = useState(20);
  const [escala, setEscala] = useState<EscalaGrafico>("linear");

  const [selecionadas, setSelecionadas] =
    useState<ClasseComplexidade[]>([]);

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
      <AnalysisHeader abaAtiva="teorica" onAbrirTutorial={abrirTutorial} />

      <WelcomeTutorial
        isOpen={mostrarTutorial}
        onClose={fecharTutorial}
        steps={theoreticalTutorialSteps}
      />

      <div className="max-w-7xl mx-auto px-6 py-3 space-y-6">
        <section>
          <h2 className="text-3xl font-bold tracking-tight">Análise Assintótica</h2>

          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-3xl leading-relaxed">
            Explore e compare o comportamento de crescimento das principais
            classes de complexidade algorítmica em função do tamanho da
            entrada.
          </p>
        </section>

        <div id="tutorial-teo-controles">
          <TheoreticalControls
            tamanhoMaximo={tamanhoMaximo}
            escala={escala}
            onTamanhoChange={setTamanhoMaximo}
            onEscalaChange={setEscala}
          />
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          <TheoreticalChartPanel
            series={curvasVisiveis}
            escala={escala}
          />
          <div id="tutorial-teo-complexidades">
            <ComplexitySelector
              selecionadas={selecionadas}
              onToggle={alternarCurva}
              onSelectAll={selecionarTodas}
              onClear={limparSelecao}
            />
          </div>
        </section>
      </div>
    </main>
  );
}