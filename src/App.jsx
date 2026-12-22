import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HangingPullCord from './components/HangingPullCord';
import PortfolioLoader from './components/PortfolioLoader';
import Hero from './sections/Hero';
import Domains from './sections/Domains';
import Story from './sections/Story';
import Contact from './sections/Contact';
import { ROUTE_TO_DOOR, SECTION_ROUTES } from './lib/routes';

function PortfolioShell() {
  const location = useLocation();
  const lenisRef = useRef(null);
  const prevPathRef = useRef(location.pathname);
  const [showLoader, setShowLoader] = useState(true);
  const handleLoaderFinish = useCallback(() => setShowLoader(false), []);

  const activeDoorId = ROUTE_TO_DOOR[location.pathname] || null;

  // Initialize Lenis Smooth Inertial Scrolling (just like Rishi Thakor's website)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let animationFrameId;
    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll smoothly to the matching section whenever a section route is visited
  useEffect(() => {
    const prevPath = prevPathRef.current;
    prevPathRef.current = location.pathname;

    // Skip scrolling when backing out of a door room directly to /doors
    // so the reverse zoom-out animation stays locked onto the exact doorway
    if (ROUTE_TO_DOOR[prevPath] && location.pathname === '/doors') {
      return;
    }

    const sectionId = SECTION_ROUTES[location.pathname];
    if (!sectionId) return;

    const timer = window.setTimeout(() => {
      if (sectionId === 'home') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: false });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -24 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.key]);

  // Keyboard shortcut: Press F to toggle Fullscreen (from Rishi's site!)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInput = ['INPUT', 'TEXTAREA'].includes(e.target.tagName) || e.target.isContentEditable;
      if (isInput) return;

      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-blue-600/20 selection:text-blue-900 dark:selection:text-blue-200">
      {showLoader && <PortfolioLoader onFinish={handleLoaderFinish} />}

      {/* Hanging Pull Cord for Light/Dark Toggle (top-right from screenshot) */}
      <HangingPullCord />

      {/* Modern Minimalist Navigation Bar with Live Clock */}
      <Navbar />

      {/* Main Single-Page Sections */}
      <main className="relative z-10">
        {/* 1. Hero Section (Headline, Desk Calendar, Portrait, Ability Card) */}
        <Hero />

        {/* 2. The 4 Doors (Skills, Achievements & Certs, Projects, Social Accounts) */}
        <Domains activeDoorId={activeDoorId} />

        {/* 3. Chronological Odyssey ("Let's go back in time.") */}
        <Story />
      </main>

      {/* 4. Minimalist High-Conversion Footer ("Need something built? Let's make it happen.") */}
      <Contact />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioShell />} />
      <Route path="/doors" element={<PortfolioShell />} />
      <Route path="/skills" element={<PortfolioShell />} />
      <Route path="/achievements" element={<PortfolioShell />} />
      <Route path="/certifications" element={<Navigate to="/achievements" replace />} />
      <Route path="/projects" element={<PortfolioShell />} />
      <Route path="/social" element={<PortfolioShell />} />
      <Route path="/story" element={<PortfolioShell />} />
      <Route path="/contact" element={<PortfolioShell />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
