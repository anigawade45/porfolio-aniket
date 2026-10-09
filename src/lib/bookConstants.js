import project1 from '../assets/Project1.png';
import project2 from '../assets/Project2.png';
import project3 from '../assets/Project3.png';
import project4 from '../assets/Project4.png';

export const TOTAL_SPREADS = 5;

export const SPREAD_NAMES = [
    { id: 'home', index: 0, chapter: 'Section 01', title: 'Introduction & Bio', folios: 'Page 1 - 2' },
    { id: 'about', index: 1, chapter: 'Section 02', title: 'About Me & Career', folios: 'Page 3 - 4' },
    { id: 'skills', index: 2, chapter: 'Section 03', title: 'Technical Skills', folios: 'Page 5 - 6' },
    { id: 'projects', index: 3, chapter: 'Section 04', title: 'Featured Projects', folios: 'Page 7 - 8' },
    { id: 'contact', index: 4, chapter: 'Section 05', title: 'Contact & Connect', folios: 'Page 9 - 10' }
];

export const PROJECTS_DATA = [
    {
        id: "01",
        title: "AI Career Coach",
        subtitle: "Intelligent Career & Resume Advisory Platform",
        period: "July 2025 – Nov 2025",
        description: "Built an AI-powered career platform providing personalized resume feedback and skill-gap analysis using Gemini AI and structured user data. Designed a normalized PostgreSQL database with Prisma and implemented secure authentication and scalable data-access workflows.",
        image: project1,
        tech: ["Next.js", "PostgreSQL", "Prisma", "Clerk", "Tailwind CSS", "Gemini AI"],
        github: "https://github.com/anigawade45",
        live: "https://sensai-orcin.vercel.app/"
    },
    {
        id: "02",
        title: "Audit Management System",
        subtitle: "Full-Stack Enterprise Audit & Compliance Suite",
        period: "Jan 2026 – July 2026",
        description: "Developed a full-stack audit management platform supporting financial workflows, reporting, and role-based access control. Designed RESTful APIs for audit logs and reporting while implementing JWT authentication and automated unit/integration testing using Jest.",
        image: project3,
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Jest"],
        github: "https://github.com/anigawade45",
        live: "https://audit-frontend-zeta.vercel.app"
    },
    {
        id: "03",
        title: "Learning Management System",
        subtitle: "Full-Stack Educational Platform & Payments",
        period: "Feb 2025 – May 2025",
        description: "Engineered a full-stack learning platform supporting course management, learner progress tracking, and video-content workflows. Integrated Stripe payments and optimized MongoDB data models for scalable course and user-management operations.",
        image: project2,
        tech: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Stripe"],
        github: "https://github.com/anigawade45",
        live: "https://lms-frontend-beta-seven.vercel.app/"
    },
    {
        id: "04",
        title: "Immersive 3D Portfolio",
        subtitle: "WebGL Interactive Experience & Skeuomorphic UI",
        period: "2026",
        description: "A high-end personal portfolio featuring 3D circular galleries, pixel transitions, and proximity-based animations. Engineered for maximum visual impact with smooth Lenis scrolling and custom skeuomorphic UI components.",
        image: project4,
        tech: ["React", "GSAP", "Tailwind CSS", "WebGL", "MUI"],
        github: "https://github.com/anigawade45",
        live: "https://porfolio-aniket-eta.vercel.app/"
    }
];
