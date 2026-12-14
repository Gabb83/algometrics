import Link from "next/link";
import BackToHomeButton from "@/src/components/BackToHomeButton";

type AnalysisHeaderProps = {
  abaAtiva: "experimental" | "teorica";
  onAbrirTutorial?: () => void;
};

const ABAS = [
  {
    id: "experimental" as const,
    rotulo: "Análise Experimental",
    href: "/algorithm-analysis",
  },
  {
    id: "teorica" as const,
    rotulo: "Curvas Teóricas",
    href: "/theoretical-curves",
  },
];

export default function AnalysisHeader({
  abaAtiva,
  onAbrirTutorial,
}: AnalysisHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex flex-col sm:flex-row items-center justify-between gap-3 px-8 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur">
      <div className="flex items-center gap-3">
        <BackToHomeButton />
        <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800" />
        <Link
          href="/"
          aria-label="Voltar para a página inicial"
          title="Voltar para a página inicial"
          className="flex items-center gap-2.5 group select-none"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent group-hover:scale-105 group-hover:shadow-md group-hover:shadow-indigo-600/20">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="20" x2="18" y2="4" />
              <line x1="12" y1="20" x2="12" y2="10" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            AlgoMetrics
          </h1>
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <nav
          id="tutorial-analise-navegacao"
          aria-label="Alternar tipo de análise"
          className="flex items-center p-1 gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/70 dark:border-zinc-700/50"
        >
          {ABAS.map((aba) => {
            const ativa = aba.id === abaAtiva;

            return (
              <Link
                key={aba.id}
                href={aba.href}
                aria-current={ativa ? "page" : undefined}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  ativa
                    ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {ativa && (
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                )}
                {aba.rotulo}
              </Link>
            );
          })}
        </nav>

        {onAbrirTutorial && (
          <button
            type="button"
            onClick={onAbrirTutorial}
            aria-label="Abrir tutorial desta página"
            title="Abrir tutorial desta página"
            className="group flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/30 dark:hover:bg-indigo-500/5 transition-all duration-200 active:scale-95 shadow-xs cursor-pointer"
          >
            <svg
              className="w-4 h-4 text-zinc-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            Tutorial
          </button>
        )}
      </div>
    </header>
  );
}
