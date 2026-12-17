// Icons for skills and tools that have no brand logo in simple-icons.
// TechTag uses the brand logo when there is one, then this map, then a generic icon.
import { createElement } from "react";
import {
  AppWindow,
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
  Hash,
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
  type LucideIcon,
} from "lucide-react";

const conceptIcons: Record<string, LucideIcon> = {
  // Languages and game development
  "C#": Hash,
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

/** The icon for a skill without a brand logo; a generic sparkle when it has no entry. */
export function ConceptIcon({ name, className }: { name: string; className?: string }) {
  return createElement(conceptIcons[name] ?? Sparkle, { "aria-hidden": true, strokeWidth: 2.25, className });
}
