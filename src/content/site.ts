// Central site configuration. Edit values here; components read from this file.

export const site = {
  name: "Shahed Mohamed Al Swiket",
  arabicName: "شهد محمد آل سويكت",
  handle: "shahed_al_swiket",
  title: "Computer Programmer | Web & Game Developer",
  location: "Qatif, Saudi Arabia",
  email: "shahedalswiket@gmail.com",
  phone: "+966 593344906",
  /** Set to true to show the phone number in the contact section. */
  showPhone: false,
  intro:
    "I'm a Computer Science student passionate about building interactive experiences and practical software solutions. My interests span game development, web technologies, artificial intelligence, and embedded systems. I enjoy combining technical problem-solving with creative thinking to turn ideas into functional projects.",
  description:
    "Portfolio of Shahed Mohamed Al Swiket, a Computer Science student and developer working across game development, web development, AI, and embedded systems.",
  /** Public URL of the deployed site, used for SEO metadata. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  cv: {
    /** Place the PDF at /public/<fileName>; the button activates automatically on the next build. */
    fileName: "Shahed_Mohamed_Al_Swiket_CV.pdf",
    available: process.env.NEXT_PUBLIC_CV_AVAILABLE === "1",
  },
} as const;

/** Social profiles. Leave `href` as null until a real URL is available. */
export const socials: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null },
  { label: "GitHub", href: null },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const palette = [
  { name: "Blackberry", hex: "#3F2A47", role: "Borders and dividers in dark mode" },
  { name: "Empire", hex: "#3C1A4F", role: "Light-mode text; dark-mode glow" },
  { name: "Bloom", hex: "#381932", role: "Depth glow; light-mode status text" },
  { name: "Lavender", hex: "#E6E6FA", role: "Primary text in dark mode" },
  { name: "Vanilla Ice", hex: "#F0EADA", role: "Light-mode borders and edges" },
  { name: "Champagne", hex: "#F7E7CE", role: "Status badges and highlights" },
  { name: "Milk", hex: "#FFF3E6", role: "Light-mode background base" },
  { name: "Mint Cream", hex: "#F5FFFA", role: "Light-mode card surfaces" },
] as const;
