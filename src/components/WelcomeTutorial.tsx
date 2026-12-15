"use client";

import { useEffect, useState } from "react";
import AlgoMetricsLogo from "@/src/components/AlgoMetricsLogo";
import { tutorialSteps, type EtapaTutorial } from "@/src/data/tutorialSteps";

type WelcomeTutorialProps = {
  isOpen: boolean;
  onClose: () => void;
  steps?: EtapaTutorial[];
};

type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
  arredondado: boolean;
  deslocarDireita: boolean;
  deslocarEsquerda: number;
};

export default function WelcomeTutorial({
  isOpen, onClose, steps = tutorialSteps
}: WelcomeTutorialProps) {
  const [etapaAtual, setEtapaAtual] = useState(0);
  const [focoRect, setFocoRect] = useState<SpotlightRect | null>(null);

  const etapaConfig = isOpen ? steps[etapaAtual] : undefined;
  const focoId = etapaConfig?.focoId;
  const focoPadding = etapaConfig?.focoPadding ?? 0;
  const posicaoModal = etapaConfig?.posicaoModal;

  useEffect(() => {
    if (!focoId) return;

    if (window.innerWidth >= 768) {
      const elementoInicial = document.getElementById(focoId);
      elementoInicial?.scrollIntoView({ block: "nearest" });
    }

    const atualizarRect = () => {
      if (window.innerWidth < 768) {
        setFocoRect(null);
        return;
      }

      const elemento = document.getElementById(focoId);
      if (!elemento) {
        setFocoRect(null);
        return;
      }

      const r = elemento.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) {
        setFocoRect(null);
        return;
      }

      const top = Math.max(0, r.top - focoPadding);
      const left = Math.max(0, r.left - focoPadding);
      const right = Math.min(window.innerWidth, r.right + focoPadding);
      const bottom = Math.min(window.innerHeight, r.bottom + focoPadding);

      setFocoRect({
        top,
        left,
        width: Math.max(0, right - left),
        height: Math.max(0, bottom - top),
        right,
        bottom,
        arredondado: focoPadding > 0,
        deslocarDireita: right < window.innerWidth * 0.6,
        deslocarEsquerda:
          left > window.innerWidth * 0.4 ? window.innerWidth - left + 16 : 0,
      });
    };

    const rafId = window.requestAnimationFrame(atualizarRect);
    window.addEventListener("resize", atualizarRect);
    window.addEventListener("scroll", atualizarRect, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", atualizarRect);
      window.removeEventListener("scroll", atualizarRect, true);
    };
  }, [focoId, focoPadding]);

  if (!isOpen) return null;

  const spotlight = focoId ? focoRect : null;

  const totalEtapas = steps.length;
  const etapa = steps[etapaAtual];
  const ehPrimeiraEtapa = etapaAtual === 0;
  const ehUltimaEtapa = etapaAtual === totalEtapas - 1;

  const fechar = () => {
    setEtapaAtual(0);
    onClose();
  };

  const avancar = () => {
    if (ehUltimaEtapa) {
      fechar();
      return;
    }

    setEtapaAtual((atual) => atual + 1);
  };

  const retornar = () => {
    setEtapaAtual((atual) => Math.max(0, atual - 1));
  };

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
    >
      {spotlight ? (
        <>
          <div
            className="fixed bg-zinc-950/60 backdrop-blur-xs"
            style={{ top: 0, left: 0, right: 0, height: Math.max(0, spotlight.top) }}
          />
          <div
            className="fixed bg-zinc-950/60 backdrop-blur-xs"
            style={{ top: spotlight.bottom, left: 0, right: 0, bottom: 0 }}
          />
          <div
            className="fixed bg-zinc-950/60 backdrop-blur-xs"
            style={{
              top: spotlight.top,
              left: 0,
              width: Math.max(0, spotlight.left),
              height: spotlight.height,
            }}
          />
          <div
            className="fixed bg-zinc-950/60 backdrop-blur-xs"
            style={{
              top: spotlight.top,
              left: spotlight.right,
              right: 0,
              height: spotlight.height,
            }}
          />
          <div
            className={`fixed ring-2 ring-inset ring-indigo-500 shadow-[0_0_28px_rgba(99,102,241,0.35)] pointer-events-auto ${
              spotlight.arredondado ? "rounded-2xl" : ""
            }`}
            style={{
              top: spotlight.top,
              left: spotlight.left,
              width: spotlight.width,
              height: spotlight.height,
            }}
          />
        </>
      ) : (
        <div className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs" />
      )}

      <div
        className={`relative z-10 flex h-full w-full p-4 transition-all duration-200 ${
          spotlight && posicaoModal === "bottom-center"
            ? "items-end justify-center md:pb-6"
            : spotlight && posicaoModal === "right-edge"
              ? "items-center justify-center md:justify-end md:p-6"
              : "items-center justify-center"
        }`}
        style={
          spotlight && posicaoModal === "right" && spotlight.deslocarDireita
            ? { paddingLeft: spotlight.right + 16 }
            : spotlight && posicaoModal === "left" && spotlight.deslocarEsquerda > 0
              ? { paddingRight: spotlight.deslocarEsquerda }
              : undefined
        }
      >
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400">
              <AlgoMetricsLogo className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Etapa {etapaAtual + 1} de {totalEtapas}
            </span>
          </div>

          <button
            type="button"
            onClick={fechar}
            aria-label="Fechar tutorial"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {ehPrimeiraEtapa && !etapa.focoId && (
            <div className="flex justify-center mb-5">
              <div className="flex items-center justify-center w-24 h-24 rounded-3xl bg-indigo-50 dark:bg-zinc-950/80 border border-indigo-200/70 dark:border-zinc-800 shadow-[0_0_32px_rgba(99,102,241,0.28)]">
                <AlgoMetricsLogo className="w-16 h-16" gradient />
              </div>
            </div>
          )}

          <h2
            className={`text-xl font-bold text-zinc-900 dark:text-white ${
              ehPrimeiraEtapa && !etapa.focoId ? "text-center" : ""
            }`}
          >
            {etapa.titulo}
          </h2>

          <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            {etapa.descricao}
          </p>

          <ul className="mt-5 space-y-2.5">
            {etapa.topicos.map((topico, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                <span>{topico}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-900/40">
            <p className="text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed">
              <span className="font-semibold">Dica: </span>
              {etapa.dica}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 flex flex-col gap-4">
          <div className="flex items-center justify-center gap-2">
            {steps.map((step, index) => (
              <button
                key={step.titulo}
                type="button"
                onClick={() => setEtapaAtual(index)}
                aria-label={`Ir para etapa ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  index === etapaAtual
                    ? "w-7 bg-indigo-600 dark:bg-indigo-400"
                    : "w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-indigo-400"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={fechar}
              className="px-3 py-2 text-sm font-semibold rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition cursor-pointer"
            >
              Pular
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={retornar}
                disabled={ehPrimeiraEtapa}
                className="px-4 py-2 text-sm font-semibold rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900/60 transition active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                Voltar
              </button>

              <button
                type="button"
                onClick={avancar}
                className="px-5 py-2 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition active:scale-95 cursor-pointer"
              >
                {ehUltimaEtapa ? "Concluir" : "Avançar"}
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
