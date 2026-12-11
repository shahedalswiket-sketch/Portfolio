// Project content. Keep wording factual: list only confirmed contributions,
// and keep `status` as "In Development" until completion is confirmed.

export type ProjectStatus = "In Development" | "Live Prototype";

export type MediaItem = {
  /** Path under /public. Leave undefined to show a placeholder slot. */
  src?: string;
  kind: "image" | "video";
  alt: string;
  caption: string;
};

export type CaseStudySection = {
  title: string;
  /** Confirmed content. When absent, `placeholder` is shown as a pending slot. */
  body?: string[];
  placeholder?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Optional title in another script, e.g. Arabic. */
  altTitle?: { text: string; lang: string };
  categories: string[];
  /** Lucide-style key used for the preview placeholder glyph. */
  glyph: "gamepad" | "brain" | "cpu" | "search" | "chart" | "monitor";
  summary: string;
  overview: string[];
  status: ProjectStatus;
  tech: string[];
  team?: string;
  /** Shahed's own contributions. `null` means not yet documented. */
  contributions: string[] | null;
  links: { label: string; href: string }[];
  caseStudy: CaseStudySection[];
  media: MediaItem[];
};

export const projects: Project[] = [
  {
    slug: "unity-arena-shooter",
    title: "Unity Arena Shooter",
    categories: ["Game Development", "Unity"],
    glyph: "gamepad",
    summary: "A top-down twin-stick roguelite arena shooter built in Unity.",
    overview: [
      "A top-down twin-stick roguelite arena shooter developed in Unity with C#.",
      "My work on the project covered gameplay scripting, level design, and migrating the project's rendering from Unity's Built-in Render Pipeline to the Universal Render Pipeline (URP).",
    ],
    status: "In Development",
    tech: ["Unity", "C#", "URP", "Level Design"],
    contributions: [
      "Gameplay scripting",
      "Converting the project from the Built-in Render Pipeline to URP",
      "Level design",
    ],
    links: [],
    caseStudy: [
      {
        title: "Gameplay scripting",
        placeholder: "Details on the gameplay systems I scripted will be added here.",
      },
      {
        title: "Built-in → URP conversion",
        placeholder: "Notes on the render pipeline migration (materials, lighting, post-processing) will be added here.",
      },
      {
        title: "Level design",
        placeholder: "Arena layouts and level design notes will be added here.",
      },
    ],
    media: [
      { kind: "video", alt: "Gameplay footage", caption: "Gameplay clip" },
      { kind: "image", alt: "Arena level screenshot", caption: "Level design" },
      { kind: "image", alt: "Before and after URP conversion", caption: "Built-in vs URP" },
    ],
  },
  {
    slug: "continuum",
    title: "Continuum",
    altTitle: { text: "استمرارية", lang: "ar" },
    categories: ["AI", "Web Development", "Hackathon"],
    glyph: "search",
    summary:
      "An AI-powered platform that preserves knowledge and challenges from previous projects, with semantic search powered by RAG.",
    overview: [
      "Continuum was built during the Firq Hackathon at Al Yamamah University by Team 4ward.",
      "The platform aims to preserve the knowledge and challenges from previous projects so future teams can learn from them, and provides semantic search across that knowledge using Retrieval-Augmented Generation (RAG).",
    ],
    status: "Live Prototype",
    tech: ["React", "Node.js", "Express", "Supabase", "pgvector", "OpenAI API"],
    team: "Team 4ward — Firq Hackathon, Al Yamamah University",
    contributions: null,
    links: [{ label: "Live Demo", href: "https://continuity-4ward.web.app" }],
    caseStudy: [
      {
        title: "The problem",
        body: [
          "Knowledge and lessons from previous projects are easily lost. Continuum keeps them in one searchable place.",
        ],
      },
      {
        title: "How search works",
        body: [
          "Project knowledge is stored in Supabase with pgvector, which enables semantic search. Retrieval-Augmented Generation (RAG) with the OpenAI API is used to answer queries from that stored knowledge.",
        ],
      },
      {
        title: "My role",
        placeholder: "My individual contribution to Continuum will be added here.",
      },
    ],
    media: [
      { kind: "image", alt: "Continuum search interface", caption: "Semantic search" },
      { kind: "image", alt: "Hackathon presentation", caption: "Firq Hackathon" },
    ],
  },
  {
    slug: "aerowise",
    title: "AeroWise",
    categories: ["Graduation Project", "Artificial Intelligence", "Machine Learning"],
    glyph: "brain",
    summary:
      "A machine learning system that predicts flight delays and suggests alternative flights, with SHAP-based explainability.",
    overview: [
      "AeroWise is a graduation project: a machine learning system designed to predict flight delays and suggest alternative flights.",
      "The project incorporates explainability techniques using SHAP, so predictions can be understood rather than taken as a black box.",
      "My contributions focus on the research and planning foundations of the project: identifying the gap of knowledge, building the work plan, eliciting requirements, and documenting software licenses and data sources.",
    ],
    status: "In Development",
    tech: ["Machine Learning", "SHAP Explainability"],
    team: "Graduation project team of 13 students",
    contributions: [
      "Gap of knowledge",
      "Work plan",
      "Requirements elicitation",
      "Software licenses and data sources",
    ],
    links: [],
    caseStudy: [
      {
        title: "Research: gap of knowledge",
        body: [
          "Identifying what existing work on flight delay prediction leaves unaddressed, to define where AeroWise adds value.",
        ],
      },
      {
        title: "Planning and requirements",
        body: [
          "Structuring the team's work plan and eliciting the requirements the system must meet, for a team of 13.",
        ],
      },
      {
        title: "Licenses and data sources",
        body: ["Documenting the software licenses and data sources the project depends on."],
      },
      {
        title: "Explainable AI with SHAP",
        body: [
          "SHAP is used to explain which factors drive each delay prediction, making the model's output transparent to users.",
        ],
      },
      {
        title: "Results",
        placeholder: "Model results and evaluation will be added once the project is complete.",
      },
    ],
    media: [
      { kind: "image", alt: "AeroWise interface", caption: "Prediction interface" },
      { kind: "image", alt: "SHAP explanation chart", caption: "SHAP explanation" },
    ],
  },
  {
    slug: "voltguard",
    title: "VoltGuard",
    categories: ["Embedded Systems", "IoT", "Web Development"],
    glyph: "cpu",
    summary:
      "A thermal protection system built on ESP32 with a temperature sensor, relay, buzzer, and LEDs, plus a web interface.",
    overview: [
      "VoltGuard is a thermal protection system built around an ESP32 with a temperature sensor, relay, buzzer, and LEDs.",
      "It is accompanied by a web interface. I worked on the hardware, designed the interface in Figma, and implemented it in HTML.",
    ],
    status: "In Development",
    tech: ["ESP32", "Figma", "HTML"],
    contributions: [
      "Hardware development",
      "Web interface design in Figma",
      "Web interface implementation in HTML",
    ],
    links: [],
    caseStudy: [
      {
        title: "Hardware",
        body: ["Components: ESP32, temperature sensor, relay, buzzer, and LEDs."],
        placeholder: "Circuit diagram and build photos will be added here.",
      },
      {
        title: "Web interface",
        placeholder: "Figma designs and the HTML implementation will be shown here.",
      },
    ],
    media: [
      { kind: "image", alt: "VoltGuard hardware build", caption: "Hardware" },
      { kind: "image", alt: "VoltGuard web interface", caption: "Web interface" },
    ],
  },
  {
    slug: "customerscope",
    title: "CustomerScope",
    categories: ["Data Mining", "Machine Learning"],
    glyph: "chart",
    summary: "Customer segmentation using RFM analysis and K-Means clustering.",
    overview: [
      "CustomerScope segments customers using RFM (Recency, Frequency, Monetary) analysis and K-Means clustering.",
      "I handled final verification, data visualization, notebook organization, and presenting the model evaluation results.",
    ],
    status: "In Development",
    tech: ["RFM Segmentation", "K-Means Clustering", "Data Mining"],
    contributions: [
      "Final verification",
      "Data visualization",
      "Notebook organization",
      "Presenting model evaluation results",
    ],
    links: [],
    caseStudy: [
      { title: "Methodology", placeholder: "Data preparation, RFM scoring, and clustering approach will be described here." },
      { title: "Visualizations", placeholder: "Segment visualizations will be added here." },
      { title: "Findings", placeholder: "Model evaluation results and key findings will be added here." },
    ],
    media: [
      { kind: "image", alt: "Customer segment visualization", caption: "Segments" },
      { kind: "image", alt: "Model evaluation chart", caption: "Evaluation" },
    ],
  },
  {
    slug: "gaming-cafe-management",
    title: "Gaming Café Management System",
    categories: ["Software Development", "Java"],
    glyph: "monitor",
    summary: "A gaming café management system developed in Java with a graphical user interface.",
    overview: ["A gaming café management system developed in Java with a graphical user interface."],
    status: "In Development",
    tech: ["Java", "GUI"],
    contributions: null,
    links: [],
    caseStudy: [
      { title: "Features", placeholder: "Feature details will be added here." },
    ],
    media: [{ kind: "image", alt: "Application screenshot", caption: "Main window" }],
  },
];

export const academicProjects = [
  { title: "Algorithm Project" },
  { title: "HCI Project" },
  { title: "Software Project" },
  { title: "Travel Booking System", note: "Automata" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
