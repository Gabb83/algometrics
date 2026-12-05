import { CONFIG_ALGORITMOS, type Algoritmo } from "@/src/hooks/sortingConfig";

export const CARD_CLASS =
  "rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm";

export const CORES_ALGORITMOS: Record<Algoritmo, string> = {
  bubble: "#ef4444",
  selection: "#f97316",
  insertion: "#eab308",
  cocktail: "#ec4899",
  merge: "#22c55e",
  quick: "#06b6d4",
  heap: "#6366f1",
  shell: "#a855f7",
};

export const CATEGORIA_ALGORITMO: Record<Algoritmo, "Simples" | "Avançado"> = {
  bubble: "Simples",
  selection: "Simples",
  insertion: "Simples",
  cocktail: "Simples",
  merge: "Avançado",
  quick: "Avançado",
  heap: "Avançado",
  shell: "Avançado",
};

export const TODOS_ALGORITMOS = Object.keys(CONFIG_ALGORITMOS) as Algoritmo[];

export const ESCALAS = [
  { id: "linear", nome: "Linear" },
  { id: "log", nome: "Logarítmica" },
] as const;

export type EscalaGrafico = (typeof ESCALAS)[number]["id"];

export const CENARIOS_ENTRADA = [
  { id: "aleatorio", nome: "Aleatório" },
  { id: "ordenado", nome: "Ordenado" },
  { id: "reverso", nome: "Reverso" },
] as const;

export type CenarioEntrada = (typeof CENARIOS_ENTRADA)[number]["id"];

export function gerarEntradaExperimental(
  tamanho: number,
  cenario: CenarioEntrada
): number[] {
  if (cenario === "ordenado") {
    return Array.from({ length: tamanho }, (_, i) => i + 1);
  }

  if (cenario === "reverso") {
    return Array.from({ length: tamanho }, (_, i) => tamanho - i);
  }

  return Array.from({ length: tamanho }, () =>
    Math.floor(Math.random() * 1000) + 1
  );
}

export function calcularEsforcoOperacional(
  comparacoes: number,
  movimentacoes: number
): number {
  return comparacoes + movimentacoes;
}

export function formatarNumero(valor: number): string {
  if (valor >= 1e9) return `${(valor / 1e9).toFixed(1).replace(".", ",")} bi`;
  if (valor >= 1e6) return `${(valor / 1e6).toFixed(1).replace(".", ",")} mi`;
  if (valor >= 1e4) return `${(valor / 1e3).toFixed(0)} mil`;
  return Math.round(valor).toLocaleString("pt-BR");
}
