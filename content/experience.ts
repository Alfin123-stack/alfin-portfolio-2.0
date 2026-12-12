export type Experience = {
  period: string;
  role: string;
  org: string;
  location?: string;
  points: string[];
  stack?: string[];
  certificateUrl?: string;
  certificateLabel?: string;
  certificateThumb?: string;
  proofImage?: string;
  proofLabel?: string;
};

// Ordered by recency: ongoing roles first (most recent start first),
// then past roles by most recent end date.
export const experience: Experience[] = [
  {
    period: "Jun 2025 — Present",
    role: "Academy Code Reviewer",
    org: "Dicoding Indonesia",
    points: [
      "Review 100+ student submissions per month for compliance with coding standards and best practices",
      "Deliver clear, actionable feedback that improves code quality, readability, and problem-solving skills",
      "Collaborate with the reviewer team to streamline review workflows and improve learning outcomes",
    ],
    proofImage: "/badges/reviewer-badge.webp",
    proofLabel: "Reviewer badge — Dicoding profile",
  },
  {
    period: "Oct 2024 — Present",
    role: "Discussion Squad",
    org: "Dicoding Indonesia",
    points: [
      "Help students resolve technical questions and facilitate structured discussions on course material",
      "Guide participants toward clearer understanding of technical concepts through critical thinking",
      "Recognized as \"Elite of the Month\" for outstanding contribution and engagement",
    ],
    proofImage: "/badges/discussion-squad-badge.webp",
    proofLabel: "Discussion Squad badge — Dicoding profile",
  },
  {
    period: "Feb 2026 — Jul 2026",
    role: "Fullstack Developer",
    org: "PT. Winnicode Garuda Teknologi",
    location: "Bandung, West Java · Remote",
    points: [
      "Built an AI-powered recruitment platform (CV Analyzer & Job Matching System) using Next.js, TypeScript, Supabase, and the Google Gemini API for automated resume scoring",
      "Implemented AI-driven CV parsing that extracts skills, experience, and education from PDF resumes to generate a Resume Score, ATS Score, and Overall Rating",
      "Built a recruiter dashboard with AI-based candidate ranking, interview scheduling, and automated offer letter/onboarding PDF generation",
      "Integrated Supabase Auth, Row Level Security, and real-time data across HR and candidate roles",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS"],
    certificateUrl: "/certificates/winnicode-magang-mandiri.pdf",
    certificateLabel: "Independent Internship Certificate — Grade A",
    certificateThumb: "/certificates/thumbs/winnicode.webp",
  },
  {
    period: "Feb 2026 — Jun 2026",
    role: "Web Developer & UI/UX",
    org: "VINIX7",
    location: "Sleman, Yogyakarta · Remote",
    points: [
      "Joined the Web Dev UI/UX division under the independent MSIB program, designing and building RWConnect — a digital citizen information platform",
      "Built announcement, calendar, and aspiration modules using Next.js Server Actions with SSR/ISR rendering strategies",
      "Collaborated design-to-code using Figma and implemented Supabase Auth with role-based access control (warga / ketua RW / admin)",
      "Designed and enforced Row Level Security policies to protect resident data across all tables",
    ],
    stack: ["Figma", "Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    certificateUrl: "/certificates/vinix7-keikutsertaan.pdf",
    certificateLabel: "Certificate of Participation — MSIB Mandiri",
    certificateThumb: "/certificates/thumbs/vinix7.webp",
  },
  {
    period: "Aug 2025 — Jan 2026",
    role: "React Back-End with AI Participant",
    org: "Asah, led by Dicoding in association with Accenture",
    points: [
      "Developed a full-stack application with React and Node.js for an industry-based capstone project",
      "Built a scalable system and clean REST APIs within a mentor-guided team",
      "Graduated as Top Graduate — scored 95/100 on the final capstone project",
    ],
    stack: ["React", "Node.js", "REST API", "AWS Cloud"],
    certificateUrl: "/certificates/asah-react-backend-ai.pdf",
    certificateLabel: "Certificate of Completion — Top Graduate",
    certificateThumb: "/certificates/thumbs/asah.webp",
  },
];
