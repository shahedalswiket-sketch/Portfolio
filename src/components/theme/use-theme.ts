"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  COLOR_STORAGE_KEY,
  DEFAULT_COLOR,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  isColorTheme,
  type ColorTheme,
  type Theme,
} from "@/lib/theme";

// The <html data-theme> attribute is the single source of truth.
// The boot script sets it before paint; this hook subscribes to it.

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

function applyTheme(theme: Theme, animate: boolean) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animate && !reduceMotion) {
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 350);
  }
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
}

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Follow OS changes only while the visitor hasn't picked a theme themselves.
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (readStoredTheme() === null) applyTheme(query.matches ? "light" : "dark", true);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next, true);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode); the theme still applies for this visit.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(getSnapshot() === "dark" ? "light" : "dark");
  }, [setTheme]);

  return { theme, setTheme, toggleTheme };
}

/* Color theme ---------------------------------------------------------- */

function subscribeColor(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-color"],
  });
  return () => observer.disconnect();
}

function getColorSnapshot(): ColorTheme {
  const value = document.documentElement.getAttribute("data-color");
  return isColorTheme(value) ? value : DEFAULT_COLOR;
}

function getColorServerSnapshot(): ColorTheme {
  return DEFAULT_COLOR;
}

export function useColorTheme() {
  const color = useSyncExternalStore(subscribeColor, getColorSnapshot, getColorServerSnapshot);

  const setColor = useCallback((next: ColorTheme) => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      root.classList.add("theme-switching");
      window.setTimeout(() => root.classList.remove("theme-switching"), 350);
    }
    root.setAttribute("data-color", next);
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, next);
    } catch {
      // Storage unavailable; the color still applies for this visit.
    }
  }, []);

  return { color, setColor };
}
