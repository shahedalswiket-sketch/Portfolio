// Centralized theme configuration shared by the inline boot script and the toggle.

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "dark";

/**
 * Runs in <head> before first paint:
 * 1. use the saved choice from localStorage,
 * 2. otherwise follow the OS (light only if the OS explicitly prefers light),
 * 3. otherwise fall back to dark.
 */
export const themeBootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"${DEFAULT_THEME}"}d.setAttribute("data-theme",t);d.style.colorScheme=t}catch(e){}})()`;
