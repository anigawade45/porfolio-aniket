import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Award, FolderGit2, Globe, Check } from 'lucide-react';
import DoorRoom from '../components/DoorRoom';
import { DOOR_ROUTES } from '../lib/routes';

const DOMAIN_DOORS = [
  {
    id: "01",
    plateLines: ["TECHNICAL", "SKILLS"],
    doorColor: "#222a3d", // Deep Navy Blue (Door 1)
    doorDark: "#0f1420",
    casingColor: "#272f44",
    lightSpill: "rgba(56, 189, 248, 0.75)",
    headline: "Technical Skills",
    subhead: "FRONTEND, BACKEND, CLOUD, AI, RAG & CORE CS",
    bullets: [
      "Frontend Development",
      "Backend & Distributed Systems",
      "Databases & Cloud Storage",
      "AI & Media Pipelines",
      "Core CS & DevOps Tools"
    ],
    title: "Technical Skills & Engineering Stack",
    category: "Full-Stack, Cloud Databases, Generative AI & System Design",
    icon: <Layers className="w-5 h-5 text-blue-400" />,
    summary: "Complete technical engineering stack spanning modern frontend architectures, resilient backend microservices, relational and NoSQL databases, Generative AI & RAG pipelines, and deep computer science fundamentals.",
    competencies: [
      "HTML5, CSS3, JavaScript, React.js, Next.js 14, Tailwind CSS, and Redux Toolkit",
      "Node.js, Express.js REST APIs, stateless JWT auth, and third-party API integration",
      "PostgreSQL, MySQL, and MongoDB database schema design and aggregation",
      "Large Language Models, Gemini AI, RAG retrieval, and System Design fundamentals"
    ],
    skills: [
      { name: "Frontend Stack", level: "Expert", desc: "HTML, CSS, JS, React, Next, Tailwind, Redux" },
      { name: "Backend & DB", level: "Expert", desc: "Node, Express, REST, JWT, Mongo, Postgres, MySQL" },
      { name: "AI & Gen AI", level: "Advanced", desc: "LLMs, Gemini, RAG, Semantic Search, Prompts" },
      { name: "Core CS & DSA", level: "Master", desc: "800+ LeetCode, OOP, DBMS, OS, Networks, Java, C++, Python" }
    ],
    metrics: ["Full-Stack & AI Stack", "800+ LeetCode Solved", "Production-Ready APIs"]
  },
  {
    id: "02",
    plateLines: ["ACHIEVEMENTS", "& CERTS"],
    doorColor: "#3b2f36", // Deep Muted Plum / Eggplant (Door 2)
    doorDark: "#1a1418",
    casingColor: "#43363f",
    lightSpill: "rgba(192, 132, 252, 0.85)",
    headline: "Achievements & Certificates",
    subhead: "VERIFIED CREDENTIALS, 850+ LEETCODE & HACKATHON PODIUMS",
    bullets: [
      "850+ LeetCode Solved",
      "Rank 1 — DYPCET 100 Days Challenge",
      "Top 15 — WCE National Hackathon",
      "8 Verified Certificates",
      "Project Morpheus 2026"
    ],
    title: "Achievements & Verified Certificates",
    category: "Hackathon Honors, Competitive Ranks & Credentials",
    icon: <Award className="w-5 h-5 text-purple-400" />,
    summary: "Competitive programming honors, national hackathon podiums, internship completions, and verified engineering credentials.",
    competencies: [
      "850+ algorithmic problems solved on LeetCode with optimal asymptotic complexity",
      "Top 15 finalist in WCE National Hackathon 2026 out of 1,500+ teams",
      "Rank 1 champion in the DYPCET 100 Days Coding Challenge",
      "Verified certificates from Cisco, AI Pathshalaa, Apna College, WCE Sangli & One IT Solutions"
    ],
    skills: [
      { name: "LeetCode 850+", level: "DSA", desc: "Dynamic Programming, Graphs, Trees & Greedy" },
      { name: "Top 15 WCE Hack", level: "National", desc: "Out of 1,500+ competing teams" },
      { name: "Rank 1 DYPCET", level: "Campus #1", desc: "100 Days Coding Challenge Champion" },
      { name: "8 Certificates", level: "Verified", desc: "Cisco, AI Pathshalaa, Apna College, WCE & One IT" }
    ],
    metrics: ["850+ LeetCode Solved", "Top 15 National Finalist", "8 Verified Certificates"]
  },
  {
    id: "03",
    plateLines: ["FEATURED", "PROJECTS"],
    doorColor: "#62685a", // Sage / Muted Olive Green (Door 3)
    doorDark: "#262923",
    casingColor: "#6b7363",
    lightSpill: "rgba(163, 230, 53, 0.75)",
    headline: "Featured Projects",
    subhead: "PRODUCTION APPS, ENTERPRISE AUDIT & AI WORKFLOWS",
    bullets: [
      "AutoDirector AI Studio",
      "RepoGenius (Git-AI)",
      "AlgoVision CS Visualizer",
      "Sensai AI Career Coach",
      "Audit System & Edemy LMS"
    ],
    title: "Selected Engineering Works",
    category: "Full-Stack Applications, AI Integrations & Enterprise Systems",
    icon: <FolderGit2 className="w-5 h-5 text-lime-400" />,
    summary: "Production full-stack applications, enterprise compliance platforms, and AI integrations built for scale, clean architecture, security, and high user engagement.",
    competencies: [
      "End-to-end full-stack web applications with sub-second page transitions",
      "Gemini AI multi-modal integrations and automated skill analysis pipelines",
      "Enterprise financial compliance, role-based access control, and automated tests",
      "E-commerce payment gateways with idempotent Stripe webhook architectures"
    ],
    skills: [
      { name: "AI Career Coach", level: "Gemini AI", desc: "Next.js, PostgreSQL, Prisma, Clerk, Tailwind" },
      { name: "Audit Management", level: "Enterprise", desc: "React, Node, Express, MongoDB, JWT, Jest" },
      { name: "LMS Platform", level: "FinTech", desc: "React, Redux, Node, Express, Stripe, MongoDB" },
      { name: "3D Portfolio", level: "WebGL", desc: "React, GSAP, Tailwind CSS, Three.js Canvas" }
    ],
    metrics: ["6 Live & Open-Source Apps", "AI, FFmpeg & RAG Systems", "Stripe & JWT Production Ready"]
  },
  {
    id: "04",
    plateLines: ["SOCIAL", "ACCOUNTS"],
    doorColor: "#7a4a30", // Warm Terracotta / Caramel Cinnamon Brown (Door 4)
    doorDark: "#2e1a11",
    casingColor: "#875235",
    lightSpill: "rgba(245, 158, 11, 0.85)",
    headline: "Social & Coding Profiles",
    subhead: "GITHUB, LINKEDIN, LEETCODE, GFG, CODECHEF & MORE",
    bullets: [
      "GitHub & LinkedIn",
      "LeetCode (850+ Solved)",
      "GeeksforGeeks & CodeChef",
      "WhatsApp & Direct Email",
      "Instagram"
    ],
    title: "Social & Developer Profiles",
    category: "Code Repositories, Competitive Coding & Networking",
    icon: <Globe className="w-5 h-5 text-amber-400" />,
    summary: "Connect with me across software engineering platforms, competitive programming leaderboards, and professional social networks.",
    competencies: [
      "Production repositories, CI/CD workflows, and commits on GitHub",
      "850+ algorithmic problems solved across LeetCode, GFG & CodeChef",
      "Career updates, internship milestones, and networking on LinkedIn"
    ],
    skills: [
      { name: "GitHub", level: "@anigawade45", desc: "Open-source projects & source code" },
      { name: "LinkedIn", level: "Connect", desc: "Professional profile & experience" },
      { name: "LeetCode", level: "850+ Solved", desc: "Daily DSA & contest submissions" },
      { name: "GFG & CodeChef", level: "Coder", desc: "Practice tracks & rated contests" }
    ],
    metrics: ["GitHub & LinkedIn", "LeetCode · GFG · CodeChef", "Replies < 5 hours"]
  }
];

// Spring physics helper matching Rishi Thakor's door hinge (tension: 120, friction: 14)
const createSpring = (tension, friction, onUpdate) => {
  let value = 0;
  let velocity = 0;
  let target = 0;
  let raf = 0;
  let last = 0;

  const step = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const force = (target - value) * tension;
    velocity += (force - velocity * friction) * dt;
    value += velocity * dt;
    onUpdate(value);

    if (Math.abs(target - value) > 0.001 || Math.abs(velocity) > 0.001) {
      raf = requestAnimationFrame(step);
    } else {
      value = target;
      velocity = 0;
      onUpdate(value);
      raf = 0;
    }
  };

  return {
    set(next) {
      target = next;
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    },
    snap(next) {
      cancelAnimationFrame(raf);
      raf = 0;
      value = target = next;
      velocity = 0;
      onUpdate(value);
    },
    destroy() {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
};

const DOOR_ANGLE_OPEN = 70; // Full inward swing angle in degrees
const DOOR_ANGLE_PEEK = 8.5 / DOOR_ANGLE_OPEN; // Subtle hover crack inward

export const Domains = ({ activeDoorId = null }) => {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pressedDoor, setPressedDoor] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, active: false });
  const [dinfoStyle, setDinfoStyle] = useState({});
  const [isZooming, setIsZooming] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth < 768 : false)
  );
  const [mobileIdx, setMobileIdx] = useState(0);

  const activeRoomDomain = activeDoorId
    ? DOMAIN_DOORS.find((door) => door.id === activeDoorId) || null
    : null;

  const wallRef = useRef(null);
  const rowRef = useRef(null);
  const unitRefs = useRef([]);
  const doorLeafRefs = useRef([]);
  const springsRef = useRef([]);
  const dinfoRef = useRef(null);
  const sectionRef = useRef(null);
  const walkRafRef = useRef(0);
  const lastClickedIdxRef = useRef(null);
  const lastTransformRef = useRef('');
  const lastOriginRef = useRef('');
  const activeDoorIdRef = useRef(activeDoorId);
  const prevActiveDoorIdRef = useRef(activeDoorId);
  const afterLeaveRef = useRef(null);
  const isLeavingRef = useRef(false);
  const busyRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    activeDoorIdRef.current = activeDoorId;
  }, [activeDoorId]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Track mobile breakpoint (< 768px) for vertical-scroll horizontal door track
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Mobile vertical scroll drives horizontal sliding of the 4 doors from the right
  useEffect(() => {
    if (!isMobile) {
      if (rowRef.current) rowRef.current.style.transform = '';
      return undefined;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const sec = sectionRef.current;
      const row = rowRef.current;
      if (!sec || !row || activeDoorIdRef.current || busyRef.current) return;

      const rect = sec.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));

      const maxShift = Math.max(0, row.scrollWidth - window.innerWidth);
      row.style.transform = `translate3d(${-(progress * maxShift).toFixed(2)}px, 0, 0)`;

      const nextIdx = Math.min(
        DOMAIN_DOORS.length - 1,
        Math.max(0, Math.round(progress * (DOMAIN_DOORS.length - 1)))
      );
      setMobileIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile]);

  const scrollToMobileDoor = (idx) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    const secTop = window.scrollY + rect.top;
    const maxScroll = Math.max(1, rect.height - window.innerHeight);
    const targetY = secTop + (idx / (DOMAIN_DOORS.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  // Initialize one spring per door leaf (never swings outward: Math.max(0, o))
  useEffect(() => {
    springsRef.current = DOMAIN_DOORS.map((_, idx) =>
      createSpring(120, 14, (o) => {
        const leaf = doorLeafRefs.current[idx];
        const unit = unitRefs.current[idx];
        const clamped = Math.max(0, o);
        if (leaf) {
          leaf.style.transform = `rotateY(${clamped * DOOR_ANGLE_OPEN}deg)`;
        }
        if (unit) {
          unit.style.setProperty('--o', clamped.toFixed(4));
        }
      })
    );

    return () => {
      clearTimers();
      cancelAnimationFrame(walkRafRef.current);
      springsRef.current.forEach((s) => s?.destroy());
      springsRef.current = [];
    };
  }, [clearTimers]);

  // Sound synthesis on hover/click: Authentic tactile wooden brass latch chime
  const playLatchSound = (freq = 440) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch {
      // AudioContext blocked
    }
  };

  // Exact Rishi Thakor walk-through zoom: scales the wall around the dark gap beside the open door
  const through = useCallback(
    (idx, domain) => {
      const sec = sectionRef.current;
      const unit = unitRefs.current[idx];
      if (!sec || !unit) {
        navigate(DOOR_ROUTES[domain.id] || '/');
        busyRef.current = false;
        setIsZooming(false);
        return;
      }

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const opening = unit.querySelector('.opening');
      const door = unit.querySelector('.door');
      if (!opening || !door) {
        navigate(DOOR_ROUTES[domain.id] || '/');
        busyRef.current = false;
        setIsZooming(false);
        return;
      }

      const r = opening.getBoundingClientRect();
      const dr = door.getBoundingClientRect();
      const gapL = Math.min(Math.max(dr.right, r.left), r.right - 6);
      const gw = Math.max(r.right - gapL, 10);
      const gh = r.height;
      const cx = (gapL + r.right) / 2;
      const cy = r.top + gh * 0.5;

      const sr = sec.getBoundingClientRect();
      const origin = `${cx - sr.left}px ${cy - sr.top}px`;
      sec.style.transformOrigin = origin;
      lastOriginRef.current = origin;
      sec.classList.add('lift', 'through');

      const tx = window.innerWidth / 2 - cx;
      const ty = window.innerHeight / 2 - cy;
      const sEnd = Math.min(60, Math.max(window.innerWidth / gw, window.innerHeight / gh) * 1.15);
      const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
      const zoomOf = (e) => Math.exp(Math.log(sEnd) * e);

      const t0 = performance.now();
      const D = reduced ? 1 : 1200;
      let handed = false;

      const step = (now) => {
        const p = Math.min(1, (now - t0) / D);
        const e = ease(p);
        const sc = zoomOf(e);
        const f = Math.min(1, e * 1.6);
        const transform = `translate(${tx * f}px, ${ty * f}px) scale(${sc})`;
        sec.style.transform = transform;
        lastTransformRef.current = transform;

        if (!handed && (sc >= sEnd / 1.15 || p >= 1)) {
          handed = true;
          navigate(DOOR_ROUTES[domain.id] || '/');
          setIsZooming(false);
          return;
        }

        if (p < 1) {
          walkRafRef.current = requestAnimationFrame(step);
        }
      };

      walkRafRef.current = requestAnimationFrame(step);
    },
    [navigate]
  );

  // Enter the door: 1) depress brass handle -> 2) swing inward via spring -> 3) walk through dark gap
  const handleDoorClick = (domain, idx, force = false) => {
    if (!force && (busyRef.current || activeDoorIdRef.current)) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    busyRef.current = true;
    playLatchSound(380);
    setIsZooming(true);
    setHoveredIndex(null);
    setCursorPos({ x: 0, y: 0, active: false });
    lastClickedIdxRef.current = idx;

    // Close all other doors immediately
    springsRef.current.forEach((s, k) => {
      if (k !== idx) s?.set(0);
    });

    // Step 1: Depress handle lever (-32deg)
    setPressedDoor(domain.id);
    timersRef.current.push(
      window.setTimeout(() => setPressedDoor(null), 380)
    );

    // Step 2: Swing door inward to 70deg using spring physics (170ms delay)
    timersRef.current.push(
      window.setTimeout(() => {
        springsRef.current[idx]?.set(1);
      }, reduced ? 0 : 170)
    );

    // Step 3: Walk through the open dark gap beside the door (720ms)
    timersRef.current.push(
      window.setTimeout(() => {
        through(idx, domain);
      }, reduced ? 0 : 720)
    );
  };

  // Sync door state when navigating via Browser Back/Forward, Close button, or door-to-door switch
  useEffect(() => {
    const prev = prevActiveDoorIdRef.current;
    prevActiveDoorIdRef.current = activeDoorId;

    if (prev && !activeDoorId) {
      // Returned to /doors, /, /story, or /contact via Back button, Close, or door switch
      if (isLeavingRef.current) return;
      isLeavingRef.current = true;
      cancelAnimationFrame(walkRafRef.current);
      clearTimers();

      const sec = sectionRef.current;
      const idx = lastClickedIdxRef.current;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

      const finish = () => {
        if (sec) {
          sec.style.transform = '';
          sec.style.transformOrigin = '';
          sec.classList.remove('through', 'lift');
        }
        lastTransformRef.current = '';
        lastOriginRef.current = '';
        // Swing the door smoothly shut with spring physics
        if (idx !== null && springsRef.current[idx]) {
          springsRef.current[idx].set(0);
        } else {
          springsRef.current.forEach((s) => s?.set(0));
        }
        busyRef.current = false;
        isLeavingRef.current = false;
        setIsZooming(false);

        const nextAction = afterLeaveRef.current;
        if (nextAction) {
          afterLeaveRef.current = null;
          timersRef.current.push(window.setTimeout(nextAction, reduced ? 0 : 420));
        }
      };

      if (!sec || !lastTransformRef.current) {
        queueMicrotask(finish);
        return;
      }

      // Restore exact zoomed-in state & origin + open door leaf before reversing out
      const from = lastTransformRef.current;
      sec.style.transformOrigin = lastOriginRef.current || '50% 50%';
      sec.style.transform = from;
      sec.classList.add('lift', 'through');
      if (idx !== null && springsRef.current[idx]) {
        springsRef.current[idx].snap(1);
      }

      const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*scale\(([\d.]+)\)/.exec(from) || [0, 0, 0, 1];
      const X = Number(m[1]);
      const Y = Number(m[2]);
      const S = Math.max(1, Number(m[3]));
      const t0 = performance.now();
      const D = reduced ? 1 : 900;
      const easeOut = (x) => 1 - Math.pow(1 - x, 3);

      const step = (now) => {
        const p = Math.min(1, (now - t0) / D);
        const e = easeOut(p);
        const sc = Math.exp(Math.log(S) * (1 - e));
        sec.style.transform = `translate(${X * (1 - e)}px, ${Y * (1 - e)}px) scale(${sc})`;

        if (p < 1) {
          walkRafRef.current = requestAnimationFrame(step);
        } else {
          finish();
        }
      };

      walkRafRef.current = requestAnimationFrame(step);
    } else if (!prev && activeDoorId) {
      // Entered via click handoff or direct URL / Forward button — keep wall clean
      const sec = sectionRef.current;
      const idx = DOMAIN_DOORS.findIndex((d) => d.id === activeDoorId);
      if (idx >= 0) lastClickedIdxRef.current = idx;
      if (sec) {
        sec.style.transform = '';
        sec.style.transformOrigin = '';
        sec.classList.remove('through', 'lift');
      }
      busyRef.current = false;
      isLeavingRef.current = false;
      queueMicrotask(() => setIsZooming(false));
    }
  }, [activeDoorId, clearTimers]);

  // Leave the room: close room -> reverse zoom-out -> spring door shut (handled cleanly by useEffect)
  const handleCloseRoom = (targetPath = '/doors') => {
    const nextPath = typeof targetPath === 'string' ? targetPath : '/doors';
    navigate(nextPath);
    if (nextPath !== '/doors') {
      afterLeaveRef.current = null;
    }
  };

  // Switch door-to-door like Rishi Thakor: close current door -> back out -> automatically open target door
  const handleSwitchDoor = (targetDoorId) => {
    if (targetDoorId === activeDoorId) return;
    const targetIdx = DOMAIN_DOORS.findIndex((d) => d.id === targetDoorId);
    const targetDomain = DOMAIN_DOORS[targetIdx];
    if (targetIdx < 0 || !targetDomain) return;

    afterLeaveRef.current = () => {
      handleDoorClick(targetDomain, targetIdx, true);
    };
    navigate('/doors');
  };

  const hoveredDomain = hoveredIndex !== null ? DOMAIN_DOORS[hoveredIndex] : null;

  // Pointer hover effects over doors (spring cracks hovered door inward 8.5deg)
  const handlePointerEnter = (idx, e) => {
    if (activeRoomDomain || busyRef.current) return;
    setHoveredIndex(idx);
    playLatchSound(520);

    springsRef.current.forEach((s, k) => {
      s?.set(k === idx ? DOOR_ANGLE_PEEK : 0);
    });

    const wall = wallRef.current;
    if (!wall) return;

    const wallRect = wall.getBoundingClientRect();
    const unit = unitRefs.current[idx];
    if (!unit) return;

    const unitRect = unit.getBoundingClientRect();
    const isLeftHalf = idx < 2;

    if (isLeftHalf) {
      const targetLeft = unitRect.right - wallRect.left + 24;
      setDinfoStyle({
        left: `${targetLeft}px`,
        right: 'auto',
        top: '15%'
      });
    } else {
      const targetRight = wallRect.right - unitRect.left + 24;
      setDinfoStyle({
        right: `${targetRight}px`,
        left: 'auto',
        top: '15%'
      });
    }

    setCursorPos({
      x: e.clientX,
      y: e.clientY,
      active: true
    });
  };

  const handlePointerMove = (e) => {
    if (activeRoomDomain || busyRef.current) return;
    setCursorPos((prev) => ({
      ...prev,
      x: e.clientX,
      y: e.clientY,
      active: true
    }));
  };

  const handlePointerLeave = () => {
    if (busyRef.current) return;
    setHoveredIndex(null);
    setCursorPos((prev) => ({ ...prev, active: false }));
    springsRef.current.forEach((s) => s?.set(0));
  };

  const mobileDomain = DOMAIN_DOORS[mobileIdx] || DOMAIN_DOORS[0];

  const renderDoorsWall = () => (
    <>
      {/* Centered / Left-Aligned Display Headline */}
      <h2 className="doors-paint-title">
        Magic happens behind the doors
      </h2>

      {/* Mobile Active Door Info + 4-Dot Progress Indicator (matches Rishi Thakor mobile) */}
      {isMobile && (
        <div className="px-5 pt-2 pb-3 border-t border-black/8 dark:border-white/8 mx-5 !px-0">
          <div key={mobileDomain.id} className="animate-in fade-in duration-200">
            <h3 className="text-[1.45rem] font-bold tracking-tight leading-tight">
              {mobileDomain.headline}
            </h3>
            <p className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase opacity-60">
              {mobileDomain.subhead}
            </p>
            <ul className="mt-3 space-y-1.5">
              {mobileDomain.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-center gap-2.5 text-[13px] opacity-85">
                  <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black/70 text-white dark:bg-white/85 dark:text-black">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex items-center gap-1.5" role="tablist" aria-label="Select door">
            {DOMAIN_DOORS.map((d, i) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={i === mobileIdx}
                aria-label={`Show ${d.headline}`}
                onClick={() => scrollToMobileDoor(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === mobileIdx
                    ? 'w-6 bg-current opacity-90'
                    : 'w-1.5 bg-current opacity-25'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Floating Pill Badge that follows pointer over doors (desktop only) */}
      <div
        id="doorCursor"
        className={`door-cursor ${!isMobile && cursorPos.active && !isZooming && !activeRoomDomain ? 'on' : ''}`}
        style={{
          transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`
        }}
        aria-hidden="true"
      >
        Click to enter
      </div>

      {/* The Doors Wall Container */}
      <div ref={wallRef} className="doors__wall">
        {/* The 4 Architectural Doors Row */}
        <ul ref={rowRef} className={`doors__row list-none p-0 ${isMobile ? 'doors-mobile-row' : ''}`}>
          {DOMAIN_DOORS.map((doorConfig, idx) => {
            const isHovered = hoveredIndex === idx;
            const isPressed = pressedDoor === doorConfig.id;

            return (
              <li
                key={doorConfig.id}
                ref={(el) => (unitRefs.current[idx] = el)}
                className={`doors__unit ${isHovered ? 'on' : ''} ${isPressed ? 'press' : ''}`}
                onPointerEnter={(e) => handlePointerEnter(idx, e)}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
              >
                <button
                  type="button"
                  className="doorway"
                  aria-label={`Open the ${doorConfig.plateLines.join(' ')} door`}
                  onClick={() => handleDoorClick(doorConfig, idx)}
                >
                  {/* Stepped Arch Moulding Casing */}
                  <span 
                    className="casing"
                    style={{
                      '--casing': doorConfig.casingColor
                    }}
                  ></span>

                  {/* Perspective Opening Chamber */}
                  <span className="opening">
                    {/* Dark Room Behind Door */}
                    <span
                      className="room"
                      style={{ backgroundColor: doorConfig.doorDark }}
                    ></span>

                    {/* Solid Opaque 3D Swinging Door Leaf (Spring-driven inward rotateY) */}
                    <span
                      ref={(el) => (doorLeafRefs.current[idx] = el)}
                      className="door"
                      style={{
                        backgroundColor: doorConfig.doorColor
                      }}
                    >
                      {/* Vertical Fluted Wood Ribs Panelling */}
                      <span className="door__flute"></span>

                      {/* Brushed Brass Nameplate with 4 Corner Rivets */}
                      <span className="plate">
                        {doorConfig.plateLines[0]}
                        <br />
                        {doorConfig.plateLines[1]}
                      </span>

                      {/* Brass Hardware: Lever Handle + Keyhole Lock Below */}
                      <span className="handle">
                        <span
                          className="handle__lever"
                          style={{
                            transform: isPressed ? 'rotate(-32deg)' : isHovered ? 'rotate(-6deg)' : 'rotate(0deg)'
                          }}
                        ></span>
                        <span className="handle__lock"></span>
                      </span>

                      {/* Atmospheric Door Shade */}
                      <span className="door__shade"></span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Theatrical Wall Description Card (.dinfo) in Vacated Wall Space (desktop only) */}
        {!isMobile && hoveredDomain && (
          <div
            ref={dinfoRef}
            className={`dinfo ${hoveredIndex !== null ? 'on' : ''}`}
            style={dinfoStyle}
            aria-live="polite"
          >
            <h3 className="dinfo__h">{hoveredDomain.headline}</h3>
            <p className="dinfo__t">{hoveredDomain.subhead}</p>
            <ul className="dinfo__p">
              {hoveredDomain.bullets.map((bullet, bIdx) => (
                <li key={bIdx}>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Perspective 3D Wooden Floor Directly Below the Doors & Baseboard */}
      <div className="doors__floor" aria-hidden="true" />
    </>
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`doors-section ${!isMobile && hoveredIndex !== null ? 'focus' : ''} ${
        isMobile ? 'doors-section--mobile-track' : ''
      }`}
    >
      {isMobile ? (
        <div className="doors-mobile-sticky">{renderDoorsWall()}</div>
      ) : (
        renderDoorsWall()
      )}

      {/* The Room Behind the Door (Portalled to document.body) */}
      <DoorRoom
        domain={activeRoomDomain}
        isOpen={!!activeRoomDomain}
        onClose={handleCloseRoom}
        onSwitchDoor={handleSwitchDoor}
      />
    </section>
  );
};

export default Domains;
