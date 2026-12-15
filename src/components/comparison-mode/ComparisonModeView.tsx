import { useMemo } from "react";
import ComparisonPanel from "@/src/components/ComparisonPanel";
import ComparisonStats from "@/src/components/ComparisonStats";
import SortingVisualizer from "@/src/components/SortingVisualizer";
import ComparisonSummary from "@/src/components/comparison-mode/ComparisonSummary";
import type { Algoritmo } from "@/src/hooks/sortingConfig";
import { useSorting } from "@/src/hooks/useSorting";
import {
  buildComparisonReport,
  type ComparisonSide,
  type MetricComparison,
} from "@/src/utils/comparisonMetrics";

interface ComparisonModeViewProps {
  left: ReturnType<typeof useSorting>;
  right: ReturnType<typeof useSorting>;
  leftAlgorithm: Algoritmo;
  rightAlgorithm: Algoritmo;
  setLeftAlgorithm: (algorithm: Algoritmo) => void;
  setRightAlgorithm: (algorithm: Algoritmo) => void;
  comparacaoFinalizada: boolean;
  resumoAberto: boolean;
  setResumoAberto: (open: boolean) => void;
  onExecutarComparacao: () => void;
}

function buildDiffBadge(metric: MetricComparison, side: ComparisonSide) {
  return {
    isWinner: metric.winner === side,
    isTie: metric.winner === "tie",
    savingsPercent: metric.savingsPercent,
    excessPercent: metric.excessPercent,
  };
}

export default function ComparisonModeView({
  left,
  right,
  leftAlgorithm,
  rightAlgorithm,
  setLeftAlgorithm,
  setRightAlgorithm,
  comparacaoFinalizada,
  resumoAberto,
  setResumoAberto,
  onExecutarComparacao,
}: ComparisonModeViewProps) {
  const estaExecutando = left.estaOrdenando || right.estaOrdenando;
  const estaPausado = left.estaPausado || right.estaPausado;

  const report = useMemo(
    () =>
      buildComparisonReport(
        {
          nome: left.nomeAlgoritmo,
          comparacoes: left.comparacoes,
          trocas: left.trocas,
          tempo: left.tempo,
          tamanhoArray: left.array.length,
        },
        {
          nome: right.nomeAlgoritmo,
          comparacoes: right.comparacoes,
          trocas: right.trocas,
          tempo: right.tempo,
          tamanhoArray: right.array.length,
        }
      ),
    [
      left.nomeAlgoritmo,
      left.comparacoes,
      left.trocas,
      left.tempo,
      left.array.length,
      right.nomeAlgoritmo,
      right.comparacoes,
      right.trocas,
      right.tempo,
      right.array.length,
    ]
  );

  const exibirResultados = comparacaoFinalizada && !estaExecutando;

  return (
    <main className="flex-1 overflow-y-auto bg-zinc-50/50 dark:bg-zinc-950/20 p-4 md:p-6 transition-colors duration-200">
      <div className="mb-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              Modo Comparação
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Compare dois algoritmos executando simultaneamente sobre o mesmo
              conjunto de dados.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 p-4">
          {/* Algoritmo A */}
          <div className="flex flex-col gap-2 w-full sm:w-auto sm:min-w-60">
            <select
              value={leftAlgorithm}
              disabled={estaExecutando || estaPausado}
              onChange={(e) => setLeftAlgorithm(e.target.value as Algoritmo)}
              className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-3 font-semibold outline-none focus:border-indigo-500 disabled:opacity-50"
            >
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="insertion">Insertion Sort</option>
              <option value="cocktail">Cocktail Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
              <option value="heap">Heap Sort</option>
              <option value="shell">Shell Sort</option>
            </select>
          </div>

          <div className="w-11 h-11 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-900 flex items-center justify-center">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              VS
            </span>
          </div>

          {/* Algoritmo B */}
          <div className="flex flex-col gap-2 w-full sm:w-auto sm:min-w-60">
            <select
              value={rightAlgorithm}
              disabled={estaExecutando || estaPausado}
              onChange={(e) => setRightAlgorithm(e.target.value as Algoritmo)}
              className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-3 font-semibold outline-none focus:border-indigo-500 disabled:opacity-50"
            >
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="insertion">Insertion Sort</option>
              <option value="cocktail">Cocktail Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
              <option value="heap">Heap Sort</option>
              <option value="shell">Shell Sort</option>
            </select>
          </div>

          <button
            onClick={onExecutarComparacao}
            disabled={estaExecutando}
            className="group flex items-center gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-7 py-3 text-white font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <svg
              className="w-5 h-5 group-hover:translate-x-0.5 transition"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6 4l10 6-10 6V4z" />
            </svg>
            {estaExecutando ? "Executando..." : "Iniciar"}
          </button>

          {exibirResultados && (
            <button
              type="button"
              onClick={() => setResumoAberto(true)}
              className="flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 transition active:scale-95 cursor-pointer"
            >
              Ver Resultado
            </button>
          )}
        </div>
      </div>

      {/* Mobile / Tablet: Métricas A -> Gráfico A -> Gráfico B -> Métricas B */}
      <div className="flex flex-col gap-3 xl:hidden">
        {[
          {
            side: "left" as const,
            data: left,
            distribution: report.leftDistribution,
            metricasPrimeiro: true,
          },
          {
            side: "right" as const,
            data: right,
            distribution: report.rightDistribution,
            metricasPrimeiro: false,
          },
        ].map(({ side, data, distribution, metricasPrimeiro }) => {
          const isWinner = exibirResultados && report.overallWinner === side;

          const grafico = (
            <div className="p-2.5">
              <SortingVisualizer
                array={data.array}
                comparando={data.comparando}
                alturaClass="h-44 sm:h-56"
              />
            </div>
          );

          const metricas = (
            <div className="p-3">
              <ComparisonStats
                comparacoes={data.comparacoes}
                trocas={data.trocas}
                tempo={data.tempo}
                complexidade={data.complexidade}
                distribution={distribution}
                showComparisonBadges={exibirResultados}
                comparacoesDiff={buildDiffBadge(report.comparacoes, side)}
                trocasDiff={buildDiffBadge(report.trocas, side)}
                tempoDiff={buildDiffBadge(report.tempo, side)}
              />
            </div>
          );

          return (
            <section
              key={`mobile-panel-${side}`}
              className={`rounded-2xl border bg-white dark:bg-zinc-900 shadow-xs overflow-hidden transition-colors ${
                isWinner
                  ? "border-emerald-400/80 dark:border-emerald-600/70"
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 min-w-0">
                  <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 truncate">
                    {data.nomeAlgoritmo}
                  </h3>
                  {isWinner && (
                    <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-semibold">
                      Vencedor
                    </span>
                  )}
                </div>
                <div
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    data.estaOrdenando
                      ? "bg-amber-500 animate-pulse"
                      : exibirResultados
                        ? "bg-emerald-500"
                        : "bg-zinc-300 dark:bg-zinc-700"
                  }`}
                />
              </div>

              {metricasPrimeiro ? (
                <>
                  {metricas}
                  {grafico}
                </>
              ) : (
                <>
                  {grafico}
                  {metricas}
                </>
              )}
            </section>
          );
        })}
      </div>

      {/* Desktop: painéis completos lado a lado (inalterado) */}
      <div className="hidden xl:grid xl:grid-cols-2 gap-6">
        <ComparisonPanel
          nomeAlgoritmo={left.nomeAlgoritmo}
          array={left.array}
          comparando={left.comparando}
          estaOrdenando={left.estaOrdenando}
          isOverallWinner={exibirResultados && report.overallWinner === "left"}
          complexidade={left.complexidade}
          comparacoes={left.comparacoes}
          trocas={left.trocas}
          tempo={left.tempo}
          distribution={report.leftDistribution}
          showComparisonBadges={exibirResultados}
          comparacoesDiff={buildDiffBadge(report.comparacoes, "left")}
          trocasDiff={buildDiffBadge(report.trocas, "left")}
          tempoDiff={buildDiffBadge(report.tempo, "left")}
        />

        <ComparisonPanel
          nomeAlgoritmo={right.nomeAlgoritmo}
          array={right.array}
          comparando={right.comparando}
          estaOrdenando={right.estaOrdenando}
          isOverallWinner={exibirResultados && report.overallWinner === "right"}
          complexidade={right.complexidade}
          comparacoes={right.comparacoes}
          trocas={right.trocas}
          tempo={right.tempo}
          distribution={report.rightDistribution}
          showComparisonBadges={exibirResultados}
          comparacoesDiff={buildDiffBadge(report.comparacoes, "right")}
          trocasDiff={buildDiffBadge(report.trocas, "right")}
          tempoDiff={buildDiffBadge(report.tempo, "right")}
        />
      </div>

      <ComparisonSummary
        isOpen={resumoAberto}
        onClose={() => setResumoAberto(false)}
        leftName={left.nomeAlgoritmo}
        rightName={right.nomeAlgoritmo}
        report={report}
      />
    </main>
  );
}
