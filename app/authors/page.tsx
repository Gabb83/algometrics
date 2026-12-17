import Link from "next/link";
import AuthorCard from "@/src/components/authors/AuthorCard";
import Footer from "@/src/components/Footer";
import { autores } from "@/src/mocks/authors";
import AlgoMetricsLogo from "@/src/components/AlgoMetricsLogo";

export default function AutoresPage() {
  return (
    <main className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="flex flex-row justify-between items-center px-5 pt-5">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-medium text-zinc-600 shadow-xs transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-800 dark:hover:text-indigo-400"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Voltar
          </Link>
        </div>
        <button
          type="button"
          aria-label="Voltar para a página inicial"
          title="Voltar para a página inicial"
          className="flex items-center gap-2.5 group select-none cursor-pointer"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent group-hover:scale-105 group-hover:shadow-md group-hover:shadow-indigo-600/20">
            <AlgoMetricsLogo className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">AlgoMetrics</h1>
        </button>
      </div>
      
      <div className="flex flex-col items-center justify-center gap-3 pt-8 text-center">
        <h1 className="text-[30px] font-bold tracking-tight">Conheça os autores</h1>
      </div>

      <section className="flex-1 flex flex-col justify-center mx-auto w-full max-w-6xl px-5 gap-2">
        <div className="flex flex-wrap justify-center gap-5">
          {autores.map((autor) => (
            <div
              key={autor.id}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
            >
              <AuthorCard autor={autor} />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}