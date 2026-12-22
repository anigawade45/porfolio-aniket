import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import resumePdf from '../assets/profile/Aniket_Gawade_Resume.pdf';

const NAV_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'Doors', to: '/doors' },
  { name: 'Skills', to: '/skills' },
  { name: 'Projects', to: '/projects' },
  { name: 'My story', to: '/story' },
  { name: 'Contact', to: '/contact' },
];

const RESUME_FILE_NAME = 'Aniket_Gawade_Resume.pdf';
const SCROLL_THRESHOLD = 30;
const DESKTOP_QUERY = '(min-width: 768px)'; // matches Tailwind's `md`
const MONTH_FORMAT = new Intl.DateTimeFormat('en-US', { month: 'long' });

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600';

// Example output: "8:43am · 7 November, 2026"
const formatTime = (date) => {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'pm' : 'am';

  return `${hours % 12 || 12}:${minutes}${period} · ${date.getDate()} ${MONTH_FORMAT.format(date)}, ${date.getFullYear()}`;
};

// Owns its own state, so a clock tick never re-renders the whole navbar.
const LocalTime = ({ className }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timeoutId;

    // Update once per minute, on the minute boundary.
    const tick = () => {
      clearTimeout(timeoutId);
      setNow(new Date());
      timeoutId = setTimeout(tick, 60_000 - (Date.now() % 60_000));
    };

    tick();
    // Timers can lag in background tabs, so resync when the tab returns.
    document.addEventListener('visibilitychange', tick);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  return (
    <time dateTime={now.toISOString()} className={className}>
      {formatTime(now)}
    </time>
  );
};

const ResumeLink = ({ className, iconSize = 13 }) => (
  <a
    href={resumePdf}
    download={RESUME_FILE_NAME}
    className={`items-center gap-1.5 ${FOCUS_RING} ${className}`}
  >
    Resume
    <Download size={iconSize} aria-hidden="true" />
  </a>
);

const useScrolled = (threshold) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // React skips the re-render when the boolean has not changed.
    const handleScroll = () => setScrolled(window.scrollY > threshold);

    handleScroll(); // handles reloads and deep links that start mid-page
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
};

const Navbar = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(SCROLL_THRESHOLD);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // While the menu is open: close on Escape, outside click, or resize to desktop.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const media = window.matchMedia(DESKTOP_QUERY);

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const handleBreakpoint = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    media.addEventListener('change', handleBreakpoint);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      media.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 motion-reduce:transition-none ${solid
          ? 'bg-[#F6F4EE]/90 dark:bg-[#121110]/90 backdrop-blur-md border-black/8 dark:border-white/8 py-3.5 shadow-xs'
          : 'bg-transparent border-transparent py-5 sm:py-6'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className={`flex items-center gap-2 text-base sm:text-lg font-black tracking-tight text-[#141413] dark:text-[#F4F1EA] hover:opacity-80 transition-opacity ${FOCUS_RING}`}
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          Aniket Gawade
        </Link>

        <nav
          aria-label="Main"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#292524] dark:text-[#D6D3D1]"
        >
          {NAV_LINKS.map(({ name, to }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1 transition-colors hover:text-black dark:hover:text-white ${
                  isActive ? 'text-black dark:text-white font-semibold' : ''
                } ${FOCUS_RING}`}
              >
                {name}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#141413] dark:bg-white transition-all duration-200 motion-reduce:transition-none ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full group-focus-visible:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right padding leaves room for a floating control (e.g. theme toggle) */}
        <div className="hidden md:flex items-center gap-5 pr-14 sm:pr-18">
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-black/8 dark:border-white/8 bg-black/[0.04] dark:bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs">
            <span className="text-[#6B645F] dark:text-[#8C867E]">Local time</span>
            <LocalTime className="font-semibold tabular-nums text-[#1C1917] dark:text-[#F5F5F4]" />
          </div>

          <ResumeLink className="flex rounded-full border border-black/20 dark:border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#141413] dark:text-[#F4F1EA] transition-colors hover:bg-[#141413] hover:text-white dark:hover:bg-white dark:hover:text-black" />
        </div>

        <div className="flex md:hidden pr-12">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`rounded-lg bg-black/5 dark:bg-white/5 p-2.5 text-[#141413] dark:text-[#F4F1EA] transition-colors hover:bg-black/10 dark:hover:bg-white/10 ${FOCUS_RING}`}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Always in the DOM so aria-controls stays valid */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="md:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto px-6 pt-5 pb-2 animate-in fade-in slide-in-from-top-2 motion-reduce:animate-none"
      >
        <nav aria-label="Mobile" className="flex flex-col text-base font-medium">
          {NAV_LINKS.map(({ name, to }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={closeMenu}
                aria-current={isActive ? 'page' : undefined}
                className={`border-b border-black/5 dark:border-white/5 py-3 transition-colors hover:text-blue-600 ${
                  isActive ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-[#141413] dark:text-[#F4F1EA]'
                } ${FOCUS_RING}`}
              >
                {name}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-2 py-3 font-mono text-xs text-[#57534E] dark:text-[#A3A09A]">
          <LocalTime />
          <ResumeLink iconSize={12} className="flex py-2 font-bold text-blue-600 dark:text-blue-400" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;