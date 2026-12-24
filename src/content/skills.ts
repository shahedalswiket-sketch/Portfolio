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
    items: ["Unity", "C#", "Level Design", "Universal Render Pipeline (URP)", "Render Pipeline Migration (Built-in to URP)"],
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
    items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "PHP", "REST API", "WebSockets", "Responsive Web Design"],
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
      "Agglomerative Clustering",
      "PCA",
      "Silhouette Analysis",
      "RFM Segmentation",
      "SHAP Explainability",
      "RAG",
      "OpenAI API",
      "Pandas",
      "scikit-learn",
      "Google Colab",
    ],
  },
  {
    id: "hardware",
    title: "Hardware and Embedded Systems",
    icon: "cpu",
    items: [
      "Arduino",
      "Arduino Uno",
      "ESP32",
      "Arduino IDE",
      "ArduinoJson",
      "IRremote",
      "Embedded Systems",
      "IoT",
      "Circuit Building",
      "Sensors",
      "DHT11 Sensor",
      "PIR Motion Sensor",
      "I2C LCD",
    ],
  },
  {
    id: "design",
    title: "UI/UX and Design",
    icon: "pen",
    items: [
      "UI/UX Design",
      "Figma",
      "Prototyping",
      "Paper Prototyping",
      "User-Centered Design",
      "User Interviews",
      "Surveys",
      "Usability Testing",
      "Heuristic Evaluation",
    ],
  },
  {
    id: "security",
    title: "Cybersecurity",
    icon: "shield",
    items: [
      "Kali Linux",
      "Penetration Testing",
      "Nmap",
      "Zenmap",
      "sqlmap",
      "John the Ripper",
      "Nikto",
      "Apache",
      "Cryptography",
      "PyCryptodome",
      "AES-256",
      "ChaCha20",
      "RSA-2048",
    ],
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
      "DFA",
      "Context-Free Grammar",
      "ANTLR4",
      "Software Engineering",
    ],
  },
  {
    id: "tools",
    title: "Tools and Platforms",
    icon: "wrench",
    items: [
      "Git",
      "GitHub",
      "MySQL",
      "JDBC",
      "Supabase",
      "pgvector",
      "Firebase Hosting",
      "Vercel",
      "Java Swing",
      "Maven",
      "Vite",
      "Graphviz",
    ],
  },
  {
    id: "soft",
    title: "Professional Skills",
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
