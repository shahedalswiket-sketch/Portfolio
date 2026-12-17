// Skills are grouped by category only. No proficiency levels, on purpose.

export type SkillCategory = {
  id: string;
  title: string;
  icon:
    | "gamepad"
    | "code"
    | "globe"
    | "smartphone"
    | "brain"
    | "cpu"
    | "pen"
    | "wrench"
    | "users"
    | "compass"
    | "shield"
    | "binary";
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "game",
    title: "Game Development",
    icon: "gamepad",
    items: ["Unity", "C#", "Level Design", "URP", "Built-in Render Pipeline to URP Conversion"],
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: "code",
    items: ["Python", "Java", "C#", "C++", "JavaScript", "SQL"],
  },
  {
    id: "web",
    title: "Web Development",
    icon: "globe",
    items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "PHP", "Responsive Web Design"],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: "smartphone",
    items: ["Kotlin", "Jetpack Compose"],
  },
  {
    id: "ai",
    title: "AI and Data Science",
    icon: "brain",
    items: [
      "Machine Learning",
      "Data Mining",
      "K-Means Clustering",
      "RFM Segmentation",
      "SHAP Explainability",
      "Pandas",
      "scikit-learn",
      "Google Colab",
    ],
  },
  {
    id: "hardware",
    title: "Hardware and Embedded Systems",
    icon: "cpu",
    items: ["Arduino", "ESP32", "Embedded Systems", "IoT", "Circuit Building", "Sensors"],
  },
  {
    id: "design",
    title: "UI/UX and Design",
    icon: "pen",
    items: [
      "UI/UX Design",
      "Figma",
      "Prototyping",
      "User-Centered Design",
      "Usability Testing",
      "Heuristic Evaluation",
    ],
  },
  {
    id: "security",
    title: "Cybersecurity",
    icon: "shield",
    items: ["Kali Linux", "Penetration Testing", "Nmap", "sqlmap", "John the Ripper", "Nikto", "Cryptography"],
  },
  {
    id: "cs",
    title: "Computer Science Foundations",
    icon: "binary",
    items: [
      "Algorithm Analysis",
      "Object-Oriented Programming",
      "Databases",
      "Automata Theory",
      "ANTLR4",
      "Software Engineering",
    ],
  },
  {
    id: "tools",
    title: "Tools and Platforms",
    icon: "wrench",
    items: ["Git", "GitHub", "MySQL", "Supabase", "Java Swing", "Vite"],
  },
  {
    id: "soft",
    title: "Soft Skills",
    icon: "users",
    items: [
      "Leadership",
      "Problem Solving",
      "Debugging",
      "Project Management",
      "Software Development Lifecycle",
      "Event Organization",
      "Presentation Skills",
    ],
  },
];

export const currentlyExploring = ["Unreal Engine"];
