"use client";

import SingleModeView from "@/src/components/single-mode/SingleModeView";
import ComparisonModeView from "@/src/components/comparison-mode/ComparisonModeView";
import { executarAlgoritmo } from "@/src/utils/executarAlgoritmo";
import type { Algoritmo } from "@/src/hooks/sortingConfig";
import Header from "@/src/components/Header";
import WelcomeTutorial from "@/src/components/WelcomeTutorial";
import { useSorting } from "@/src/hooks/useSorting";
import { useWelcomeTutorial } from "@/src/hooks/useWelcomeTutorial";
import { useRef, useState } from "react";

export default function Home() {
  const left = useSorting();
  const right = useSorting();
  const { mostrarTutorial, abrirTutorial, fecharTutorial } = useWelcomeTutorial();

  const [viewMode, setViewMode] = useState<"single" | "compare">("single");
  const [leftAlgorithm, setLeftAlgorithm] = useState<Algoritmo>("bubble");
  const [rightAlgorithm, setRightAlgorithm] = useState<Algoritmo>("merge");
  const [comparacaoFinalizada, setComparacaoFinalizada] = useState<boolean>(false);
  const comparisonRunIdRef = useRef<number>(0);

  const gerarEntradaCompartilhada = (): number[] => {
    return Array.from({ length: 24 }, () =>
      Math.floor(Math.random() * (320 - 20)) + 20
    );
  };

  const invalidarComparacao = () => {
    comparisonRunIdRef.current += 1;
    setComparacaoFinalizada(false);
  };

  const embaralharAmbos = () => {
    invalidarComparacao();
    const novoArray = gerarEntradaCompartilhada();

    left.definirArray(novoArray);
    right.definirArray(novoArray);
  };

  const alternarModoComparar = () => {
    invalidarComparacao();
    if (viewMode === "single") {
      const entradaCompartilhada = gerarEntradaCompartilhada();

      left.definirArray(entradaCompartilhada);
      right.definirArray(entradaCompartilhada);

      setViewMode("compare");
      return;
    }

    setViewMode("single");
  };

  const resetarAmbos = () => {
    invalidarComparacao();
    left.resetarVisualizador();
    right.resetarVisualizador();
  };

  const voltarParaInicio = () => {
    resetarAmbos();
    setViewMode("single");
  };

  const handleSetLeftAlgorithm = (algorithm: Algoritmo) => {
    invalidarComparacao();
    setLeftAlgorithm(algorithm);
  };

  const handleSetRightAlgorithm = (algorithm: Algoritmo) => {
    invalidarComparacao();
    setRightAlgorithm(algorithm);
  };

  const executarComparacao = async () => {
    if (left.estaOrdenando || right.estaOrdenando) return;

    const runId = ++comparisonRunIdRef.current;
    setComparacaoFinalizada(false);

    await Promise.all([
      executarAlgoritmo(left, leftAlgorithm),
      executarAlgoritmo(right, rightAlgorithm),
    ]);

    if (comparisonRunIdRef.current === runId) {
      setComparacaoFinalizada(true);
    }
  };

  const alterarVelocidade = (novaVelocidade: number) => {
    left.setVelocidade(novaVelocidade);
    right.setVelocidade(novaVelocidade);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-zinc-50 font-sans dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors">
      <Header
        velocidade={left.velocidade}
        setVelocidade={alterarVelocidade}
        disabled={left.estaOrdenando || right.estaOrdenando}
        onEmbaralhar={embaralharAmbos}
        onResetar={resetarAmbos}
        viewMode={viewMode}
        onAlternarModoComparar={alternarModoComparar}
        onVoltarInicio={voltarParaInicio}
        onAbrirTutorial={abrirTutorial}
      />

      <WelcomeTutorial isOpen={mostrarTutorial} onClose={fecharTutorial} />

      { viewMode === "single" ? (
        <SingleModeView sorting={left} />
      ) : (
        <ComparisonModeView
          left={left}
          right={right}
          leftAlgorithm={leftAlgorithm}
          rightAlgorithm={rightAlgorithm}
          setLeftAlgorithm={handleSetLeftAlgorithm}
          setRightAlgorithm={handleSetRightAlgorithm}
          comparacaoFinalizada={comparacaoFinalizada}
          onExecutarComparacao={executarComparacao}
        />
      )}
    </div>
  );
}