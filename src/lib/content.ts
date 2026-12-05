export const profile = {
  name: "Unmukt Shukla",
  title: "Software Engineer",
  location: "Lucknow, India",
  role: "SDE-1 at Neurality Health",
  github: "https://github.com/UnmuktShukla",
  linkedin: "https://www.linkedin.com/in/unmukt-shukla-216841217",
  email: "unmukt2003shukla@gmail.com",
  summary:
    "Software engineer building AI tools, backend systems and web interfaces. SDE-1 at Neurality Health, based in Lucknow, India.",
};

export const nav = [
  { href: "#work", label: "Projects" },
  { href: "#record", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export const heroIndex = [
  { n: "01", href: "#work", label: "Projects" },
  { n: "02", href: "#record", label: "Experience" },
  { n: "03", href: "#about", label: "About" },
  { n: "04", href: "#disciplines", label: "Skills" },
] as const;

/** The hero's "What I work on" panel. */
export const focusAreas = [
  {
    n: "01",
    title: "AI & agents",
    body: "LLM agents with clear guardrails, built with LangGraph.",
    example: "Juno",
    href: "#juno",
  },
  {
    n: "02",
    title: "Backend",
    body: "APIs, databases and background jobs in Python, Django and FastAPI.",
    example: "Ticketing System",
    href: "#in-progress",
  },
  {
    n: "03",
    title: "Integrations",
    body: "Connecting existing software to the cloud with Windows services, ODBC and REST.",
    example: "Clinic Sync Service",
    href: "#clinic-sync",
  },
  {
    n: "04",
    title: "Frontend & design",
    body: "Websites and apps in React and Next.js, backed by UI/UX design experience.",
    example: "School website",
    href: "#school-site",
  },
] as const;

export const clinicSpec = [
  {
    label: "Built as",
    value: "A Windows service installed next to the clinic’s software.",
  },
  { label: "Reads from", value: "The clinic’s local database, over ODBC." },
  {
    label: "Sends to",
    value: "Our cloud platform, through REST APIs, in real time.",
  },
  {
    label: "Replaced",
    value: "A third-party sync tool that was reaching end of support.",
  },
  { label: "Scale", value: "Running across 100+ client deployments." },
  {
    label: "Also built",
    value:
      "Django workflows that book, reschedule, update and cancel appointments automatically, so staff don’t re-enter them.",
  },
] as const;

/**
 * The design side, kept as a drawer of files. Each entry is one folder: its
 * tab, the colour of its card, and what is written on it. Add a folder here
 * and it gets a tab of its own.
 */
export const designFiles = [
  {
    id: "stop-motion",
    tab: "Stop-motion",
    tone: "cream",
    title: "Small Potato Stuff",
    kind: "Personal",
    when: "2026",
    tagline: "A 74-frame stop-motion, made on paper and scanned back in.",
    stat: { label: "Frames", value: "74" },
    specs: [
      { label: "Medium", value: "Printed paper, cut by hand" },
      { label: "Captured", value: "Flatbed scans, one frame at a time" },
      { label: "Plays at", value: "6 frames a second" },
    ],
    steps: [
      {
        label: "Shot",
        body: "Filmed a short stretch of road and split the clip into single frames.",
      },
      {
        label: "Printed & cut",
        body: "Printed every frame, then cut each figure out by hand and laid it into the scene.",
      },
      {
        label: "Scanned & sequenced",
        body: "Scanned the pages, cropped each frame and played them back in order. The paper grain and the small shifts between frames stay in.",
      },
    ],
    tags: ["Stop-motion", "Print", "Paper", "Scanning"],
    credit: "Fan piece. Spider-Man and related characters © Marvel.",
  },
  {
    id: "satori-xr",
    tab: "Satori XR",
    tone: "rose",
    title: "Satori XR",
    kind: "UI / UX",
    when: "2024",
    tagline: "Interfaces for an XR studio in Chennai.",
    stat: { label: "Role", value: "UI / UX" },
    specs: [
      { label: "Studio", value: "Satori XR, Chennai" },
      {
        label: "Approach",
        value: "What each screen needs to do first, then how it looks",
      },
    ],
    tags: ["UI design", "UX", "XR"],
  },
  {
    id: "photo-club",
    tab: "Photo club",
    tone: "kraft",
    title: "Photography Club",
    kind: "Identity",
    when: "2023 — 24",
    tagline: "A year of the club’s visual identity at VIT Chennai.",
    stat: { label: "Led for", value: "1 yr" },
    specs: [
      { label: "Role", value: "Design Head" },
      { label: "Made", value: "Posters, branding and event design" },
    ],
    tags: ["Posters", "Branding", "Event design"],
  },
] as const;

export const spiderStates = [
  {
    title: "Idle",
    body: "Watches your cursor. After five seconds still, it looks around.",
  },
  {
    title: "Hang",
    body: "Let go near the top and it climbs up and hangs from a thread.",
  },
  {
    title: "Fall",
    body: "Let go anywhere else and it drops with gravity, then lands.",
  },
  { title: "Drag", body: "Pick it up at any time, whatever it was doing." },
] as const;

export const record = [
  {
    years: "2026 — now",
    role: "SDE-1",
    org: "Neurality Health",
    detail:
      "Building AI features and backend services for a healthcare product: Juno, the guardrails around its agent, and the service that syncs clinics’ software with the cloud.",
  },
  {
    years: "2025 — 26",
    role: "Junior Software Engineer",
    org: "Neurality Health",
    detail:
      "Built Juno and the Clinic Sync Service, and took both from prototype to production on systems clinics were already using.",
  },
  {
    years: "2024",
    role: "Intern, Networking & Cybersecurity",
    org: "DRDO, Hyderabad",
    detail:
      "One-month internship at the Defence Research and Development Organisation, working with real lab networks and their security.",
  },
  {
    years: "2024",
    role: "UI / UX Designer",
    org: "Satori XR, Chennai",
    detail:
      "Designed interfaces for an XR studio, starting from what each screen needs to do before deciding how it looks.",
  },
  {
    years: "2023 — 24",
    role: "Design Head",
    org: "Photography Club, VIT Chennai",
    detail:
      "Led the club’s visual identity for a year: posters, branding and event design.",
  },
  {
    years: "2021 — 25",
    role: "B.Tech, Computer Science (AI & ML)",
    org: "VIT Chennai",
    detail:
      "Computer Science with a specialisation in Artificial Intelligence and Machine Learning.",
  },
] as const;

export const disciplines = [
  {
    n: "01",
    title: "AI & agents",
    items: [
      "LangGraph",
      "LLM agents and guardrails",
      "Context management for LLMs",
      "AI tools for debugging",
    ],
  },
  {
    n: "02",
    title: "Backend",
    items: [
      "Python, Django, FastAPI",
      "PostgreSQL, Redis",
      "Background jobs, retries, caching",
      "Docker",
    ],
  },
  {
    n: "03",
    title: "Integrations",
    items: [
      "Windows services",
      "ODBC and database sync",
      "REST APIs",
      "Automating legacy workflows",
    ],
  },
  {
    n: "04",
    title: "Frontend & design",
    items: [
      "TypeScript, React, Next.js",
      "Electron desktop apps",
      "UI / UX design",
      "Typography and layout",
    ],
  },
] as const;

export const certifications = [
  "Google Cloud Digital Leader",
  "Principles of UX/UI Design, Meta",
] as const;
