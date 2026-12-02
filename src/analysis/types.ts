import type { Algoritmo } from "../hooks/sortingConfig";

export interface BenchmarkResult {
  algoritmo: Algoritmo;
  tamanhoEntrada: number;
  comparacoes: number;
  trocas: number;
}

export interface BenchmarkMetrics {
  comparacoes: number;
  trocas: number;
}

export interface BenchmarkPoint {
  tamanhoEntrada: number;
  comparacoes: number;
  trocas: number;
}

export interface BenchmarkSeries {
  algoritmo: Algoritmo;
  nome: string;
  pontos: BenchmarkPoint[];
}