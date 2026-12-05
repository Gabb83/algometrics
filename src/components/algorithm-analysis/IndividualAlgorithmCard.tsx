"use client";

import { useMemo, useState } from "react";

import type { BenchmarkSeries } from "@/src/analysis/types";
import { CONFIG_ALGORITMOS } from "@/src/hooks/sortingConfig";
import {
  CARD_CLASS,
  CATEGORIA_ALGORITMO,
  CORES_ALGORITMOS,
  calcularEsforcoOperacional,
  formatarNumero,
  type EscalaGrafico,
} from "./algorithmAnalysis.config";

interface Props {
  serie: BenchmarkSeries;
  escala: EscalaGrafico;
}

const WIDTH = 460;
const HEIGHT = 220;
const MARGIN = { top: 16, right: 16, bottom: 32, left: 52 };
const CHART_W = WIDTH - MARGIN.left - MARGIN.right;
const CHART_H = HEIGHT - MARGIN.top - MARGIN.bottom;
const BASE_Y = HEIGHT - MARGIN.bottom;

export default function IndividualAlgorithmCard({ serie, escala }: Props) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const info = CONFIG_ALGORITMOS[serie.algoritmo];
  const cor = CORES_ALGORITMOS[serie.algoritmo];
  const categoria = CATEGORIA_ALGORITMO[serie.algoritmo];

  const ultimoPonto = serie.pontos[serie.pontos.length - 1];
  const comparacoesFinal = ultimoPonto?.comparacoes ?? 0;
  const movimentacoesFinal = ultimoPonto?.movimentacoes ?? 0;
  const esforcoFinal = calcularEsforcoOperacional(
    comparacoesFinal,
    movimentacoesFinal
  );

  const pctComparacoes =
    esforcoFinal > 0 ? Math.round((comparacoesFinal / esforcoFinal) * 100) : 0;
  const pctMovimentacoes = esforcoFinal > 0 ? 100 - pctComparacoes : 0;

  const geometria = useMemo(() => {
    const transformar = (valor: number) =>
      escala === "log" ? Math.log10(valor + 1) : valor;

    const pontosComEsforco = serie.pontos.map((p) => ({
      n: p.tamanhoEntrada,
      comparacoes: p.comparacoes,
      movimentacoes: p.movimentacoes,
      esforco: calcularEsforcoOperacional(p.comparacoes, p.movimentacoes),
      tempoMs: p.tempoMs,
    }));

    const comOrigem =
      pontosComEsforco[0] && pontosComEsforco[0].n > 0
        ? [
            { n: 0, comparacoes: 0, movimentacoes: 0, esforco: 0, tempoMs: 0 },
            ...pontosComEsforco,
          ]
        : pontosComEsforco;

    const maxX = Math.max(...comOrigem.map((p) => p.n), 1);
    const maxYBruto = Math.max(...comOrigem.map((p) => transformar(p.esforco)), 1);
    const maxY =
      escala === "log" ? Math.max(1, Math.ceil(maxYBruto)) : maxYBruto * 1.1;

    const getX = (n: number) => MARGIN.left + (n / maxX) * CHART_W;
    const getY = (v: number) => BASE_Y - (transformar(v) / maxY) * CHART_H;

    const coords = comOrigem.map((p) => ({
      ...p,
      x: getX(p.n),
      yEsforco: getY(p.esforco),
      yComp: getY(p.comparacoes),
      yMov: getY(p.movimentacoes),
    }));

    const buildPath = (pick: (c: (typeof coords)[number]) => number) =>
      coords
        .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${pick(c).toFixed(1)}`)
        .join(" ");

    const yTicks = [0, 0.5, 1].map((frac) => {
      const val = maxY * frac;
      const y = BASE_Y - frac * CHART_H;
      const rotulo =
        escala === "log"
          ? `10^${Math.round(val)}`
          : formatarNumero(val);
      return { y, rotulo };
    });

    const xTicks = [0, Math.round(maxX / 2), maxX].map((val) => ({
      x: getX(val),
      valor: val,
    }));

    return {
      coords,
      linhaEsforco: buildPath((c) => c.yEsforco),
      linhaComp: buildPath((c) => c.yComp),
      linhaMov: buildPath((c) => c.yMov),
      yTicks,
      xTicks,
    };
  }, [serie.pontos, escala]);

  const pontoAtivo =
    hoverIdx !== null ? geometria.coords[hoverIdx] : geometria.coords[geometria.coords.length - 1];

  return (
    <article className={`${CARD_CLASS} p-5 flex flex-col gap-4`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: cor }}
          />
          <div>
            <h4 className="font-bold text-base leading-tight">{info.nome}</h4>
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Algoritmo {categoria}
            </span>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-mono">
          {info.complexidade.medioCaso}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/60 px-2.5 py-1.5">
          <span className="text-zinc-400 block">Melhor</span>
          <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
            {info.complexidade.melhorCaso}
          </span>
        </div>
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/60 px-2.5 py-1.5">
          <span className="text-zinc-400 block">Médio</span>
          <span className="font-mono font-semibold text-amber-600 dark:text-amber-400">
            {info.complexidade.medioCaso}
          </span>
        </div>
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/60 px-2.5 py-1.5">
          <span className="text-zinc-400 block">Pior</span>
          <span className="font-mono font-semibold text-rose-600 dark:text-rose-400">
            {info.complexidade.piorCaso}
          </span>
        </div>
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/60 px-2.5 py-1.5">
          <span className="text-zinc-400 block">Espaço</span>
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 truncate block" title={info.complexidade.espaco}>
            {info.complexidade.espaco}
          </span>
        </div>
      </div>

      <div className="w-full">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full select-none"
          role="img"
          aria-label={`Gráfico individual de ${info.nome}`}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {geometria.yTicks.map((tick, i) => (
            <g key={i}>
              <line
                x1={MARGIN.left}
                y1={tick.y}
                x2={WIDTH - MARGIN.right}
                y2={tick.y}
                stroke="currentColor"
                opacity={i === 0 ? 0.3 : 0.08}
                strokeDasharray={i === 0 ? undefined : "3 4"}
              />
              <text
                x={MARGIN.left - 8}
                y={tick.y + 4}
                textAnchor="end"
                fontSize="10"
                fill="currentColor"
                opacity="0.55"
              >
                {tick.rotulo}
              </text>
            </g>
          ))}

          {geometria.xTicks.map((tick, i) => (
            <text
              key={i}
              x={tick.x}
              y={BASE_Y + 18}
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              opacity="0.55"
            >
              {tick.valor}
            </text>
          ))}

          <path
            d={geometria.linhaEsforco}
            fill="none"
            stroke={cor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={geometria.linhaComp}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.75"
            strokeDasharray="5 3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={geometria.linhaMov}
            fill="none"
            stroke="#10b981"
            strokeWidth="1.75"
            strokeDasharray="2 3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {geometria.coords.map((c, idx) => (
            <g key={c.n}>
              {c.n > 0 && (
                <circle
                  cx={c.x}
                  cy={c.yEsforco}
                  r={hoverIdx === idx ? 4.5 : 2.8}
                  fill={cor}
                />
              )}
              <rect
                x={c.x - 14}
                y={MARGIN.top}
                width={28}
                height={CHART_H}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
              />
            </g>
          ))}
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 px-1">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full" style={{ backgroundColor: cor }} />
              Esforço
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full bg-blue-500" />
              Comparações
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full bg-emerald-500" />
              Movimentações
            </span>
          </div>
          {pontoAtivo && (
            <span className="font-mono font-medium text-zinc-600 dark:text-zinc-300">
              n = {pontoAtivo.n}
            </span>
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2.5">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/50 p-2">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 block">
              Esforço
            </span>
            <span className="text-sm font-bold font-mono">
              {formatarNumero(pontoAtivo?.esforco ?? esforcoFinal)}
            </span>
          </div>
          <div className="rounded-xl bg-blue-50/70 dark:bg-blue-500/10 p-2">
            <span className="text-[10px] uppercase tracking-wider text-blue-500 block">
              Comparações
            </span>
            <span className="text-sm font-bold font-mono text-blue-600 dark:text-blue-400">
              {formatarNumero(pontoAtivo?.comparacoes ?? comparacoesFinal)}
            </span>
          </div>
          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 p-2">
            <span className="text-[10px] uppercase tracking-wider text-emerald-500 block">
              Trocas/Mov.
            </span>
            <span className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {formatarNumero(pontoAtivo?.movimentacoes ?? movimentacoesFinal)}
            </span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-zinc-500 dark:text-zinc-400 mb-1">
            <span>Comparações ({pctComparacoes}%)</span>
            <span>Movimentações ({pctMovimentacoes}%)</span>
          </div>
          <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${pctComparacoes}%` }}
            />
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${pctMovimentacoes}%` }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
