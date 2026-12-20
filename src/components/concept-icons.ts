// Icons for skills and tools that have no brand logo in simple-icons.
// TechTag uses the brand logo when there is one, then this map, then a generic icon.
import { createElement, type ComponentType } from "react";
import {
  AppWindow,
  Coffee,
  Boxes,
  Braces,
  BrainCircuit,
  Bug,
  CalendarCheck,
  ChartPie,
  CircuitBoard,
  ClipboardCheck,
  Cog,
  Database,
  Flag,
  GitFork,
  Kanban,
  KeyRound,
  Layers,
  Lightbulb,
  ListChecks,
  Lock,
  Microchip,
  MousePointerClick,
  Network,
  Palette,
  Pickaxe,
  Plug,
  Presentation,
  Puzzle,
  Radar,
  RefreshCw,
  Repeat2,
  Ruler,
  ScanSearch,
  Shapes,
  ShieldAlert,
  Smartphone,
  Sparkle,
  Sparkles,
  Syringe,
  Timer,
  UserRoundCheck,
  Waypoints,
  Wifi,
  Workflow,
} from "lucide-react";

const conceptIcons: Record<string, ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>> = {
  // Languages and game development
  "C#": CSharpIcon,
  Java: Coffee,
  MySQL: Database,
  SQL: Database,
  "Level Design": Ruler,
  URP: Layers,
  "Built-in Render Pipeline to URP Conversion": Repeat2,
  // Web
  "Responsive Web Design": Smartphone,
  "OpenAI API": Sparkles,
  // AI and data
  "Machine Learning": BrainCircuit,
  "Data Mining": Pickaxe,
  "K-Means Clustering": Shapes,
  "RFM Segmentation": ChartPie,
  "SHAP Explainability": Lightbulb,
  // Hardware
  "Embedded Systems": Microchip,
  IoT: Wifi,
  "Circuit Building": CircuitBoard,
  Sensors: Radar,
  // Design
  "UI/UX Design": Palette,
  Prototyping: MousePointerClick,
  "User-Centered Design": UserRoundCheck,
  "Usability Testing": ClipboardCheck,
  "Heuristic Evaluation": ListChecks,
  // Security
  "Penetration Testing": ShieldAlert,
  Nmap: Network,
  Zenmap: Waypoints,
  sqlmap: Syringe,
  "John the Ripper": KeyRound,
  Nikto: ScanSearch,
  Cryptography: Lock,
  PyCryptodome: Lock,
  // Computer science
  "Algorithm Analysis": Timer,
  "Object-Oriented Programming": Boxes,
  Databases: Database,
  "Automata Theory": Workflow,
  ANTLR4: Braces,
  Graphviz: GitFork,
  "Software Engineering": Cog,
  // Tools
  "Java Swing": AppWindow,
  Swing: AppWindow,
  JDBC: Plug,
  // Soft skills
  Leadership: Flag,
  "Problem Solving": Puzzle,
  Debugging: Bug,
  "Project Management": Kanban,
  "Software Development Lifecycle": RefreshCw,
  "Event Organization": CalendarCheck,
  "Presentation Skills": Presentation,
};

/** The C# logo (a hexagon holding C#), drawn in the same line style as the other icons. */
function CSharpIcon({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      "aria-hidden": true,
    },
    createElement("path", { d: "M12 2.5 20.5 7.25v9.5L12 21.5 3.5 16.75v-9.5z" }),
    createElement("path", { d: "M11.6 9.6a3.2 3.2 0 1 0 0 4.8", strokeWidth: strokeWidth * 0.85 }),
    createElement("path", { d: "M14.6 10.6h3.2M14.6 13.4h3.2M15.4 9.4v5.2M17 9.4v5.2", strokeWidth: strokeWidth * 0.6 }),
  );
}

/** The icon for a skill without a brand logo; a generic sparkle when it has no entry. */
export function ConceptIcon({ name, className }: { name: string; className?: string }) {
  return createElement(conceptIcons[name] ?? Sparkle, { "aria-hidden": true, strokeWidth: 2.25, className });
}
