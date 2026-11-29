import FlipbookPolaroid from "@/components/FlipbookPolaroid";
import { RESUME_URL } from "@/lib/events";

const journey = [
  {
    tag: "Enterprise & EdTech",
    title: "HM Developers",
    desc: "Architecting modular-monolith ERPs & POS systems (HM Business Suite, Eduvex | ERP & LMS) in Java 21, Spring Boot, Vue 3, and MySQL 8.4.",
    bg: "var(--yellow)",
    rot: "-2deg",
    tape: "pink",
    now: true,
  },
  {
    tag: "Full-Stack & AI",
    title: "Real-Time & Vision",
    desc: "Building Service Assure (Next.js 14 PWA, Socket.IO, Supabase, MongoDB), containerized FlyRank APIs, and applied AI / computer vision systems.",
    bg: "var(--sky)",
    rot: "1.5deg",
    tape: "",
  },
  {
    tag: "Teaching & Core",
    title: "SAKI & Sukkur IBA",
    desc: "Teaching computer science & running a 102-table ERP at SAKI Institute while pursuing BSCS '27 at Sukkur IBA University.",
    bg: "var(--pink)",
    rot: "-1deg",
    tape: "mint",
  },
];

const bookmarks = [
  { label: "main.bio", bg: "var(--yellow)" },
  { label: "journey", bg: "var(--pink)" },
  { label: "resume", bg: "var(--blue)", fg: "#fff" },
];

const externalResume = !RESUME_URL.startsWith("#");

const AboutSection = () => (
  <section id="about" className="section-padding">
    {/* Header */}
    <p className="code-comment mb-1">about me</p>
    <h2 className="pixel-title mb-10">About</h2>

    {/* Notebook page */}
    <div className="relative paper-card spiral-top p-6 pt-10 md:p-10 md:pt-12 md:pl-14">
      {/* File-tab bookmarks sticking out of the left edge */}
      <div className="hidden md:flex flex-col gap-2 absolute -left-[74px] top-10">
        {bookmarks.map((b) => (
          <span
            key={b.label}
            className="mono-label w-[78px] py-1.5 pl-2 border-[1.5px] border-[var(--ink)] border-r-0 rounded-l-[4px]"
            style={{ background: b.bg, color: b.fg ?? "var(--ink)" }}
          >
            {b.label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-10 items-start">
        <div>
          <span className="sticker bg-[var(--yellow)] mb-5 rotate-[-2deg]">main bio</span>
          <p className="font-hand text-[1.45rem] md:text-[1.6rem] leading-[1.45] text-[var(--ink)] mb-6">
            I'm a Computer Science student at Sukkur IBA University (BSCS '27) and Founder &amp; CEO of{" "}
            <span className="highlight">HM Developers</span> who loves making complicated systems feel simple. ✨ I build
            modular-monolith ERPs, school management suites, and applied AI tools people rely on daily.
          </p>
          <p className="text-[0.92rem] leading-[1.75] text-[var(--ink-2)] max-w-[560px]">
            Whether I'm migrating a 102-table legacy MS Access database to Java &amp; MySQL with zero data loss,
            teaching CS students at SAKI Institute, or wiring real-time marketplace &amp; computer vision pipelines,
            every system below started as a real problem sketched in a notebook like this one.
          </p>
        </div>

        <FlipbookPolaroid className="mx-auto rotate-[4deg]" caption="caught mid-build" />
      </div>

      {/* Journey as sticky notes */}
      <div className="mt-12">
        <p className="code-comment mb-5">the journey so far (newest first)</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {journey.map((j) => (
            <div key={j.title} className="sticky-note" style={{ background: j.bg, transform: `rotate(${j.rot})` }}>
              <span className={`tape ${j.tape} -top-3 left-1/2 -translate-x-1/2`} />
              <div className="flex items-center justify-between mb-2">
                <span className="mono-label">{j.tag}</span>
                {j.now && <span className="mono-label bg-[var(--ink)] text-[var(--on-ink)] px-1.5 py-0.5 rounded-[2px]">now</span>}
              </div>
              <h3 className="font-pixel text-[1.9rem] leading-none mb-2 uppercase">{j.title}</h3>
              <p className="text-[0.85rem] leading-relaxed text-[var(--ink)]">{j.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={RESUME_URL}
          {...(externalResume ? { target: "_blank", rel: "noopener noreferrer", download: "M-Hasnain-Mughal-Resume.pdf" } : {})}
          className="btn-ink no-underline"
        >
          <span className="dot"><i className="fa-solid fa-download text-[0.5rem] text-white" /></span>
          {externalResume ? "Download resume" : "Request resume"}
        </a>
        <span className="font-hand text-[1.15rem] text-[var(--ink-3)]">
          {externalResume ? "← the one-page version" : "← message me below for the latest PDF"}
        </span>
      </div>
    </div>
  </section>
);

export default AboutSection;
