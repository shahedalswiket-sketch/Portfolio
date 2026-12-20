"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { COLOR_THEMES } from "@/lib/theme";
import { useColorTheme, useTheme } from "./use-theme";

/** Color swatches as a radio group; used in the theme menu and the mobile menu. */
export function ColorSwatches({ className = "" }: { className?: string }) {
  const { color, setColor } = useColorTheme();
  return (
    <div role="radiogroup" aria-label="Color theme" className={`flex flex-wrap gap-2 ${className}`}>
      {COLOR_THEMES.map((c) => {
        const selected = c.id === color;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={c.name}
            title={c.name}
            onClick={() => setColor(c.id)}
            className={`grid size-9 place-items-center rounded-full border-2 transition-transform hover:scale-105 ${
              selected ? "border-ink" : "border-transparent"
            }`}
          >
            <span
              className="grid size-6 place-items-center rounded-full ring-1 ring-line-strong"
              style={{ background: `linear-gradient(135deg, ${c.swatch[0]} 50%, ${c.swatch[1]} 50%)` }}
            >
              {selected ? <span className="grid size-4 place-items-center rounded-full bg-black/45">
                  <Check className="size-3 text-white" strokeWidth={3} aria-hidden="true" />
                </span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Light/dark switch as two segmented buttons. */
function ModeSwitch() {
  const { theme, setTheme } = useTheme();
  const options = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
  ] as const;
  return (
    <div role="radiogroup" aria-label="Mode" className="grid grid-cols-2 gap-1 rounded-lg bg-surface-2 p-1">
      {options.map(({ id, label, Icon }) => {
        const selected = theme === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setTheme(id)}
            className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-md text-sm transition-colors ${
              selected ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

/** Navbar button that opens a small menu to pick light/dark and a color theme. */
export function ThemeMenu() {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointer(e: PointerEvent) {
      if (wrapper.current && !wrapper.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative">
      <button
        ref={button}
        type="button"
        aria-label="Theme and colors"
        title="Theme and colors"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Palette className="size-[18px] transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute right-0 top-12 z-50 w-64 rounded-xl border border-line bg-surface p-4 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)]"
      >
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-subtle">Mode</p>
        <ModeSwitch />
        <p className="mb-2 mt-4 font-mono text-[11px] uppercase tracking-wider text-subtle">Color</p>
        <ColorSwatches />
      </div>
    </div>
  );
}
