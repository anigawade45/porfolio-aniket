import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, ShieldCheck, Mail, MessageCircle } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import Folder from './Folder';
import LiquidDrag from './LiquidDrag';
import BounceCards from './BounceCards';
import { DOOR_ROUTES } from '../lib/routes';

import codechefLogo from '../assets/social/codechef.png';
import codeforcesLogo from '../assets/social/codeforces.png';
import codolioLogo from '../assets/social/codolio.png';
import gfgLogo from '../assets/social/geeksforgeeks.jpeg';
import leetcodeLogo from '../assets/social/leetcode.png';
import githubLogo from '../assets/social/github.png';
import linkedinLogo from '../assets/social/linkedin.png';
import instagramLogo from '../assets/social/instagram.jpeg';

import algoVisionImg from '../assets/projects/AlgoVision.png';
import autoDirectorImg from '../assets/projects/AutoDirectorAI.png';
import auditImg from '../assets/projects/Audit.png';
import edemyLmsImg from '../assets/projects/EdemyLMS.png';
import repoGeniusImg from '../assets/projects/RepoGenius.png';
import sensaiImg from '../assets/projects/SensAi.png';

import internshipCertImg from '../assets/certificates/AI_Pathshalaa_Internship.jpg';
import mernCertPdf from '../assets/certificates/ApnaCollege_MERN_Stack.pdf';
import dsaCertPdf from '../assets/certificates/ApnaCollege_DSA_Sigma.pdf';
import sitCertPdf from '../assets/certificates/SIT_Lonavala_Morpheus_2026.pdf';
import dypcet100DaysImg from '../assets/certificates/DYPCET_100Days_Rank1_2026.jpg';
import wceHackathonImg from '../assets/certificates/WCE_Hackathon_Finalist_2026.jpg';
import ciscoCyberImg from '../assets/certificates/Cisco_Cybersecurity_2025.jpg';
import cppOneItImg from '../assets/certificates/OneIT_CPP_2024.jpg';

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
      },
      {
        id: "cert-dypcet-100days",
        name: "100 Days of Code — 1st Place",
        subtitle: "Coding Club · DYPCET, Kolhapur",
        credentialId: "Final Coding Round · Rank 1",
        date: "4 May 2026",
        issued: "D. Y. Patil College of Engg. & Tech.",
        level: "1ST PLACE",
        tagline: "CERTIFICATE OF ACHIEVEMENT",
        desc: "Secured 1st position in the 100 Days of Code Challenge — Final Coding Round, organized by the DYPCET Coding Club.",
        highlights: [
          "1st Position — Final Coding Round",
          "Signed by Mrs. R. S. Jadhav (Faculty Coordinator)",
          "Co-signed by Dr. R. A. Patil (Dean Students Affairs)"
        ],
        previewType: "image",
        previewSrc: dypcet100DaysImg,
        fileUrl: dypcet100DaysImg,
        gradient: "linear-gradient(155deg, #2b2310 0%, #151108 100%)",
        accent: "#FACC15",
        badgeBg: "rgba(250, 204, 21, 0.18)",
        badgeFg: "#FEF08A",
        isCert: true
      },
      {
        id: "cert-wce-hackathon",
        name: "WCE Hackathon 2026 — Finalist",
        subtitle: "Walchand College of Engineering, Sangli",
        credentialId: "Team Pathfinders · Expert Track",
        date: "20th – 21st March 2026",
        issued: "WCE ACM Student Chapter · Vision 2026",
        level: "FINALIST",
        tagline: "NATIONAL HACKATHON",
        desc: "Emerged as a Finalist in the Expert Track of WCE Hackathon 2026, a 24-hour coding and innovation marathon organized by the WCE ACM Student Chapter.",
        highlights: [
          "Expert Track · Team Pathfinders",
          "24-Hour National Coding & Innovation Marathon",
          "Signed by WCE Sangli Director & ACM Chapter"
        ],
        previewType: "image",
        previewSrc: wceHackathonImg,
        fileUrl: wceHackathonImg,
        gradient: "linear-gradient(155deg, #1b2238 0%, #0d111d 100%)",
        accent: "#60A5FA",
        badgeBg: "rgba(96, 165, 250, 0.2)",
        badgeFg: "#BFDBFE",
        isCert: true
      },
      {
        id: "cert-cisco-cyber",
        name: "Cybersecurity Virtual Internship",
        subtitle: "Cisco Networking Academy · AICTE",
        credentialId: "STU668d345987e1d1720530009",
        date: "June – August 2025",
        issued: "Signed by Marcella O' Shea (Cisco APJ)",
        level: "CISCO · AICTE",
        tagline: "VIRTUAL INTERNSHIP 2025",
        desc: "Completed the Cisco AICTE Virtual Internship Program 2025 in Cybersecurity, in partnership with Ministry of Education, Skill India, EdCreate, TASK, and ICT Academy.",
        highlights: [
          "Cisco Networking Academy & AICTE",
          "Ministry of Education · Skill India Initiative",
          "Student ID: STU668d345987e1d1720530009"
        ],
        previewType: "image",
        previewSrc: ciscoCyberImg,
        fileUrl: ciscoCyberImg,
        gradient: "linear-gradient(155deg, #0d2636 0%, #07141d 100%)",
        accent: "#22D3EE",
        badgeBg: "rgba(34, 211, 238, 0.2)",
        badgeFg: "#A5F3FC",
        isCert: true
      },
      {
        id: "cert-cpp-oneit",
        name: "C++ Programming Course",
        subtitle: "One IT Solutions Pvt. Ltd., Gadhinglaj",
        credentialId: "Certificate of Achievement",
        date: "10 Jun 2024 – 13 Jul 2024",
        issued: "Issued 15th July 2024",
        level: "C++",
        tagline: "CERTIFICATE OF ACHIEVEMENT",
        desc: "Successfully completed the C++ Programming course at One IT Solutions Pvt. Ltd., building strong foundations in OOP and systems programming.",
        highlights: [
          "Core C++ & Object-Oriented Programming",
          "Signed by Sagar T. Patil (Director)",
          "One IT Solutions Pvt. Ltd., Gadhinglaj"
        ],
        previewType: "image",
        previewSrc: cppOneItImg,
        fileUrl: cppOneItImg,
        gradient: "linear-gradient(155deg, #1b2a14 0%, #0e160a 100%)",
        accent: "#84CC16",
        badgeBg: "rgba(132, 204, 22, 0.2)",
        badgeFg: "#D9F99D",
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
        id: "project-autodirector",
        name: "AutoDirector AI Studio",
        subtitle: "AI-Native Video Creation & Editing Platform",
        period: "2026",
        level: "AI VIDEO ENGINE",
        tagline: "TYPESCRIPT, FFMPEG, BULLMQ & GEMINI",
        desc: "Conversational video editing studio built on deterministic 5-pass FFmpeg rendering, phonetic word-sync, and branching version trees.",
        image: autoDirectorImg,
        tech: ["TypeScript", "React.js", "Express.js", "FFmpeg", "BullMQ", "Gemini AI", "Docker"],
        highlights: [
          "Deterministic 5-Pass FFmpeg Pipeline",
          "Kinetic Word-Pop Phonetic Sync",
          "Branching Non-Destructive Edit History"
        ],
        live: null,
        github: "https://github.com/anigawade45/AutoDirector",
        accent: "#F4B4B4",
        badgeBg: "rgba(244, 180, 180, 0.18)",
        badgeFg: "#FECACA",
        isProject: true
      },
      {
        id: "project-repogenius",
        name: "RepoGenius",
        subtitle: "AI Repository Intelligence & Analysis",
        period: "2026",
        level: "RAG & DEVTOOLS",
        tagline: "REACT, NODE.JS, SEMANTIC SEARCH & AI",
        desc: "Understand, analyze, and document GitHub repositories using semantic code search, interactive AI chat with line citations, and security auditing.",
        image: repoGeniusImg,
        tech: ["React.js", "Node.js", "Express.js", "Semantic Search", "Gemini AI", "Tailwind CSS"],
        highlights: [
          "Natural-Language Codebase Q&A",
          "Exact Source Code Line Citations",
          "Automated Docs & Security Auditing"
        ],
        live: "https://git-ai-beta.vercel.app/",
        github: "https://github.com/anigawade45/Git-AI",
        accent: "#A78BFA",
        badgeBg: "rgba(167, 139, 250, 0.2)",
        badgeFg: "#DDD6FE",
        isProject: true
      },
      {
        id: "project-algovision",
        name: "AlgoVision",
        subtitle: "Interactive CS Learning & AI Tutor",
        period: "Final Year Project",
        level: "INTERACTIVE CS",
        tagline: "REACT, OGL, NODE.JS & AI MENTOR",
        desc: "Turns complex Computer Science concepts — algorithms, databases, OS, networks, and system design — into interactive visual experiences.",
        image: algoVisionImg,
        tech: ["React.js", "Node.js", "OGL / WebGL", "Tailwind CSS", "AI Tutor", "JavaScript"],
        highlights: [
          "Step-by-Step Algorithm Visualizations",
          "OS, DBMS, Networks & System Design",
          "Built-In Interactive AI Mentor"
        ],
        live: "https://algo-vision-six.vercel.app/",
        github: "https://github.com/anigawade45/Algo-Vision-",
        accent: "#60A5FA",
        badgeBg: "rgba(96, 165, 250, 0.2)",
        badgeFg: "#BFDBFE",
        isProject: true
      },
      {
        id: "project-sensai",
        name: "Sensai AI Career Coach",
        subtitle: "Intelligent Resume & Advisory Platform",
        period: "July 2025 – Nov 2025",
        level: "AI PLATFORM",
        tagline: "NEXT.JS, PRISMA, NEON & GEMINI AI",
        desc: "AI-powered career platform providing personalized resume feedback, skill-gap analysis, and interview preparation using Gemini AI and Clerk.",
        image: sensaiImg,
        tech: ["Next.js", "PostgreSQL", "Prisma", "Clerk", "Tailwind CSS", "Gemini AI"],
        highlights: [
          "Gemini AI Multi-Modal Advisory",
          "Normalized PostgreSQL with Prisma",
          "Clerk Authentication & Webhooks"
        ],
        live: "https://sensai-orcin.vercel.app/",
        github: "https://github.com/anigawade45",
        accent: "#E879F9",
        badgeBg: "rgba(232, 121, 249, 0.2)",
        badgeFg: "#F0ABFC",
        isProject: true
      },
      {
        id: "project-audit",
        name: "Audit Management System",
        subtitle: "Multilingual Society Accounting & Audit Suite",
        period: "Jan 2026 – July 2026",
        level: "ENTERPRISE",
        tagline: "REACT, NODE.JS, MONGODB, JWT & JEST",
        desc: "Full-stack MERN audit platform supporting Marathi & English financial workflows, role-based access control, audit trail reporting, and Jest testing.",
        image: auditImg,
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Jest"],
        highlights: [
          "Role-Based Access Control (RBAC)",
          "Marathi & English Accounting Dashboard",
          "Automated Jest Unit & Integration Tests"
        ],
        live: "https://audit-frontend-zeta.vercel.app/",
        github: "https://github.com/anigawade45",
        accent: "#38BDF8",
        badgeBg: "rgba(56, 189, 248, 0.2)",
        badgeFg: "#7DD3FC",
        isProject: true
      },
      {
        id: "project-lms",
        name: "Edemy LMS",
        subtitle: "Educational Platform & Stripe Payments",
        period: "Feb 2025 – May 2025",
        level: "FINTECH & EDTECH",
        tagline: "REACT, REDUX, EXPRESS & STRIPE",
        desc: "Full-stack learning platform supporting course management, learner progress tracking, video workflows, and secure Stripe payments.",
        image: edemyLmsImg,
        tech: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Stripe"],
        highlights: [
          "Idempotent Stripe Webhook Checkout",
          "Atomic Redux Toolkit Course State",
          "Video Streaming & Progress Tracking"
        ],
        live: "http://lms-frontend-beta-seven.vercel.app/",
        github: "https://github.com/anigawade45",
        accent: "#60A5FA",
        badgeBg: "rgba(96, 165, 250, 0.2)",
        badgeFg: "#BFDBFE",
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
        id: "social-codechef",
        name: "CodeChef",
        handle: "@anigawade45",
        badge: "COMPETITIVE",
        desc: "Rated competitive programming contests, speed optimization & problem sets.",
        url: "https://www.codechef.com/users/anigawade45",
        accent: "#D97706",
        logo: codechefLogo
      },
      {
        id: "social-codeforces",
        name: "Codeforces",
        handle: "@anigawade05",
        badge: "CONTESTS",
        desc: "Algorithmic rounds, rating climbs, greedy & math problem solving.",
        url: "https://codeforces.com/profile/anigawade05",
        accent: "#3B82F6",
        logo: codeforcesLogo
      },
      {
        id: "social-gfg",
        name: "GeeksforGeeks",
        handle: "@anigawl36a",
        badge: "GFG PRACTICE",
        desc: "Core CS fundamentals, algorithms, DBMS, OS & interview problem solving.",
        url: "https://www.geeksforgeeks.org/profile/anigawl36a",
        accent: "#22C55E",
        logo: gfgLogo
      },
      {
        id: "social-leetcode",
        name: "LeetCode",
        handle: "@anigawade05",
        badge: "850+ SOLVED",
        desc: "Daily DSA practice across Dynamic Programming, Graphs, Trees & contests.",
        url: "https://leetcode.com/u/anigawade05/",
        accent: "#F59E0B",
        logo: leetcodeLogo
      },
      {
        id: "social-codolio",
        name: "Codolio",
        handle: "@anigawade45",
        badge: "CODING TRACKER",
        desc: "Unified competitive programming dashboard, streaks & contest stats.",
        url: "https://codolio.com/profile/anigawade45",
        accent: "#F97316",
        logo: codolioLogo
      },
      {
        id: "social-github",
        name: "GitHub",
        handle: "@anigawade45",
        badge: "CODE & REPOS",
        desc: "Open-source repositories, full-stack production apps, AI pipelines & commits.",
        url: "https://github.com/anigawade45",
        accent: "#E5E7EB",
        logo: githubLogo
      },
      {
        id: "social-linkedin",
        name: "LinkedIn",
        handle: "in/aniket-gawade",
        badge: "NETWORK",
        desc: "Professional experience, internship updates, certifications & connections.",
        url: "https://www.linkedin.com/in/aniket-gawade-5095b52b2/",
        accent: "#38BDF8",
        logo: linkedinLogo
      },
      {
        id: "social-instagram",
        name: "Instagram",
        handle: "@ani_gawade_45",
        badge: "SOCIAL",
        desc: "Behind-the-scenes builds, campus life, hackathons & personal updates.",
        url: "https://www.instagram.com/ani_gawade_45/",
        accent: "#E879F9",
        logo: instagramLogo
      }
    ]
  }
};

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

const DoorRoom = ({ domain, isOpen, onClose, onSwitchDoor }) => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  // Active domain state with instant tab switching in top navbar
  const [prevDomainProp, setPrevDomainProp] = useState(domain?.id);
  const [selectedDomainId, setSelectedDomainId] = useState(null);

  // Skill category filter state for Door 01 ("All", "Frontend", "Backend & DB", "AI & GenAI", "Core CS")
  const [skillFilter, setSkillFilter] = useState('All');
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [hoveredSocialIdx, setHoveredSocialIdx] = useState(-1);

  if (domain?.id !== prevDomainProp) {
    setPrevDomainProp(domain?.id);
    setSelectedDomainId(null);
    setSkillFilter('All');
    setSelectedProjectIdx(0);
    setHoveredSocialIdx(-1);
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

  // Switch domain from top nav: close current door, back out, and automatically open the next door
  const handleSwitchDomain = (newId) => {
    if (newId === activeDomainId) return;
    if (onSwitchDoor) {
      onSwitchDoor(newId);
      return;
    }
    setSelectedDomainId(newId);
    setSkillFilter('All');
    setSelectedProjectIdx(0);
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
      ) : activeDomainId === '03' ? (() => {
        const activeIdx = selectedProjectIdx ?? 0;
        const proj = domainData.items[activeIdx] || domainData.items[0];
        const PALETTES = [
          { background: '#eddcd6', color: '#2c1612', title: 'AutoDirector', imageScale: 1.1 },
          { background: '#d9d4f0', color: '#1a1333', title: 'RepoGenius', imageScale: 1.1 },
          { background: '#cce0fb', color: '#0b224a', title: 'AlgoVision', imageScale: 1.1 },
          { background: '#ead8f0', color: '#24102b', title: 'Sensai AI', imageScale: 1.1 },
          { background: '#d8e5ea', color: '#11222b', title: 'Audit System', imageScale: 1.1 },
          { background: '#d4e4f7', color: '#0d2542', title: 'Edemy LMS', imageScale: 1.1 }
        ];
        const liquidItems = domainData.items.map((p, idx) => ({
          title: PALETTES[idx]?.title || p.name,
          image: p.image,
          background: PALETTES[idx]?.background || '#d4d7e5',
          color: PALETTES[idx]?.color || '#171923',
          imageScale: PALETTES[idx]?.imageScale ?? 1.04,
          rounded: true,
          alt: p.subtitle
        }));

        return (
          <div className="flex-1 min-h-0 w-full relative overflow-y-auto lg:overflow-hidden px-4 sm:px-8 lg:px-12 flex items-center justify-center py-2">
            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center h-full max-h-[640px]">
              {/* Left: Interactive 3D Physics Folder (All 6 Projects) */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center pt-8 sm:pt-10 lg:pt-6">
                <Folder
                  mode="flap"
                  variant="solid"
                  layout="spread"
                  color="#3d8bff"
                  paperColor="#ffffff"
                  tabPosition="right"
                  label="Projects"
                  openOn="click"
                  size={1.08}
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

                <p className="mt-6 text-[10.5px] font-mono uppercase tracking-[0.16em] text-white/50 text-center">
                  Open folder · Click a project to slide
                </p>

                {/* Quick Jump Pills synced with Folder & LiquidDrag */}
                <div className="mt-3 flex flex-wrap justify-center gap-1.5 max-w-xs">
                  {domainData.items.map((p, idx) => {
                    const isActive = activeIdx === idx;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProjectIdx(idx)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer border ${
                          isActive
                            ? 'text-white font-bold shadow-md'
                            : 'bg-white/5 hover:bg-white/12 text-white/65 hover:text-white border-white/10'
                        }`}
                        style={
                          isActive
                            ? {
                                background: `${p.accent}28`,
                                borderColor: `${p.accent}85`
                              }
                            : undefined
                        }
                      >
                        0{idx + 1} · {PALETTES[idx]?.title || p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: WebGL2 LiquidDrag Glass Carousel + Metadata Bar */}
              <div className="lg:col-span-8 flex flex-col gap-3 min-w-0 w-full h-full justify-center">
                <div className="w-full h-[clamp(220px,42vh,380px)] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.55)] relative">
                  <LiquidDrag
                    items={liquidItems}
                    initialIndex={0}
                    activeIndex={activeIdx}
                    duration={0.85}
                    dragSensitivity={1}
                    distortion={1}
                    dispersion={1}
                    shine={1}
                    titleSize={0.54}
                    imageSize={1.38}
                    rotateImages={false}
                    fontFamily="Helvetica Neue, Arial, sans-serif"
                    fontWeight={600}
                    maxDpr={2}
                    draggable
                    keyboard
                    showArrows
                    loop
                    onIndexChange={setSelectedProjectIdx}
                    ariaLabel="Featured projects carousel"
                  />
                </div>

                {/* Active Project Metadata & Action Bar */}
                <div
                  key={proj.id}
                  className="w-full flex-none rounded-2xl px-4 sm:px-5 py-3 border border-white/12 bg-white/[0.04] backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-300"
                  style={{ borderColor: `${proj.accent}40` }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase"
                        style={{
                          background: proj.badgeBg,
                          color: proj.badgeFg,
                          border: `1px solid ${proj.accent}45`
                        }}
                      >
                        0{activeIdx + 1} / 0{domainData.items.length} · {proj.level}
                      </span>
                      {proj.period && (
                        <span className="font-mono text-[10px] text-white/55">
                          {proj.period}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col xl:flex-row xl:items-baseline gap-0.5 xl:gap-2.5">
                      <h2 className="text-sm sm:text-base font-black text-white tracking-tight shrink-0">
                        {proj.name}
                      </h2>
                      <p className="text-xs text-white/70 truncate">
                        {proj.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {proj.tech?.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/8 text-white/85 border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-neutral-900 hover:bg-neutral-200 text-xs font-mono font-bold transition-colors whitespace-nowrap"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-medium transition-colors border border-white/15 whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })() : (() => {
        const socials = domainData.items;
        const activeIdx = hoveredSocialIdx >= 0 ? hoveredSocialIdx : 3;
        const activeSocial = socials[activeIdx] || socials[0];
        const cardImages = socials.map((s) => ({ src: s.logo, alt: s.name }));

        return (
          <div className="flex-1 min-h-0 w-full relative overflow-y-auto overflow-x-hidden px-4 sm:px-8 lg:px-16 flex flex-col items-center justify-center gap-6 py-4">
            {/* Ambient radial glow matching active profile */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full blur-[120px] transition-colors duration-500"
              style={{ background: `${activeSocial.accent}24` }}
              aria-hidden="true"
            />

            {/* Mobile Compact 4-Column Logo Grid (All 8 Social Profiles) */}
            <div className="relative z-10 grid grid-cols-4 gap-2.5 w-full max-w-sm sm:hidden">
              {socials.map((s, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHoveredSocialIdx(idx)}
                    aria-label={s.name}
                    className={`aspect-square rounded-2xl bg-white p-2.5 flex items-center justify-center shadow-md transition-transform active:scale-95 ${
                      isSelected ? 'ring-2 ring-amber-400 scale-105' : 'opacity-90'
                    }`}
                  >
                    <img
                      src={s.logo}
                      alt={s.name}
                      className="w-full h-full object-contain"
                      draggable={false}
                    />
                  </button>
                );
              })}
            </div>

            {/* Desktop Bounce Cards Fan of All 8 Social Logos */}
            <div className="relative z-10 hidden sm:flex w-full items-center justify-center overflow-x-auto lg:overflow-visible py-2">
              <BounceCards
                images={cardImages}
                containerWidth={1020}
                containerHeight={280}
                cardSize={152}
                spread={108}
                rotation={9}
                arc={18}
                pushDistance={54}
                hoverScale={1.12}
                bounciness={0.58}
                animationDelay={0.18}
                animationStagger={0.055}
                borderWidth={6}
                borderColor="#ffffff"
                radius={26}
                shadow
                enableHover
                onCardHover={setHoveredSocialIdx}
                onCardClick={(idx) => {
                  const target = socials[idx];
                  if (target?.url) window.open(target.url, '_blank', 'noopener,noreferrer');
                }}
              />
            </div>

            {/* Active Profile Info & Action Pill */}
            <div
              key={activeSocial.id}
              className="relative z-10 w-full max-w-2xl rounded-2xl px-5 py-4 border border-white/12 bg-white/[0.04] backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-200"
              style={{ borderColor: `${activeSocial.accent}45` }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase"
                    style={{
                      background: `${activeSocial.accent}22`,
                      color: activeSocial.accent,
                      border: `1px solid ${activeSocial.accent}45`
                    }}
                  >
                    {activeSocial.badge}
                  </span>
                  <span className="font-mono text-[11px] text-white/55">
                    {activeSocial.handle}
                  </span>
                </div>
                <h3 className="text-lg font-black text-white tracking-tight mt-1">
                  {activeSocial.name}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed mt-0.5">
                  {activeSocial.desc}
                </p>
              </div>

              <a
                href={activeSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono font-bold transition-transform hover:scale-105 whitespace-nowrap shrink-0"
                style={{
                  background: activeSocial.accent,
                  color: '#0d0c0b'
                }}
              >
                <span>Open Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Quick Direct Contact Links */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono">
              <a
                href="mailto:anigawade05@gmail.com"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>anigawade05@gmail.com</span>
              </a>
              <a
                href="https://wa.me/918830837435"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] text-white/80 hover:text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>+91 8830837435</span>
              </a>
            </div>
          </div>
        );
      })()}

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
