import React, { memo, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import profileImage from '../assets/profile/Aniket_Gawade_Profile.jpeg';
import CardOrnamentSVG from './CardOrnamentSVG';
import './AbilityCardModal.css';

const Ornament = memo(CardOrnamentSVG);

const ROLE_GROUPS = [
  [
    { label: 'Full-Stack Dev', score: 92, diamonds: 9 },
    { label: 'Backend & Systems', score: 88, diamonds: 9 },
  ],
  [
    { label: 'AI & Media Pipelines', score: 85, diamonds: 8 },
    { label: 'DSA & Problem Solving', score: 90, diamonds: 9 },
  ],
];

const FRONT_META = [['based', 'India'], ['works', 'Remotely'], ['replies', '< 5 hours']];
const BACK_META = [['id', 'AG-2026'], ['cgpa', '8.8 / 10'], ['status', 'Available']];

const BACK_SECTIONS = [
  {
    kicker: 'Education',
    title: 'DYPCET, Kolhapur',
    detail: <>B.Tech Computer Science · 2023–Present · <strong>8.8 CGPA</strong></>,
  },
  {
    kicker: 'Experience',
    title: 'Aajinkya Technologies',
    detail: 'SDE Intern (Nov 2026–Present) · Prev: AI Pathshaala Web Dev Intern',
  },
  {
    kicker: 'Achievements',
    title: '850+ LeetCode Solved',
    detail: 'Top 15 WCE National Hackathon · Rank 1 DYPCET 100 Days Challenge',
  },
];

const BACK_RIBBON_STYLE = {
  position: 'relative',
  top: 'auto',
  left: 'auto',
  width: '100%',
  height: 28,
  marginTop: 0,
  background: 'linear-gradient(180deg,#f5ebd4,#dcc8a0)',
  borderRadius: 999,
  border: '1.5px solid #c5953a',
};

// Deterministic, so it is built once for the whole app
const PARTICLES = Array.from({ length: 68 }, (_, i) => {
  const bokeh = i % 3 === 0;
  const size = bokeh ? 5 + ((i * 7) % 10) : 1.5 + ((i * 3) % 3);
  const opacity = bokeh ? 0.22 + ((i * 9) % 38) / 100 : 0.42 + ((i * 11) % 45) / 100;

  return (
    <span
      key={i}
      className={`ability-particle ${bokeh ? 'is-bokeh' : 'is-spark'}`}
      style={{
        left: `${(i * 41 + (i % 5) * 7) % 100}%`,
        width: size,
        height: size,
        animationDuration: `${bokeh ? 14 + ((i * 11) % 16) : 9 + ((i * 13) % 13)}s`,
        animationDelay: `-${(i * 2.7) % 24}s`,
        '--p-opacity': opacity.toFixed(2),
        '--p-drift': `${(i % 2 === 0 ? 1 : -1) * (10 + ((i * 5) % 32))}px`,
      }}
    />
  );
});

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const MetaChunks = ({ items }) =>
  items.map(([label, value]) => (
    <span key={label} className="ability-meta-chunk">
      <span>{label}</span>
      <strong>{value}</strong>
    </span>
  ));

// Tilt is written straight to the DOM, so pointer movement never re-renders React
const useCardTilt = (open) => {
  const cardRef = useRef(null);
  const tilt = useRef({ x: 0, y: 0, flipped: false });
  const drag = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const apply = (x, y, glareX = 35, glareY = 25, foil = 0.34) => {
    const card = cardRef.current;
    if (!card) return;
    Object.assign(tilt.current, { x, y });
    const turn = y + (tilt.current.flipped ? 180 : 0);
    card.style.transform = `rotateX(${x.toFixed(2)}deg) rotateY(${turn.toFixed(2)}deg)`;
    card.style.setProperty('--glare-x', `${glareX}%`);
    card.style.setProperty('--glare-y', `${glareY}%`);
    card.style.setProperty('--foil-x', `${(y * 1.4).toFixed(1)}%`);
    card.style.setProperty('--foil-y', `${(-x * 1.2).toFixed(1)}%`);
    card.style.setProperty('--foil-opacity', foil);
  };

  const setMode = (dragging, settling) => {
    cardRef.current?.classList.toggle('is-dragging', dragging);
    cardRef.current?.classList.toggle('is-settling', settling);
  };

  const rest = () => {
    setMode(false, true);
    apply(0, 0);
  };

  const flip = () => {
    tilt.current.flipped = !tilt.current.flipped;
    setFlipped(tilt.current.flipped);
    rest();
  };

  const release = (event) => {
    if (!drag.current) return;
    drag.current = null;
    event.currentTarget.classList.remove('is-dragging');
    rest();
  };

  useEffect(() => {
    if (open) return;
    drag.current = null;
    setMode(false, true);
    apply(0, 0);
  }, [open]);

  const handlers = {
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      drag.current = { startX: e.clientX, startY: e.clientY, x: tilt.current.x, y: tilt.current.y };
      e.currentTarget.setPointerCapture?.(e.pointerId);
      e.currentTarget.classList.add('is-dragging');
      setMode(true, false);
    },
    onPointerMove: (e) => {
      const start = drag.current;
      if (start) {
        const dx = e.clientX - start.startX;
        const dy = e.clientY - start.startY;
        apply(clamp(start.x - dy * 0.35, -28, 28), start.y + dx * 0.45, 50 + dx * 0.15, 50 + dy * 0.15, 0.58);
        return;
      }
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      setMode(false, false);
      apply((py - 0.5) * -18, (px - 0.5) * 20, px * 100, py * 100, 0.62);
    },
    onPointerUp: release,
    onPointerCancel: release,
    onPointerLeave: () => !drag.current && rest(),
    onDoubleClick: flip,
  };

  return { cardRef, flipped, flip, handlers };
};

const AbilityCardModal = ({ open, onClose }) => {
  const overlayRef = useRef(null);
  const closeRef = useRef(null);
  const [shown, setShown] = useState(false);
  const { cardRef, flipped, flip, handlers } = useCardTilt(open);

  useEffect(() => {
    if (overlayRef.current) overlayRef.current.inert = !open;
  }, [open]);

  // Add `is-open` one frame late so the entry animation also plays on first mount
  useEffect(() => {
    if (!open) {
      setShown(false);
      return undefined;
    }
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (shown) closeRef.current?.focus();
  }, [shown]);

  // Scroll lock, Escape, focus trap and focus restore
  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const buttons = [...overlayRef.current.querySelectorAll('button')];
      const step = e.shiftKey ? -1 : 1;
      const next = buttons.indexOf(document.activeElement) + step;
      e.preventDefault();
      buttons[(next + buttons.length) % buttons.length]?.focus();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      opener?.focus?.();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={overlayRef}
      className={`ability-overlay ${shown ? 'is-open' : ''}`}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Aniket Gawade ability card"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="ability-particles" aria-hidden="true">{PARTICLES}</div>

      <div className="ability-meta">
        <div className="ability-meta__name">Aniket Gawade</div>
        <div className="ability-meta__sub">Ability card</div>
      </div>

      <button ref={closeRef} type="button" className="ability-close" onClick={onClose} aria-label="Close ability card">
        <X size={14} aria-hidden="true" />
        <span>Close</span>
      </button>

      <div className="ability-stage touch-none" {...handlers}>
        <div ref={cardRef} className="ability-card-3d">
          <span className="ability-card-glow" aria-hidden="true" />
          <span className="ability-edge ability-edge--left" aria-hidden="true" />
          <span className="ability-edge ability-edge--right" aria-hidden="true" />

          <div className="ability-face" aria-hidden={flipped}>
            <div className="ability-canvas">
              <Ornament />
              <div className="ability-content">
                <div className="ability-name-slot">
                  <span className="ability-name-text">Aniket Gawade</span>
                </div>
                <div className="ability-portrait-slot">
                  <img src={profileImage} alt="Portrait of Aniket Gawade" draggable={false} decoding="async" />
                  <span className="ability-prism" aria-hidden="true" />
                </div>
                <div className="ability-empty-ribbon-slot" aria-hidden="true" />
                <div className="ability-stats-slot">
                  {ROLE_GROUPS.map((group, groupIndex) => (
                    <React.Fragment key={group[0].label}>
                      {groupIndex > 0 && <div className="ability-stat-divider" aria-hidden="true" />}
                      {group.map(({ label, score, diamonds }) => (
                        <div key={label} className="ability-stat-row">
                          <span className="ability-stat-label">{label}</span>
                          <span className="ability-stat-meter" aria-hidden="true">
                            {Array.from({ length: 10 }, (_, i) => (
                              <span key={i} className={`ability-diamond ${i < diamonds ? 'filled' : ''}`} />
                            ))}
                          </span>
                          <span className="ability-stat-score">{score}</span>
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
                <div className="ability-meta-ribbon-slot">
                  <MetaChunks items={FRONT_META} />
                </div>
              </div>
            </div>
            <span className="ability-foil" aria-hidden="true" />
          </div>

          <div className="ability-face ability-face--back" aria-hidden={!flipped}>
            <div className="ability-canvas flex flex-col justify-between p-5">
              <div className="pt-2 text-center">
                <div className="ability-back-emblem">
                  <div className="ability-back-emblem__inner">AG</div>
                </div>
                <div className="mt-2 font-mono text-[10px] tracking-[0.22em] text-[#f5dc88] uppercase">
                  Verified Blueprint
                </div>
              </div>
              <div className="my-auto flex flex-col gap-2.5">
                {BACK_SECTIONS.map(({ kicker, title, detail }) => (
                  <div key={kicker} className="ability-back-section">
                    <span className="ability-back-section__kicker">{kicker}</span>
                    <div className="ability-back-section__title">{title}</div>
                    <div className="ability-back-section__sub">{detail}</div>
                  </div>
                ))}
              </div>
              <div className="ability-meta-ribbon-slot" style={BACK_RIBBON_STYLE}>
                <MetaChunks items={BACK_META} />
              </div>
            </div>
            <span className="ability-foil" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="ability-hint">
        Hover to tilt · Drag to rotate · Double-click or{' '}
        <button type="button" onClick={flip} className="pointer-events-auto cursor-pointer underline">
          flip the card
        </button>
      </div>
    </div>,
    document.body,
  );
};

export default AbilityCardModal;