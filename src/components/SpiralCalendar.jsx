import React, { useEffect, useRef } from 'react';

const ROLES = [
  'Full-Stack Developer',
  'Backend Engineer',
  'AI Engineer',
  'Software Engineer',
  'Problem Solver',
];

const HOLD = 1800;
const FLIP = 1250;
const RING_COUNT = 11;
const LINEAR = { duration: FLIP, easing: 'linear', fill: 'forwards' };

const pad = (value) => String(value).padStart(2, '0');
const counter = (index) => `${pad(index + 1)} / ${pad(ROLES.length)}`;

// Static markup, created once
const dots = Array.from({ length: RING_COUNT }, (_, i) => <i key={i} />);
const holes = <span className="cal__holes">{dots}</span>;

const SpiralCalendar = () => {
  const calRef = useRef(null);
  const bodyRef = useRef(null);
  const leafRef = useRef(null);
  const faceRef = useRef(null);
  const rearRef = useRef(null);
  const underRef = useRef(null);
  const measureRef = useRef(null);

  useEffect(() => {
    const cal = calRef.current;
    const body = bodyRef.current;
    const leaf = leafRef.current;
    const face = faceRef.current;
    const rear = rearRef.current;
    const under = underRef.current;
    const measure = measureRef.current;

    const find = (root, name) => root.querySelector(`.cal__${name}`);
    const faceWord = find(face, 'word');
    const faceNo = find(face, 'no');
    const faceShade = find(face, 'shade');
    const underWord = find(under, 'word');
    const underNo = find(under, 'no');
    const underShade = find(under, 'shade');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const { signal } = listeners;

    let index = 0;
    let timer = 0;
    let resizeFrame = 0;
    let visible = true;
    let animations = [];
    let disposed = false;

    const paint = () => {
      const next = (index + 1) % ROLES.length;
      faceWord.textContent = ROLES[index];
      faceNo.textContent = counter(index);
      underWord.textContent = ROLES[next];
      underNo.textContent = counter(next);
    };

    // Size the card to the longest role
    const fit = () => {
      const fontSize = parseFloat(getComputedStyle(cal).fontSize);
      const widest = Math.max(
        ...ROLES.map((role) => {
          measure.textContent = role;
          return measure.getBoundingClientRect().width;
        }),
      );
      const width = `${(widest / fontSize + 0.98).toFixed(3)}em`;
      cal.style.setProperty('--cal-w', width);
      body.style.setProperty('--cal-w', width);
    };

    // Only run the timer while the calendar can actually be seen
    const schedule = () => {
      clearTimeout(timer);
      if (!visible || document.hidden || reducedMotion.matches || animations.length) return;
      timer = setTimeout(flip, HOLD);
    };

    const advance = () => {
      index = (index + 1) % ROLES.length;
      paint();
    };

    const flip = () => {
      clearTimeout(timer);
      if (animations.length) return;
      if (reducedMotion.matches) {
        advance();
        return;
      }

      const turn = leaf.animate(
        [
          { transform: 'translateZ(.004em) rotateX(0deg)' },
          { transform: 'translateZ(.004em) rotateX(352deg)' },
        ],
        { duration: FLIP, easing: 'cubic-bezier(.5,.05,.2,1)', fill: 'forwards' },
      );

      animations = [
        turn,
        face.animate(
          [
            { opacity: 1 },
            { opacity: 1, offset: 0.285 },
            { opacity: 0, offset: 0.295 },
            { opacity: 0 },
          ],
          LINEAR,
        ),
        rear.animate(
          [
            { filter: 'brightness(1)' },
            { filter: 'brightness(1.02)', offset: 0.29 },
            { filter: 'brightness(.96)', offset: 0.45 },
            { filter: 'brightness(.9)' },
          ],
          LINEAR,
        ),
        faceShade.animate(
          [
            { opacity: 0 },
            { opacity: 0.45, offset: 0.2 },
            { opacity: 0, offset: 0.275 },
            { opacity: 0 },
          ],
          LINEAR,
        ),
        underShade.animate([{ opacity: 0.7 }, { opacity: 0 }], {
          duration: FLIP * 0.9,
          easing: 'cubic-bezier(.3,.6,.4,1)',
          fill: 'forwards',
        }),
      ];

      turn.onfinish = () => {
        advance();
        animations.forEach((animation) => animation.cancel());
        animations = [];
        schedule();
      };
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });

    paint();
    fit();
    // Measure again once web fonts have loaded
    document.fonts?.ready.then(() => !disposed && fit());
    observer.observe(cal);
    schedule();

    cal.addEventListener('click', flip, { signal });
    cal.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) flip();
      },
      { signal },
    );
    document.addEventListener('visibilitychange', schedule, { signal });
    reducedMotion.addEventListener('change', schedule, { signal });
    window.addEventListener(
      'resize',
      () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(fit);
      },
      { signal },
    );

    return () => {
      disposed = true;
      clearTimeout(timer);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      listeners.abort();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <span
      ref={calRef}
      id="cal"
      className="cal"
      role="button"
      tabIndex={0}
      aria-label={`My roles: ${ROLES.join(', ')}. Press to flip the calendar.`}
      title="Click to flip to next role"
    >
      <span ref={bodyRef} className="cal__body" aria-hidden="true">
        <span className="cal__stand" />

        <span className="cal__stack">
          <span className="cal__back">{holes}</span>

          <span ref={underRef} className="cal__page" data-under="">
            {holes}
            <span className="cal__word" />
            <span className="cal__no" />
            <span className="cal__shade" />
          </span>

          <span ref={leafRef} className="cal__leaf">
            <span ref={faceRef} className="cal__face">
              {holes}
              <span className="cal__word" />
              <span className="cal__no" />
              <span className="cal__shade" />
            </span>
            <span ref={rearRef} className="cal__rear">{holes}</span>
          </span>
        </span>

        <span className="cal__rings">{dots}</span>
      </span>

      <span ref={measureRef} className="cal__measure" aria-hidden="true" />
    </span>
  );
};

export default SpiralCalendar;