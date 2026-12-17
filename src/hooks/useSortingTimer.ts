"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useSortingTimer(velocidade: number) {
  const [tempo, setTempo] = useState<number>(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tempoInicioRef = useRef<number>(0);
  const tempoAcumuladoRef = useRef<number>(0);
  const ativoRef = useRef<boolean>(false);
  const velocidadeRef = useRef<number>(velocidade);

  useEffect(() => {
    velocidadeRef.current = velocidade;
  }, [velocidade]);

  const limparIntervalo = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const iniciarIntervalo = useCallback(
    (tempoBase: number) => {
      limparIntervalo();
      tempoInicioRef.current = Date.now() - tempoBase * 1000;
      timerRef.current = setInterval(() => {
        const novoTempo = (Date.now() - tempoInicioRef.current) / 1000;
        tempoAcumuladoRef.current = novoTempo;
        setTempo(novoTempo);
      }, 10);
    },
    [limparIntervalo]
  );

  const iniciarCronometro = (continuar = false) => {
    limparIntervalo();
    const tempoBase = continuar ? tempoAcumuladoRef.current : 0;
    if (!continuar) {
      tempoAcumuladoRef.current = 0;
      setTempo(0);
    }

    ativoRef.current = true;
    if (typeof document === "undefined" || !document.hidden) {
      iniciarIntervalo(tempoBase);
    }
  };

  const pararCronometro = () => {
    if (ativoRef.current && timerRef.current !== null) {
      const tempoAtual = (Date.now() - tempoInicioRef.current) / 1000;
      tempoAcumuladoRef.current = tempoAtual;
      setTempo(tempoAtual);
    }
    ativoRef.current = false;
    limparIntervalo();
  };

  const resetarCronometro = () => {
    ativoRef.current = false;
    limparIntervalo();
    tempoAcumuladoRef.current = 0;
    setTempo(0);
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!ativoRef.current) return;

      if (document.hidden) {
        if (timerRef.current !== null) {
          const tempoAtual = (Date.now() - tempoInicioRef.current) / 1000;
          tempoAcumuladoRef.current = tempoAtual;
          setTempo(tempoAtual);
          limparIntervalo();
        }
      } else {
        iniciarIntervalo(tempoAcumuladoRef.current);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      limparIntervalo();
    };
  }, [iniciarIntervalo, limparIntervalo]);

  return {
    tempo,
    velocidadeRef,
    iniciarCronometro,
    pararCronometro,
    resetarCronometro,
  };
}