/**
 * Portfolio & CV Data for jboy.dev (Fitz Jyro Calisnao)
 * Edit `projects` below to link your live project demos and repositories.
 */
window.PORTFOLIO_DATA = {
  meta: {
    filename: "fitz-jyro-calisnao-cv.pdf",
    domain: "jboy.dev",
    lastUpdated: "December 2026",
  },
  profile: {
    name: "Fitz Jyro Calisnao",
    title: "Secretariat | System Development | Documentation & Digital Solutions",
    location: "Tigbauan, Iloilo, Philippines 5021",
    phone: "09925754525",
    email: "jboycalisnao09@gmail.com",
    website: "https://jboy.dev",
    github: "https://github.com/jboycalisnao",
    summary:
      "Detail-oriented and highly organized professional with strong experience in secretariat functions, institutional documentation, and system development for school and youth organizations. Proven ability to manage records, draft resolutions, oversee fund-related documentation, and design digital systems that improve operational efficiency. Adept at bridging administrative processes and technology-driven solutions.",
  },
  projects: [
    {
      id: "usis",
      docFilename: "jboy-project-usis.pdf",
      name: "USIS — Unified School Information System",
      year: "2025 — March 2026",
      role: "Lead System Developer & Administrator",
      organization: "Leon National High School",
      summary:
        "Integrated school information ecosystem unifying the public institutional hub, registrar intelligence dashboard, and learner self-service portal.",
      highlights: [
        "Built the School Registrar Portal with SY 2026–2027 enrollment intelligence, learner tagging, bulk import, credentials, and demographic analytics.",
        "Developed the Learner Portal featuring a digital Learner Card (LRN), grades view, RFID attendance logs, enrollment history, document requests, help tickets, and Microsoft account provisioning.",
        "Designed the public Leon NHS portal connecting the School Branding Manual, Departments, Learner Support, and LMS.",
      ],
      screenshots: [
        {
          src: "img/USIS/USIS (2).png",
          title: "Unified School Hub",
          caption: "Figure 1 — Public gateway for Leon NHS integrated information systems, branding manual, departments, and learner services.",
        },
        {
          src: "img/USIS/USIS (1).png",
          title: "School Registrar Portal",
          caption: "Figure 2 — Registrar intelligence dashboard showing enrollment composition, learner counts, and demographic breakdown (anonymized demo).",
        },
        {
          src: "img/USIS/USIS (1).jpeg",
          title: "Learner Dashboard & Card",
          caption: "Figure 3 — Student portal dashboard displaying the digital Learner Card, LRN session access, and notifications (anonymized demo).",
        },
        {
          src: "img/USIS/USIS (3).png",
          title: "Learner Services Guide",
          caption: "Figure 4 — Self-service directory for RFID attendance, enrollment history, document requests, help tickets, and Microsoft Account setup.",
        },
      ],
    },
    {
      id: "ste-lab",
      docFilename: "jboy-project-ilems.pdf",
      name: "I-LEMS — Integrated Laboratory Equipment Management System",
      year: "2025 — March 2026",
      role: "System Developer",
      organization: "Leon National High School — Science Laboratory",
      summary:
        "Laboratory asset tracking, lending, and RFID/barcode kiosk platform built for the Leon NHS Science Laboratory.",
      highlights: [
        "Created the System Administrator dashboard tracking available assets, units on loan, stock alerts, domain distribution (Chemistry, Physics, General, Earth Science), and equipment health metrics.",
        "Built an RFID & Barcode Kiosk Station supporting LEONHS ID card tap and manual 12-digit LRN lookup with an offline learner roster cache.",
        "Implemented inventory management, lending workflows, and USB scanner pairing.",
      ],
      screenshots: [
        {
          src: "img/STE-LAB/STE-LAB (1).png",
          title: "Laboratory Records Dashboard",
          caption: "Figure 1 — Super Admin dashboard with asset metrics, domain distribution chart, and equipment health breakdown (anonymized demo).",
        },
        {
          src: "img/STE-LAB/STE-LAB (2).png",
          title: "RFID & Barcode Kiosk Station",
          caption: "Figure 2 — Self-service kiosk interface for RFID card tap or LRN entry with live scanner status and offline roster cache.",
        },
      ],
    },
    {
      id: "ste",
      docFilename: "jboy-project-ste.pdf",
      name: "STE Program Portal & Admissions Management",
      year: "2025 — March 2026",
      role: "System Developer",
      organization: "Leon National High School — STE Program",
      summary:
        "Official digital portal and faculty admission management system for the Science, Technology, and Engineering (STE) Program.",
      highlights: [
        "Designed the public STE Program landing portal highlighting curriculum information and admissions.",
        "Built the Faculty Portal to manage candidate records, filter by process status, admission type, requirements, and batch, and coordinate room assignments, pre-exam, and interview schedules.",
      ],
      screenshots: [
        {
          src: "img/STE/STE-LAB.png",
          title: "STE Program Public Portal",
          caption: "Figure 1 — Public landing page introducing the Leon NHS Science, Technology, and Engineering Program.",
        },
        {
          src: "img/STE/STE-LAB.jpeg",
          title: "Faculty Admission Management",
          caption: "Figure 2 — Faculty Portal database list with candidate filtering, batch assignment, and admission phase tracking (anonymized demo).",
        },
      ],
    },
  ],
  experience: [
    {
      role: "Full-Stack & Cloud Systems Developer",
      company: "Independent / Freelance (jboy.dev)",
      period: "2024 — Present",
      location: "Remote / Iloilo",
      bullets: [
        "Built and shipped web applications using React, Vite, and Tailwind CSS, deployed on Cloudflare, Vercel, and Netlify.",
        "Designed relational schemas and backend APIs with PostgreSQL, Supabase, Neon, Prisma, and Redis caching.",
        "Deployed and maintained PocketBase.io backends across PocketHost, PocketBaseCloud, and InterServer VPS.",
        "Integrated Gemini API capabilities and automated email/SMS delivery pipelines with Amazon SES, Zoho CPaaS, and SMTP.",
      ],
    },
    {
      role: "Information System Administrator & Developer",
      company: "Leon National High School",
      period: "February 2025 — March 2026",
      location: "Leon, Iloilo",
      bullets: [
        "Administered school information systems for learner records and organizational data with validated encoding workflows.",
        "Managed Google Workspace for Education Admin and Microsoft for Education Admin, including user provisioning, policies, and Microsoft Entra identity & access management.",
        "Developed cross-platform mobile tools with React Native and Expo Go, plus desktop utilities using Electron and C#.",
        "Built Python automation scripts and Arduino hardware prototypes for STEM and operational tasks; authored user manuals and led orientations.",
      ],
    },
    {
      role: "Organization Secretariat & Visual Documentation Lead",
      company: "Leon National High School",
      period: "July 2022 — March 2026",
      location: "Leon, Iloilo",
      bullets: [
        "Managed organizational records, resolutions, attendance logs, and fund-related documentation across physical and cloud archives.",
        "Designed official visual materials, publication layouts, and technical documentation assets for school programs.",
      ],
    },
  ],
  techStack: [
    {
      category: "Frontend, Mobile & Desktop",
      items: [
        { name: "React", icon: "react" },
        { name: "Vite", icon: "vite" },
        { name: "Tailwind", icon: "tailwind" },
        { name: "React Native", icon: "react" },
        { name: "Expo Go", icon: "expo" },
        { name: "Electron", icon: "electron" },
      ],
    },
    {
      category: "Languages & Hardware",
      items: [
        { name: "Python", icon: "python" },
        { name: "C#", icon: "csharp" },
        { name: "Arduino", icon: "arduino" },
      ],
    },
    {
      category: "Databases, BaaS & ORM",
      items: [
        { name: "Supabase", icon: "supabase" },
        { name: "PostgreSQL", icon: "postgres" },
        { name: "Neon", icon: "neon" },
        { name: "Prisma", icon: "prisma" },
        { name: "Redis", icon: "redis" },
        { name: "Pocketbase.io", icon: "pocketbase" },
        { name: "Pockethost", icon: "pocketbase" },
        { name: "Pocketbasecloud", icon: "pocketbase" },
      ],
    },
    {
      category: "Cloud, Hosting & VPS",
      items: [
        { name: "Cloudflare", icon: "cloudflare" },
        { name: "Vercel", icon: "vercel" },
        { name: "Netlify", icon: "netlify" },
        { name: "Docker", icon: "docker" },
        { name: "Dokploy", icon: "dokploy" },
        { name: "VPS", icon: "server" },
        { name: "Interserver VPS", icon: "server" },
        { name: "SSH", icon: "terminal" },
        { name: "Beszel", icon: "activity" },
        { name: "Datus", icon: "activity" },
      ],
    },
    {
      category: "Version Control",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "GitLab", icon: "gitlab" },
      ],
    },
    {
      category: "AI, Messaging & Email",
      items: [
        { name: "Gemini API", icon: "gemini" },
        { name: "Amazon SES", icon: "ses" },
        { name: "ZOHO Cpaas", icon: "zoho" },
        { name: "SMTP", icon: "mail" },
      ],
    },
    {
      category: "Identity & Workspace Admin",
      items: [
        { name: "Google Workspace for Education Admin", icon: "google" },
        { name: "Microsoft for Education Admin", icon: "microsoft" },
        { name: "Microsoft Entra", icon: "microsoft" },
        { name: "Canva SSO", icon: "canva" },
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science (Student)",
      institution: "West Visayas State University",
      period: "2026 — Present",
      details: "Iloilo City, Iloilo",
    },
    {
      degree: "Science, Technology, Engineering, and Mathematics (SHS Strand)",
      institution: "Leon National High School",
      period: "2024 — 2026",
      details: "Leon, Iloilo",
    },
    {
      degree: "Science, Technology, and Engineering Program (JHS Program)",
      institution: "Leon National High School",
      period: "2020 — 2024",
      details: "Leon, Iloilo",
    },
  ],
  skills: [
    {
      category: "Documentation & Ops",
      items: [
        "Technical writing and system manuals",
        "Data encoding and validation",
        "Training and system orientation facilitation",
      ],
    },
    {
      category: "Software & Tools",
      items: ["Canva", "Google Workspace", "MS Office"],
    },
    {
      category: "Certifications",
      items: ["Microsoft Digital Literacy", "NBDB Registered Author/Writer"],
    },
    {
      category: "Languages",
      items: ["Filipino", "English"],
    },
  ],
};
