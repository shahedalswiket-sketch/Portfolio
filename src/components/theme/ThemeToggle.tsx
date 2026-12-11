"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./use-theme";

type Props = { showLabel?: boolean; className?: string };

export function ThemeToggle({ showLabel = false, className = "" }: Props) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "Light" : "Dark";
  const label = `Switch to ${next} Mode`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`group inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface text-sm ${showLabel ? "px-3" : "w-10 justify-center"} text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {/* Icons are driven by the html[data-theme] attribute via CSS, so the
          correct one shows on the very first paint, before hydration. */}
      <span className="relative grid size-5 place-items-center" aria-hidden="true">
        <Moon className="theme-dark-only size-[18px] transition-transform duration-300 group-hover:-rotate-12" />
        <Sun className="theme-light-only size-[18px] transition-transform duration-300 group-hover:rotate-45" />
      </span>
      {showLabel ? (
        <span className="pr-1 font-mono text-xs">
          <span className="theme-dark-only">dark mode</span>
          <span className="theme-light-only">light mode</span>
        </span>
      ) : null}
    </button>
  );
}
