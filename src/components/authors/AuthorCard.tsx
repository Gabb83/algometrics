import type { ReactNode } from "react";

export interface Author {
  id: number;
  nome: string;
  funcao: string;
  github?: string;
  linkedin?: string;
  avatar?: string;
  orientador?: boolean;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.07c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.1 3.4 1.5.1-.72.4-1.21.72-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.08 18.45H5.1V9.02h2.98v9.43ZM6.59 7.73a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.3 10.72h-2.97v-4.59c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.67H9.68V9.02h2.85v1.29h.04c.4-.74 1.37-1.52 2.82-1.52 3.01 0 3.57 1.98 3.57 4.55v5.11Z" />
    </svg>
  );
}

interface SocialBadgeProps {
  href?: string;
  label: string;
  icon: ReactNode;
}

function SocialBadge({ href, label, icon }: SocialBadgeProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-indigo-300"
      >
        {icon}
        {label}
      </a>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-lg bg-zinc-50 px-3 py-2 text-xs text-zinc-400 dark:bg-zinc-800/60 dark:text-zinc-500">
      {icon}
      {label} a adicionar
    </span>
  );
}

interface AuthorCardProps {
  autor: Author;
}

export default function AuthorCard({ autor }: AuthorCardProps) {
  return (
    <article
      className={`group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-zinc-900 ${
        autor.orientador
          ? "border-indigo-200 dark:border-indigo-900/70"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {autor.orientador && (
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            Orientador(a)
          </span>
        )}
      </div>

      <h2 className="mt-5 text-lg font-semibold">{autor.nome}</h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{autor.funcao}</p>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <SocialBadge 
          href={autor.github}
          label="GitHub" 
          icon={<GitHubIcon />}
        />

        <SocialBadge
          href={autor.linkedin}
          label="LinkedIn"
          icon={<LinkedInIcon />}
        />
      </div>
    </article>
  );
}