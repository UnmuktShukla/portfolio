const tools = [
  "LangGraph",
  "Python",
  "Django",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Docker",
  "ODBC",
  "Windows services",
  "REST",
  "TypeScript",
  "React",
  "Next.js",
  "Electron",
];

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className={`flex shrink-0 items-center ${hidden ? "ticker-dup" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {tools.map((tool) => (
        <li key={tool} className="flex items-center">
          <span className="px-6 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-none tracking-[-0.03em] whitespace-nowrap transition-colors duration-150 hover:text-accent">
            {tool}
          </span>
          <span aria-hidden="true" className="text-accent">
            ✳
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  return (
    <section
      aria-label="Tools I work with"
      className="ticker border-y border-ink py-5"
    >
      <div className="ticker-track">
        <Run />
        <Run hidden />
      </div>
    </section>
  );
}
