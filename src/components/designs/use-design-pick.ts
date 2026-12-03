"use client";

import { useSyncExternalStore } from "react";
import { PICK_STORAGE_KEY } from "@/lib/portfolio-data";

const PICK_EVENT = "design-pick-change";

function subscribe(onChange: () => void) {
  window.addEventListener(PICK_EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(PICK_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The design id the visitor marked as their pick (stored in localStorage). */
export function useDesignPick() {
  const pick = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(PICK_STORAGE_KEY),
    () => null
  );

  const setPick = (id: string | null) => {
    if (id) window.localStorage.setItem(PICK_STORAGE_KEY, id);
    else window.localStorage.removeItem(PICK_STORAGE_KEY);
    window.dispatchEvent(new Event(PICK_EVENT));
  };

  return [pick, setPick] as const;
}

const noopSubscribe = () => () => {};

/** True when this page is rendered inside an iframe (the gallery previews). */
export function useIsEmbedded() {
  return useSyncExternalStore(
    noopSubscribe,
    () => window.self !== window.top,
    () => false
  );
}
