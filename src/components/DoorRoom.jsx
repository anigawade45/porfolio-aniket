import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, ShieldCheck, Linkedin, Code2, Terminal, Trophy, Instagram, Mail, MessageCircle, Award } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import Folder from './Folder';
import { DOOR_ROUTES } from '../lib/routes';

import project1 from '../assets/Project1.png';
import project2 from '../assets/Project2.png';
import project3 from '../assets/Project3.png';
import project4 from '../assets/Project4.png';

import internshipCertImg from '../assets/Internship certificate.jpg';
import mernCertPdf from '../assets/MERN_Stack-certificate.pdf';
import dsaCertPdf from '../assets/certificate-sigma-40-dsa-67f7d79f6183f55a0c0f6bc6.pdf';
import sitCertPdf from '../assets/SIT_Lonavala.pdf';

// Domain-specific technologies and exhibition content hanging on the clothesline
const DOMAIN_TECHNOLOGIES = {
  // ==========================================
  // DOOR 01: TECHNICAL SKILLS (ALL SKILLS)
  // ==========================================
  "01": {
    id: "01",
    navLabel: "Skills",
    introTitle: "Technical Skills",
    introLead: "Production full-stack, distributed systems, AI media pipelines, DevOps tooling, and Core CS fundamentals aligned with my shipped engineering work.",
    theme: {
      bg: "#0b1220",
      fg: "#E2E8F0",
      acc: "#38BDF8",
      wire: "rgba(255, 255, 255, 0.45)"
    },
    items: [
      // --- 01. FRONTEND DEVELOPMENT ---
      { id: "react", category: "Frontend", name: "React.js", accent: "#61DAFB", iconType: "react" },
      { id: "nextjs", category: "Frontend", name: "Next.js", accent: "#E5E7EB", iconType: "nextjs" },
      { id: "typescript", category: "Frontend", name: "TypeScript", accent: "#3178C6", iconType: "typescript" },
      { id: "javascript", category: "Frontend", name: "JavaScript", accent: "#F7DF1E", iconType: "javascript" },
      { id: "html", category: "Frontend", name: "HTML5", accent: "#E44D26", iconType: "html" },
      { id: "css", category: "Frontend", name: "CSS3", accent: "#1572B6", iconType: "css" },
      { id: "tailwind", category: "Frontend", name: "Tailwind CSS", accent: "#38BDF8", iconType: "tailwind" },
      { id: "redux", category: "Frontend", name: "Redux", accent: "#764ABC", iconType: "redux" },
      { id: "antd", category: "Frontend", name: "Ant Design", accent: "#1677FF", iconType: "antd" },
      { id: "d3", category: "Frontend", name: "D3.js", accent: "#F9A03C", iconType: "d3" },

      // --- 02. BACKEND, CLOUD & DATABASES ---
      { id: "nodejs", category: "Backend & DB", name: "Node.js", accent: "#339933", iconType: "nodejs" },
      { id: "express", category: "Backend & DB", name: "Express.js", accent: "#9CA3AF", iconType: "express" },
      { id: "restapi", category: "Backend & DB", name: "REST APIs", accent: "#3B82F6", iconType: "restapi" },
      { id: "socketio", category: "Backend & DB", name: "Socket.io", accent: "#E5E7EB", iconType: "socketio" },
      { id: "axios", category: "Backend & DB", name: "Axios", accent: "#5A29E4", iconType: "axios" },
      { id: "redis", category: "Backend & DB", name: "Redis", accent: "#DC382D", iconType: "redis" },
      { id: "bullmq", category: "Backend & DB", name: "BullMQ", accent: "#F59E0B", iconType: "bullmq" },
      { id: "postgres", category: "Backend & DB", name: "PostgreSQL", accent: "#4169E1", iconType: "postgres" },
      { id: "mongodb", category: "Backend & DB", name: "MongoDB", accent: "#47A248", iconType: "mongodb" },
      { id: "mysql", category: "Backend & DB", name: "MySQL", accent: "#00758F", iconType: "mysql" },
      { id: "aws", category: "Backend & DB", name: "AWS S3", accent: "#FF9900", iconType: "aws" },
      { id: "docker", category: "Backend & DB", name: "Docker", accent: "#2496ED", iconType: "docker" },

      // --- 03. AI, MEDIA & DEVOPS ---
      { id: "gemini", category: "AI, Media & DevOps", name: "Gemini AI", accent: "#38BDF8", iconType: "gemini" },
      { id: "search", category: "AI, Media & DevOps", name: "Semantic Search", accent: "#14B8A6", iconType: "search" },
      { id: "prompt", category: "AI, Media & DevOps", name: "Prompt Eng.", accent: "#FBBF24", iconType: "prompt" },
      { id: "ffmpeg", category: "AI, Media & DevOps", name: "FFmpeg", accent: "#4CAF50", iconType: "ffmpeg" },
      { id: "git", category: "AI, Media & DevOps", name: "Git", accent: "#F05032", iconType: "git" },
      { id: "github", category: "AI, Media & DevOps", name: "GitHub", accent: "#E5E7EB", iconType: "github" },
      { id: "ghactions", category: "AI, Media & DevOps", name: "GitHub Actions", accent: "#2088FF", iconType: "ghactions" },
      { id: "gitlab", category: "AI, Media & DevOps", name: "GitLab", accent: "#FC6D26", iconType: "gitlab" },
      { id: "postman", category: "AI, Media & DevOps", name: "Postman", accent: "#FF6C37", iconType: "postman" },
      { id: "jest", category: "AI, Media & DevOps", name: "Jest", accent: "#C21325", iconType: "jest" },

      // --- 04. CORE CS & LANGUAGES ---
      { id: "java", category: "Core CS", name: "Java", accent: "#EF4444", iconType: "java" },
      { id: "cpp", category: "Core CS", name: "C++", accent: "#60A5FA", iconType: "cpp" },
      { id: "python", category: "Core CS", name: "Python", accent: "#FBBF24", iconType: "python" },
      { id: "npm", category: "Core CS", name: "NPM", accent: "#CB3837", iconType: "npm" },
      { id: "oop", category: "Core CS", name: "OOP", accent: "#38BDF8", iconType: "oop" },
      { id: "os", category: "Core CS", name: "Operating Systems", accent: "#94A3B8", iconType: "linux" },
      { id: "cn", category: "Core CS", name: "Computer Networks", accent: "#10B981", iconType: "networks" },
      { id: "system-design", category: "Core CS", name: "System Design", accent: "#F59E0B", iconType: "system-design" }
    ]
  },

  // ==========================================
  // DOOR 02: LICENSES & CERTIFICATIONS
  // ==========================================
  "02": {
    id: "02",
    navLabel: "Achievements & Certs",
    introTitle: "Achievements & Certificates",
    introLead: "Verified certificates, 850+ LeetCode problems solved, national hackathon podiums, and competitive honors.",
    theme: {
      bg: "#1a1418",
      fg: "#F3E8FF",
      acc: "#C084FC",
      wire: "rgba(255, 255, 255, 0.45)"
    },
    items: [
      {
        id: "cert-internship",
        name: "Web Development Internship",
        subtitle: "AI Pathshalaa · Tagowls",
        credentialId: "CIN: ACP-1208",
        date: "16 Jun 2025 – 16 Aug 2025",
        issued: "Awarded 3rd September 2025",
        level: "INTERNSHIP",
        tagline: "CERTIFICATE OF INTERNSHIP",
        desc: "Successfully completed the Web Development Internship journey at AI Pathshalaa (Tagowls), contributing to production web workflows.",
        highlights: [
          "Signed by Rohit Lohar (Founder & CEO)",
          "Co-signed by Meher Sayyed (CMO)",
          "Registered Company (CIN: ACP-1208)"
        ],
        previewType: "image",
        previewSrc: internshipCertImg,
        fileUrl: internshipCertImg,
        gradient: "linear-gradient(155deg, #272219 0%, #14110d 100%)",
        accent: "#F59E0B",
        badgeBg: "rgba(245, 158, 11, 0.2)",
        badgeFg: "#FDE68A",
        isCert: true
      },
      {
        id: "cert-fullstack",
        name: "Delta: Full Stack Web Development",
        subtitle: "Apna College",
        credentialId: "677c2348f6166b543509d390",
        date: "Certificate of Completion",
        issued: "Signed by Shradha Khapra (Co-Founder)",
        level: "MERN STACK",
        tagline: "FULL STACK WEB DEVELOPMENT",
        desc: "Comprehensive completion of Delta (Full Stack Web Development), covering HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, and MongoDB.",
        highlights: [
          "HTML5, CSS3, JavaScript & React.js",
          "Node.js, Express.js & RESTful APIs",
          "MongoDB Schema Design & Full Deployments"
        ],
        previewType: "pdf",
        previewSrc: mernCertPdf,
        fileUrl: mernCertPdf,
        gradient: "linear-gradient(155deg, #132833 0%, #0a151c 100%)",
        accent: "#38BDF8",
        badgeBg: "rgba(56, 189, 248, 0.2)",
        badgeFg: "#7DD3FC",
        isCert: true
      },
      {
        id: "cert-alpha-dsa",
        name: "Alpha: DSA with Java",
        subtitle: "Apna College",
        credentialId: "6a316b476a79b1d1970b7482",
        date: "Certificate of Completion",
        issued: "Signed by Shradha Khapra (Co-Founder)",
        level: "DSA · JAVA",
        tagline: "DATA STRUCTURES & ALGORITHMS",
        desc: "Mastery of algorithmic foundations in Java including Dynamic Programming, Graph Theory, Trees, Heaps, Recursion, and Backtracking.",
        highlights: [
          "Core Java & Object-Oriented Design",
          "Trees, Graphs, Heaps & Dynamic Programming",
          "Asymptotic Time & Space Optimization"
        ],
        previewType: "pdf",
        previewSrc: dsaCertPdf,
        fileUrl: dsaCertPdf,
        gradient: "linear-gradient(155deg, #2d2013 0%, #171009 100%)",
        accent: "#FB923C",
        badgeBg: "rgba(251, 146, 60, 0.2)",
        badgeFg: "#FDBA74",
        isCert: true
      },
      {
        id: "cert-sit-morpheus",
        name: "Project Morpheus 2026",
        subtitle: "Sinhgad Institute of Technology, Lonavala",
        credentialId: "Team PathFinders · DYPCET",
        date: "2026 · Participation Certificate",
        issued: "Institution's Innovation Council (MoE)",
        level: "HACKATHON",
        tagline: "CERTIFICATE OF PARTICIPATION",
        desc: "Participated in Project Morpheus 2026 representing D. Y. Patil College of Engineering & Technology, Kolhapur as Team PathFinders.",
        highlights: [
          "Organized by SIT Lonavala & IIC (MoE)",
          "Signed by R&D Dean & Principals",
          "Verified Official Participation QR"
        ],
        previewType: "pdf",
        previewSrc: sitCertPdf,
        fileUrl: sitCertPdf,
        gradient: "linear-gradient(155deg, #102a1d 0%, #08150f 100%)",
        accent: "#10B981",
        badgeBg: "rgba(16, 185, 129, 0.2)",
        badgeFg: "#6EE7B7",
        isCert: true
      }
    ]
  },

  // ==========================================
  // DOOR 03: FEATURED PROJECTS
  // ==========================================
  "03": {
    id: "03",
    navLabel: "Projects",
    introTitle: "Featured Projects",
    introLead: "Production full-stack applications, enterprise compliance platforms, and AI integrations built for scale and reliability.",
    theme: {
      bg: "#171a15",
      fg: "#ECFDF5",
      acc: "#A3E635",
      wire: "rgba(255, 255, 255, 0.45)"
    },
    items: [
      {
        id: "project-sensai",
        name: "Sensai AI Career Coach",
        subtitle: "Intelligent Resume & Advisory Platform",
        period: "July 2025 – Nov 2025",
        level: "AI PLATFORM",
        tagline: "NEXT.JS 14, PRISMA & GEMINI AI",
        desc: "AI-powered career platform providing personalized resume feedback, skill-gap analysis, and interview preparation using Gemini AI.",
        image: project1,
        tech: ["Next.js", "PostgreSQL", "Prisma", "Clerk", "Tailwind CSS", "Gemini AI"],
        highlights: [
          "Gemini AI Multi-Modal Advisory",
          "Normalized PostgreSQL with Prisma",
          "Clerk Authentication & Webhooks"
        ],
        live: "https://sensai-orcin.vercel.app/",
        github: "https://github.com/anigawade45",
        gradient: "linear-gradient(145deg, #2b1126 0%, #130510 100%)",
        accent: "#E879F9",
        badgeBg: "rgba(232, 121, 249, 0.2)",
        badgeFg: "#F0ABFC",
        isProject: true
      },
      {
        id: "project-audit",
        name: "Audit Management System",
        subtitle: "Enterprise Compliance & Audit Suite",
        period: "Jan 2026 – July 2026",
        level: "ENTERPRISE",
        tagline: "REACT, NODE, MONGODB & JWT",
        desc: "Full-stack audit management platform supporting financial workflows, audit trail reporting, and role-based access control with Jest testing.",
        image: project3,
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Jest"],
        highlights: [
          "Role-Based Access Control (RBAC)",
          "Stateless RESTful Audit Logging",
          "Automated Jest Unit & Integration Tests"
        ],
        live: "https://audit-frontend-zeta.vercel.app",
        github: "https://github.com/anigawade45",
        gradient: "linear-gradient(145deg, #102433 0%, #06111a 100%)",
        accent: "#38BDF8",
        badgeBg: "rgba(56, 189, 248, 0.2)",
        badgeFg: "#7DD3FC",
        isProject: true
      },
      {
        id: "project-lms",
        name: "Learning Management System",
        subtitle: "Educational Platform & Stripe Payments",
        period: "Feb 2025 – May 2025",
        level: "FINTECH & EDTECH",
        tagline: "REACT, REDUX, EXPRESS & STRIPE",
        desc: "Full-stack learning platform supporting course management, learner progress tracking, video workflows, and secure Stripe payments.",
        image: project2,
        tech: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Stripe"],
        highlights: [
          "Idempotent Stripe Webhook Checkout",
          "Atomic Redux Toolkit Course State",
          "Video Streaming & Progress Tracking"
        ],
        live: "https://lms-frontend-beta-seven.vercel.app/",
        github: "https://github.com/anigawade45",
        gradient: "linear-gradient(145deg, #2e1c10 0%, #140b05 100%)",
        accent: "#FB923C",
        badgeBg: "rgba(251, 146, 60, 0.2)",
        badgeFg: "#FDBA74",
        isProject: true
      },
      {
        id: "project-portfolio",
        name: "Immersive 3D Portfolio",
        subtitle: "WebGL Experience & Skeuomorphic UI",
        period: "2026",
        level: "CREATIVE TECH",
        tagline: "REACT, GSAP, THREE.JS & LENIS",
        desc: "Personal portfolio featuring 3D architectural doors, physics-based clothesline galleries, Lenis smooth scrolling, and custom UI components.",
        image: project4,
        tech: ["React", "GSAP", "Tailwind CSS", "WebGL", "Lenis", "Three.js"],
        highlights: [
          "Inertial Physics Clothesline Gallery",
          "Architectural 3D Aperture Doors",
          "Sub-Pixel GPU 60 FPS Transitions"
        ],
        live: "https://porfolio-aniket-eta.vercel.app/",
        github: "https://github.com/anigawade45",
        gradient: "linear-gradient(145deg, #271430 0%, #110715 100%)",
        accent: "#C084FC",
        badgeBg: "rgba(192, 132, 252, 0.2)",
        badgeFg: "#E9D5FF",
        isProject: true
      }
    ]
  },

  // ==========================================
  // DOOR 04: SOCIAL & CODING ACCOUNTS
  // ==========================================
  "04": {
    id: "04",
    navLabel: "Social Accounts",
    introTitle: "Social Accounts",
    introLead: "Connect across my software engineering profiles, competitive coding leaderboards, and direct channels.",
    theme: {
      bg: "#1d1208",
      fg: "#FEF3C7",
      acc: "#F59E0B",
      wire: "rgba(255, 255, 255, 0.45)"
    },
    items: [
      {
        id: "social-github",
        name: "GitHub",
        handle: "@anigawade45",
        badge: "CODE & REPOS",
        desc: "Open-source repositories, full-stack production apps, AI pipelines & commits.",
        url: "https://github.com/anigawade45",
        accent: "#E5E7EB",
        icon: "github"
      },
      {
        id: "social-linkedin",
        name: "LinkedIn",
        handle: "in/aniket-gawade",
        badge: "NETWORK",
        desc: "Professional experience, internship updates, certifications & connections.",
        url: "https://www.linkedin.com/in/aniket-gawade-5095b52b2/",
        accent: "#38BDF8",
        icon: "linkedin"
      },
      {
        id: "social-leetcode",
        name: "LeetCode",
        handle: "@anigawade45",
        badge: "850+ SOLVED",
        desc: "Daily DSA practice across Dynamic Programming, Graphs, Trees & contests.",
        url: "https://leetcode.com/u/anigawade45/",
        accent: "#F59E0B",
        icon: "leetcode"
      },
      {
        id: "social-gfg",
        name: "GeeksforGeeks",
        handle: "@anigawade45",
        badge: "GFG PRACTICE",
        desc: "Core CS fundamentals, algorithms, DBMS, OS & interview problem solving.",
        url: "https://www.geeksforgeeks.org/user/anigawade45/",
        accent: "#22C55E",
        icon: "gfg"
      },
      {
        id: "social-codechef",
        name: "CodeChef",
        handle: "@anigawade45",
        badge: "COMPETITIVE",
        desc: "Rated competitive programming contests, speed optimization & problem sets.",
        url: "https://www.codechef.com/users/anigawade45",
        accent: "#D97706",
        icon: "codechef"
      },
      {
        id: "social-instagram",
        name: "Instagram",
        handle: "@ani_gawade_45",
        badge: "SOCIAL",
        desc: "Behind-the-scenes builds, campus life, hackathons & personal updates.",
        url: "https://www.instagram.com/ani_gawade_45/",
        accent: "#E879F9",
        icon: "instagram"
      },
      {
        id: "social-whatsapp",
        name: "WhatsApp",
        handle: "+91 8830837435",
        badge: "DIRECT CHAT",
        desc: "Quickest way to reach me for collaborations, projects & hiring.",
        url: "https://wa.me/918830837435",
        accent: "#10B981",
        icon: "whatsapp"
      },
      {
        id: "social-email",
        name: "Email",
        handle: "anigawade05@gmail.com",
        badge: "REPLIES < 5 HRS",
        desc: "Best for internship/full-time opportunities, freelance briefs & inquiries.",
        url: "mailto:anigawade05@gmail.com",
        accent: "#60A5FA",
        icon: "email"
      }
    ]
  }
};

// Achievements shown in Door 02 alongside the 4 verified certificates
const ACHIEVEMENTS_LIST = [
  {
    id: "ach-leetcode",
    metric: "850+",
    metricLabel: "Problems Solved",
    title: "LeetCode DSA Mastery",
    org: "LeetCode · Active Solver",
    level: "ALGORITHMS",
    desc: "850+ algorithmic problems solved across Dynamic Programming, Graph Theory, Trees, Heaps & Greedy.",
    link: "https://leetcode.com/u/anigawade45/",
    accent: "#F59E0B"
  },
  {
    id: "ach-dypcet",
    metric: "RANK 1",
    metricLabel: "1st Place Overall",
    title: "100 Days Coding Challenge",
    org: "Coding Club DYPCET",
    level: "CAMPUS CHAMPION",
    desc: "Secured Rank 1 on the campus leaderboard with an unbroken 100-day coding streak and zero missed days.",
    accent: "#EAB308"
  },
  {
    id: "ach-wce",
    metric: "TOP 15",
    metricLabel: "of 1,500+ Teams",
    title: "WCE National Hackathon 2026",
    org: "Walchand College of Engineering",
    level: "NATIONAL FINALIST",
    desc: "Ranked Top 15 nationwide in an intensive 36-hour sprint building and pitching a full-stack product.",
    accent: "#10B981"
  },
  {
    id: "ach-codeshetra",
    metric: "TOP 52",
    metricLabel: "Across Maharashtra",
    title: "Codeshetra State Championship",
    org: "State-Level Contest",
    level: "STATE RANK",
    desc: "Top 52 finish among thousands of engineering programmers across Maharashtra under strict contest limits.",
    accent: "#38BDF8"
  },
  {
    id: "ach-morphosis",
    metric: "TOP 120",
    metricLabel: "National Showcase",
    title: "Project Morphosis Showcase",
    org: "National Engineering Exhibition",
    level: "INNOVATION",
    desc: "Selected among the Top 120 engineering projects nationwide for technical architecture and real-world impact.",
    accent: "#C084FC"
  }
];

// Map official vector/raster emblems in /public/tech-icons/
const ICON_MAP = {
  // Frontend
  react: '/tech-icons/react.svg',
  nextjs: '/tech-icons/nextjs.svg',
  typescript: '/tech-icons/TypeScript.svg',
  javascript: '/tech-icons/javascript.svg',
  html: '/tech-icons/html.svg',
  css: '/tech-icons/css.svg',
  tailwind: '/tech-icons/tailwind.svg',
  redux: '/tech-icons/redux.svg',
  antd: '/tech-icons/Ant Design.svg',
  d3: '/tech-icons/D3.js.svg',
  // Backend, Cloud & Databases
  nodejs: '/tech-icons/nodejs.svg',
  express: '/tech-icons/express.svg',
  restapi: '/tech-icons/restapi.svg',
  socketio: '/tech-icons/Socket.io.svg',
  axios: '/tech-icons/axios.svg',
  redis: '/tech-icons/Redis.svg',
  bullmq: '/tech-icons/bullmq-logo.png',
  postgres: '/tech-icons/postgres.svg',
  mongodb: '/tech-icons/mongodb.svg',
  mysql: '/tech-icons/mysql.svg',
  aws: '/tech-icons/AWS.svg',
  docker: '/tech-icons/Docker.svg',
  // AI, Media & DevOps
  gemini: '/tech-icons/gemini.svg',
  search: '/tech-icons/search.svg',
  prompt: '/tech-icons/prompt.svg',
  ffmpeg: '/tech-icons/ffmpeg.jpeg',
  git: '/tech-icons/Git.svg',
  github: '/tech-icons/GitHub.svg',
  ghactions: '/tech-icons/GitHub Actions.svg',
  gitlab: '/tech-icons/GitLab.svg',
  postman: '/tech-icons/Postman.svg',
  jest: '/tech-icons/Jest.svg',
  // Core CS, Languages & Awards
  java: '/tech-icons/java.svg',
  cpp: '/tech-icons/cpp.svg',
  python: '/tech-icons/python.svg',
  npm: '/tech-icons/NPM.svg',
  oop: '/tech-icons/oop.svg',
  linux: '/tech-icons/linux.svg',
  networks: '/tech-icons/networks.svg',
  'system-design': '/tech-icons/system-design.svg',
  trophy: '/tech-icons/trophy.svg',
  medal: '/tech-icons/medal.svg',
  award: '/tech-icons/award.svg'
};

// Four Focused Layers for Door 01 (Technical Skills)
const SKILL_LAYERS = [
  {
    id: 'layer-frontend',
    number: '01',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    accent: '#38BDF8',
    itemIds: [
      'react',
      'nextjs',
      'typescript',
      'javascript',
      'html',
      'css',
      'tailwind',
      'redux',
      'antd',
      'd3'
    ]
  },
  {
    id: 'layer-backend',
    number: '02',
    title: 'Backend, Cloud & DB',
    shortTitle: 'Backend & Cloud',
    accent: '#10B981',
    itemIds: [
      'nodejs',
      'express',
      'restapi',
      'socketio',
      'axios',
      'redis',
      'bullmq',
      'postgres',
      'mongodb',
      'mysql',
      'aws',
      'docker'
    ]
  },
  {
    id: 'layer-agent',
    number: '03',
    title: 'AI, Media & DevOps',
    shortTitle: 'AI, Media & DevOps',
    accent: '#C084FC',
    itemIds: [
      'gemini',
      'search',
      'prompt',
      'ffmpeg',
      'git',
      'github',
      'ghactions',
      'gitlab',
      'postman',
      'jest'
    ]
  },
  {
    id: 'layer-courses',
    number: '04',
    title: 'Core CS & Languages',
    shortTitle: 'Core CS',
    accent: '#F59E0B',
    itemIds: [
      'java',
      'cpp',
      'python',
      'npm',
      'oop',
      'os',
      'cn',
      'system-design'
    ]
  }
];

const SKILL_ITEMS_BY_ID = (DOMAIN_TECHNOLOGIES["01"]?.items || []).reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

// Pure Floating Glass Icon Tile — ONLY SVG Icon & Clean Tech Name
const TechOrbitTile = ({ item, accent, iconMap, style, className = '' }) => {
  const tileAccent = item.accent || accent;
  return (
    <div
      className={`tech-orbit-tile ${className}`}
      style={{
        '--tile-accent': `${tileAccent}80`,
        '--tile-glow': `${tileAccent}55`,
        ...style
      }}
    >
      <div className="tech-orbit-icon-wrap">
        <span className="tech-orbit-aura" aria-hidden="true" />
        <img
          src={iconMap[item.iconType] || '/tech-icons/react.svg'}
          alt={item.name}
          className="relative z-10 w-full h-full object-contain filter drop-shadow-md"
          loading="eager"
          draggable={false}
        />
      </div>
      <span className="text-[11px] sm:text-xs font-semibold text-white/90 text-center leading-tight tracking-tight truncate w-full">
        {item.name}
      </span>
    </div>
  );
};

// Kinetic Infinite Marquee Stream / Constellation Grid Row for Door 01
const LayerRow = ({ layer, layerIndex, items, iconMap, isFocused, onToggleFocus }) => {
  const isLeft = layerIndex % 2 === 0;
  // Slightly different speeds per layer so the 4 streams create organic parallax depth
  const durationSec = [30, 34, 28, 36][layerIndex % 4];

  // Ensure each half of the marquee is long enough to fill even ultra-wide screens seamlessly
  const baseSequence = items.length < 7 ? [...items, ...items] : items;

  return (
    <section
      id={layer.id}
      className={`tech-stream-layer ${isLeft ? 'from-left' : 'from-right'}`}
      style={{ animationDelay: `${0.06 + layerIndex * 0.09}s` }}
    >
      {/* Clean Row Header */}
      <div className="flex items-center justify-between mb-1 px-1 sm:px-2">
        <button
          type="button"
          onClick={() => onToggleFocus(layer.id)}
          className="group flex items-center gap-2.5 cursor-pointer text-left"
          title={isFocused ? 'Show all layers' : `Focus ${layer.title}`}
        >
          <span
            className="w-2.5 h-2.5 rounded-full flex-none transition-transform duration-300 group-hover:scale-125"
            style={{
              background: layer.accent,
              boxShadow: `0 0 12px ${layer.accent}`
            }}
          />
          <h2 className="text-xs sm:text-sm font-mono font-bold tracking-wider uppercase text-white/90 group-hover:text-white transition-colors">
            {layer.number} · {layer.title}
          </h2>
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold"
            style={{
              background: `${layer.accent}18`,
              color: layer.accent,
              border: `1px solid ${layer.accent}35`
            }}
          >
            {items.length}
          </span>
        </button>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-white/35">
          {isFocused ? 'Focused Grid' : isLeft ? '← Flowing' : 'Flowing →'}
        </span>
      </div>

      {isFocused ? (
        /* Focused Mode: Centered Floating Icon Constellation Grid with Staggered Pop-In */
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 py-6 sm:py-10 px-2">
          {items.map((item, idx) => (
            <TechOrbitTile
              key={item.id}
              item={item}
              accent={layer.accent}
              iconMap={iconMap}
              className="tech-orbit-tile-pop"
              style={{ animationDelay: `${idx * 0.055}s` }}
            />
          ))}
        </div>
      ) : (
        /* Default Mode: Seamless Alternating Kinetic Infinite Marquee Stream */
        <div className="tech-marquee-viewport">
          <div className="tech-marquee-rail" aria-hidden="true" />
          <div
            className={`tech-marquee-track ${isLeft ? 'dir-left' : 'dir-right'}`}
            style={{ animationDuration: `${durationSec}s` }}
          >
            {/* Track Half 1 */}
            <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
              {baseSequence.map((item, idx) => (
                <TechOrbitTile
                  key={`${layer.id}-a-${item.id}-${idx}`}
                  item={item}
                  accent={layer.accent}
                  iconMap={iconMap}
                />
              ))}
            </div>
            {/* Track Half 2 (Exact clone for mathematically seamless loop) */}
            <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6" aria-hidden="true">
              {baseSequence.map((item, idx) => (
                <TechOrbitTile
                  key={`${layer.id}-b-${item.id}-${idx}`}
                  item={item}
                  accent={layer.accent}
                  iconMap={iconMap}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const DoorRoom = ({ domain, isOpen, onClose }) => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  // Active domain state with instant tab switching in top navbar
  const [prevDomainProp, setPrevDomainProp] = useState(domain?.id);
  const [selectedDomainId, setSelectedDomainId] = useState(null);

  // Skill category filter state for Door 01 ("All", "Frontend", "Backend & DB", "AI & GenAI", "Core CS")
  const [skillFilter, setSkillFilter] = useState('All');
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [door02Tab, setDoor02Tab] = useState('certs');

  if (domain?.id !== prevDomainProp) {
    setPrevDomainProp(domain?.id);
    setSelectedDomainId(null);
    setSkillFilter('All');
    setSelectedProjectIdx(0);
    setDoor02Tab('certs');
  }

  const activeDomainId = selectedDomainId || domain?.id || "01";
  const [scrollProgress, setScrollProgress] = useState(0);

  // Live real-time clock state: e.g. "4:40pm • 7 November, 2026"
  const [timeString, setTimeString] = useState('');
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12 || 12;
      setTimeString(`${hours}:${minutes}${ampm}`);

      const day = now.getDate();
      const month = now.toLocaleString('en-US', { month: 'long' });
      const year = now.getFullYear();
      setDateString(`${day} ${month}, ${year}`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const domainData = DOMAIN_TECHNOLOGIES[activeDomainId] || DOMAIN_TECHNOLOGIES["01"];

  // Switch domain from top nav and keep the URL synced
  const handleSwitchDomain = (newId) => {
    setSelectedDomainId(newId);
    setSkillFilter('All');
    setSelectedProjectIdx(0);
    setDoor02Tab('certs');
    setScrollProgress(0);
    const route = DOOR_ROUTES[newId];
    if (route) navigate(route);
  };

  // Lock background page scroll while DoorRoom overlay is open (prevents double scrollbars)
  useEffect(() => {
    if (!isOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [isOpen]);

  // Keyboard shortcut: ESC to leave the room
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={containerRef}
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden overscroll-contain select-none animate-in fade-in duration-300"
      style={{
        background: domainData.theme.bg,
        color: domainData.theme.fg
      }}
    >
      {/* 1. Top Global Navigation Bar */}
      <header className="door-rn">
        <div className="door-rn__in">
          <nav aria-label="Primary">
            <ul>
              <li>
                <button type="button" onClick={() => onClose('/')}>
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-current={activeDomainId === '01' ? 'page' : undefined}
                  onClick={() => handleSwitchDomain('01')}
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-current={activeDomainId === '02' ? 'page' : undefined}
                  onClick={() => handleSwitchDomain('02')}
                >
                  Achievements &amp; Certs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-current={activeDomainId === '03' ? 'page' : undefined}
                  onClick={() => handleSwitchDomain('03')}
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-current={activeDomainId === '04' ? 'page' : undefined}
                  onClick={() => handleSwitchDomain('04')}
                >
                  Social
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onClose('/story')}
                >
                  My story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onClose('/contact')}
                >
                  Contact
                </button>
              </li>
            </ul>
          </nav>

          {/* Local Time Real-Time Clock Badge */}
          <div className="door-rn__clock" aria-label="Local time">
            <span>Local time</span>
            <b>{timeString}</b>
            <span className="d">•</span>
            <span className="d">{dateString}</span>
          </div>
        </div>
      </header>

      {/* 2. Page Intro Editorial Header */}
      <div
        className={`w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 flex flex-col flex-none ${
          activeDomainId === '02' || activeDomainId === '03' || activeDomainId === '04'
            ? 'pt-2.5 sm:pt-3.5 pb-1'
            : 'pt-5 sm:pt-7 pb-1'
        }`}
      >
        <section className="door-intro">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h1
                style={
                  activeDomainId === '02' || activeDomainId === '03' || activeDomainId === '04'
                    ? { fontSize: 'clamp(26px, 3vw, 42px)', lineHeight: 1.05 }
                    : undefined
                }
              >
                {domainData.introTitle}
              </h1>
              <p
                style={
                  activeDomainId === '02' || activeDomainId === '03' || activeDomainId === '04'
                    ? { fontSize: '13px', maxWidth: '68ch', marginTop: '4px' }
                    : undefined
                }
              >
                {domainData.introLead}
              </p>
            </div>

            {/* If on Door 02 (Achievements & Certs), toggle between Certificates & Achievements */}
            {activeDomainId === '02' && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setDoor02Tab('certs')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                    door02Tab === 'certs'
                      ? 'bg-purple-500/25 text-purple-200 border-purple-400/60 font-bold'
                      : 'bg-white/5 hover:bg-white/12 text-white/75 hover:text-white border-white/10'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Certificates</span>
                  <span className="px-1.5 rounded-full bg-white/10 text-[10px]">{domainData.items.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDoor02Tab('achievements')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                    door02Tab === 'achievements'
                      ? 'bg-amber-500/25 text-amber-200 border-amber-400/60 font-bold'
                      : 'bg-white/5 hover:bg-white/12 text-white/75 hover:text-white border-white/10'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Achievements</span>
                  <span className="px-1.5 rounded-full bg-white/10 text-[10px]">{ACHIEVEMENTS_LIST.length}</span>
                </button>
              </div>
            )}

            {/* If on Door 01 (Skills), show 4 layer focus filter pills */}
            {activeDomainId === '01' && (
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSkillFilter('All')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer active:scale-95 ${
                    skillFilter === 'All'
                      ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-400/50 shadow-sm shadow-sky-500/20'
                      : 'bg-white/5 hover:bg-white/15 text-white/75 hover:text-white border border-white/10'
                  }`}
                >
                  All Streams
                </button>
                {SKILL_LAYERS.map((layer) => {
                  const isActive = skillFilter === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSkillFilter(isActive ? 'All' : layer.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
                        isActive
                          ? 'bg-white/15 text-white border border-white/40 font-bold'
                          : 'bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 hover:border-white/25'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-none"
                        style={{ background: layer.accent, boxShadow: `0 0 8px ${layer.accent}` }}
                      />
                      <span className="font-semibold">{layer.number} · {layer.shortTitle}</span>
                      <span className="px-1.5 py-0.2 rounded-full bg-white/10 text-[10px] text-white/70">
                        {layer.itemIds.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* 3. The Interactive Exhibition Section */}
      {activeDomainId === '01' ? (
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain w-full px-4 sm:px-8 lg:px-16 py-3 custom-scrollbar"
        >
          <div className={`max-w-7xl mx-auto pb-6 ${skillFilter === 'All' ? 'space-y-4 sm:space-y-5' : 'py-2'}`}>
            {SKILL_LAYERS.filter((layer) => skillFilter === 'All' || skillFilter === layer.id).map((layer, layerIndex) => {
              const layerItems = layer.itemIds
                .map((id) => SKILL_ITEMS_BY_ID[id])
                .filter(Boolean);
              return (
                <LayerRow
                  key={`${layer.id}-${skillFilter}`}
                  layer={layer}
                  layerIndex={layerIndex}
                  items={layerItems}
                  iconMap={ICON_MAP}
                  isFocused={skillFilter === layer.id}
                  onToggleFocus={(id) => setSkillFilter((prev) => (prev === id ? 'All' : id))}
                />
              );
            })}
          </div>
        </div>
      ) : activeDomainId === '02' ? (
        door02Tab === 'achievements' ? (
          <div className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden px-4 sm:px-8 lg:px-16 flex items-center justify-center py-4">
            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ACHIEVEMENTS_LIST.map((ach, idx) => (
                <div
                  key={ach.id}
                  className="rounded-2xl p-5 border border-white/12 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 flex flex-col justify-between gap-3 relative overflow-hidden group hover:-translate-y-1"
                  style={{
                    borderColor: `${ach.accent}35`,
                    boxShadow: `0 14px 30px -12px rgba(0,0,0,0.65)`
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase"
                      style={{
                        background: `${ach.accent}20`,
                        color: ach.accent,
                        border: `1px solid ${ach.accent}45`
                      }}
                    >
                      0{idx + 1} · {ach.level}
                    </span>
                    <Trophy className="w-4 h-4 opacity-70" style={{ color: ach.accent }} />
                  </div>

                  <div>
                    <div
                      className="text-3xl font-black font-mono tracking-tight leading-none"
                      style={{ color: ach.accent }}
                    >
                      {ach.metric}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/55 mt-1">
                      {ach.metricLabel}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">{ach.title}</h3>
                    <p className="text-[11px] font-mono text-white/55 mt-0.5">{ach.org}</p>
                    <p className="text-xs text-white/75 leading-relaxed mt-2">{ach.desc}</p>
                  </div>

                  {ach.link && (
                    <a
                      href={ach.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold hover:underline pt-1"
                      style={{ color: ach.accent }}
                    >
                      <span>View Live Profile</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
        <div className="flex-1 min-h-0 w-full relative overflow-hidden">
          <ScrollStack
            itemDistance={60}
            itemStackDistance={16}
            stackPosition="4%"
            itemScale={0.045}
            baseScale={0.85}
            dimAmount={0.18}
            tiltAmount={1.5}
            holdDistance={80}
            smoothScroll={true}
            onProgress={setScrollProgress}
          >
            {domainData.items.map((cert, idx) => (
              <ScrollStackItem
                key={cert.id}
                style={{
                  background: cert.gradient,
                  border: `1px solid ${cert.accent}35`
                }}
              >
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
                  {/* Left: Crisp Full-Frame Certificate Preview (no overlapping badges) */}
                  <div className="lg:col-span-7 flex items-center justify-center">
                    <div className="relative w-full max-w-[540px] aspect-[1.414/1] max-h-[46vh] rounded-xl overflow-hidden bg-white border border-white/15 shadow-2xl">
                      {cert.previewType === 'image' ? (
                        <img
                          src={cert.previewSrc}
                          alt={`${cert.name} certificate`}
                          className="w-full h-full object-contain bg-white"
                          loading="eager"
                          draggable={false}
                        />
                      ) : (
                        <>
                          <iframe
                            src={`${cert.previewSrc}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                            title={`${cert.name} certificate preview`}
                            className="w-full h-full border-0 bg-white pointer-events-none"
                            tabIndex={-1}
                          />
                          {/* Transparent shield so wheel scrolling glides into ScrollStack smoothly */}
                          <div className="absolute inset-0 bg-transparent" aria-hidden="true" />
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right: Verified Certificate Details */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase"
                          style={{
                            background: cert.badgeBg,
                            color: cert.badgeFg,
                            border: `1px solid ${cert.accent}45`
                          }}
                        >
                          0{idx + 1} · {cert.level}
                        </span>
                        <span
                          className="font-mono text-[10px] tracking-[0.14em] uppercase font-bold"
                          style={{ color: cert.accent }}
                        >
                          {cert.tagline}
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight">
                        {cert.name}
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-white/85 mt-0.5">{cert.subtitle}</p>
                      <p className="text-[11px] font-mono text-white/50 mt-0.5">{cert.date}</p>
                    </div>

                    <p className="text-xs text-white/75 leading-relaxed line-clamp-3">
                      {cert.desc}
                    </p>

                    <div className="space-y-1 pt-2.5 border-t border-white/10">
                      {cert.highlights.map((hl, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-center gap-2 text-[11.5px] text-white/80"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-none"
                            style={{ background: cert.accent }}
                          />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-white/10">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/70 bg-black/30 px-2.5 py-1 rounded-lg border border-white/10">
                        <ShieldCheck className="w-3.5 h-3.5 flex-none" style={{ color: cert.accent }} />
                        <span className="truncate max-w-[200px]">{cert.credentialId}</span>
                      </div>

                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all hover:scale-105"
                        style={{
                          background: cert.badgeBg,
                          color: cert.badgeFg,
                          border: `1px solid ${cert.accent}55`
                        }}
                      >
                        <span>Open Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
        )
      ) : activeDomainId === '03' ? (() => {
        const activeIdx = selectedProjectIdx ?? 0;
        const proj = domainData.items[activeIdx] || domainData.items[0];
        return (
          <div className="flex-1 min-h-0 w-full relative overflow-y-auto lg:overflow-hidden px-4 sm:px-8 lg:px-16 flex items-center justify-center py-2">
            {/* Subtle ambient dot grid + dynamic project accent glow */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
                backgroundSize: '26px 26px',
                maskImage:
                  'radial-gradient(ellipse 75% 70% at 50% 50%, #000 40%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 75% 70% at 50% 50%, #000 40%, transparent 100%)'
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-24 right-[10%] w-[460px] h-[460px] rounded-full blur-[120px] transition-colors duration-700"
              style={{ background: `${proj.accent}22` }}
              aria-hidden="true"
            />

            <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left: Interactive 3D Physics Folder + Selector Pills */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center pt-10 sm:pt-14 pb-2">
                <Folder
                  mode="flap"
                  variant="solid"
                  layout="spread"
                  color="#3d8bff"
                  paperColor="#ffffff"
                  tabPosition="right"
                  label="Projects"
                  openOn="click"
                  size={1.2}
                  frost={0.25}
                  tilt={0.5}
                  speed={1}
                  bounce={0.4}
                  peek
                  intro
                  draggable
                  zoomOnClick={false}
                  theme="dark"
                  items={domainData.items.map((p) => ({
                    image: p.image,
                    title: p.name
                  }))}
                  onItemClick={(_, idx) => setSelectedProjectIdx(idx)}
                />

                <p className="mt-7 text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 text-center">
                  Click folder to open · Drag or select a project
                </p>

                {/* Quick Project Selector Pills */}
                <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-md">
                  {domainData.items.map((p, idx) => {
                    const isActive = activeIdx === idx;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProjectIdx(idx)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-all cursor-pointer border ${
                          isActive
                            ? 'text-white font-bold shadow-lg'
                            : 'bg-white/5 hover:bg-white/12 text-white/70 hover:text-white border-white/10'
                        }`}
                        style={
                          isActive
                            ? {
                                background: `${p.accent}28`,
                                borderColor: `${p.accent}80`
                              }
                            : undefined
                        }
                      >
                        0{idx + 1} · {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Active Project Showcase Card */}
              <div className="lg:col-span-7 w-full">
                <div
                  key={proj.id}
                  className="rounded-2xl p-4 sm:p-5 border border-white/15 shadow-2xl relative overflow-hidden animate-in fade-in duration-300"
                  style={{
                    background: proj.gradient || '#18181b',
                    borderColor: `${proj.accent}40`
                  }}
                >
                  <div className="relative w-full h-[clamp(145px,24vh,215px)] rounded-xl overflow-hidden border border-white/10 bg-black/50 mb-3">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      className="w-full h-full object-cover object-top"
                      draggable={false}
                    />
                    {proj.period && (
                      <span className="absolute bottom-2 left-2 font-mono text-[10px] text-white/90 bg-black/75 px-2.5 py-0.5 rounded-md border border-white/10 backdrop-blur-xs">
                        {proj.period}
                      </span>
                    )}
                    <span
                      className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase backdrop-blur-md"
                      style={{
                        background: 'rgba(10,10,14,0.75)',
                        color: proj.badgeFg,
                        border: `1px solid ${proj.accent}55`
                      }}
                    >
                      0{activeIdx + 1} / 0{domainData.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase"
                      style={{
                        background: proj.badgeBg,
                        color: proj.badgeFg,
                        border: `1px solid ${proj.accent}45`
                      }}
                    >
                      {proj.level}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest uppercase text-white/55">
                      {proj.tagline}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {proj.name}
                  </h2>
                  <p className="text-xs text-white/75 leading-relaxed mt-1 line-clamp-2">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {proj.tech?.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/10 text-white/85 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center gap-3">
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-900 hover:bg-neutral-200 text-xs font-mono font-bold transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-medium transition-colors border border-white/15"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })() : (
        <div className="flex-1 min-h-0 w-full relative overflow-y-auto overflow-x-hidden px-4 sm:px-8 lg:px-16 flex items-center justify-center py-3">
          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {domainData.items.map((social) => {
              const IconComp =
                social.icon === 'github'
                  ? Github
                  : social.icon === 'linkedin'
                  ? Linkedin
                  : social.icon === 'leetcode'
                  ? Code2
                  : social.icon === 'gfg'
                  ? Terminal
                  : social.icon === 'codechef'
                  ? Trophy
                  : social.icon === 'instagram'
                  ? Instagram
                  : social.icon === 'whatsapp'
                  ? MessageCircle
                  : Mail;

              return (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="group relative rounded-2xl p-5 border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] transition-all duration-300 flex flex-col justify-between gap-4 hover:-translate-y-1.5 overflow-hidden"
                  style={{
                    boxShadow: '0 14px 32px -12px rgba(0, 0, 0, 0.7)'
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${social.accent}, transparent)`
                    }}
                  />

                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `${social.accent}18`,
                        border: `1px solid ${social.accent}40`,
                        color: social.accent
                      }}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div>
                    <span
                      className="font-mono text-[9.5px] font-bold tracking-widest uppercase"
                      style={{ color: social.accent }}
                    >
                      {social.badge}
                    </span>
                    <h3 className="text-lg font-black text-white tracking-tight mt-0.5">
                      {social.name}
                    </h3>
                    <p className="font-mono text-[11px] text-white/60 truncate mt-0.5">
                      {social.handle}
                    </p>
                    <p className="text-xs text-white/70 leading-relaxed mt-2 line-clamp-2">
                      {social.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Bottom Controls Footer Bar */}
      <footer className="door-w-foot">
        <button
          type="button"
          className="door-chip group"
          onClick={() => onClose('/doors')}
          aria-label="Back to the doors"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to the doors</span>
        </button>

        {activeDomainId === '01' && (
          <>
            <div className="door-w-bar" aria-hidden="true">
              <i
                style={{
                  background: domainData.theme.acc || '#FFFFFF',
                  transform: `scaleX(${activeDomainId === '01' ? 1 : scrollProgress.toFixed(4)})`
                }}
              />
            </div>

            <span className="door-w-hint">
              {activeDomainId === '01'
                ? 'HOVER TO PAUSE · CLICK A LAYER TO FOCUS'
                : 'SCROLL →'}
            </span>
          </>
        )}
      </footer>
    </div>,
    document.body
  );
};

export default DoorRoom;
