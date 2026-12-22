import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../lib/ThemeContext';

const SEGMENTS = 26;
const GRAVITY = 4600; // px/s²
const STEP = 1 / 120;
const ITERATIONS = 16;
const HIT_SIZE = 48;
const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"]';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// One shared AudioContext: browsers cap how many can be open.
let audioCtx;
const playClickSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx ||= new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => { });

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.08);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  } catch {
    // Sound is optional
  }
};

const gradient = (ctx, coords, stops) => {
  const g = coords.length === 4
    ? ctx.createLinearGradient(...coords)
    : ctx.createRadialGradient(...coords);
  stops.forEach(([offset, color]) => g.addColorStop(offset, color));
  return g;
};

const knobPath = (c) => {
  c.beginPath();
  c.moveTo(-3.1, 6.2);
  c.bezierCurveTo(-3.6, 10.5, -9.6, 13.5, -9.6, 22.5);
  c.bezierCurveTo(-9.6, 30.5, -5.4, 35, 0, 35);
  c.bezierCurveTo(5.4, 35, 9.6, 30.5, 9.6, 22.5);
  c.bezierCurveTo(9.6, 13.5, 3.6, 10.5, 3.1, 6.2);
  c.closePath();
};

const ferrulePath = (c) => {
  c.beginPath();
  if (c.roundRect) c.roundRect(-3.5, -0.6, 7, 7.6, 1.2);
  else c.rect(-3.5, -0.6, 7, 7.6);
};

// All DOM, physics and drawing logic. Returns a cleanup function.
function createPullCord({ wrap, canvas, button, onPull }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => { };

  const listeners = new AbortController();
  const { signal } = listeners;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Gradients use knob-local coordinates, so they are built only once.
  const brass = gradient(ctx, [-3.6, 0, 3.6, 0], [
    [0, '#5b4a2c'], [0.3, '#e8d59e'], [0.55, '#b0924f'], [1, '#4a3a1f'],
  ]);
  const walnut = gradient(ctx, [-9.6, 0, 9.6, 0], [
    [0, '#24150c'], [0.22, '#6b3f22'], [0.4, '#a8693d'],
    [0.58, '#7c4828'], [0.85, '#3b2213'], [1, '#1d110a'],
  ]);
  const keyLight = gradient(ctx, [-3.6, 17, 0.5, -3.6, 17, 9], [
    [0, 'rgba(255,226,190,.42)'], [1, 'rgba(255,226,190,0)'],
  ]);
  const occlusion = gradient(ctx, [0, 24, 0, 35.5], [
    [0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.35)'],
  ]);

  const pts = [];
  let W, H, L, extMax, hidden, seg, anchorX, thick, knobScale, dpr;
  let ext = 0;
  let extV = 0;
  let armed = true;
  let drag = null; // { index, pointerId, offset, pointer, previous, start, time, moved }
  let brush = null;
  let frame = 0;
  let resizeFrame = 0;
  let lastTime = 0;
  let acc = 0;
  let clock = 0;
  let still = 0;
  let touchedAt = 0;
  let cursor = '';

  const setCursor = (value) => {
    if (value === cursor) return;
    cursor = value;
    document.documentElement.style.cursor = value;
  };

  function layout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let offset;

    if (vw >= 1024) {
      [offset, L, extMax, thick, knobScale] = [76.8, clamp(vh * 0.3, 200, 270), 68, 3.8, 1.35];
    } else if (vw >= 640) {
      [offset, L, extMax, thick, knobScale] = [83.2, clamp(vh * 0.22, 170, 230), 58, 3.4, 1.2];
    } else {
      [offset, L, extMax, thick, knobScale] = [60.8, 150, 50, 3.2, 1.1];
    }

    hidden = extMax + 18;
    seg = (L + hidden) / SEGMENTS;
    W = Math.min(vw, 340);
    H = Math.round(L + extMax + 160);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    wrap.style.width = canvas.style.width = `${W}px`;
    wrap.style.height = canvas.style.height = `${H}px`;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    const x = W - offset;
    if (!pts.length) {
      for (let i = 0; i <= SEGMENTS; i++) {
        const y = -hidden + i * seg;
        pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : i === SEGMENTS ? 0.28 : 1 });
      }
    } else {
      const dx = x - anchorX;
      pts.forEach((p) => {
        p.x += dx;
        p.px += dx;
      });
    }
    anchorX = x;
  }

  function wake() {
    still = 0;
    touchedAt = performance.now();
    if (frame) return;
    lastTime = 0;
    acc = 0;
    frame = requestAnimationFrame(loop);
  }

  function updateDrag(dt) {
    if (!drag) return;
    const reach = drag.index * seg;
    let dx = drag.pointer.x - drag.offset.x - anchorX;
    let dy = drag.pointer.y - drag.offset.y + hidden;
    const d = Math.hypot(dx, dy) || 1e-6;
    let need = d - reach;

    if (need > extMax) {
      const over = need - extMax;
      const scale = (reach + extMax + (over * 0.14) / (1 + over / 160)) / d;
      dx *= scale;
      dy *= scale;
      need = extMax;
    }

    // Frame-rate independent smoothing (same feel at 60Hz and 120Hz)
    const previous = ext;
    ext += (Math.max(0, need) - ext) * (1 - Math.pow(0.45, dt * 60));
    if (dt > 0) extV = (ext - previous) / dt;

    drag.target = {
      x: clamp(anchorX + dx, 14, W - 14),
      y: Math.min(H - 46, -hidden + dy),
    };
  }

  function step() {
    clock += STEP;
    if (!drag) {
      extV += (-760 * ext - 21 * extV) * STEP;
      ext += extV * STEP;
    }

    if (armed && ext > extMax * 0.78) {
      armed = false;
      playClickSound();
      navigator.vibrate?.(12);
      onPull();
    } else if (ext < extMax * 0.2) {
      armed = true;
    }

    const anchor = pts[0];
    anchor.x = anchor.px = anchorX;
    anchor.y = anchor.py = -hidden + ext;

    const wind = Math.sin(clock * 0.63) * 14 + Math.sin(clock * 1.71 + 1.3) * 6;
    const damping = drag ? 0.992 : 0.9875;
    const held = drag?.target ? drag.index : -1;

    for (let i = 1; i <= SEGMENTS; i++) {
      const p = pts[i];
      const vx = (p.x - p.px) * damping;
      const vy = (p.y - p.py) * damping;
      p.px = p.x;
      p.py = p.y;
      if (i === held) {
        p.x = drag.target.x;
        p.y = drag.target.y;
      } else {
        p.x += vx + wind * STEP * STEP * (i / SEGMENTS);
        p.y += vy + GRAVITY * STEP * STEP;
      }
    }

    for (let k = 0; k < ITERATIONS; k++) {
      for (let i = 0; i < SEGMENTS; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const wa = i === held ? 0 : a.w;
        const wb = i + 1 === held ? 0 : b.w;
        if (!(wa + wb)) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1e-6;
        const diff = (d - seg) / d / (wa + wb);
        a.x += dx * diff * wa;
        a.y += dy * diff * wa;
        b.x -= dx * diff * wb;
        b.y -= dy * diff * wb;
      }
    }

    const calming = !drag && performance.now() - touchedAt > 2500;
    for (let i = 1; i <= SEGMENTS; i++) {
      const p = pts[i];
      p.x = clamp(p.x, 14, W - 14);
      p.y = Math.min(p.y, H - 46);
      if (calming) {
        p.px += (p.x - p.px) * 0.03;
        p.py += (p.y - p.py) * 0.03;
      }
    }
  }

  function ropePath() {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < SEGMENTS; i++) {
      const p = pts[i];
      ctx.quadraticCurveTo(p.x, p.y, (p.x + pts[i + 1].x) / 2, (p.y + pts[i + 1].y) / 2);
    }
    ctx.lineTo(pts[SEGMENTS].x, pts[SEGMENTS].y);
  }

  function stroke(color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function braid() {
    const spacing = thick * 1.05;
    const h = thick * 0.5;
    let carry = 0;
    ctx.beginPath();
    for (let i = 0; i < SEGMENTS; i++) {
      const a = pts[i];
      const dx = pts[i + 1].x - a.x;
      const dy = pts[i + 1].y - a.y;
      const len = Math.hypot(dx, dy) || 1e-6;
      const tx = dx / len;
      const ty = dy / len;
      let s = carry;
      for (; s < len; s += spacing) {
        const x = a.x + tx * s;
        const y = a.y + ty * s;
        if (y < -2) continue;
        ctx.moveTo(x + ty * h - tx * h * 0.7, y - tx * h - ty * h * 0.7);
        ctx.lineTo(x - ty * h + tx * h * 0.7, y + tx * h + ty * h * 0.7);
      }
      carry = s - len;
    }
    stroke('rgba(96,82,64,.55)', Math.max(0.6, thick * 0.24));
  }

  function knob(x, y, angle, shadow) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle - Math.PI / 2);
    ctx.scale(knobScale, knobScale);

    if (shadow) {
      knobPath(ctx);
      ctx.fill();
      ctx.fillRect(-3.4, -0.5, 6.8, 7.5);
      ctx.restore();
      return;
    }

    ferrulePath(ctx);
    ctx.fillStyle = brass;
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(-3.5, 2.6, 7, 0.7);
    ctx.fillRect(-3.5, 4.4, 7, 0.6);

    knobPath(ctx);
    ctx.fillStyle = walnut;
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let k = -3; k <= 3; k++) {
      ctx.beginPath();
      ctx.moveTo(k * 2.4 - 0.6, 8);
      ctx.bezierCurveTo(k * 2.9 + 1, 16, k * 2.2 - 1, 26, k * 1.6, 35);
      stroke('rgba(30,14,6,.28)', 0.55);
    }
    ctx.fillStyle = keyLight;
    ctx.fillRect(-10, 6, 20, 30);
    ctx.fillStyle = occlusion;
    ctx.fillRect(-10, 6, 20, 30);
    ctx.restore();

    ctx.fillStyle = 'rgba(255,240,220,.38)';
    ctx.beginPath();
    ctx.ellipse(-4.4, 20.5, 1.1, 5.2, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    const end = pts[SEGMENTS];
    const before = pts[SEGMENTS - 1];
    const angle = Math.atan2(end.y - before.y, end.x - before.x);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = ctx.lineJoin = 'round';

    // Layered translucent strokes: a soft shadow without costly canvas blur
    ctx.save();
    ctx.translate(7, 11);
    ropePath();
    stroke('rgba(0,0,0,.07)', thick + 5);
    stroke('rgba(0,0,0,.13)', thick + 1.5);
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    knob(end.x, end.y, angle, true);
    ctx.restore();

    ropePath();
    stroke('#6f6455', thick + 1.3);
    stroke('#d6ccba', thick);
    braid();

    ctx.save();
    ctx.translate(-thick * 0.2, -thick * 0.05);
    ropePath();
    stroke('rgba(255,252,244,.55)', thick * 0.28);
    ctx.restore();

    knob(end.x, end.y, angle, false);

    const kx = end.x + Math.cos(angle) * 20 * knobScale - HIT_SIZE / 2;
    const ky = end.y + Math.sin(angle) * 20 * knobScale - HIT_SIZE / 2;
    button.style.transform = `translate(${kx}px, ${ky}px)`;
  }

  function loop(now) {
    if (!lastTime) lastTime = now;
    const dt = clamp((now - lastTime) / 1000, 0, 1 / 20);
    lastTime = now;

    updateDrag(dt);
    for (acc += dt; acc >= STEP; acc -= STEP) step();
    draw();

    let motion = Math.abs(extV) + Math.abs(ext);
    for (const p of pts) {
      motion = Math.max(motion, Math.abs(p.x - p.px) + Math.abs(p.y - p.py));
    }
    still = !drag && motion < 0.06 ? still + 1 : 0;
    frame = still > 30 ? 0 : requestAnimationFrame(loop);
  }

  const local = (e) => {
    const r = wrap.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  // Index of the visible rope point closest to p, or -1
  const nearest = (p) => {
    let best = -1;
    let bestDistance = 14;
    for (let i = 2; i <= SEGMENTS; i++) {
      const d = Math.hypot(pts[i].x - p.x, pts[i].y - p.y);
      if (pts[i].y >= 0 && d < bestDistance) {
        best = i;
        bestDistance = d;
      }
    }
    return best;
  };

  function tug() {
    if (reducedMotion.matches) {
      playClickSound();
      onPull();
      return;
    }
    wake();
    extV = extMax * 44;
    pts[SEGMENTS].px = pts[SEGMENTS].x + 1.5;
  }

  function startDrag(e, index) {
    e.preventDefault();
    const p = local(e);
    drag = {
      index,
      pointerId: e.pointerId,
      offset: { x: p.x - pts[index].x, y: p.y - pts[index].y },
      pointer: p,
      previous: p,
      start: p,
      time: performance.now(),
      moved: 0,
    };
    setCursor('grabbing');
    wake();
  }

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const { index, pointer, previous, time, moved } = drag;
    const p = pts[index];
    p.px = p.x - (pointer.x - previous.x) * 0.5;
    p.py = p.y - (pointer.y - previous.y) * 0.5;
    drag = null;
    setCursor('');
    wake();
    if (e.type === 'pointerup' && moved < 6 && performance.now() - time < 300) tug();
  }

  function onMove(e) {
    if (drag) {
      if (e.pointerId !== drag.pointerId) return;
      const p = local(e);
      drag.previous = drag.pointer;
      drag.pointer = p;
      drag.moved = Math.max(drag.moved, Math.hypot(p.x - drag.start.x, p.y - drag.start.y));
      return;
    }
    if (e.pointerType !== 'mouse') return;

    const p = local(e);
    if (p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) {
      brush = null;
      setCursor('');
      return;
    }
    const overControl = e.target !== button && e.target.closest?.(INTERACTIVE);
    setCursor(!overControl && nearest(p) > 0 ? 'grab' : '');

    if (brush && !reducedMotion.matches) {
      const vx = p.x - brush.x;
      const vy = p.y - brush.y;
      for (let i = 2; i <= SEGMENTS; i++) {
        const q = pts[i];
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d >= 18) continue;
        const f = (1 - d / 18) * 0.35;
        q.x += vx * f;
        q.y += vy * f * 0.5;
        wake();
      }
    }
    brush = p;
  }

  // The canvas ignores pointer events, so links beneath it stay clickable.
  document.addEventListener('pointerdown', (e) => {
    if (drag || e.button !== 0) return;
    if (e.target === button) {
      startDrag(e, SEGMENTS);
    } else if (e.pointerType === 'mouse' && !e.target.closest?.(INTERACTIVE)) {
      const index = nearest(local(e));
      if (index > 0) startDrag(e, index);
    }
  }, { signal });

  window.addEventListener('pointermove', onMove, { passive: true, signal });
  window.addEventListener('pointerup', endDrag, { signal });
  window.addEventListener('pointercancel', endDrag, { signal });

  // detail is 0 for keyboard and assistive-tech clicks; pointers are handled above
  button.addEventListener('click', (e) => e.detail === 0 && tug(), { signal });

  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      layout();
      draw();
      wake();
    });
  }, { signal });

  layout();
  wake();

  return () => {
    listeners.abort();
    cancelAnimationFrame(frame);
    cancelAnimationFrame(resizeFrame);
    setCursor('');
  };
}

// Mirrors the `dark` class on <html>
const useIsDark = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
};

const HangingPullCord = () => {
  const { toggleTheme } = useTheme();
  const isDark = useIsDark();
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);
  const toggleRef = useRef(toggleTheme);

  useEffect(() => {
    toggleRef.current = toggleTheme;
  }, [toggleTheme]);

  useEffect(
    () => createPullCord({
      wrap: wrapRef.current,
      canvas: canvasRef.current,
      button: buttonRef.current,
      onPull: () => toggleRef.current(),
    }),
    [],
  );

  return (
    <div
      ref={wrapRef}
      id="cord"
      className="pointer-events-none fixed top-0 right-0 z-50 select-none"
    >
      <canvas ref={canvasRef} className="block" aria-hidden="true" />
      <button
        ref={buttonRef}
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode (pull the cord)"
        title="Pull cord to toggle light/dark mode"
        className="pointer-events-auto absolute top-0 left-0 h-12 w-12 touch-none cursor-grab rounded-full active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-amber-500"
      />
    </div>
  );
};

export default HangingPullCord;