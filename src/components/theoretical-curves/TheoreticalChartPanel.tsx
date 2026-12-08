import type { TheoreticalSeries } from "@/src/analysis/types";
import type { EscalaGrafico } from "./theoreticalCurves.config";
import { CARD_CLASS, COMPLEXIDADES } from "./theoreticalCurves.config";
import TheoreticalChart from "./TheoreticalChart";

interface Props {
  series: TheoreticalSeries[];
  escala: EscalaGrafico;
}

export default function TheoreticalChartPanel({
  series, escala,
}: Props) {
  return (
    <div className={`${CARD_CLASS} p-6 lg:col-span-2`}>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-6">
        <div>
          <h3 className="font-bold text-lg">Curvas de crescimento</h3>
          <p className="text-xs text-zinc-500 mt-1">Comparação teórica das funções de complexidade</p>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 w-fit">
          {series.length} de {COMPLEXIDADES.length} curvas
        </span>
      </div>

      {series.length > 0 ? (
        <TheoreticalChart
          series={series}
          escala={escala}
        />
      ) : (
        <div className="h-80 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 text-sm text-zinc-400">
          <span className="text-2xl">📈</span>

          Selecione pelo menos uma curva para visualizar o gráfico.
        </div>
      )}

      <section className="mt-6 p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-900/40 flex gap-4">
        <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-bold">
          i
        </span>
        <div>
          <h3 className="font-bold text-sm mb-1">Sobre a análise assintótica</h3>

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
  );
}