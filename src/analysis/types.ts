import type { Algoritmo } from "../hooks/sortingConfig";

export interface BenchmarkResult {
  algoritmo: Algoritmo;
  nome: string;
  tamanhoEntrada: number;
  comparacoes: number;
  movimentacoes: number;
  tempoMs: number;
}

export interface BenchmarkPoint {
  tamanhoEntrada: number;
  comparacoes: number;
  movimentacoes: number;
  tempoMs: number;
}

export interface BenchmarkSeries {
  algoritmo: Algoritmo;
  nome: string;
  pontos: BenchmarkPoint[];
}

export type ClasseComplexidade =
  | "O(1)"
  | "O(log n)"
  | "O(n)"
  | "O(n log n)"
  | "O(n²)"
  | "O(2ⁿ)";

export interface TheoreticalPoint {
  tamanhoEntrada: number;
  operacoes: number;
}

export interface TheoreticalSeries {
  complexidade: ClasseComplexidade;
  pontos: TheoreticalPoint[];
}