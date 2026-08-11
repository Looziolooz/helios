"use client";

import { useSyncExternalStore } from "react";
import { getTheme, onThemeChange, type Theme } from "./theme";

/**
 * Il tema come store esterno, letto con `useSyncExternalStore`: niente
 * setState negli effect, niente rincorse fra componenti. Durante l'SSR e
 * l'idratazione vale lo snapshot server ("dark", coerente con l'HTML
 * servito); subito dopo React ri-renderizza col valore reale.
 */

const subscribe = (cb: () => void) => onThemeChange(cb);
const serverSnapshot = (): Theme => "dark";

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, serverSnapshot);
}

/** `false` in SSR e durante l'idratazione, `true` subito dopo: serve a chi
 *  deve nascondere per un frame una UI che dipende dal client. */
const emptySubscribe = () => () => {};

export function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
