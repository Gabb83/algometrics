import Link from "next/link";

type BackToHomeButtonProps = {
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  label?: string;
};

const BUTTON_CLASS =
  "group inline-flex items-center justify-center w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 hover:bg-indigo-50/30 dark:hover:bg-indigo-500/10 transition-all duration-200 active:scale-95 shadow-xs cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

export default function BackToHomeButton({
  href = "/", onClick, disabled = false, label = "Voltar para a página inicial"
}: BackToHomeButtonProps) {
  const icon = (
    <svg
      className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        title={label}
        className={BUTTON_CLASS}
      >
        {icon}
      </button>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={BUTTON_CLASS}
    >
      {icon}
    </Link>
  );
}
