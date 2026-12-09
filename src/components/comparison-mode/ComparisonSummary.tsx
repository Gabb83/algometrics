"use client";

import { memo } from "react";
import type {
  ComparisonReport,
  MetricComparison,
} from "@/src/utils/comparisonMetrics";

interface ComparisonSummaryProps {
  isOpen: boolean;
  onClose: () => void;
  leftName: string;
  rightName: string;
  report: ComparisonReport;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("pt-BR").format(value);

const formatTime = (seconds: number) =>
  `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(seconds)}s`;

interface MetricCardProps {
  title: string;
  leftName: string;
  rightName: string;
  metric: MetricComparison;
  formatValue: (value: number) => string;
  winnerLabel?: string;
  unitHint?: string;
  highlight?: boolean;
}

const MetricDuelCard = memo(function MetricDuelCard({
  title,
  leftName,
  rightName,
  metric,
  formatValue,
  winnerLabel = "Menor",
  unitHint,
  highlight = false,
}: MetricCardProps) {
  const winnerName =
    metric.winner === "left"
      ? leftName
      : metric.winner === "right"
        ? rightName
        : null;

  return (
    <div
      className={`rounded-xl border p-3.5 flex flex-col gap-2.5 ${
        highlight
          ? "border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/40 dark:bg-indigo-950/20"
          : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {title}
          </h4>
          {unitHint && (
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
              {unitHint}
            </p>
          )}
        </div>

        {winnerName ? (
          <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-[11px] font-semibold shrink-0">
            {winnerName}: {winnerLabel}
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2.5 py-0.5 text-[11px] font-semibold shrink-0">
            Empate
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div
          className={`rounded-lg px-2.5 py-1.5 border ${
            metric.winner === "left"
              ? "border-emerald-300/70 dark:border-emerald-700/60 bg-emerald-50/60 dark:bg-emerald-950/30"
              : "border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900"
          }`}
        >
          <span className="block truncate text-zinc-500 dark:text-zinc-400">
            {leftName}
          </span>
          <p className="font-mono font-bold text-sm text-zinc-900 dark:text-zinc-100 mt-0.5">
            {formatValue(metric.leftValue)}
          </p>
        </div>

        <div
          className={`rounded-lg px-2.5 py-1.5 border ${
            metric.winner === "right"
              ? "border-emerald-300/70 dark:border-emerald-700/60 bg-emerald-50/60 dark:bg-emerald-950/30"
              : "border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900"
          }`}
        >
          <span className="block truncate text-zinc-500 dark:text-zinc-400">
            {rightName}
          </span>
          <p className="font-mono font-bold text-sm text-zinc-900 dark:text-zinc-100 mt-0.5">
            {formatValue(metric.rightValue)}
          </p>
        </div>
      </div>

      <div className="w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex">
        <div
          className="h-full bg-indigo-500 transition-all duration-500"
          style={{ width: `${metric.leftSharePercent}%` }}
        />
        <div
          className="h-full bg-purple-500 transition-all duration-500"
          style={{ width: `${metric.rightSharePercent}%` }}
        />
      </div>
    </div>
  );
});

export default function ComparisonSummary({
  isOpen,
  onClose,
  leftName,
  rightName,
  report,
}: ComparisonSummaryProps) {
  if (!isOpen) return null;

  const winnerName =
    report.overallWinner === "left"
      ? leftName
      : report.overallWinner === "right"
        ? rightName
        : null;

  const fasterName =
    report.tempo.winner === "left"
      ? leftName
      : report.tempo.winner === "right"
        ? rightName
        : null;

  const slowerName =
    report.tempo.winner === "left"
      ? rightName
      : report.tempo.winner === "right"
        ? leftName
        : null;

  const fasterTime = Math.min(report.tempo.leftValue, report.tempo.rightValue);
  const slowerTime = Math.max(report.tempo.leftValue, report.tempo.rightValue);
  const timeDiff = Math.max(0, slowerTime - fasterTime);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Resultado da comparação"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
        {/* Header estilo WelcomeTutorial */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400">
              <svg
                className="w-4 h-4"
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
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Resultado da Comparação
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar resultado"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Corpo */}
        <div className="p-6 overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                {fasterName
                  ? `${fasterName} foi mais rápido!`
                  : winnerName
                    ? `${winnerName} venceu o duelo!`
                    : "Empate técnico entre os algoritmos"}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                {fasterName && slowerName ? (
                  <>
                    <strong>{fasterName}</strong> terminou em{" "}
                    <strong>{formatTime(fasterTime)}</strong>, sendo{" "}
                    <strong>{formatTime(timeDiff)}</strong> mais rápido que{" "}
                    <strong>{slowerName}</strong> ({formatTime(slowerTime)}).
                  </>
                ) : (
                  <>
                    Os dois algoritmos terminaram no mesmo tempo (
                    <strong>{formatTime(fasterTime)}</strong>).
                  </>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center shrink-0 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/70 px-3.5 py-2">
              <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {leftName}
              </span>
              <span className="font-mono font-bold text-base text-zinc-900 dark:text-white">
                {report.leftScore} × {report.rightScore}
              </span>
              <span className="text-xs font-medium text-purple-600 dark:text-purple-400">
                {rightName}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <MetricDuelCard
              title="Tempo de Execução"
              leftName={leftName}
              rightName={rightName}
              metric={report.tempo}
              formatValue={formatTime}
              winnerLabel="Mais rápido"
              highlight
            />
            <MetricDuelCard
              title="Esforço Total"
              unitHint="Comparações + trocas"
              leftName={leftName}
              rightName={rightName}
              metric={report.esforcoTotal}
              formatValue={formatNumber}
            />
            <MetricDuelCard
              title="Comparações"
              leftName={leftName}
              rightName={rightName}
              metric={report.comparacoes}
              formatValue={formatNumber}
            />
            <MetricDuelCard
              title="Trocas"
              leftName={leftName}
              rightName={rightName}
              metric={report.trocas}
              formatValue={formatNumber}
            />
          </div>
        </div>

        {/* Footer estilo WelcomeTutorial */}
        <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition active:scale-95 cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
