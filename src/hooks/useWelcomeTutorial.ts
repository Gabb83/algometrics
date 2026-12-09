"use client";

import { useState, useSyncExternalStore } from "react";
import { TUTORIAL_STORAGE_KEY } from "@/src/data/tutorialSteps";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(TUTORIAL_STORAGE_KEY) === "true";
}

function getServerSnapshot() {
  return true;
}

export function useWelcomeTutorial() {
  const tutorialVisto = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [abertoManualmente, setAbertoManualmente] = useState(false);

  const mostrarTutorial = abertoManualmente || !tutorialVisto;

  const abrirTutorial = () => {
    setAbertoManualmente(true);
  };

  const fecharTutorial = () => {
    window.localStorage.setItem(TUTORIAL_STORAGE_KEY, "true");
    setAbertoManualmente(false);
    listeners.forEach((listener) => listener());
  };

  return {
    mostrarTutorial,
    abrirTutorial,
    fecharTutorial,
  };
}
