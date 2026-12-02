"use client";

import { useMemo, useState } from "react";

import type { TheoreticalSeries } from "@/src/analysis/types";

interface Props {
  series: TheoreticalSeries[];
  escala: "linear" | "log";
}

const cores: Record<string, string> = {
  "O(1)": "#64748b",
  "O(log n)": "#06b6d4",
  "O(n)": "#22c55e",
  "O(n log n)": "#eab308",
  "O(n²)": "#f97316",
  "O(2ⁿ)": "#ef4444",
};

const WIDTH = 900;
const HEIGHT = 440;

const MARGIN = {
  top: 24,
  right: 90,
  bottom: 56,
  left: 72,
};

const CHART_W = WIDTH - MARGIN.left - MARGIN.right;
const CHART_H = HEIGHT - MARGIN.top - MARGIN.bottom;
const BASE_Y = HEIGHT - MARGIN.bottom;

const Y_TICKS = 5;
const X_TICKS = 5;

/** Formata números grandes de forma compacta (1,2 mi, 3,4 mil...) */
function formatarNumero(valor: number): string {
  if (valor >= 1e9) return `${(valor / 1e9).toFixed(1).replace(".", ",")} bi`;
  if (valor >= 1e6) return `${(valor / 1e6).toFixed(1).replace(".", ",")} mi`;
  if (valor >= 1e4) return `${(valor / 1e3).toFixed(0)} mil`;
  return Math.round(valor).toLocaleString("pt-BR");
}

export default function TheoreticalChart({ series, escala }: Props) {
  const [hoverN, setHoverN] = useState<number | null>(null);

  const geometria = useMemo(() => {
    const transformar = (ops: number) => escala === "log" ? Math.log10(ops + 1) : ops;
    const todosPontos = series.flatMap((s) => s.pontos);

    const maxX = Math.max(...todosPontos.map((p) => p.tamanhoEntrada), 1);
    const maxYBruto = Math.max(...todosPontos.map((p) => transformar(p.operacoes)), 1);
    const maxY = escala === "log" ? Math.ceil(maxYBruto) : maxYBruto * 1.05;

    const getX = (n: number) => MARGIN.left + (n / maxX) * CHART_W;
    const getY = (ops: number) => BASE_Y - (transformar(ops) / maxY) * CHART_H;

    const valorEmZero: Record<string, number> = {
      "O(1)": 1,
      "O(log n)": 0,
      "O(n)": 0,
      "O(n log n)": 0,
      "O(n²)": 0,
      "O(2ⁿ)": 1,
    };

    const curvas = series.map((s) => {
      const base = s.pontos.map((p) => ({
        n: p.tamanhoEntrada,
        ops: p.operacoes,
      }));

      const pontos =
        base[0] && base[0].n > 0
          ? [{ n: 0, ops: valorEmZero[s.complexidade] ?? 0 }, ...base]
          : base;

      const coords = pontos.map((p) => ({
        n: p.n,
        ops: p.ops,
        x: getX(p.n),
        y: getY(p.ops),
      }));

      const linha = coords
        .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
        .join(" ");

      return { id: s.complexidade, coords, linha };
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

    return { curvas, yTicks, xTicks, maxX, getX };
  }, [series, escala]);

  const { curvas, yTicks, xTicks, maxX, getX } = geometria;

  const pontoHover = useMemo(() => {
    if (hoverN === null) return null;
    return curvas.map((c) => {
      const ponto = c.coords.reduce((melhor, atual) =>
        Math.abs(atual.n - hoverN) < Math.abs(melhor.n - hoverN) ? atual : melhor
      );
      return { id: c.id, ...ponto };
    });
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
  const tooltipLargura = 150;
  const tooltipAltura = 30 + (pontoHover?.length ?? 0) * 18;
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
        aria-label="Gráfico das curvas teóricas de complexidade"
      >
        <defs>
          {curvas.map((c) => (
            <linearGradient
              key={c.id}
              id={`grad-${gradId(c.id)}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={cores[c.id]} stopOpacity="0.18" />
              <stop offset="100%" stopColor={cores[c.id]} stopOpacity="0" />
            </linearGradient>
          ))}

          <clipPath id="area-grafico">
            <rect x={MARGIN.left} y={MARGIN.top} width={CHART_W} height={CHART_H + 2} />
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

        <g clipPath="url(#area-grafico)">
          {curvas.map((c) => {
            const primeiro = c.coords[0];
            const ultimo = c.coords[c.coords.length - 1];
            if (!primeiro || !ultimo) return null;
            const area = `${c.linha} L${ultimo.x.toFixed(1)} ${BASE_Y} L${primeiro.x.toFixed(1)} ${BASE_Y} Z`;

            return (
              <g key={c.id}>
                <path d={area} fill={`url(#grad-${gradId(c.id)})`} />
                <path
                  d={c.linha}
                  fill="none"
                  stroke={cores[c.id]}
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
        </g>
        {hoverN === null &&
          curvas.map((c) => {
            const ultimo = c.coords[c.coords.length - 1];
            if (!ultimo) return null;
            return (
              <g key={c.id}>
                <circle
                  cx={ultimo.x}
                  cy={Math.max(ultimo.y, MARGIN.top)}
                  r="4"
                  fill={cores[c.id]}
                />
                <text
                  x={ultimo.x + 9}
                  y={Math.max(ultimo.y, MARGIN.top) + 4}
                  fontSize="11"
                  fontWeight="600"
                  fill={cores[c.id]}
                >
                  {c.id}
                </text>
              </g>
            );
          })}
        {pontoHover && xHover !== null && (
          <g pointerEvents="none">
            <line
              x1={xHover}
              y1={MARGIN.top}
              x2={xHover}
              y2={BASE_Y}
              stroke="currentColor"
              opacity="0.3"
              strokeDasharray="4 4"
            />
            {pontoHover.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={Math.max(p.y, MARGIN.top)}
                r="4.5"
                fill="white"
                stroke={cores[p.id]}
                strokeWidth="2.5"
              />
            ))}
            <g transform={`translate(${tooltipX} ${MARGIN.top + 6})`}>
              <rect
                width={tooltipLargura}
                height={tooltipAltura}
                rx="10"
                fill="#18181b"
                opacity="0.94"
              />
              <text x="12" y="20" fontSize="11" fontWeight="700" fill="#fafafa">
                n = {pontoHover[0].n.toFixed(0)}
              </text>
              {[...pontoHover]
                .sort((a, b) => b.ops - a.ops)
                .map((p, i) => (
                  <g key={p.id} transform={`translate(12 ${38 + i * 18})`}>
                    <circle r="3.5" cx="3" cy="-3" fill={cores[p.id]} />
                    <text x="14" fontSize="11" fill="#d4d4d8">
                      {p.id}
                    </text>
                    <text
                      x={tooltipLargura - 24}
                      textAnchor="end"
                      fontSize="11"
                      fontWeight="600"
                      fill="#fafafa"
                    >
                      {formatarNumero(p.ops)}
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
          onMouseMove={aoMoverMouse}
          onMouseLeave={() => setHoverN(null)}
        />
        <text
          x={MARGIN.left + CHART_W / 2}
          y={HEIGHT - 10}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="currentColor"
          opacity="0.8"
        >
          Tamanho da entrada (n)
        </text>
        <text
          transform={`translate(16 ${MARGIN.top + CHART_H / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="currentColor"
          opacity="0.8"
        >
          {escala === "log" ? "Operações f(n) — escala log" : "Operações f(n)"}
        </text>
      </svg>
    </div>
  );
}

function gradId(id: string): string {
  return id.replace(/[^a-zA-Z0-9]/g, "_");
}

function superscript(n: number): string {
  const mapa: Record<string, string> = {
    "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
    "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
  };
  return String(n).split("").map((c) => mapa[c] ?? c).join("");
}