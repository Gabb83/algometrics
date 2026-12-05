"use client";

import { useMemo, useState } from "react";

import type { BenchmarkSeries } from "@/src/analysis/types";
import {
  CORES_ALGORITMOS,
  calcularEsforcoOperacional,
  formatarNumero,
  type EscalaGrafico,
} from "./algorithmAnalysis.config";

interface Props {
  series: BenchmarkSeries[];
  escala: EscalaGrafico;
}

const WIDTH = 900;
const HEIGHT = 440;

const MARGIN = {
  top: 24,
  right: 112,
  bottom: 58,
  left: 76,
};

const CHART_W = WIDTH - MARGIN.left - MARGIN.right;
const CHART_H = HEIGHT - MARGIN.top - MARGIN.bottom;
const BASE_Y = HEIGHT - MARGIN.bottom;

const Y_TICKS = 5;
const X_TICKS = 5;

function superscript(n: number): string {
  const map: Record<string, string> = {
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
  };
  return String(n)
    .split("")
    .map((c) => map[c] ?? c)
    .join("");
}

export default function ComparativeEffortChart({ series, escala }: Props) {
  const [hoverN, setHoverN] = useState<number | null>(null);

  const geometria = useMemo(() => {
    const transformar = (valor: number) =>
      escala === "log" ? Math.log10(valor + 1) : valor;

    const todosPontos = series.flatMap((s) => s.pontos);
    const maxX = Math.max(...todosPontos.map((p) => p.tamanhoEntrada), 1);
    const maxYBruto = Math.max(
      ...todosPontos.map((p) =>
        transformar(calcularEsforcoOperacional(p.comparacoes, p.movimentacoes))
      ),
      1
    );
    const maxY = escala === "log" ? Math.max(1, Math.ceil(maxYBruto)) : maxYBruto * 1.08;

    const getX = (n: number) => MARGIN.left + (n / maxX) * CHART_W;
    const getY = (esforco: number) =>
      BASE_Y - (transformar(esforco) / maxY) * CHART_H;

    const curvas = series.map((s) => {
      const pontos = s.pontos.map((p) => {
        const esforco = calcularEsforcoOperacional(
          p.comparacoes,
          p.movimentacoes
        );
        return {
          n: p.tamanhoEntrada,
          esforco,
          comparacoes: p.comparacoes,
          movimentacoes: p.movimentacoes,
        };
      });

      const comOrigem =
        pontos[0] && pontos[0].n > 0
          ? [{ n: 0, esforco: 0, comparacoes: 0, movimentacoes: 0 }, ...pontos]
          : pontos;

      const coords = comOrigem.map((p) => ({
        ...p,
        x: getX(p.n),
        y: getY(p.esforco),
      }));

      const linha = coords
        .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
        .join(" ");

      return {
        id: s.algoritmo,
        nome: s.nome,
        cor: CORES_ALGORITMOS[s.algoritmo],
        coords,
        linha,
      };
    });

    const yTicks = Array.from({ length: Y_TICKS }, (_, i) => {
      const valorTransformado = (maxY * i) / (Y_TICKS - 1);
      const y = BASE_Y - (valorTransformado / maxY) * CHART_H;
      const rotulo =
        escala === "log"
          ? `10${superscript(Math.round(valorTransformado))}`
          : formatarNumero(valorTransformado);
      return { y, rotulo };
    });

    const passo = Math.max(1, Math.ceil(maxX / (X_TICKS - 1)));
    const xTicks: { x: number; valor: number }[] = [];
    for (let v = 0; v <= maxX; v += passo) {
      xTicks.push({ x: getX(v), valor: v });
    }
    if (xTicks[xTicks.length - 1]?.valor !== maxX) {
      xTicks.push({ x: getX(maxX), valor: maxX });
    }

    return { curvas, yTicks, xTicks, maxX };
  }, [series, escala]);

  const { curvas, yTicks, xTicks, maxX } = geometria;

  const pontoHover = useMemo(() => {
    if (hoverN === null) return null;
    return curvas
      .map((c) => {
        if (c.coords.length === 0) return null;
        const ponto = c.coords.reduce((melhor, atual) =>
          Math.abs(atual.n - hoverN) < Math.abs(melhor.n - hoverN) ? atual : melhor
        );
        return { id: c.id, nome: c.nome, cor: c.cor, ...ponto };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => b.esforco - a.esforco);
  }, [hoverN, curvas]);

  function aoMoverMouse(e: React.MouseEvent<SVGRectElement>) {
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((e.clientX - rect.left) / rect.width) * WIDTH;
    const n = ((xSvg - MARGIN.left) / CHART_W) * maxX;
    setHoverN(Math.min(Math.max(n, 0), maxX));
  }

  const xHover = pontoHover?.[0] ? pontoHover[0].x : null;
  const tooltipLargura = 205;
  const tooltipAltura = 34 + (pontoHover?.length ?? 0) * 19;
  const tooltipX =
    xHover !== null && xHover + tooltipLargura + 16 > WIDTH - MARGIN.right
      ? xHover - tooltipLargura - 12
      : (xHover ?? 0) + 12;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full min-w-162.5 select-none"
        role="img"
        aria-label="Gráfico comparativo de esforço operacional dos algoritmos"
      >
        <defs>
          {curvas.map((c) => (
            <linearGradient
              key={c.id}
              id={`algo-grad-${c.id}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={c.cor} stopOpacity="0.16" />
              <stop offset="100%" stopColor={c.cor} stopOpacity="0" />
            </linearGradient>
          ))}

          <clipPath id="area-grafico-experimental">
            <rect
              x={MARGIN.left}
              y={MARGIN.top}
              width={CHART_W}
              height={CHART_H + 2}
            />
          </clipPath>
        </defs>

        {yTicks.map((tick, i) => (
          <g key={i}>
            <line
              x1={MARGIN.left}
              y1={tick.y}
              x2={WIDTH - MARGIN.right}
              y2={tick.y}
              stroke="currentColor"
              opacity={i === 0 ? 0.35 : 0.08}
              strokeDasharray={i === 0 ? undefined : "3 5"}
            />
            <text
              x={MARGIN.left - 12}
              y={tick.y + 4}
              textAnchor="end"
              fontSize="11"
              fill="currentColor"
              opacity="0.6"
            >
              {tick.rotulo}
            </text>
          </g>
        ))}

        {xTicks.map((tick, i) => (
          <g key={i}>
            <line
              x1={tick.x}
              y1={MARGIN.top}
              x2={tick.x}
              y2={BASE_Y}
              stroke="currentColor"
              opacity={i === 0 ? 0.35 : 0.05}
              strokeDasharray={i === 0 ? undefined : "3 5"}
            />
            <text
              x={tick.x}
              y={BASE_Y + 22}
              textAnchor="middle"
              fontSize="11"
              fill="currentColor"
              opacity="0.6"
            >
              {tick.valor}
            </text>
          </g>
        ))}

        <text
          x={MARGIN.left + CHART_W / 2}
          y={HEIGHT - 10}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="currentColor"
          opacity="0.55"
        >
          Tamanho da entrada (n)
        </text>

        <text
          x={18}
          y={MARGIN.top + CHART_H / 2}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="currentColor"
          opacity="0.55"
          transform={`rotate(-90 18 ${MARGIN.top + CHART_H / 2})`}
        >
          Esforço operacional (comparações + trocas)
        </text>

        <g clipPath="url(#area-grafico-experimental)">
          {curvas.map((c) => {
            const primeiro = c.coords[0];
            const ultimo = c.coords[c.coords.length - 1];
            if (!primeiro || !ultimo) return null;
            const area = `${c.linha} L${ultimo.x.toFixed(1)} ${BASE_Y} L${primeiro.x.toFixed(1)} ${BASE_Y} Z`;

            return (
              <g key={c.id}>
                <path d={area} fill={`url(#algo-grad-${c.id})`} />
                <path
                  d={c.linha}
                  fill="none"
                  stroke={c.cor}
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
        </g>

        {curvas.map((c) => {
          const ultimo = c.coords[c.coords.length - 1];
          if (!ultimo) return null;
          return (
            <g key={c.id}>
              {c.coords.slice(1).map((pt) => (
                <circle
                  key={`${c.id}-${pt.n}`}
                  cx={pt.x}
                  cy={Math.max(pt.y, MARGIN.top)}
                  r="3"
                  fill={c.cor}
                  opacity={hoverN === null ? 0.85 : 0.35}
                />
              ))}
              {hoverN === null && (
                <text
                  x={ultimo.x + 8}
                  y={Math.max(ultimo.y + 4, MARGIN.top + 10)}
                  fontSize="11"
                  fontWeight="600"
                  fill={c.cor}
                >
                  {c.nome.replace(" Sort", "")}
                </text>
              )}
            </g>
          );
        })}

        {xHover !== null && pontoHover && pontoHover.length > 0 && (
          <g>
            <line
              x1={xHover}
              y1={MARGIN.top}
              x2={xHover}
              y2={BASE_Y}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
              strokeDasharray="4 4"
            />

            {pontoHover.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={Math.max(p.y, MARGIN.top)}
                r="4.5"
                fill={p.cor}
                stroke="white"
                strokeWidth="1.5"
              />
            ))}

            <g transform={`translate(${tooltipX}, ${MARGIN.top + 8})`}>
              <rect
                width={tooltipLargura}
                height={tooltipAltura}
                rx="10"
                fill="#18181b"
                fillOpacity="0.94"
                stroke="#3f3f46"
              />
              <text
                x="12"
                y="20"
                fontSize="11"
                fontWeight="700"
                fill="#f4f4f5"
              >
                n = {pontoHover[0].n} (esforço total)
              </text>
              {pontoHover.map((p, idx) => (
                <g key={p.id} transform={`translate(12, ${38 + idx * 19})`}>
                  <circle cx="4" cy="-3.5" r="3.5" fill={p.cor} />
                  <text x="14" y="0" fontSize="11" fill="#e4e4e7">
                    {p.nome.replace(" Sort", "")}
                  </text>
                  <text
                    x={tooltipLargura - 24}
                    y="0"
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="600"
                    fill="#ffffff"
                  >
                    {formatarNumero(p.esforco)}
                  </text>
                </g>
              ))}
            </g>
          </g>
        )}

        <rect
          x={MARGIN.left}
          y={MARGIN.top}
          width={CHART_W}
          height={CHART_H}
          fill="transparent"
          className="cursor-crosshair"
          onMouseMove={aoMoverMouse}
          onMouseLeave={() => setHoverN(null)}
        />
      </svg>
    </div>
  );
}
