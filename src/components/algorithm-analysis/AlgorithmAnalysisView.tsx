"use client";

import { useEffect, useMemo, useState } from "react";

import { executarAnalise } from "@/src/analysis/analysisRunner";
import type { BenchmarkSeries } from "@/src/analysis/types";
import AnalysisHeader from "@/src/components/AnalysisHeader";
import WelcomeTutorial from "@/src/components/WelcomeTutorial";
import {
  EXPERIMENTAL_TUTORIAL_STORAGE_KEY,
  experimentalTutorialSteps,
} from "@/src/data/tutorialSteps";
import { useWelcomeTutorial } from "@/src/hooks/useWelcomeTutorial";
import { CONFIG_ALGORITMOS, type Algoritmo } from "@/src/hooks/sortingConfig";
import AlgorithmSelector from "./AlgorithmSelector";
import AnalysisControls from "./AnalysisControls";
import ComparativeEffortChart from "./ComparativeEffortChart";
import IndividualAlgorithmCard from "./IndividualAlgorithmCard";
import { CARD_CLASS, CORES_ALGORITMOS, TODOS_ALGORITMOS, calcularEsforcoOperacional, formatarNumero, gerarEntradaExperimental, type CenarioEntrada, type EscalaGrafico } from "./algorithmAnalysis.config";

export default function AlgorithmAnalysisView() {
  const { mostrarTutorial, abrirTutorial, fecharTutorial } =
    useWelcomeTutorial(EXPERIMENTAL_TUTORIAL_STORAGE_KEY);
  const [tamanhoMaximo, setTamanhoMaximo] = useState(150);
  const [quantidadePontos, setQuantidadePontos] = useState(8);
  const [escala, setEscala] = useState<EscalaGrafico>("linear");
  const [cenario, setCenario] = useState<CenarioEntrada>("aleatorio");
  const [semente, setSemente] = useState(0);
  const [selecionados, setSelecionados] = useState<Algoritmo[]>([]);

  const [seriesCompletas, setSeriesCompletas] = useState<BenchmarkSeries[]>([]);
  const [chaveConcluida, setChaveConcluida] = useState<string>("");

  const entrada = useMemo(
    () => gerarEntradaExperimental(tamanhoMaximo, cenario),
    [tamanhoMaximo, cenario, semente]
  );

  const chaveAtual = `${tamanhoMaximo}-${quantidadePontos}-${cenario}-${semente}`;
  const executando = chaveConcluida !== chaveAtual;

  useEffect(() => {
    let cancelado = false;

    executarAnalise({
      algoritmos: TODOS_ALGORITMOS,
      entrada,
      quantidadePontos,
    })
      .then((resultado) => {
        if (!cancelado) {
          setSeriesCompletas(resultado);
          setChaveConcluida(chaveAtual);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setChaveConcluida(chaveAtual);
        }
      });

    return () => {
      cancelado = true;
    };
  }, [entrada, quantidadePontos, chaveAtual]);

  const seriesVisiveis = useMemo(
    () =>
      seriesCompletas.filter((serie) =>
        selecionados.includes(serie.algoritmo)
      ),
    [seriesCompletas, selecionados]
  );

  function alternarAlgoritmo(id: Algoritmo) {
    setSelecionados((atuais) =>
      atuais.includes(id)
        ? atuais.filter((item) => item !== id)
        : [...atuais, id]
    );
  }

  function selecionarTodos() {
    setSelecionados(TODOS_ALGORITMOS);
  }

  function limparSelecao() {
    setSelecionados([]);
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <AnalysisHeader
        abaAtiva="experimental"
        onAbrirTutorial={abrirTutorial}
      />

      <WelcomeTutorial
        isOpen={mostrarTutorial}
        onClose={fecharTutorial}
        steps={experimentalTutorialSteps}
      />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        <section>
          <h2 className="text-3xl font-bold tracking-tight">Análise Experimental de Algoritmos</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-3xl leading-relaxed">
            Execute experimentos reais com diferentes tamanhos e cenários de
            entrada para observar as curvas de esforço operacional (comparações
            + movimentações) e comparar o comportamento prático com a
            complexidade assintótica de cada algoritmo.
          </p>
        </section>

        <div id="tutorial-exp-controles">
          <AnalysisControls
            tamanhoMaximo={tamanhoMaximo}
            quantidadePontos={quantidadePontos}
            escala={escala}
            cenario={cenario}
            executando={executando}
            onTamanhoChange={setTamanhoMaximo}
            onQuantidadePontosChange={setQuantidadePontos}
            onEscalaChange={setEscala}
            onCenarioChange={setCenario}
            onReexecutar={() => setSemente((s) => s + 1)}
          />
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          <div
            id="tutorial-exp-grafico"
            className={`${CARD_CLASS} p-6 lg:col-span-2`}
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-6">
              <div>
                <h3 className="font-bold text-lg">Curvas de esforço operacional</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Esforço total (comparações + trocas) em função do tamanho da
                  entrada (n)
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 w-fit">
                {seriesVisiveis.length} de {TODOS_ALGORITMOS.length} algoritmos
              </span>
            </div>

            {seriesVisiveis.length > 0 ? (
              <ComparativeEffortChart
                series={seriesVisiveis}
                escala={escala}
              />
            ) : (
              <div className="h-80 flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 text-sm text-zinc-400">
                Selecione pelo menos um algoritmo para visualizar o gráfico.
              </div>
            )}

            <section className="mt-6 p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-900/40 flex gap-4">
              <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-bold">
                Σ
              </span>
              <div>
                <h4 className="font-bold text-sm mb-1">Cálculo do esforço operacional</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  O esforço operacional é calculado como{" "}
                  <code className="px-1.5 py-0.5 rounded bg-indigo-100/70 dark:bg-indigo-500/20 font-mono text-xs text-indigo-700 dark:text-indigo-300">
                    Esforço = Comparações + Movimentações
                  </code>
                  . Essa métrica é independente do hardware e permite avaliar o
                  custo real de cada algoritmo conforme o volume de dados cresce.
                </p>
              </div>
            </section>
          </div>

          <div id="tutorial-exp-algoritmos">
            <AlgorithmSelector
              selecionados={selecionados}
              onToggle={alternarAlgoritmo}
              onSelectAll={selecionarTodos}
              onClear={limparSelecao}
            />
          </div>
        </section>

        {seriesVisiveis.length > 0 && (
          <>
            <section className="space-y-4">
              <div>
                <h3 className="text-xl font-bold tracking-tight">Gráficos Individuais &amp; Comparação de Operações</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Detalhamento por algoritmo com curva própria de esforço,
                  comparação entre comparações e movimentações e complexidade
                  assintótica.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {seriesVisiveis.map((serie) => (
                  <IndividualAlgorithmCard
                    key={serie.algoritmo}
                    serie={serie}
                    escala={escala}
                  />
                ))}
              </div>
            </section>

            <section className={`${CARD_CLASS} p-6 overflow-x-auto`}>
              <div className="mb-4">
                <h3 className="font-bold text-lg">
                  Resumo Experimental (n = {tamanhoMaximo})
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Comparativo direto de operações e complexidade assintótica no
                  maior tamanho de entrada testado.
                </p>
              </div>

              <table className="w-full text-sm text-left border-collapse min-w-162.5">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 uppercase tracking-wider">
                    <th className="py-3 pr-4">Algoritmo</th>
                    <th className="py-3 px-3 text-right">Comparações</th>
                    <th className="py-3 px-3 text-right">Movimentações</th>
                    <th className="py-3 px-3 text-right">Esforço Total</th>
                    <th className="py-3 px-3">Melhor</th>
                    <th className="py-3 px-3">Médio</th>
                    <th className="py-3 px-3">Pior</th>
                    <th className="py-3 pl-3">Espaço</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {seriesVisiveis.map((serie) => {
                    const ultimo = serie.pontos[serie.pontos.length - 1];
                    const comp = ultimo?.comparacoes ?? 0;
                    const mov = ultimo?.movimentacoes ?? 0;
                    const esforco = calcularEsforcoOperacional(comp, mov);
                    const info = CONFIG_ALGORITMOS[serie.algoritmo];
                    const cor = CORES_ALGORITMOS[serie.algoritmo];

                    return (
                      <tr
                        key={serie.algoritmo}
                        className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 transition"
                      >
                        <td className="py-3 pr-4 font-semibold">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: cor }}
                            />
                            {info.nome}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-blue-600 dark:text-blue-400">
                          {formatarNumero(comp)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-emerald-600 dark:text-emerald-400">
                          {formatarNumero(mov)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold">
                          {formatarNumero(esforco)}
                        </td>
                        <td className="py-3 px-3 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                          {info.complexidade.melhorCaso}
                        </td>
                        <td className="py-3 px-3 font-mono text-xs text-amber-600 dark:text-amber-400">
                          {info.complexidade.medioCaso}
                        </td>
                        <td className="py-3 px-3 font-mono text-xs text-rose-600 dark:text-rose-400">
                          {info.complexidade.piorCaso}
                        </td>
                        <td className="py-3 pl-3 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                          {info.complexidade.espaco}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          </>
        )}
      </div>
    </main>
  );
}