const techGroups = [
  {
    label: "Languages",
    icon: "fa-solid fa-code",
    bg: "var(--yellow)",
    tape: "",
    tools: ["Java", "Python", "TypeScript", "JavaScript", "PHP", "C", "C++", "SQL", "HTML", "CSS", "Bash", "VBA"],
  },
  {
    label: "Frontend",
    icon: "fa-solid fa-window-maximize",
    bg: "var(--sky)",
    tape: "pink",
    tools: ["React", "Next.js", "TanStack Start", "Vue 3", "Vite", "Tailwind CSS", "Shadcn UI", "Bootstrap 5", "Thymeleaf", "HTMX"],
  },
  {
    label: "Backend",
    icon: "fa-solid fa-server",
    bg: "var(--mint)",
    tape: "lilac",
    tools: ["Spring Boot", "Spring Security", "Node.js", "Express", "Flask", "PHP", "Socket.IO", "Flyway", "JWT", "REST APIs"],
  },
  {
    label: "Database",
    icon: "fa-solid fa-database",
    bg: "var(--peach)",
    tape: "blue",
    tools: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Supabase", "Firebase", "Oracle SQL Developer", "MS Access", "Hibernate JPA"],
  },
  {
    label: "AI & ML",
    icon: "fa-solid fa-brain",
    bg: "var(--pink)",
    tape: "mint",
    tools: ["OpenAI API", "PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "MediaPipe", "LangChain", "LangGraph", "CNN"],
  },
  {
    label: "Other",
    icon: "fa-solid fa-toolbox",
    bg: "var(--lilac)",
    tape: "",
    tools: ["Git", "GitHub", "Docker", "Maven", "Linux", "VS Code", "NetBeans", "Postman", "Raylib"],
  },
  {
    label: "AI Assistants",
    icon: "fa-solid fa-wand-magic-sparkles",
    bg: "var(--yellow)",
    tape: "striped",
    tools: ["ChatGPT", "Gemini", "Claude", "Antigravity CLI"],
  },
];

const rotations = ["-1.5deg", "1deg", "-0.5deg", "1.5deg", "-1deg", "0.5deg", "-1.2deg"];

const ToolsSection = () => (
  <section id="tools" className="section-padding">
    <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
      <div>
        <p className="code-comment mb-1">what's in my toolbox</p>
        <h2 className="pixel-title">Tech Stack</h2>
      </div>
      <p className="font-hand text-[1.25rem] text-[var(--ink-2)] max-w-[300px] rotate-[-2deg]">
        the stuff I reach for when I open a blank file ✏️
      </p>
    </div>

    {/* Index cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {techGroups.map((g, i) => (
        <div
          key={g.label}
          className="tilt relative bg-[var(--paper-2)] border-[1.5px] border-[var(--ink)] rounded-[4px] transition-transform duration-300"
          style={{ transform: `rotate(${rotations[i % rotations.length]})`, boxShadow: "3px 3px 0 var(--ink)" }}
        >
          <span className={`tape ${g.tape} -top-3 right-6 rotate-[8deg]`} />
          {/* Colored header band like an index card */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b-[1.5px] border-[var(--ink)]" style={{ background: g.bg }}>
            <i className={`${g.icon} text-[0.8rem]`} />
            <span className="mono-label text-[0.68rem]">{g.label}</span>
            <span className="ml-auto font-mono text-[0.6rem] text-[var(--ink-2)]">{String(g.tools.length).padStart(2, "0")}</span>
          </div>
          <div
            className="px-4 py-4 flex flex-wrap gap-2"
            style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, var(--rule) 27px, var(--rule) 28px)" }}
          >
            {g.tools.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-[0.8rem] font-medium bg-[var(--surface)] border border-[var(--line)] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[2px_2px_0_var(--ink)] cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ToolsSection;
