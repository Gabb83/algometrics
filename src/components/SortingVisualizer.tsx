type SortingVisualizerProps = {
  array: number[];
  comparando: number[];
  alturaClass?: string;
};

export default function SortingVisualizer({
  array,
  comparando,
  alturaClass = "h-56 sm:h-72 md:h-95",
}: SortingVisualizerProps) {
  const maiorValor = Math.max(...array, 1);
  const compacto = array.length > 26;

  const tamanhoFonteMobile =
    array.length <= 12
      ? "text-[10px] -top-4"
      : array.length <= 18
        ? "text-[9px] -top-3.5"
        : array.length <= 26
          ? "text-[7px] -top-3"
          : "text-[5.5px] -top-2.5";

  return (
    <div className={`flex items-end justify-center ${compacto ? "gap-0.5 sm:gap-1" : "gap-0.5 sm:gap-1.5"} w-full shrink-0 ${alturaClass} bg-white dark:bg-zinc-900 rounded-2xl px-3 pb-3 pt-6 sm:p-6 md:p-8 shadow-xs border border-zinc-200/60 dark:border-zinc-800/60 mx-auto overflow-hidden`}>
      {array.map((valor, indice) => {
        const isComparando = comparando.includes(indice);
        const alturaPercentual = (valor / maiorValor) * 100;

        return (
          <div
            key={indice}
            style={{ height: `${alturaPercentual}%` }}
            className={`
              relative flex-1 rounded-t-md transition-all duration-150 ease-in-out group/bar
              ${isComparando
                ? "bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.6)] z-10"
                : "bg-indigo-600/85 dark:bg-indigo-500/85 hover:bg-indigo-500"
              }
            `}
          >
            <p className={`
              absolute left-1/2 -translate-x-1/2 font-bold text-zinc-500 dark:text-zinc-400
              group-hover/bar:text-indigo-600 dark:group-hover/bar:text-indigo-400
              transition-colors whitespace-nowrap leading-none
              ${tamanhoFonteMobile} sm:-top-5
              ${compacto ? "sm:text-[10px]" : "sm:text-xs"}
            `}>
              {valor}
            </p>
          </div>
        );
      })}
    </div>
  );
}