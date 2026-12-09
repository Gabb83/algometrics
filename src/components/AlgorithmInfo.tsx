
import type { Algoritmo } from "@/src/hooks/sortingConfig";
import { algorithmExplanations } from "@/src/data/algorithmExplanations";

interface AlgorithmInfoProps {
  algoritmo: Algoritmo | null;
}

export default function AlgorithmInfo({
  algoritmo,
}: AlgorithmInfoProps) {
  if (!algoritmo) {
    return (
      <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-zinc-800 dark:text-white">
          Sobre os algoritmos
        </h2>

        <p className="text-sm text-zinc-500 mt-2">
          Selecione um algoritmo para visualizar sua explicação e as etapas
          de funcionamento.
        </p>
      </section>
    );
  }

  const info = algorithmExplanations[algoritmo];

  return (
    <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6">
      <h2 className="text-xl font-bold text-zinc-800 dark:text-white">
        {info.titulo}
      </h2>

      <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-3">
        {info.descricao}
      </p>

      <h3 className="font-semibold text-zinc-800 dark:text-white mt-6 mb-3">
        Etapas do funcionamento
      </h3>

      <ol className="list-decimal list-inside space-y-2">
        {info.etapas.map((etapa, index) => (
          <li
            key={index}
            className="text-sm text-zinc-600 dark:text-zinc-300"
          >
            {etapa}
          </li>
        ))}
      </ol>

      <div className="mt-6 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-800">
        <h3 className="font-semibold text-sm text-zinc-800 dark:text-white">
          Conceito principal
        </h3>

        <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">
          {info.conceito}
        </p>
      </div>
    </section>
  );
}
