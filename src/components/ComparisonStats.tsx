import { memo, useMemo } from "react";
import type { InfoComplexidade } from "@/src/hooks/sortingConfig";
import type { InternalDistribution } from "@/src/utils/comparisonMetrics";

type MetricDiffBadge = {
  isWinner: boolean;
  isTie: boolean;
  savingsPercent: number;
  excessPercent: number | null;
};

type ComparisonStatsProps = {
  comparacoes: number;
  trocas: number;
  tempo: number;
  complexidade: InfoComplexidade;
  distribution?: InternalDistribution;
  showComparisonBadges?: boolean;
  comparacoesDiff?: MetricDiffBadge;
  trocasDiff?: MetricDiffBadge;
  tempoDiff?: MetricDiffBadge;
};

type ItemProps = {
  label: string;
  value: string | number;
  color?: string;
  badge?: MetricDiffBadge;
  winnerText?: string;
};

const StatBadge = ({
  badge,
  winnerText = "Menor",
}: {
  badge: MetricDiffBadge;
  winnerText?: string;
}) => {
  if (badge.isTie) {
    return (
      <span className="ml-2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 text-[10px] font-semibold">
        Empate
      </span>
    );
  }

  if (badge.isWinner) {
    return (
      <span className="ml-2 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-semibold">
        {winnerText}
      </span>
    );
  }

  return null;
};

const StatItem = memo(
  ({
    label,
    value,
    color = "text-zinc-900 dark:text-zinc-100",
    badge,
    winnerText,
  }: ItemProps) => {
    return (
      <div className="flex items-center justify-between py-2 border-b border-zinc-200/70 dark:border-zinc-800/70 last:border-b-0">
        <dt className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {label}
        </dt>
        <dd className={`m-0 flex items-center font-mono font-semibold ${color}`}>
          <span>{value}</span>
          {badge && <StatBadge badge={badge} winnerText={winnerText} />}
        </dd>
      </div>
    );
  }
);

StatItem.displayName = "StatItem";
const formatNumber = (num: number) => new Intl.NumberFormat("pt-BR").format(num);
const formatTime = (seconds: number) =>
  `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(seconds)}s`;

export default function ComparisonStats({
  comparacoes,
  trocas,
  tempo,
  complexidade,
  showComparisonBadges = false,
  comparacoesDiff,
  trocasDiff,
  tempoDiff,
}: ComparisonStatsProps) {
  const stats = useMemo(
    () => [
      {
        label: "Tempo",
        value: formatTime(tempo),
        color: "text-indigo-600 dark:text-indigo-400",
        badge: showComparisonBadges ? tempoDiff : undefined,
        winnerText: "Mais rápido",
      },
      {
        label: "Comparações",
        value: formatNumber(comparacoes),
        color: "text-amber-600 dark:text-amber-400",
        badge: showComparisonBadges ? comparacoesDiff : undefined,
        winnerText: "Menor",
      },
      {
        label: "Trocas",
        value: formatNumber(trocas),
        color: "text-purple-600 dark:text-purple-400",
        badge: showComparisonBadges ? trocasDiff : undefined,
        winnerText: "Menor",
      },
      {
        label: "Melhor Caso",
        value: complexidade.melhorCaso,
        color: "text-emerald-600 dark:text-emerald-400",
      },
      {
        label: "Pior Caso",
        value: complexidade.piorCaso,
        color: "text-rose-600 dark:text-rose-400",
      },
      {
        label: "Espaço",
        value: complexidade.espaco,
        color: "text-sky-600 dark:text-sky-400",
      },
    ],
    [
      comparacoes,
      trocas,
      tempo,
      complexidade,
      showComparisonBadges,
      comparacoesDiff,
      trocasDiff,
      tempoDiff,
    ]
  );

  return (
    <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4">
      <h3 className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-200">
        Métricas
      </h3>

      <dl className="space-y-1 m-0">
        {stats.map((stat) => (
          <StatItem
            key={stat.label}
            label={stat.label}
            value={stat.value}
            color={stat.color}
            badge={stat.badge}
            winnerText={stat.winnerText}
          />
        ))}
      </dl>
    </section>
  );
}
