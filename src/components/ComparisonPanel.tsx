import SortingVisualizer from "./SortingVisualizer";
import type { InfoComplexidade } from "../hooks/sortingConfig";
import ComparisonStats from "./ComparisonStats";
import type { InternalDistribution } from "../utils/comparisonMetrics";

type MetricDiffBadge = {
  isWinner: boolean;
  isTie: boolean;
  savingsPercent: number;
  excessPercent: number | null;
};

type ComparisonPanelProps = {
  nomeAlgoritmo: string;
  array: number[];
  comparando: number[];
  estaOrdenando?: boolean;
  isOverallWinner?: boolean;
  complexidade: InfoComplexidade;
  comparacoes: number;
  trocas: number;
  tempo: number;
  distribution?: InternalDistribution;
  showComparisonBadges?: boolean;
  comparacoesDiff?: MetricDiffBadge;
  trocasDiff?: MetricDiffBadge;
  tempoDiff?: MetricDiffBadge;
};

export default function ComparisonPanel({
  nomeAlgoritmo,
  array,
  comparando,
  estaOrdenando = false,
  isOverallWinner = false,
  complexidade,
  comparacoes,
  trocas,
  tempo,
  distribution,
  showComparisonBadges = false,
  comparacoesDiff,
  trocasDiff,
  tempoDiff,
}: ComparisonPanelProps) {
  return (
    <section
      className={`flex flex-col h-full rounded-2xl border bg-white dark:bg-zinc-900 shadow-xs overflow-hidden transition-colors ${
        isOverallWinner
          ? "border-emerald-400/80 dark:border-emerald-600/70"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <p className="text-xs uppercase tracking-widest text-zinc-400">
            Algoritmo
          </p>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {nomeAlgoritmo}
            </h2>
            {isOverallWinner && (
              <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-[11px] font-semibold">
                Vencedor
              </span>
            )}
          </div>
        </div>

        <div
          className={`w-3 h-3 rounded-full ${
            estaOrdenando
              ? "bg-amber-500 animate-pulse"
              : showComparisonBadges
                ? "bg-emerald-500"
                : "bg-zinc-300 dark:bg-zinc-700"
          }`}
        />
      </div>

      <div className="flex-1 p-5">
        <SortingVisualizer array={array} comparando={comparando} />
      </div>

      <div className="p-5 pt-0">
        <ComparisonStats
          comparacoes={comparacoes}
          trocas={trocas}
          tempo={tempo}
          complexidade={complexidade}
          distribution={distribution}
          showComparisonBadges={showComparisonBadges}
          comparacoesDiff={comparacoesDiff}
          trocasDiff={trocasDiff}
          tempoDiff={tempoDiff}
        />
      </div>
    </section>
  );
}
