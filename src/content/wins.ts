/**
 * Verified experience milestones & certifications.
 * The section stays hidden while this list is empty. Newest first.
 */
export type Win = { title: string; org?: string; year?: string; note?: string; link?: string; icon?: string };

export const wins: Win[] = [
  {
    title: "Founder & CEO — HM Developers",
    org: "Commercial ERP, POS & EdTech Agency",
    year: "2022–Present",
    note: "Leading architecture & delivery of HM Business Suite, Eduvex | ERP & LMS, and school management PWAs.",
    link: "https://github.com/muhammadhasnainmughal",
    icon: "fa-solid fa-rocket",
  },
  {
    title: "FlyRank Backend Engineer Internship",
    org: "FlyRank",
    year: "2026",
    note: "Built containerized Node.js, Express & PostgreSQL RESTful Task Management APIs orchestrated with Docker.",
    link: "https://github.com/muhammadhasnainmughal/CRUD-API",
    icon: "fa-solid fa-server",
  },
  {
    title: "CS Teacher & Lead System Engineer",
    org: "SAKI Institute of Science & Technology, Sukkur",
    year: "2020–Present",
    note: "Teaching computer science while maintaining a 102-table MS Access ERP, Firebase cloud sync & Spring Boot LMS.",
    icon: "fa-solid fa-chalkboard-user",
  },
  {
    title: "Diploma in Digital Marketing",
    org: "Sukkur IBA University",
    year: "2023",
    note: "Completed specialized digital strategy and marketing certification at Sukkur IBA University.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    title: "Diploma in Information Technology",
    org: "SAKI Institute of Science & Technology",
    year: "2019–2020",
    note: "Core foundation in software development, relational databases, and desktop systems.",
    icon: "fa-solid fa-laptop-code",
  },
];
