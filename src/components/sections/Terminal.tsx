import { site } from "@/content/site";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: React.ReactNode };

const lines: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: site.handle },
  { kind: "cmd", text: "cat role.txt" },
  { kind: "out", text: "Computer Programmer · Software & Game Developer" },
  { kind: "cmd", text: "ls ./interests" },
  {
    kind: "out",
    text: (
      <span className="flex flex-wrap gap-x-5">
        <span>game-dev/</span>
        <span>web/</span>
        <span>ai/</span>
        <span>embedded/</span>
      </span>
    ),
  },
  { kind: "cmd", text: "cat studies.json" },
  {
    kind: "out",
    text: (
      <span className="block">
        {"{ "}
        <Key>degree</Key>: <Str>&quot;BSc Computer Science&quot;</Str>,
        <br />
        {"  "}
        <Key>university</Key>: <Str>&quot;IAU&quot;</Str>, <Key>graduating</Key>: <Num>2027</Num>
        {" }"}
      </span>
    ),
  },
  { kind: "cmd", text: "git log --oneline -1 experience" },
  { kind: "out", text: <span><Num>a4f2c1e</Num> traineeship @ Sandouq Studio · dev + marketing</span> },
];

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-accent">{children}</span>;
}
function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-status-ink">{children}</span>;
}
function Num({ children }: { children: React.ReactNode }) {
  return <span className="text-subtle">{children}</span>;
}

/** Decorative terminal window. Content mirrors facts stated elsewhere on the page. */
export function Terminal() {
  return (
    <figure
      aria-label="Terminal-style summary of Shahed's profile"
      className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)]"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full border border-line-strong" />
          <span className="size-2.5 rounded-full border border-line-strong" />
          <span className="size-2.5 rounded-full bg-accent" />
        </div>
        <span className="font-mono text-xs text-subtle">~/shahed — zsh</span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono [font-variant-ligatures:none] text-[13px] leading-7 text-ink">
        {lines.map((line, i) => (
          <span key={i} className="term-line block" style={{ "--i": i } as React.CSSProperties}>
            {line.kind === "cmd" ? (
              <>
                <span className="text-accent" aria-hidden="true">
                  ${" "}
                </span>
                {line.text}
              </>
            ) : (
              <span className="text-muted">{line.text}</span>
            )}
          </span>
        ))}
        <span className="term-line block" style={{ "--i": lines.length } as React.CSSProperties}>
          <span className="text-accent">$ </span>
          <span aria-hidden="true" className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-accent" />
        </span>
      </pre>
    </figure>
  );
}
