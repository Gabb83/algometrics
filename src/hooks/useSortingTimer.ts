"use client";

import { useEffect, useRef, useState } from "react";

export function useSortingTimer(velocidade: number) {
  const [tempo, setTempo] = useState<number>(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tempoInicioRef = useRef<number>(0);
  const tempoAcumuladoRef = useRef<number>(0);
  const velocidadeRef = useRef<number>(velocidade);

  useEffect(() => {
    velocidadeRef.current = velocidade;
  }, [velocidade]);

  const iniciarCronometro = (continuar = false) => {
    pararCronometro();
    const tempoBase = continuar ? tempoAcumuladoRef.current : 0;
    if (!continuar) {
      tempoAcumuladoRef.current = 0;
      setTempo(0);
    }

    tempoInicioRef.current = Date.now() - tempoBase * 1000;
    timerRef.current = setInterval(() => {
      const novoTempo = (Date.now() - tempoInicioRef.current) / 1000;
      tempoAcumuladoRef.current = novoTempo;
      setTempo(novoTempo);
    }, 10);
  };

  const pararCronometro = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetarCronometro = () => {
    pararCronometro();
    tempoAcumuladoRef.current = 0;
    setTempo(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  return {
    tempo,
    velocidadeRef,
    iniciarCronometro,
    pararCronometro,
    resetarCronometro,
  };
}