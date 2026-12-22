import React, { useEffect, useState } from 'react';
import './PortfolioLoader.css';

const LOADER_PILLS = [
  {
    label: 'Aniket Gawade',
    bg: 'linear-gradient(180deg, #252221 0%, #151313 100%)',
    color: '#f2ece6',
    threshold: 0
  },
  {
    label: 'Technical Skills',
    bg: 'linear-gradient(180deg, #2b354d 0%, #1d2435 100%)',
    color: '#eef2ff',
    threshold: 16
  },
  {
    label: 'Achievements & Certs',
    bg: 'linear-gradient(180deg, #4b3b44 0%, #33272e 100%)',
    color: '#f5ecf1',
    threshold: 34
  },
  {
    label: 'Featured Projects',
    bg: 'linear-gradient(180deg, #747d6b 0%, #575e50 100%)',
    color: '#f4f7f1',
    threshold: 52
  },
  {
    label: 'Social Accounts',
    bg: 'linear-gradient(180deg, #8e5637 0%, #6c3e25 100%)',
    color: '#fff4ec',
    threshold: 70
  },
  {
    label: 'Full-Stack & AI',
    bg: 'linear-gradient(180deg, #dfd3d3 0%, #c6b7b7 100%)',
    color: '#2a2020',
    threshold: 88
  }
];

const DURATION_MS = 2350;

const PortfolioLoader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReduced) {
      document.body.style.overflow = prevOverflow;
      onFinish?.();
      return undefined;
    }

    let rafId = 0;
    let leaveTimer = 0;
    let doneTimer = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION_MS);
      // Smooth ease-in-out curve with gentle momentum toward 100
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2.2) / 2;
      const value = Math.min(100, Math.round(eased * 100));
      setProgress(value);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        leaveTimer = window.setTimeout(() => {
          setLeaving(true);
          doneTimer = window.setTimeout(() => {
            document.body.style.overflow = prevOverflow;
            onFinish?.();
          }, 680);
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onFinish]);

  const formattedCount = String(progress).padStart(3, '0');

  return (
    <div
      className={`pf-loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress}%`}
    >
      {/* Top Bar */}
      <div className="pf-loader__top">
        <div className="pf-loader__brand">
          Aniket Gawade <span>· Portfolio</span>
        </div>
        <div className="pf-loader__tags">
          Skills · Achievements · Projects · Social
        </div>
      </div>

      {/* Center Cascading Pill Deck */}
      <div className="pf-loader__center">
        <div className="pf-loader__stack">
          <div
            className="pf-loader__ghost"
            style={{ opacity: progress >= 88 ? 0 : 1 }}
            aria-hidden="true"
          />
          {LOADER_PILLS.map((pill, idx) => {
            const visible = progress >= pill.threshold;
            return (
              <div
                key={pill.label}
                className={`pf-loader__pill ${visible ? 'is-visible' : 'is-hidden'}`}
                style={{
                  background: pill.bg,
                  color: pill.color,
                  zIndex: idx + 1
                }}
              >
                {pill.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Counter (000 -> 100) & Minimal Progress Line */}
      <div className="pf-loader__bottom">
        <div className="pf-loader__counter-wrap">
          <span className="pf-loader__kicker">Opening up the work</span>
          <span className="pf-loader__num">{formattedCount}</span>
        </div>

        <div className="pf-loader__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${(progress / 100).toFixed(4)})` }} />
        </div>
      </div>
    </div>
  );
};

export default PortfolioLoader;
