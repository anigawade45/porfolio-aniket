import React, { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import SpiralCalendar from '../components/SpiralCalendar';
import profileImage from '../assets/profile/Aniket_Gawade_Profile.jpeg';

// The 3D modal is downloaded only when someone wants it
const loadAbilityCard = () => import('../components/AbilityCardModal');
const AbilityCardModal = lazy(loadAbilityCard);

const EMAIL = 'anigawade05@gmail.com';
const CURRENT_YEAR = new Date().getFullYear();
const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600';

const Hero = () => {
  const [modalOpen, setModalOpen] = useState(false);
  // Stays true after the first open so the modal can animate out
  const [modalRequested, setModalRequested] = useState(false);
  const [isPortraitHovered, setIsPortraitHovered] = useState(false);
  const portraitRef = useRef(null);

  const handlePortraitMove = useCallback((e) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  }, []);

  const handlePortraitEnter = useCallback((e) => {
    handlePortraitMove(e);
    setIsPortraitHovered(true);
  }, [handlePortraitMove]);

  const handlePortraitLeave = useCallback(() => {
    setIsPortraitHovered(false);
  }, []);

  const openModal = () => {
    setModalRequested(true);
    setModalOpen(true);
  };
  const closeModal = useCallback(() => setModalOpen(false), []);
  const preloadModal = () => {
    loadAbilityCard().catch(() => { });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-[86svh] sm:min-h-[92svh] max-w-7xl flex-col justify-between overflow-hidden px-5 pt-20 pb-6 sm:px-10 sm:pt-28 sm:pb-8"
    >
      <div className="my-auto grid grid-cols-1 items-center gap-7 py-4 sm:gap-10 sm:py-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start space-y-4 sm:space-y-6 lg:col-span-7">
          <p className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#57534E] sm:text-sm dark:text-[#A3A09A]">
            <span aria-hidden="true" className="font-bold text-[#141413] dark:text-[#F4F1EA]">▪</span>
            Full-Stack Engineer &amp; Problem Solver
          </p>

          <h1 id="hero-heading" className="space-y-1 tracking-tight">
            <span className="block text-4xl leading-[1.03] font-black text-[#141413] sm:text-6xl md:text-[4.75rem] dark:text-white">
              Hi, I&apos;m Aniket.
            </span>{' '}
            <span className="block text-3xl leading-[1.08] font-medium text-[#78716C] sm:text-5xl md:text-[3.75rem] dark:text-[#8C867E]">
              I am a
            </span>
          </h1>

          <div className="w-full overflow-visible pt-1 pb-2">
            <SpiralCalendar />
          </div>

          <div className="ctas pt-3">
            <a href={`mailto:${EMAIL}`} className="pill pill--dark pill--arrow">
              <span className="pill__in">
                <span>Hire me</span>
                <span className="pill__badge">
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </span>
            </a>

            <Link to="/projects" className="pill pill--outline">
              <span className="pill__in">
                <span>See my work</span>
              </span>
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="group relative w-full max-w-[265px] sm:max-w-[340px] lg:max-w-[380px]">
            <div
              ref={portraitRef}
              onPointerEnter={handlePortraitEnter}
              onPointerMove={handlePortraitMove}
              onPointerLeave={handlePortraitLeave}
              className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-black/10 bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:border-white/10 dark:bg-neutral-900 dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              {/* Base black & white portrait */}
              <img
                src={profileImage}
                alt="Portrait of Aniket Gawade"
                width="380"
                height="507"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top brightness-[0.98] contrast-[1.08] grayscale transition-transform duration-700 ease-out group-hover:scale-103 motion-reduce:transition-none"
              />

              {/* Full-color portrait revealed smoothly around the mouse cursor */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:hidden ${isPortraitHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                style={{
                  maskImage:
                    'radial-gradient(circle 130px at var(--mx, -200px) var(--my, -200px), #000 0%, #000 42%, rgba(0, 0, 0, 0.45) 70%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(circle 130px at var(--mx, -200px) var(--my, -200px), #000 0%, #000 42%, rgba(0, 0, 0, 0.45) 70%, transparent 100%)'
                }}
              >
                <img
                  src={profileImage}
                  alt=""
                  width="380"
                  height="507"
                  decoding="async"
                  className="h-full w-full object-cover object-top brightness-[1.02] contrast-[1.06] saturate-[1.15] transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>

              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <button
                type="button"
                onClick={openModal}
                onPointerEnter={preloadModal}
                onFocus={preloadModal}
                aria-haspopup="dialog"
                className={`group/pill absolute bottom-5 left-5 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/75 px-4 py-2.5 text-xs font-medium text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-black/90 motion-reduce:transition-none sm:text-sm ${FOCUS_RING}`}
              >
                <Sparkles size={14} aria-hidden="true" className="text-amber-400 transition-transform group-hover/pill:rotate-12" />
                My ability card
              </button>

              <span aria-hidden="true" className="absolute right-5 bottom-5 z-20 font-mono text-[10px] text-white/70">
                AG · {CURRENT_YEAR}
              </span>
            </div>

            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-3xl bg-black/5 blur-2xl dark:bg-black/40" />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-black/8 pt-6 font-mono text-[11px] tracking-wider text-[#57534E] uppercase sm:flex-row sm:text-xs dark:border-white/8 dark:text-[#A3A09A]">
        <span className="font-semibold text-[#141413] dark:text-[#F4F1EA]">Available for work</span>
        <span className="hidden sm:block">Remote-first, worldwide</span>
        <Link
          to="/doors"
          className={`flex items-center gap-1 transition-colors hover:text-[#141413] dark:hover:text-white ${FOCUS_RING}`}
        >
          Scroll to explore
          <ChevronDown size={14} aria-hidden="true" className="animate-bounce motion-reduce:animate-none" />
        </Link>
      </div>

      {modalRequested && (
        <Suspense fallback={null}>
          <AbilityCardModal open={modalOpen} onClose={closeModal} />
        </Suspense>
      )}
    </section>
  );
};

export default Hero;