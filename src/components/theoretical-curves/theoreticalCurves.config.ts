import type { ClasseComplexidade } from "@/src/analysis/types";

export interface ComplexityOption {
  id: ClasseComplexidade;
  nome: string;
  descricao: string;
  cor: string;
}

export const COMPLEXIDADES: ComplexityOption[] = [
  {
    id: "O(1)",
    nome: "Constante",
    descricao: "Não depende do tamanho da entrada.",
    cor: "#64748b",
  },
  {
    id: "O(log n)",
    nome: "Logarítmica",
    descricao: "Crescimento muito lento.",
    cor: "#06b6d4",
  },
  {
    id: "O(n)",
    nome: "Linear",
    descricao: "Cresce proporcionalmente à entrada.",
    cor: "#22c55e",
  },
  {
    id: "O(n log n)",
    nome: "Linearítmica",
    descricao: "Crescimento entre linear e quadrático.",
    cor: "#eab308",
  },
  {
    id: "O(n²)",
    nome: "Quadrática",
    descricao: "Crescimento proporcional ao quadrado de n.",
    cor: "#f97316",
  },
  {
    id: "O(2ⁿ)",
    nome: "Exponencial",
    descricao: "Crescimento extremamente acelerado.",
    cor: "#ef4444",
  },
];

export const CARD_CLASS = "rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm";

export const ESCALAS = [
  { id: "linear", nome: "Linear" },
  { id: "log", nome: "Logarítmica" },
] as const;

export type EscalaGrafico = (typeof ESCALAS)[number]["id"];