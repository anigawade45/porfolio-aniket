import React, { useState, useEffect, useRef } from 'react';

const STORY_CHAPTERS = [
  {
    year: "2026",
    when: "NOV 2026 — PRESENT",
    tag: "Currently Working",
    title: "Software Developer Intern",
    org: "Ajinkya Technology · India",
    bullets: [
      "Gaining hands-on experience in professional software development.",
      "Applying software engineering concepts to practical development tasks."
    ]
  },
  {
    year: "2026",
    when: "JAN 5, 2026 — DEC 31, 2026",
    tag: "Technical Leadership",
    title: "Technical Team – Associate",
    org: "Prarambh Development Cell",
    bullets: [
      "Contributing to technical development initiatives and projects.",
      "Collaborating on technical activities as part of the development team.",
      "Serving for the 2026 academic year."
    ]
  },
  {
    year: "2026",
    when: "2026 — PRESENT",
    tag: "Independent Engineering",
    title: "Full-Stack Development & AI Systems",
    org: "Independent Engineering · Remote",
    bullets: [
      "Architecting and developing end-to-end full-stack applications.",
      "Exploring LLM integrations, semantic search and AI-powered workflows.",
      "Applying modern frontend, backend and database technologies.",
      "Strengthening knowledge of scalable application architecture and system design."
    ]
  },
  {
    year: "2025",
    when: "JUN 2025 — AUG 2025",
    tag: "Completed Internship",
    title: "Web Development Intern",
    org: "AI Pathshaala · Remote",
    bullets: [
      "Developed responsive application features using React.js.",
      "Implemented JWT-based authentication and protected routes.",
      "Integrated RESTful APIs using Node.js and Express.",
      "Debugged frontend and backend issues to improve application reliability."
    ]
  },
  {
    year: "2023",
    when: "AUG 2023 — 2027",
    tag: "Education",
    title: "B.Tech – Computer Science & Engineering",
    org: "D.Y. Patil College of Engineering · Kolhapur, India",
    bullets: [
      "Maintaining an 8.8/10 CGPA.",
      "Building strong foundations in Data Structures and Algorithms.",
      "Studying DBMS, Operating Systems and Computer Networks.",
      "Developing core software engineering knowledge."
    ]
  }
];

export const Story = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const chapterRefs = useRef([]);

  // 1. Time Machine Concentric Rotating Dials Canvas (Identical to Rishi Thakor's canvas art)
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let animId;
    let W = 0, H = 0, dpr = 1;
    const RINGS = 16, GAP = 340, FOCAL = 520, R = 620, TICKS = 60;
    const dust = Array.from({ length: 65 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 120 + Math.random() * 760,
      z: Math.random() * RINGS * GAP,
      s: 0.6 + Math.random() * 1.4
    }));

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth || 600;
      H = cv.clientHeight || 600;
      cv.width = W * dpr;
      cv.height = H * dpr;
    };

    resize();
    window.addEventListener('resize', resize);

    let startTime = performance.now();
    let currentProgress = 0;

    const render = (now) => {
      const t = (now - startTime) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Read current text color rgb from css variable
      const isDark = document.documentElement.classList.contains('dark') || document.documentElement.getAttribute('data-mode') === 'dark';
      const rgb = isDark ? '244, 241, 234' : '26, 24, 24';

      const cx = W * 0.5;
      const cy = H * 0.5;
      const k = Math.min(W, H) / 900;
      const camZ = currentProgress * (STORY_CHAPTERS.length - 1) * GAP * 1.6 + t * 18;
      const spin = -currentProgress * Math.PI * 1.5 - t * 0.02;
      const len = RINGS * GAP;

      ctx.lineCap = 'round';

      // 16 3D concentric dials rotating in perspective
      for (let i = 0; i < RINGS; i++) {
        let z = ((i * GAP - camZ) % len + len) % len + 60;
        const s = (FOCAL / z) * k;
        const fog = Math.min(1, Math.max(0, (z - 260) / 1100)) * Math.max(0, 1 - z / len);
        if (fog <= 0.01) continue;

        const rr = R * s;
        const rot = spin + i * 0.21;

        // Dial Ring
        ctx.strokeStyle = `rgba(${rgb}, ${(fog * 0.11).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 1.2 * s);
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();

        // Clock Ticks (Hour ticks and minute ticks)
        const T = W < 768 ? 36 : TICKS;
        const every = T / 12;

        for (const isHour of [false, true]) {
          const l = (isHour ? 46 : 18) * s;
          ctx.beginPath();
          for (let j = 0; j < T; j++) {
            if ((j % every === 0) !== isHour) continue;
            const a = rot + (j / T) * Math.PI * 2;
            const c = Math.cos(a);
            const d = Math.sin(a);
            ctx.moveTo(cx + c * (rr - l), cy + d * (rr - l));
            ctx.lineTo(cx + c * rr, cy + d * rr);
          }
          ctx.strokeStyle = `rgba(${rgb}, ${(fog * (isHour ? 0.28 : 0.13)).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, (isHour ? 2.8 : 1.3) * s);
          ctx.stroke();
        }

        // Clock Hand on each dial
        const ha = rot * 3 + i;
        ctx.strokeStyle = `rgba(${rgb}, ${(fog * 0.16).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 2 * s);
        if (rr < Math.min(W, H) * 0.45) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ha) * rr * 0.55, cy + Math.sin(ha) * rr * 0.55);
          ctx.stroke();
        }
      }

      // Floating dust particles through time
      for (const q of dust) {
        const z = ((q.z - camZ * 1.1) % len + len) % len + 40;
        const s = (FOCAL / z) * k;
        const fog = Math.min(1, Math.max(0, (z - 300) / 900)) * Math.max(0, 1 - z / len);
        const a = q.a + spin * 0.3;
        ctx.fillStyle = `rgba(${rgb}, ${(fog * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * q.r * s, cy + Math.sin(a) * q.r * s, Math.max(0.4, q.s * s * 2.2), 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const onScroll = () => {
      if (!sectionRef.current) return;
      const secRect = sectionRef.current.getBoundingClientRect();
      const secH = secRect.height - window.innerHeight;
      const scrolled = Math.max(0, -secRect.top);
      const p = Math.min(1, Math.max(0, scrolled / (secH || 1)));
      currentProgress = p;
      setProgress(p);

      // Determine active chapter based on viewport center
      const viewportMid = window.innerHeight * 0.48;
      let closest = 0;
      let minDiff = Infinity;

      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const mid = r.top + r.height / 2;
        const diff = Math.abs(mid - viewportMid);
        if (diff < minDiff) {
          minDiff = diff;
          closest = idx;
        }
      });

      setActiveIndex(closest);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const currentChapter = STORY_CHAPTERS[activeIndex] || STORY_CHAPTERS[0];
  const digits = currentChapter.year.split('').map(Number);

  return (
    <section
      id="story"
      ref={sectionRef}
      className={`story ${activeIndex === 0 ? 'is-now' : ''}`}
      aria-labelledby="storyTitle"
    >
      {/* Soft Atmospheric Color Glows (Isolated in an absolute container so sticky positioning works flawlessly) */}
      <div className="story__amb-wrap" aria-hidden="true">
        <div className="story__amb story__amb--peach" />
        <div className="story__amb story__amb--blue" />
      </div>

      <div className="story__pin max-w-7xl mx-auto px-5 sm:px-10">
        <div className="story__stage">
          
          {/* Left Column: Sticky Odometer Clock Widget */}
          <div className="story__clock">
            {/* The 3D Rotating Time Machine Canvas Dial (Behind the Year) */}
            <canvas ref={canvasRef} className="story__bg" aria-hidden="true" />

            <p className="eyebrow flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-sm bg-neutral-400 dark:bg-neutral-500" />
              My story
            </p>

            <h2 className="story__h" id="storyTitle">
              Let's go back in time.
            </h2>

            <p className="story__sub">
              From learning fundamentals to building intelligent systems and gaining real-world engineering experience.
            </p>

            {/* 4-Digit Rolling Mechanical Odometer Year Display */}
            <div className="story__yr" aria-hidden="true">
              {digits.map((digit, dIdx) => (
                <span key={dIdx} className="dg">
                  <span
                    className="dg__c"
                    style={{ transform: `translateY(-${digit * 10}%)` }}
                  >
                    <i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i>
                  </span>
                </span>
              ))}
            </div>

            {/* Active Milestone Timestamp */}
            <p className="story__when" aria-hidden="true">
              {currentChapter.when}
            </p>

            {/* Progress Rewind Meter */}
            <div className="story__meter" aria-hidden="true">
              <svg
                aria-hidden="true"
                focusable="false"
                className="story__rw shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: `rotate(-${progress * 720}deg)` }}
              >
                <path d="M3 12a9 9 0 1 0 3-6.7" />
                <path d="M3 4v5h5" />
                <path d="M12 7v5l3 2" />
              </svg>

              <span className="story__count">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="story__of">
                / {String(STORY_CHAPTERS.length).padStart(2, '0')}
              </span>

              <i className="story__bar">
                <b style={{ transform: `scaleX(${progress})` }} />
              </i>
            </div>
          </div>

          {/* Right Column: Timeline Chapters Track */}
          <div className="story__line">
            {/* The Continuous Vertical Rail */}
            <span className="story__rail" aria-hidden="true" />

            <ol className="story__list">
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li
                    key={idx}
                    ref={(el) => (chapterRefs.current[idx] = el)}
                    className={`ch ${isActive ? 'on' : ''}`}
                    data-y={chapter.year}
                    data-when={chapter.when}
                  >
                    {/* Glowing Sage Green Dot Centered on Rail beside the Date */}
                    <span className="ch__marker" aria-hidden="true" />

                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <p className="ch__date m-0">{chapter.when}</p>
                      <span className="ch__tag font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-neutral-600 dark:text-neutral-300 font-semibold border border-black/5 dark:border-white/10">
                        {chapter.tag}
                      </span>
                    </div>

                    <h3 className="ch__t">{chapter.title}</h3>
                    <p className="ch__org">{chapter.org}</p>
                    <ul className="ch__b">
                      {chapter.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Story;
