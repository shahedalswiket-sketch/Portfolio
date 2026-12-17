// Centralized theme configuration shared by the inline boot script and the theme menu.

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "dark";

/** Color themes recolor the whole site; each has a light and a dark version in globals.css. */
export const COLOR_THEMES = [
  { id: "lilac", name: "Lilac", swatch: "#8b5fc7" },
  { id: "ocean", name: "Ocean", swatch: "#2f8fc4" },
  { id: "forest", name: "Forest", swatch: "#3f9a63" },
  { id: "rose", name: "Rose", swatch: "#c94f78" },
] as const;

export type ColorTheme = (typeof COLOR_THEMES)[number]["id"];

export const COLOR_STORAGE_KEY = "color";
export const DEFAULT_COLOR: ColorTheme = "lilac";

const colorIds = COLOR_THEMES.map((c) => c.id);

export function isColorTheme(value: string | null): value is ColorTheme {
  return value !== null && (colorIds as readonly string[]).includes(value);
}

/**
 * Runs in <head> before first paint:
 * 1. use the saved mode from localStorage,
 * 2. otherwise follow the OS (light only if the OS explicitly prefers light),
 * 3. otherwise fall back to dark.
 * It also applies the saved color theme, or the default one.
 */
export const themeBootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"${DEFAULT_THEME}"}d.setAttribute("data-theme",t);d.style.colorScheme=t;var c=localStorage.getItem("${COLOR_STORAGE_KEY}");if(${JSON.stringify(colorIds)}.indexOf(c)<0){c="${DEFAULT_COLOR}"}d.setAttribute("data-color",c)}catch(e){}})()`;
