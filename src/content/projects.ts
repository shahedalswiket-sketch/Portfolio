// Project content. Keep wording factual: list only confirmed contributions,
// and keep `status` as "In Development" until completion is confirmed.

export type ProjectStatus = "In Development" | "Live Prototype" | "Completed";

export type MediaItem = {
  /** Path under /public. Leave undefined to show a placeholder slot. */
  src?: string;
  /** "embed" shows an interactive page (e.g. a Figma prototype) in an iframe, full width. */
  kind: "image" | "video" | "embed";
  alt: string;
  caption: string;
  /** "contain" shows the whole image (e.g. certificates); default "cover" crops to fill. */
  fit?: "cover" | "contain";
  /** Optional link shown beside the caption, e.g. the source code. */
  link?: { label: string; href: string };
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
  glyph: "gamepad" | "brain" | "cpu" | "search" | "chart" | "monitor" | "shield" | "heart" | "plane";
  summary: string;
  overview: string[];
  status: ProjectStatus;
  tech: string[];
  team?: string;
  /** Shahed's own contributions. `null` means not yet documented. */
  contributions: string[] | null;
  /** Whole-team effort: hide the personal contributions box. */
  teamEffort?: boolean;
  links: { label: string; href: string }[];
  caseStudy: CaseStudySection[];
  media: MediaItem[];
  /** Files shown under the media section, e.g. a project report. */
  documents?: { title: string; meta: string; href: string }[];
  /** Where the project is listed. Defaults to "academic" (course projects). */
  group?: "graduation" | "academic" | "hackathon";
  /** Show the project's own brand mark (rebuilt in code) as its preview. */
  brand?: "continuum" | "aerowise" | "voltguard" | "customerscope" | "homecare" | "kali" | "travel" | "rajiaha" | "pixel" | "chat";
};

export const projects: Project[] = [
  {
    slug: "continuum",
    group: "hackathon",
    title: "Continuum",
    altTitle: { text: "استمرارية", lang: "ar" },
    categories: ["AI", "Web Development", "Hackathon"],
    glyph: "search",
    brand: "continuum",
    summary:
      "An AI-powered platform that preserves knowledge and challenges from previous projects, with semantic search powered by RAG.",
    overview: [
      "Continuum was built during the FARQ Hackathon at Al Yamamah University by Team 4ward.",
      "The platform aims to preserve the knowledge and challenges from previous projects so future teams can learn from them, and provides semantic search across that knowledge using Retrieval-Augmented Generation (RAG).",
    ],
    status: "Live Prototype",
    tech: ["React", "Node.js", "Express", "Supabase", "pgvector", "OpenAI API", "RAG", "Firebase Hosting"],
    team: "Team 4ward — FARQ Hackathon, Al Yamamah University",
    contributions: null,
    teamEffort: true,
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
    ],
    media: [
      { kind: "video", src: "/projects/continuum/demo.mp4", alt: "Continuum project video", caption: "Project video" },
      {
        kind: "image",
        src: "/projects/continuum/farq-certificate.png",
        alt: "FARQ Hackathon 2026 certificate of participation, Team 4ward, Al Yamamah University",
        caption: "FARQ Hackathon 2026: certificate of participation",
        fit: "contain",
      },
    ],
  },
  {
    slug: "aerowise",
    group: "graduation",
    title: "AeroWise",
    categories: ["Graduation Project", "Artificial Intelligence", "Machine Learning"],
    glyph: "brain",
    brand: "aerowise",
    summary:
      "A graduation project proposal for a machine learning system that predicts flight delays and suggests alternatives, with SHAP-based explainability.",
    overview: [
      "AeroWise is a graduation project proposal: a machine learning system designed to predict flight delays and suggest alternatives such as other flights, hotels, and rides.",
      "The project incorporates explainability techniques using SHAP, so predictions can be understood rather than taken as a black box.",
      "Contributed to every chapter of the proposal and built two of its key deliverables: the interactive prototype and the proposal defense presentation.",
    ],
    status: "In Development",
    tech: ["Machine Learning", "SHAP Explainability", "HTML", "CSS", "JavaScript", "React", "Vite", "Vercel"],
    team: "Graduation project team of 13 students",
    contributions: [
      "Built the interactive AeroWise prototype",
      "Designed and built the proposal defense presentation",
      "Contributed to every chapter of the proposal",
    ],
    links: [
      { label: "Prototype", href: "https://aerowise-tan.vercel.app" },
      { label: "Live Presentation", href: "https://presentation-plum-phi.vercel.app" },
    ],
    caseStudy: [
      {
        title: "Interactive prototype",
        body: [
          "A clickable prototype of the AeroWise app, built with HTML, CSS, and JavaScript. It walks through flight delay prediction and the suggested alternatives: flights, hotels, and rides.",
          "It supports Arabic and English, with one file per screen, shared UI components and popups, and a simple router between screens.",
        ],
      },
      {
        title: "Proposal defense presentation",
        body: [
          "An interactive presentation for the proposal defense, built with React and Vite instead of slide software. It is designed at 1280 × 800 and scales to fit a laptop or an iPad.",
          "It includes keyboard and swipe navigation, a slide overview, light and dark themes, a full-screen mode, and a slide that embeds the live prototype.",
        ],
      },
      {
        title: "Explainable AI with SHAP",
        body: [
          "SHAP is used to explain which factors drive each delay prediction, making the model's output transparent to users.",
        ],
      },
    ],
    media: [
      {
        kind: "image",
        src: "/projects/aerowise/prototype.png",
        alt: "AeroWise interactive prototype: onboarding screen predicting a flight delay, with the screen list beside it",
        caption: "Prototype interface",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/AeroWise-Prototype" },
      },
      {
        kind: "image",
        src: "/projects/aerowise/presentation.png",
        alt: "AeroWise proposal defense presentation: title slide, Flight Delay Prediction and Passenger Decision Support",
        caption: "Proposal presentation",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/presentation" },
      },
    ],
  },
  {
    slug: "voltguard",
    brand: "voltguard",
    title: "VoltGuard",
    categories: ["Embedded Systems", "IoT", "Web Development"],
    glyph: "cpu",
    summary:
      "An intelligent thermal protection system for phone charging: an ESP32 reads the temperature and cuts the power through a relay at a safety threshold, with a live web dashboard.",
    overview: [
      "VoltGuard is a charging protection system built for the Mobile Computing course (CS 513) at Imam Abdulrahman Bin Faisal University by a team of 8 students.",
      "It combines a web application, a Node.js and Express backend, and an ESP32 hardware prototype. A DHT11 sensor measures temperature and humidity; when the reading reaches the 33°C prototype threshold, the relay disconnects the charging power, the red LED and buzzer turn on, and the ESP32 confirms the cutoff to the server.",
      "Built the complete hardware circuit, connected it to the laptop, and ran the full system end to end.",
    ],
    status: "Completed",
    tech: [
      "ESP32",
      "C++",
      "Node.js",
      "Express",
      "JavaScript",
      "WebSockets",
      "REST API",
      "HTML",
      "Figma",
      "Arduino IDE",
      "ArduinoJson",
      "DHT11 Sensor",
    ],
    team: "Team of 8 students, Mobile Computing course (CS 513)",
    contributions: [
      "Built the complete hardware circuit: ESP32, DHT11 sensor, relay, buzzer, and LEDs",
      "Integrated the hardware with the laptop and the backend server",
      "Ran and demonstrated the full working system",
    ],
    links: [],
    caseStudy: [
      {
        title: "The problem",
        body: [
          "Phones are often charged overnight or without anyone watching. Excessive heat and faulty chargers can damage batteries, and built-in protections do not offer an external way to physically disconnect the power.",
        ],
      },
      {
        title: "System architecture",
        body: [
          "The web app runs in the phone browser and shows battery level, charging status, thermal state, sensor readings, and relay status.",
          "The ESP32 sends sensor readings to the Node.js and Express server through REST requests. The server checks them against the safety rule and sends cutoff commands over WebSockets.",
        ],
      },
      {
        title: "Hardware circuit",
        body: [
          "The ESP32 DevKit reads the DHT11 sensor on GPIO 4 and drives the relay on GPIO 26, the buzzer on GPIO 14, the green LED on GPIO 25, and the red LED on GPIO 27, with resistors protecting the LEDs and all parts sharing one ground rail on the breadboard.",
          "The relay switches a low-voltage charging load only; the prototype was not tested on mains power.",
        ],
      },
      {
        title: "How the safety cutoff works",
        body: [
          "At 33°C or above the server sends a cutoff command and the app shows the cutoff as pending. The ESP32 turns the relay OFF, switches on the red LED and buzzer, and sends an acknowledgment; only then does the app show Smart Plug OFF.",
          "The ESP32 also protects locally: it cuts the power on its own even if the server or Wi-Fi is down, and the relay stays OFF until the board is reset.",
        ],
      },
      {
        title: "Results",
        body: [
          "In the live test the sensor detected 37.8°C, above the 33°C threshold. The relay switched OFF, the cutoff was confirmed by the hardware, and the response time in this demo was 33 ms.",
        ],
      },
    ],
    media: [
      {
        kind: "video",
        src: "/projects/voltguard/hardware-demo.mp4",
        alt: "VoltGuard hardware prototype running",
        caption: "Hardware demo",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/VoltGuard" },
      },
      {
        kind: "image",
        src: "/projects/voltguard/test-result.png",
        alt: "Test result: 37.8°C detected, relay switched OFF and confirmed in 33 ms",
        caption: "Test result: automatic cutoff",
      },
      {
        kind: "image",
        src: "/projects/voltguard/wiring.png",
        alt: "Wiring diagram of the ESP32 prototype with the pin for each component",
        caption: "Wiring the ESP32 prototype",
      },
      {
        kind: "image",
        src: "/projects/voltguard/cutoff-sequence.png",
        alt: "Cutoff sequence between the ESP32, the Node.js server, and the web app",
        caption: "Safety cutoff sequence",
      },
      {
        kind: "image",
        src: "/projects/voltguard/architecture.png",
        alt: "System architecture: web app, Node.js and Express server, and ESP32 hardware",
        caption: "System architecture",
      },
      {
        kind: "image",
        src: "/projects/voltguard/screens-alert.png",
        alt: "App screens: thermal alert, Smart Plug OFF, and alert details",
        caption: "Thermal alert and cutoff screens",
      },
    ],
    documents: [
      {
        title: "VoltGuard project report",
        meta: "PDF · 29 pages · CS 513 Mobile Computing",
        href: "/projects/voltguard/voltguard-report.pdf",
      },
    ],
  },
  {
    slug: "customerscope",
    brand: "customerscope",
    title: "CustomerScope",
    categories: ["Data Mining", "Machine Learning"],
    glyph: "chart",
    summary:
      "Customer segmentation of 4,338 online-retail customers using RFM analysis and K-Means clustering.",
    overview: [
      "CustomerScope segments the customers of a UK online retailer by their purchasing behavior. Using the UCI Online Retail dataset (541,909 transactions), we built RFM (Recency, Frequency, Monetary) features for each customer and grouped them with K-Means clustering into four actionable segments.",
      "The project was completed for the Data Mining and Warehousing course (CIS 517). My work covered verifying the final results, creating the data visualizations, organizing the notebook, and presenting the model evaluation results.",
    ],
    status: "Completed",
    team: "Team of 7 students, Data Mining and Warehousing (CIS 517)",
    tech: [
      "Python",
      "Google Colab",
      "Pandas",
      "scikit-learn",
      "K-Means Clustering",
      "RFM Segmentation",
      "Agglomerative Clustering",
      "PCA",
      "Silhouette Analysis",
    ],
    contributions: [
      "Verified the final analysis and results",
      "Created the data visualizations",
      "Organized the Colab notebook",
      "Presented the model evaluation results",
    ],
    links: [
      {
        label: "Colab Notebook",
        href: "https://colab.research.google.com/drive/1kB_6UVa2gjsg5Up8ajJhVPkuHyH9QjPu?usp=sharing",
      },
    ],
    caseStudy: [
      {
        title: "Dataset and cleaning",
        body: [
          "The UCI Online Retail dataset holds 541,909 transactions (8 attributes) from December 2010 to December 2011.",
          "We removed 135,080 rows with no CustomerID, 5,225 duplicates, and 8,912 cancelled or invalid rows, leaving 392,692 clean transactions from 4,338 customers.",
        ],
      },
      {
        title: "RFM features",
        body: [
          "For each customer we computed Recency (days since last purchase, relative to 10 Dec 2011), Frequency (number of invoices), and Monetary (total spend).",
          "The features were heavily skewed, so we applied a log1p transform and StandardScaler before clustering. Outliers were kept, because they are real high-value customers.",
          "Exploration showed a strong Frequency–Monetary relationship (Spearman 0.81), and the top 20% of customers generate 74.66% of revenue.",
        ],
      },
      {
        title: "Model selection",
        body: [
          "We tested K from 2 to 8 using the elbow method and silhouette scores. K=2 scored highest (0.8958) but was too general to act on, so we selected K=4 (silhouette 0.6164).",
          "K-Means (random_state=42, n_init=10) outperformed Agglomerative clustering at the same K (0.6164 vs 0.5820). PCA projection to 2D explains 85.7% of the variance.",
        ],
      },
      {
        title: "Customer segments",
        body: [
          "Regular customers: 3,060 (70.5%), buying every ~44 days with an average spend of £1,353.",
          "Inactive / low-engagement: 1,061 (24.5%), last purchase ~249 days ago with an average spend of £476.",
          "Active high-value: 204 (4.7%), frequent buyers averaging £12,691.",
          "Exceptional high-value: 13 (0.3%), averaging 83 orders and £127,188 each.",
          "High-value segments are about 5% of customers but drive a large share of revenue, which points to targeted retention and win-back campaigns.",
        ],
      },
      {
        title: "Limitations and future work",
        body: [
          "Future work includes trying DBSCAN and other K values, adding richer behavioral features, and turning the segments into a CRM dashboard.",
        ],
      },
    ],
    media: [
      {
        src: "/projects/customerscope/clusters.png",
        kind: "image",
        alt: "Cluster size distribution and PCA scatter of the four customer segments",
        caption: "Clustering results",
      },
      {
        src: "/projects/customerscope/segments.png",
        kind: "image",
        alt: "Average recency, frequency and monetary value per segment",
        caption: "Customer segments",
      },
      {
        src: "/projects/customerscope/optimal-k.png",
        kind: "image",
        alt: "Elbow method and silhouette score charts for choosing K",
        caption: "Choosing K",
      },
      {
        src: "/projects/customerscope/eda.png",
        kind: "image",
        alt: "Correlation heatmaps and outlier box plots of RFM features",
        caption: "Exploratory analysis",
      },
      {
        src: "/projects/customerscope/data-cleaning.png",
        kind: "image",
        alt: "Data cleaning steps and remaining record counts",
        caption: "Data cleaning",
      },
    ],
    documents: [
      {
        title: "CustomerScope project report",
        meta: "PDF · 58 pages · CIS 517 Data Mining",
        href: "/projects/customerscope/customerscope-report.pdf",
      },
      {
        title: "CustomerScope presentation",
        meta: "PDF · 18 slides",
        href: "/projects/customerscope/customerscope-presentation.pdf",
      },
    ],
  },
  {
    slug: "kali-pentest",
    brand: "kali",
    title: "Kali Linux Penetration Testing",
    categories: ["Cybersecurity", "Penetration Testing"],
    glyph: "shield",
    summary:
      "A hands-on security assessment in Kali Linux using sqlmap, John the Ripper, Nmap & Zenmap, and Nikto.",
    overview: [
      "A penetration testing project for the Computer Data Security and Privacy course (CIS 425). Working in Kali Linux, we used four tools that cover different areas of an assessment: database security, password security, network reconnaissance, and web server analysis.",
      "For each tool we ran the procedure, analyzed the real scan output, and proposed countermeasures for every weakness found.",
    ],
    status: "Completed",
    team: "Team of 7 students, Computer Data Security and Privacy (CIS 425)",
    tech: ["Kali Linux", "sqlmap", "John the Ripper", "Nmap", "Zenmap", "Nikto", "Apache"],
    contributions: [
      "Ran the penetration tests hands-on in Kali Linux: sqlmap, John the Ripper, Nmap and Zenmap, and Nikto",
      "Contributed across the project, including the report and the presentation",
    ],
    links: [],
    caseStudy: [
      {
        title: "sqlmap: SQL injection",
        body: [
          "Tested the id parameter of Acunetix's intentionally vulnerable demo site (testasp.vulnweb.com). sqlmap confirmed boolean-based blind, time-based blind, and stacked-query injection, fingerprinted the back end as Microsoft SQL Server on IIS, and listed six databases including the system databases.",
          "Countermeasures: parameterized queries, least-privilege database accounts, input validation, a web application firewall, and encryption of sensitive data.",
        ],
      },
      {
        title: "John the Ripper: password cracking",
        body: [
          "Hashed sample passwords with MD5 and ran a dictionary attack against them. The weak password was cracked within seconds, showing how quickly common passwords fall.",
          "Countermeasures: strong password policies, slow hashing algorithms such as bcrypt instead of MD5, account lockout, and multi-factor authentication.",
        ],
      },
      {
        title: "Nmap & Zenmap: network reconnaissance",
        body: [
          "Scanned scanme.nmap.org, the host the Nmap project provides for testing, with basic, fast (-F), version (-sV), OS (-O), and aggressive (-A) scans. We found four open ports, including an outdated OpenSSH service and two non-standard ports, and a Linux OS fingerprint. The Zenmap topology view traced the 20-hop route to the target.",
          "Countermeasures: close unnecessary ports, keep SSH updated and restricted, hide service banners, and limit OS fingerprinting.",
        ],
      },
      {
        title: "Nikto: web server scanning",
        body: [
          "Set up an Apache web server in Kali as a local target and scanned it with Nikto to check for missing HTTP security headers, server information disclosure, and exposed directories.",
          "Countermeasures: keep the server updated, add security headers, disable directory listing and unneeded HTTP methods, and enforce modern TLS.",
        ],
      },
      {
        title: "Challenges",
        body: [
          "Configuring the tools and getting the Apache server reachable took several attempts. We solved this by reconfiguring services, repeating scans to verify results, and working from the official documentation.",
        ],
      },
    ],
    media: [
      {
        src: "/projects/kali-pentest/overall-results.png",
        kind: "image",
        alt: "Summary slide of the overall penetration testing results",
        caption: "Overall results",
      },
      {
        src: "/projects/kali-pentest/sqlmap-results.png",
        kind: "image",
        alt: "sqlmap output showing the vulnerable id parameter and the enumerated databases",
        caption: "sqlmap",
      },
      {
        src: "/projects/kali-pentest/john-results.png",
        kind: "image",
        alt: "John the Ripper cracking an MD5 password hash",
        caption: "John the Ripper",
      },
      {
        src: "/projects/kali-pentest/nmap-scan.png",
        kind: "image",
        alt: "Zenmap aggressive scan output showing open ports and services",
        caption: "Nmap & Zenmap scan",
      },
      {
        src: "/projects/kali-pentest/nmap-topology.png",
        kind: "image",
        alt: "Zenmap traceroute output and network topology view",
        caption: "Traceroute & topology",
      },
    ],
    documents: [
      {
        title: "Kali Linux penetration testing presentation",
        meta: "PDF · 13 slides · CIS 425 Data Security",
        href: "/projects/kali-pentest/kali-presentation.pdf",
      },
    ],
  },
  {
    slug: "homecare",
    brand: "homecare",
    title: "HomeCare+",
    categories: ["Software Engineering", "Healthcare", "Arduino"],
    glyph: "heart",
    summary:
      "An accessible remote patient monitoring system, designed end to end and prototyped in Figma and on Arduino.",
    overview: [
      "HomeCare+ is a remote patient monitoring system for people with chronic conditions or limited mobility, their families, and their healthcare providers. It was developed as the Software Engineering course project (CS 411) and later written up as a research paper.",
      "The project covers the full design process: a project management plan, requirements specification, software design specification, and test plan, plus two prototypes. The app experience was designed in Figma, and a separate Arduino demonstrator lets a patient request help with an infrared remote.",
    ],
    status: "Completed",
    team: "Team of 6 students, Software Engineering (CS 411)",
    tech: ["Figma", "Arduino", "C++", "Arduino Uno", "IRremote", "I2C LCD", "PIR Motion Sensor"],
    contributions: [
      "Built the Arduino demonstrator and wrote its code",
      "Contributed to the project documents throughout: management plan, requirements specification, design specification, and test plan",
    ],
    links: [],
    caseStudy: [
      {
        title: "The problem",
        body: [
          "Patients with chronic illnesses or disabilities may struggle to attend frequent appointments or tell caregivers what they need right away. Families and medical staff also need different views of the same patient information.",
        ],
      },
      {
        title: "System design",
        body: [
          "The design separates four roles: patients, family caregivers, medical caregivers, and administrators, each with its own screens and access boundaries.",
          "The planned pathway runs from a wearable reading through a mobile gateway and a backend validation service to a threshold-rules engine that notifies the right people. The data model covers users, devices, measurements, threshold rules, alerts, messages, reports, and audit logs.",
          "The test plan maps each requirement area to component, integration, usability, security, and acceptance tests.",
        ],
      },
      {
        title: "Figma prototype",
        body: [
          "High-fidelity screens for the patient dashboard, health readings, emergency alerts, caregiver responses, and health reports. Patient-facing screens keep readings and assistance controls simple and readable.",
        ],
      },
      {
        title: "Arduino demonstrator",
        body: [
          "Built on an Arduino Uno with a PIR motion sensor, an IR receiver and remote, a 16×2 I2C LCD, a buzzer, and an LED.",
          "Patients press a number on the remote to send a request (water, food, medicine, bathroom, pain, call family), and the LCD and buzzer show it. A dedicated button triggers an emergency alert, and the motion sensor raises a warning when movement is detected.",
        ],
      },
      {
        title: "Scope",
        body: [
          "The Figma screens and the Arduino demonstrator were built as separate prototypes and were not connected into one end-to-end system. Integration, usability testing, and clinical evaluation are future work.",
        ],
      },
    ],
    media: [
      {
        src: "https://embed.figma.com/proto/4p7RGI0jkFZfK7CKuGGGjy/Caregiver-F-Dashboard?embed-host=share&scaling=scale-down&content-scaling=fixed&hide-ui=1",
        kind: "embed",
        alt: "Interactive HomeCare+ Figma prototype",
        caption: "Interactive Figma prototype",
        link: { label: "Open", href: "https://www.figma.com/proto/4p7RGI0jkFZfK7CKuGGGjy/Caregiver-F-Dashboard" },
      },
      {
        src: "/projects/homecare/figma-screens.png",
        kind: "image",
        alt: "HomeCare+ Figma screens: dashboard, readings, login, alert response, and health report",
        caption: "Figma screens",
        fit: "contain",
      },
      {
        src: "/projects/homecare/demo.mp4",
        kind: "video",
        alt: "The Arduino demonstrator running, showing its status on the LCD",
        caption: "Arduino demo",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/HomeCare" },
      },
      {
        src: "/projects/homecare/circuit.png",
        kind: "image",
        alt: "Circuit diagram of the Arduino demonstrator",
        caption: "Circuit design",
        fit: "contain",
      },
      {
        src: "/projects/homecare/arduino-prototype.png",
        kind: "image",
        alt: "Photo of the assembled Arduino prototype",
        caption: "Assembled prototype",
        fit: "contain",
      },
    ],
    documents: [
      {
        title: "HomeCare+ research paper",
        meta: "PDF · 5 pages · CS 411 Software Engineering",
        href: "/projects/homecare/homecare-paper.pdf",
      },
    ],
  },
  {
    slug: "rajiaha",
    brand: "rajiaha",
    title: "Raji'aha (Raj3ha)",
    categories: ["Human-Computer Interaction", "UX Design", "Figma"],
    glyph: "search",
    summary:
      "A lost-and-found platform for university campuses, designed with a user-centered process and exhibited at the Future Innovations Exhibition.",
    overview: [
      "Raji'aha (رجّعها) is a lost-and-found platform for university campuses. Students report lost or found items, the system suggests likely matches, and owners verify their claims before an item is returned.",
      "It was the Human-Computer Interaction course project at Imam Abdulrahman Bin Faisal University (Jubail), supervised by Ms. Hanan Aljasim, with Shahed leading the team of 7. The work was written up as an IEEE-format paper and presented at the Future Innovations Exhibition.",
    ],
    status: "Completed",
    team: "Team of 7 students, Human-Computer Interaction course",
    tech: [
      "Figma",
      "User-Centered Design",
      "Usability Testing",
      "Heuristic Evaluation",
      "User Interviews",
      "Paper Prototyping",
      "Surveys",
    ],
    contributions: [
      "Team leader: coordinated the team of 7 through every phase of the project",
      "Worked across the whole project: user interviews, sketches, Figma prototyping, heuristic evaluation, usability testing, and the research paper",
    ],
    links: [],
    caseStudy: [
      {
        title: "The problem",
        body: [
          "On campus, lost items are usually handled through scattered social-media posts and notice boards, so reports are easy to miss and returning an item to its owner is slow and unreliable.",
        ],
      },
      {
        title: "User-centered design process",
        body: [
          "The project followed User-Centered Design in three phases: pre-design, design, and testing.",
          "Pre-design: 10 online interviews with students to understand how they currently look for lost items and what frustrates them.",
          "Design: paper sketches, then a refined Figma prototype, then a high-fidelity interactive prototype.",
        ],
      },
      {
        title: "Key features",
        body: [
          "Confidence-based smart matching between lost and found reports, an interactive campus map, in-app messaging, and an ownership verification flow for claiming items.",
          "A Sustainability Impact Dashboard with gamified rewards encourages reporting found items, and push notifications keep users updated.",
        ],
      },
      {
        title: "Evaluation",
        body: [
          "Heuristic evaluation against Nielsen's 10 heuristics found issues with unclear progress, terminology, inconsistent buttons, weak validation, a cluttered dashboard, and missing help. These were fixed with a progress bar, simpler language, cancel/edit/delete options, standardized buttons, validation and error messages, a cleaner dashboard, and an FAQ.",
          "Five task-based usability tests with students from different majors, followed by a questionnaire with 58 respondents: 91.4% found the interfaces clear, 89.7% found the matched-item comparison clear, and 93.1% said the confirmation screen needed no changes.",
        ],
      },
      {
        title: "Future work",
        body: [
          "Participants suggested a \"Save as Draft\" option, reminder notifications, and better filtering for future iterations.",
        ],
      },
    ],
    media: [
      {
        src: "https://embed.figma.com/proto/NUzaeWzRh6wOyJHZlLfC5u/Raji%E2%80%99aha-%E2%80%93-Sustainability?node-id=1-2058&embed-host=share&scaling=scale-down&content-scaling=fixed&hide-ui=1",
        kind: "embed",
        alt: "Interactive Raji'aha Figma prototype",
        caption: "Interactive Figma prototype",
        link: {
          label: "Open",
          href: "https://www.figma.com/proto/NUzaeWzRh6wOyJHZlLfC5u/Raji%E2%80%99aha-%E2%80%93-Sustainability?node-id=1-2058",
        },
      },
      {
        src: "/projects/rajiaha/screens.png",
        kind: "image",
        alt: "Final Raji'aha screens: home, report lost item, report found item, and campus map",
        caption: "Final screens",
        fit: "contain",
      },
      {
        src: "/projects/rajiaha/exhibition.jpg",
        kind: "image",
        alt: "The Raji'aha booth at the Future Innovations Exhibition, with the prototype on a screen and the poster on the wall",
        caption: "Future Innovations Exhibition",
        fit: "contain",
      },
      {
        src: "/projects/rajiaha/poster.jpg",
        kind: "image",
        alt: "Raji'aha research poster",
        caption: "Exhibition poster",
        fit: "contain",
      },
    ],
    documents: [
      {
        title: "Raji'aha research paper (IEEE format)",
        meta: "PDF · 7 pages · Human-Computer Interaction",
        href: "/projects/rajiaha/rajiaha-paper.pdf",
      },
      {
        title: "Exhibition poster",
        meta: "PDF · 1 page",
        href: "/projects/rajiaha/rajiaha-poster.pdf",
      },
    ],
  },
  {
    slug: "travel-booking-system",
    brand: "travel",
    title: "Travel Booking System",
    categories: ["Automata Theory", "Formal Languages", "Compiler Design"],
    glyph: "plane",
    summary:
      "Modeling and validating travel booking workflows with formal languages, a DFA, a context-free grammar, and ANTLR4.",
    overview: [
      "A Language Theory & Finite Automata project (CS 422 – CS303) that treats a travel booking workflow as a formal language. Every user action (login, search, select a flight, pay, and so on) is a symbol, and a booking is valid only if its sequence of actions belongs to the language.",
      "We defined the language, built a DFA that accepts exactly the valid bookings, wrote the matching context-free grammar, and implemented it in ANTLR4 to tokenize, parse, and accept or reject booking sequences.",
    ],
    status: "Completed",
    team: "Team of 5 students, Language Theory & Finite Automata (CS 422 – CS303)",
    tech: ["ANTLR4", "Java", "Graphviz", "DFA", "Context-Free Grammar"],
    contributions: [
      "Worked across the whole project: the language definition, the DFA, the context-free grammar, the ANTLR4 implementation, the report, and the poster",
    ],
    links: [],
    caseStudy: [
      {
        title: "Language definition",
        body: [
          "The full alphabet has 13 booking actions: login, search, selectFlight, selectHotel, addInsurance, addBaggage, addCarRental, enterPassengers, review, modify, confirm, pay, and logout.",
          "L = login search selectFlight [selectHotel]? [optionalServices]* enterPassengers review [modify review]* confirm pay [logout]?",
          "The rules capture real business constraints: a flight must be selected before any extras, modify can only follow a review, and a booking must be confirmed before payment. For example, \"login search selectFlight confirm pay\" is rejected because passenger details and review are missing.",
        ],
      },
      {
        title: "Simplified language",
        body: [
          "For modeling, the alphabet was reduced to five symbols: login, selectFlight, selectHotel, addExtra, and pay.",
          "L_simplified = login [selectFlight | selectHotel]+ [addExtra]? pay. Every booking starts with login, selects at least one flight or hotel, may add one extra, and ends with pay.",
        ],
      },
      {
        title: "DFA",
        body: [
          "Six states: q0 (start), q1 (logged in), q2 (selection made), q3 (extra added), q4 (paid, accepting), and qd (dead state for any invalid move).",
          "q2 loops on selectFlight and selectHotel, so selections can repeat in any order, and both q2 and q3 move to q4 on pay. The diagram was generated with Graphviz.",
        ],
      },
      {
        title: "Grammar",
        body: [
          "G = (V, Σ, R, S) with V = {S, A, B, C}. The production rules force at least one selection before extras or payment: S → login A; A → selectFlight B | selectHotel B; B → selectFlight B | selectHotel B | addExtra C | pay; C → addExtra C | pay.",
          "Example derivation: S ⇒ login A ⇒ login selectFlight B ⇒ login selectFlight addExtra C ⇒ login selectFlight addExtra pay.",
        ],
      },
      {
        title: "ANTLR4 implementation",
        body: [
          "The full language was implemented as an ANTLR4 grammar (TravelBooking.g4). Lexer rules turn each of the 13 actions into a token and skip whitespace, and parser rules enforce the order: booking → login search selectFlight selectHotel? optionalServices* enterPassengers reviewBlock confirm pay logout? EOF, where reviewBlock → review (modify review)*.",
          "Lexical analysis tokenizes the input, and syntax analysis builds a parse tree that either accepts the booking or reports where the order breaks. A sample booking (login, search, selectFlight, enterPassengers, review, confirm, pay) was accepted.",
        ],
      },
    ],
    media: [
      {
        src: "/projects/travel-booking/poster.png",
        kind: "image",
        alt: "Project poster: booking lifecycle, key concepts, DFA, grammar, and an ANTLR4 sample run",
        caption: "Project poster",
        fit: "contain",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/TravelBooking" },
      },
      {
        src: "/projects/travel-booking/dfa.png",
        kind: "image",
        alt: "DFA for the simplified travel booking language, states q0 to q4 and dead state qd",
        caption: "DFA diagram",
        fit: "contain",
      },
      {
        src: "/projects/travel-booking/transition-table.png",
        kind: "image",
        alt: "DFA transition table for all states and symbols",
        caption: "Transition table",
        fit: "contain",
      },
    ],
    documents: [
      {
        title: "Travel Booking System report (Phases 1 & 2)",
        meta: "PDF · 15 pages · CS 422 – CS303 Automata",
        href: "/projects/travel-booking/travel-booking-report.pdf",
      },
      {
        title: "Project poster",
        meta: "HTML · opens in the browser",
        href: "/projects/travel-booking/poster.html",
      },
    ],
  },
  {
    slug: "chat-encryption",
    brand: "chat",
    title: "Secure Chat Encryption Benchmark",
    categories: ["Algorithm Analysis", "Cryptography", "Python"],
    glyph: "shield",
    summary:
      "AES vs ChaCha20 vs RSA: benchmarking three ciphers on real text to decide which one a chat app should use, and checking the results against their complexity.",
    overview: [
      "Chat apps encrypt every message before it leaves the phone, so the cipher has to stay fast as messages grow. This project implemented three ciphers from three design families, ran them on real text of increasing size, and compared the measured running times with their theoretical complexity.",
      "It was the course project for Algorithm Analysis & Design (CS412) at Imam Abdulrahman Bin Faisal University, Fall 2025.",
    ],
    status: "Completed",
    team: "Team of 4 students, Algorithm Analysis & Design (CS412)",
    tech: ["Python", "PyCryptodome", "AES-256", "ChaCha20", "RSA-2048"],
    contributions: [
      "Worked across the whole project: implementing and benchmarking the three ciphers, the complexity analysis, the report, and the poster",
    ],
    links: [],
    caseStudy: [
      {
        title: "The algorithms",
        body: [
          "AES-256 in CFB mode: a symmetric block cipher built on a substitution–permutation network, Θ(n).",
          "ChaCha20: a symmetric stream cipher built only from add–rotate–XOR operations, Θ(n).",
          "RSA-2048 with OAEP padding: a public-key cipher based on modular exponentiation. Each 214-byte block needs one 2048-bit exponentiation, so the cost is Θ(n·k²): linear in message size, but with a very large constant.",
        ],
      },
      {
        title: "Method",
        body: [
          "Real text from the Amazon Fine Food Reviews dataset (about 500K reviews, Kaggle), cut to 2, 6, 20, 40, and 60 KB.",
          "Each size was encrypted and decrypted 100 to 3000 times and averaged with Python's perf_counter, and every trial checked that decryption returned the original text. Runs with different repetition counts gave almost the same averages, so the measurements are stable.",
        ],
      },
      {
        title: "Results",
        body: [
          "At 60 KB, ChaCha20 encrypted in 0.12 ms, AES in 1.01 ms, and RSA in 110.5 ms: ChaCha20 was about 9× faster than AES and about 950× faster than RSA. The ranking never changed as the input grew.",
          "All three grow linearly, as the analysis predicts: time per KB levels off to a constant. RSA decryption was about 6× slower than its encryption because its private exponent is far longer than the public one.",
          "One RSA trial took about two hours, most likely because the laptop went to sleep mid-run. It was identified as an outlier and excluded rather than allowed to distort the average.",
        ],
      },
      {
        title: "Recommendation",
        body: [
          "Hybrid encryption, the way real messengers work: RSA only to exchange a short session key, then ChaCha20-Poly1305 (best on phones) or AES-GCM (best on CPUs with AES hardware) to encrypt the messages.",
        ],
      },
    ],
    media: [
      {
        src: "/projects/chat-encryption/encryption-time.png",
        kind: "image",
        alt: "Line chart of average encryption time against input size on a log scale for RSA, AES, and ChaCha20",
        caption: "Encryption time vs input size",
        fit: "contain",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/ChatEncryption" },
      },
      { src: "/projects/chat-encryption/decryption-time.png", kind: "image", alt: "Line chart of average decryption time against input size on a log scale", caption: "Decryption time vs input size", fit: "contain" },
      { src: "/projects/chat-encryption/time-per-kb.png", kind: "image", alt: "Chart showing time per KB leveling off to a constant for all three ciphers", caption: "Time per KB: linear growth", fit: "contain" },
      { src: "/projects/chat-encryption/speedup.png", kind: "image", alt: "Bar chart: AES is 109 times and ChaCha20 950 times faster than RSA at 60 KB", caption: "Speed-up vs RSA at 60 KB", fit: "contain" },
      { src: "/projects/chat-encryption/terminal-output.png", kind: "image", alt: "Terminal output of the 2000-trial benchmark run", caption: "Benchmark run (2000 trials)", fit: "contain" },
      { src: "/projects/chat-encryption/poster.jpg", kind: "image", alt: "Secure Chat Encryption Benchmark poster", caption: "Project poster", fit: "contain" },
    ],
    documents: [
      { title: "Project report", meta: "PDF · 11 pages · CS412 Algorithm Analysis & Design", href: "/projects/chat-encryption/chat-encryption-report.pdf" },
      { title: "Project poster", meta: "PDF · 1 page", href: "/projects/chat-encryption/chat-encryption-poster.pdf" },
    ],
  },
  {
    slug: "gaming-cafe-management",
    brand: "pixel",
    title: "Pixel & Play Café",
    categories: ["Java", "Desktop App", "Databases"],
    glyph: "gamepad",
    summary:
      "A gaming café management system in Java Swing and MySQL: orders, table and game reservations, and a digital wallet with reward points.",
    overview: [
      "Pixel & Play is a café that brings together card and board games, console and VR games, and a coffee menu. Like many cafés, it took reservations over WhatsApp, which led to missed or overlapping bookings, no order history, and no way to reward regular customers.",
      "The team built a desktop system to organize reservations, take orders during play, and reward loyal customers. It was a joint project for Object-Oriented Programming 2 (CS 321) and Databases (CIS 235) at Imam Abdulrahman Bin Faisal University. A web version of the app lets visitors try it in the browser.",
    ],
    status: "Completed",
    team: "Team of 5 students, OOP 2 (CS 321) and Databases (CIS 235)",
    tech: ["Java", "Java Swing", "MySQL", "JDBC", "SQL", "Maven"],
    contributions: [
      "Worked across the whole project: the Java Swing interface, the MySQL database, and the presentation",
    ],
    links: [{ label: "Live demo", href: "/projects/gaming-cafe/demo.html" }],
    caseStudy: [
      {
        title: "Features",
        body: [
          "Customers log in, order drinks and desserts from the café menu while they play, and pay with their wallet balance or with points.",
          "Tables can be reserved on the upper or lower floor (50 SAR per person, 10% off for groups over 6). Board, card, console, and VR games can be booked by the hour, or a free hour can be redeemed with points. A My Reservations screen shows table and game bookings in tabs.",
          "Every purchase earns points (1 point per 10 SAR). The wallet shows balance and points, lets customers add balance, convert points to balance, and redeem a free drink.",
        ],
      },
      {
        title: "Database",
        body: [
          "A MySQL database with tables for users, customers, wallets, menu items, table reservations, games, game reservations, login history, and wallet update history.",
          "It also includes a view of table reservations, a discount-rate function, a stored procedure for adding to the wallet, and a trigger that logs every balance change. The app connects through JDBC.",
        ],
      },
      {
        title: "Challenges",
        body: [
          "Building a clean Java Swing layout required practice with layout managers and reusing tested components.",
          "Reservations, wallet balance, and points initially caused logic errors, which were resolved with an object-oriented design that separates data handling from the UI. Performance issues when running several tasks at once were resolved by optimizing loops and removing redundant code.",
        ],
      },
    ],
    media: [
      {
        src: "/projects/gaming-cafe/demo.html",
        kind: "embed",
        alt: "Interactive web demo of the Pixel & Play Café app",
        caption: "Live demo: log in with john / 1234",
        link: { label: "Code", href: "https://github.com/shahedalswiket-sketch/GamingCafe" },
      },
      { src: "/projects/gaming-cafe/menu.png", kind: "image", alt: "Main menu of the Pixel & Play Café app", caption: "Main menu", fit: "contain" },
      { src: "/projects/gaming-cafe/order.png", kind: "image", alt: "New order screen with the café menu and order total", caption: "New order", fit: "contain" },
      { src: "/projects/gaming-cafe/games.png", kind: "image", alt: "Available games list with prices per hour", caption: "Games", fit: "contain" },
      { src: "/projects/gaming-cafe/wallet.png", kind: "image", alt: "Wallet screen showing balance and points", caption: "Wallet", fit: "contain" },
    ],
    documents: [
      {
        title: "Pixel & Play presentation",
        meta: "PDF · 15 slides",
        href: "/projects/gaming-cafe/pixel-and-play-presentation.pdf",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
