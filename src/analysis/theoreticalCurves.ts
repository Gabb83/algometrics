import type { ClasseComplexidade, TheoreticalSeries } from "./types";

const funcoes: Record<ClasseComplexidade, (n: number) => number> = {
  "O(1)": () => 1,
  "O(log n)": (n) => Math.log2(n),
  "O(n)": (n) => n,
  "O(n log n)": (n) => n * Math.log2(n),
  "O(n²)": (n) => n ** 2,
  "O(2ⁿ)": (n) => 2 ** n,
};

const classes: ClasseComplexidade[] = [
  "O(1)",
  "O(log n)",
  "O(n)",
  "O(n log n)",
  "O(n²)",
  "O(2ⁿ)",
];

export function gerarCurvasTeoricas(
  tamanhoMaximo: number, quantidadePontos = 50
): TheoreticalSeries[] {
  if (tamanhoMaximo <= 0) {
    throw new Error("O tamanho máximo deve ser positivo.");
  }

  if (quantidadePontos < 2) {
    throw new Error("Informe pelo menos dois pontos.");
  }

  const tamanhos = Array.from(
    { length: quantidadePontos },
    (_, i) =>
      Math.max(
        1,
        Math.round(
          (tamanhoMaximo * (i + 1)) / quantidadePontos
        )
      )
  );

  return classes.map((complexidade) => ({
    complexidade,
    pontos: tamanhos.map((tamanhoEntrada) => ({
      tamanhoEntrada,
      operacoes: funcoes[complexidade](tamanhoEntrada),
    })),
  }));
}