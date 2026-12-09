export type ComparisonSide = "left" | "right";
export type MetricWinner = ComparisonSide | "tie";

export interface AlgorithmRunMetrics {
  nome: string;
  comparacoes: number;
  trocas: number;
  tempo: number;
  tamanhoArray: number;
}

export interface MetricComparison {
  leftValue: number;
  rightValue: number;
  winner: MetricWinner;
  savingsPercent: number;
  excessPercent: number | null;
  ratio: number | null;
  leftSharePercent: number;
  rightSharePercent: number;
}

export interface InternalDistribution {
  totalOperacoes: number;
  comparacoesPercent: number;
  trocasPercent: number;
  operacoesPorElemento: number;
}

export interface ComparisonReport {
  comparacoes: MetricComparison;
  trocas: MetricComparison;
  esforcoTotal: MetricComparison;
  tempo: MetricComparison;
  leftDistribution: InternalDistribution;
  rightDistribution: InternalDistribution;
  leftScore: number;
  rightScore: number;
  overallWinner: MetricWinner;
}

export function compareMetric(leftValue: number, rightValue: number): MetricComparison {
  const safeLeft = Math.max(0, leftValue);
  const safeRight = Math.max(0, rightValue);
  const total = safeLeft + safeRight;

  if (total === 0) {
    return {
      leftValue: safeLeft,
      rightValue: safeRight,
      winner: "tie",
      savingsPercent: 0,
      excessPercent: 0,
      ratio: null,
      leftSharePercent: 50,
      rightSharePercent: 50,
    };
  }

  if (safeLeft === safeRight) {
    return {
      leftValue: safeLeft,
      rightValue: safeRight,
      winner: "tie",
      savingsPercent: 0,
      excessPercent: 0,
      ratio: 1,
      leftSharePercent: 50,
      rightSharePercent: 50,
    };
  }

  const winner: ComparisonSide = safeLeft < safeRight ? "left" : "right";
  const minVal = Math.min(safeLeft, safeRight);
  const maxVal = Math.max(safeLeft, safeRight);

  return {
    leftValue: safeLeft,
    rightValue: safeRight,
    winner,
    savingsPercent: ((maxVal - minVal) / maxVal) * 100,
    excessPercent: minVal > 0 ? ((maxVal - minVal) / minVal) * 100 : null,
    ratio: minVal > 0 ? maxVal / minVal : null,
    leftSharePercent: (safeLeft / total) * 100,
    rightSharePercent: (safeRight / total) * 100,
  };
}

export function calculateInternalDistribution(
  comparacoes: number,
  trocas: number,
  tamanhoArray: number
): InternalDistribution {
  const totalOperacoes = comparacoes + trocas;
  return {
    totalOperacoes,
    comparacoesPercent: totalOperacoes > 0 ? (comparacoes / totalOperacoes) * 100 : 0,
    trocasPercent: totalOperacoes > 0 ? (trocas / totalOperacoes) * 100 : 0,
    operacoesPorElemento: tamanhoArray > 0 ? totalOperacoes / tamanhoArray : 0,
  };
}

export function buildComparisonReport(
  left: AlgorithmRunMetrics,
  right: AlgorithmRunMetrics
): ComparisonReport {
  const comparacoes = compareMetric(left.comparacoes, right.comparacoes);
  const trocas = compareMetric(left.trocas, right.trocas);
  const esforcoTotal = compareMetric(
    left.comparacoes + left.trocas,
    right.comparacoes + right.trocas
  );
  const tempo = compareMetric(left.tempo, right.tempo);

  const criterios = [comparacoes.winner, trocas.winner, tempo.winner];
  const leftScore = criterios.filter((w) => w === "left").length;
  const rightScore = criterios.filter((w) => w === "right").length;

  let overallWinner: MetricWinner = "tie";
  if (leftScore > rightScore) {
    overallWinner = "left";
  } else if (rightScore > leftScore) {
    overallWinner = "right";
  } else if (esforcoTotal.winner !== "tie") {
    overallWinner = esforcoTotal.winner;
  } else if (tempo.winner !== "tie") {
    overallWinner = tempo.winner;
  }

  return {
    comparacoes,
    trocas,
    esforcoTotal,
    tempo,
    leftDistribution: calculateInternalDistribution(
      left.comparacoes,
      left.trocas,
      left.tamanhoArray
    ),
    rightDistribution: calculateInternalDistribution(
      right.comparacoes,
      right.trocas,
      right.tamanhoArray
    ),
    leftScore,
    rightScore,
    overallWinner,
  };
}

export function formatPercent(value: number): string {
  return `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)}%`;
}

export function formatRatio(ratio: number | null): string | null {
  if (ratio === null || !Number.isFinite(ratio)) return null;
  return `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(ratio)}x`;
}
