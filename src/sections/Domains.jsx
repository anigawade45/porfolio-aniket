import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Award, FolderGit2, Globe } from 'lucide-react';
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

export const Domains = ({ activeDoorId = null }) => {
  const navigate = useNavigate();
  const [activeDoor, setActiveDoor] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pressedDoor, setPressedDoor] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, active: false });
  const [dinfoStyle, setDinfoStyle] = useState({});
  const [isZooming, setIsZooming] = useState(false);
  const [apertureStyle, setApertureStyle] = useState(null);
  const [lastClickedIdx, setLastClickedIdx] = useState(null);

  const activeRoomDomain = activeDoorId
    ? DOMAIN_DOORS.find((door) => door.id === activeDoorId) || null
    : null;

  const wallRef = useRef(null);
  const unitRefs = useRef([]);
  const dinfoRef = useRef(null);
  const sectionRef = useRef(null);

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

  // Enter the door: camera zooms through the open doorway into the clothesline room
  const handleDoorClick = (domain, idx) => {
    if (isZooming || activeRoomDomain) return;

    playLatchSound();
    setPressedDoor(domain.id);
    setActiveDoor(domain.id);
    setIsZooming(true);
    setHoveredIndex(null);
    setCursorPos({ x: 0, y: 0, active: false });
    setLastClickedIdx(idx);

    setTimeout(() => {
      setPressedDoor(null);
    }, 280);

    // Get the opening rect of the clicked door
    const unit = unitRefs.current[idx];
    const opening = unit?.querySelector('.opening') || unit;
    if (opening) {
      const r = opening.getBoundingClientRect();
      
      // Step 1: Initialize aperture right over the door's opening
      setApertureStyle({
        position: 'fixed',
        top: `${r.top}px`,
        left: `${r.left}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        borderRadius: `${r.width * 0.5}px ${r.width * 0.5}px 0 0`,
        background: domain.doorDark || '#0d0c0b',
        zIndex: 90,
        opacity: 0.9,
        pointerEvents: 'none',
        transition: 'none'
      });

      // Step 2: Next frame, expand aperture smoothly to fill the screen
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setApertureStyle({
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            borderRadius: 0,
            background: domain.doorDark || '#0d0c0b',
            zIndex: 90,
            opacity: 1,
            pointerEvents: 'auto',
            transition: 'all 0.52s cubic-bezier(0.5, 0, 0.75, 1)'
          });
        });
      });
    }

    // Step 3: Reveal the room behind the door by navigating to its route
    setTimeout(() => {
      navigate(DOOR_ROUTES[domain.id] || '/');
      setApertureStyle(null);
      setIsZooming(false);
    }, 550);
  };

  // Leave the room: smoothly back out through the doorway or navigate to another section route
  const handleCloseRoom = (targetPath = '/doors') => {
    const nextPath = typeof targetPath === 'string' ? targetPath : '/doors';
    navigate(nextPath);

    if (nextPath !== '/doors') {
      setApertureStyle(null);
      setActiveDoor(null);
      return;
    }

    // If we have the door rect, shrink back into the door
    const unit = lastClickedIdx !== null ? unitRefs.current[lastClickedIdx] : null;
    const opening = unit?.querySelector('.opening') || unit;

    if (opening) {
      const r = opening.getBoundingClientRect();
      setApertureStyle({
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        borderRadius: 0,
        background: '#0d0c0b',
        zIndex: 90,
        opacity: 1,
        pointerEvents: 'auto',
        transition: 'none'
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setApertureStyle({
            position: 'fixed',
            top: `${r.top}px`,
            left: `${r.left}px`,
            width: `${r.width}px`,
            height: `${r.height}px`,
            borderRadius: `${r.width * 0.5}px ${r.width * 0.5}px 0 0`,
            background: '#0d0c0b',
            zIndex: 90,
            opacity: 0,
            pointerEvents: 'none',
            transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
          });
        });
      });
    }

    setTimeout(() => {
      setApertureStyle(null);
      setActiveDoor(null);
    }, 460);
  };

  const hoveredDomain = hoveredIndex !== null ? DOMAIN_DOORS[hoveredIndex] : null;

  // Pointer hover effects over doors
  const handlePointerEnter = (idx, e) => {
    if (activeRoomDomain || isZooming) return;
    setHoveredIndex(idx);
    playLatchSound(520);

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
    if (activeRoomDomain || isZooming) return;
    setCursorPos((prev) => ({
      ...prev,
      x: e.clientX,
      y: e.clientY,
      active: true
    }));
  };

  const handlePointerLeave = () => {
    setHoveredIndex(null);
    setCursorPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className={`doors-section ${hoveredIndex !== null ? 'focus' : ''}`}
    >
      {/* Centered White Display Headline */}
      <h2 className="doors-paint-title">
        Magic happens behind the doors
      </h2>

      {/* Floating Pill Badge that follows pointer over doors */}
      <div
        id="doorCursor"
        className={`door-cursor ${cursorPos.active && !isZooming && !activeRoomDomain ? 'on' : ''}`}
        style={{
          transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`
        }}
        aria-hidden="true"
      >
        Click to enter
      </div>

      {/* The Doors Wall Container */}
      <div ref={wallRef} className="doors__wall">
        {/* The 4 Architectural Doors Row: Skills, Certifications, Projects, Achievements */}
        <ul className="doors__row list-none p-0">
          {DOMAIN_DOORS.map((doorConfig, idx) => {
            const isHovered = hoveredIndex === idx;
            const isOpen = activeDoor === doorConfig.id;
            const isPressed = pressedDoor === doorConfig.id;

            // Subtle 8.5deg crack open INWARD on hover; 70deg swing into room on click
            const angle = isOpen ? 70 : isHovered ? 8.5 : 0;

            return (
              <li
                key={doorConfig.id}
                ref={(el) => (unitRefs.current[idx] = el)}
                className={`doors__unit ${isHovered ? 'on' : ''}`}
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

                    {/* Solid Opaque 3D Swinging Door Leaf (Opens INWARD with positive rotateY) */}
                    <span
                      className="door"
                      style={{
                        backgroundColor: doorConfig.doorColor,
                        transform: `rotateY(${angle}deg)`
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

        {/* Theatrical Wall Description Card (.dinfo) in Vacated Wall Space */}
        {hoveredDomain && (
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

      {/* Cinematic Walk-Through Aperture Overlay */}
      {apertureStyle && (
        <div 
          style={apertureStyle}
          aria-hidden="true" 
        />
      )}

      {/* The Clothesline / Hanging Posters Room Behind the Door (Portalled to document.body) */}
      <DoorRoom
        domain={activeRoomDomain}
        isOpen={!!activeRoomDomain}
        onClose={handleCloseRoom}
      />
    </section>
  );
};

export default Domains;
