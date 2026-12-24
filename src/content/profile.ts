// About, experience, education, leadership, and goals content.

export const about = {
  paragraphs: [
    "Fifth-year Computer Science student at Imam Abdulrahman Bin Faisal University, focused on game development, with hands-on experience in web development, UI/UX design, and embedded systems using Arduino and ESP32. Head of the Game Development Committee at the university's Programming Club, organizing workshops and lectures for students.",
    "Completed a four-month traineeship at Sandouq Studio: two months with the game development team, contributing to level design and the migration from Unity's Built-in Render Pipeline to URP, followed by two months with the marketing team, supporting game promotion and launch activities. This experience provided a complete view of how games are developed and brought to market.",
    "Particularly interested in 3D game development, artificial intelligence, web technologies, and embedded systems. Aiming to build international experience in the game industry and to participate in more game jams.",
  ],
  highlights: [
    {
      title: "Works across disciplines",
      body: "Game development, web, AI, and embedded hardware, from Unity scripting to ESP32 builds.",
    },
    {
      title: "Contributes to teams",
      body: "Worked in a studio team at Sandouq, a 13-person graduation project, and a hackathon team.",
    },
    {
      title: "Organizes and leads",
      body: "Heads the Game Development Committee of the university Programming Club.",
    },
    {
      title: "Builds and promotes",
      body: "Hands-on experience in both game development and marketing, with an understanding of how a product reaches its audience.",
    },
  ],
  facts: [
    { label: "Based in", value: "Qatif, Saudi Arabia" },
    { label: "Studying", value: "BSc Computer Science, IAU" },
    { label: "Graduating", value: "2027 (expected)" },
  ],
};

export const experience = [
  {
    company: "Sandouq Studio",
    role: "Game Industry Trainee",
    track: "Game Development & Marketing",
    duration: "4 months",
    summary:
      "A four-month traineeship offering hands-on experience in the game industry, split between the development and marketing teams.",
    phases: [
      {
        label: "Phase 01",
        duration: "2 months",
        title: "Game development team",
        body: "Contributed to level design and supported the migration from Unity's Built-in Render Pipeline to URP within a professional studio workflow.",
      },
      {
        label: "Phase 02",
        duration: "2 months",
        title: "Marketing team",
        body: "Supported game promotion and launch activities.",
      },
    ],
    takeaway:
      "A view of game production from both sides: how a game is built inside a studio and how it is brought to players at launch.",
  },
];

export const education = [
  {
    school: "Imam Abdulrahman Bin Faisal University",
    degree: "Bachelor of Science in Computer Science",
    detail: "Fifth-year student",
    graduation: "Expected 2027",
  },
];

export const leadership = [
  {
    org: "Programming Club",
    place: "Imam Abdulrahman Bin Faisal University",
    role: "Head of Game Development Committee",
    points: [
      "Organize workshops and lectures on game development",
      "Support game development learning activities across the club",
    ],
  },
  {
    org: "FARQ Hackathon",
    place: "Al Yamamah University",
    role: "Team member, Team 4ward",
    points: [
      "Built Continuum, an AI-powered knowledge search platform, with Team 4ward",
      "Advanced to the second phase of the hackathon",
      "Attended the Pre-FARQ workshops",
    ],
    link: { label: "View Continuum", href: "/projects/continuum" },
  },
];

export const goals = [
  "Completing the Computer Science degree and the machine learning graduation project",
  "Leading the Game Development Committee at the university's Programming Club",
  "Building small Unity prototypes to sharpen gameplay programming",
  "Learning 3D modeling and 3D game workflows",
];
