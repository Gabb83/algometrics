"use client";

import SingleModeView from "@/src/components/single-mode/SingleModeView";
import ComparisonModeView from "@/src/components/comparison-mode/ComparisonModeView";
import { executarAlgoritmo } from "@/src/utils/executarAlgoritmo";
import { ALTURA_MAXIMA, TAMANHO_PADRAO, type Algoritmo } from "@/src/hooks/sortingConfig";
import Header from "@/src/components/Header";
import WelcomeTutorial from "@/src/components/WelcomeTutorial";
import { useSorting } from "@/src/hooks/useSorting";
import { useWelcomeTutorial } from "@/src/hooks/useWelcomeTutorial";
import { useRef, useState } from "react";

export default function Home() {
  const single = useSorting();
  const left = useSorting();
  const right = useSorting();
  const { mostrarTutorial, abrirTutorial, fecharTutorial } = useWelcomeTutorial();

  const [viewMode, setViewMode] = useState<"single" | "compare">("single");
  const [tamanhoAmostra, setTamanhoAmostra] = useState<number>(TAMANHO_PADRAO);
  const [leftAlgorithm, setLeftAlgorithm] = useState<Algoritmo>("bubble");
  const [rightAlgorithm, setRightAlgorithm] = useState<Algoritmo>("merge");
  const [comparacaoFinalizada, setComparacaoFinalizada] = useState<boolean>(false);
  const [resumoAberto, setResumoAberto] = useState<boolean>(false);
  const comparisonRunIdRef = useRef<number>(0);
  const comparacaoInicializadaRef = useRef<boolean>(false);

  const estaOrdenando =
    single.estaOrdenando || left.estaOrdenando || right.estaOrdenando;

  const gerarEntradaCompartilhada = (tamanho = tamanhoAmostra): number[] => {
    return Array.from({ length: tamanho }, () =>
      Math.floor(Math.random() * (ALTURA_MAXIMA - 20)) + 20
    );
  };

  const invalidarComparacao = () => {
    comparisonRunIdRef.current += 1;
    setComparacaoFinalizada(false);
    setResumoAberto(false);
  };

  const embaralharAmbos = () => {
    invalidarComparacao();
    const novoArray = gerarEntradaCompartilhada();

    single.definirArray(novoArray);
    left.definirArray(novoArray);
    right.definirArray(novoArray);
    comparacaoInicializadaRef.current = true;
  };

  const alternarModoComparar = () => {
    if (estaOrdenando) return;

    if (viewMode === "single" && !comparacaoInicializadaRef.current) {
      const entradaCompartilhada = gerarEntradaCompartilhada();
      left.definirArray(entradaCompartilhada);
      right.definirArray(entradaCompartilhada);
      comparacaoInicializadaRef.current = true;
    }

    setViewMode((prev) => (prev === "single" ? "compare" : "single"));
  };

  const pararAmbos = () => {
    if (left.estaOrdenando || right.estaOrdenando) {
      invalidarComparacao();
      left.pararOrdenacao();
      right.pararOrdenacao();
    }
    if (single.estaOrdenando) {
      single.pararOrdenacao();
    }
  };

  const resetarAmbos = () => {
    invalidarComparacao();
    single.resetarVisualizador();
    left.resetarVisualizador();
    right.resetarVisualizador();
  };

  const voltarParaInicio = () => {
    if (estaOrdenando) return;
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
    setResumoAberto(false);

    await Promise.all([
      executarAlgoritmo(left, leftAlgorithm),
      executarAlgoritmo(right, rightAlgorithm),
    ]);

    if (comparisonRunIdRef.current === runId) {
      setComparacaoFinalizada(true);
      setResumoAberto(true);
    }
  };

  const alterarVelocidade = (novaVelocidade: number) => {
    single.setVelocidade(novaVelocidade);
    left.setVelocidade(novaVelocidade);
    right.setVelocidade(novaVelocidade);
  };

  const alterarTamanhoAmostra = (novoTamanho: number) => {
    if (estaOrdenando) return;

    invalidarComparacao();
    setTamanhoAmostra(novoTamanho);
    const novoArray = gerarEntradaCompartilhada(novoTamanho);
    single.definirArray(novoArray);
    left.definirArray(novoArray);
    right.definirArray(novoArray);
    comparacaoInicializadaRef.current = true;
  };

  const handleAbrirTutorial = () => {
    if (!estaOrdenando && viewMode === "compare") {
      setViewMode("single");
    }
    abrirTutorial();
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-zinc-50 font-sans dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors">
      <Header
        velocidade={single.velocidade}
        setVelocidade={alterarVelocidade}
        tamanhoAmostra={tamanhoAmostra}
        onAlterarTamanhoAmostra={alterarTamanhoAmostra}
        disabled={estaOrdenando}
        onEmbaralhar={embaralharAmbos}
        onParar={pararAmbos}
        onResetar={resetarAmbos}
        viewMode={viewMode}
        onAlternarModoComparar={alternarModoComparar}
        onVoltarInicio={voltarParaInicio}
        onAbrirTutorial={handleAbrirTutorial}
      />

      <WelcomeTutorial isOpen={mostrarTutorial} onClose={fecharTutorial} />

      { viewMode === "single" ? (
        <SingleModeView sorting={single} />
      ) : (
        <ComparisonModeView
          left={left}
          right={right}
          leftAlgorithm={leftAlgorithm}
          rightAlgorithm={rightAlgorithm}
          setLeftAlgorithm={handleSetLeftAlgorithm}
          setRightAlgorithm={handleSetRightAlgorithm}
          comparacaoFinalizada={comparacaoFinalizada}
          resumoAberto={resumoAberto}
          setResumoAberto={setResumoAberto}
          onExecutarComparacao={executarComparacao}
        />
      )}
    </div>
  );
}