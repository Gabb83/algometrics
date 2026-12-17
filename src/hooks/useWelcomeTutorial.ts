"use client";

import { useState, useSyncExternalStore } from "react";
import { TUTORIAL_STORAGE_KEY } from "@/src/data/tutorialSteps";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getServerSnapshot() {
  return true;
}

export function useWelcomeTutorial(storageKey: string = TUTORIAL_STORAGE_KEY) {
  const tutorialVisto = useSyncExternalStore(
    subscribe,
    () => {
      if (typeof window === "undefined") return true;
      return window.localStorage.getItem(storageKey) === "true";
    },
    getServerSnapshot
  );
  const [abertoManualmente, setAbertoManualmente] = useState(false);

  const mostrarTutorial = abertoManualmente || !tutorialVisto;

  const abrirTutorial = () => {
    setAbertoManualmente(true);
  };

  const fecharTutorial = () => {
    window.localStorage.setItem(storageKey, "true");
    setAbertoManualmente(false);
    listeners.forEach((listener) => listener());
  };

  return {
    mostrarTutorial,
    abrirTutorial,
    fecharTutorial,
  };
}
