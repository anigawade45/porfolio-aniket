import React, { useState, useEffect } from 'react';
import { useTheme } from '../lib/ThemeContext';
import { useBook } from '../lib/BookContext';
import { Flame, Moon, BookOpen, Scroll, Award, Sparkles, Feather, Download, Menu, X, ChevronRight, ListOrdered, Lock } from 'lucide-react';
import ResumePDF from '../assets/Aniket_Resume.pdf';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { currentSpread, goToSpread, isFlipping, toggleToc, closeCover, isCoverOpen, openCover } = useBook();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const chapters = [
        { index: 0, name: 'Prologue', title: 'The Inscription', icon: <BookOpen size={14} /> },
        { index: 1, name: 'Chronicle', title: 'About & Exp', icon: <Scroll size={14} /> },
        { index: 2, name: 'Grimoire', title: 'Skills Grimoire', icon: <Sparkles size={14} /> },
        { index: 3, name: 'Codex', title: 'Projects Codex', icon: <Award size={14} /> },
        { index: 4, name: 'Courier', title: "Courier's Guild", icon: <Feather size={14} /> },
    ];

    const handleNavClick = (e, index) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        if (!isCoverOpen) {
            openCover();
        }
        goToSpread(index);
    };

    if (!isCoverOpen) return null;

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-auto">
            <div className={`mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 transition-all duration-300 ${scrolled ? 'pt-1.5' : 'pt-2 sm:pt-3'}`}>
                <div className="flex items-center justify-between bg-leather-shell/95 dark:bg-[#120e0b]/95 backdrop-blur-md border border-parchment-border/40 dark:border-gold-border/30 rounded-2xl px-3.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
                    
                    {/* Antique Crest Logo */}
                    <button 
                        onClick={(e) => handleNavClick(e, 0)}
                        className="flex items-center gap-3 group text-left cursor-pointer"
                        title="Return to Prologue (Frontispiece)"
                    >
                        <div className="wax-seal w-9 h-9 sm:w-10 sm:h-10 rounded-full font-cinzel-dec font-bold text-base sm:text-lg text-white shadow-md group-hover:scale-105 transition-transform">
                            A
                        </div>
                        <div className="flex flex-col">
                            <span className="font-cinzel text-base sm:text-lg font-black tracking-wider text-parchment-sheet dark:text-ink-primary group-hover:text-gold-foil transition-colors">
                                Aniket Gawade
                            </span>
                            <span className="font-serif text-[10px] sm:text-[11px] tracking-widest text-parchment-border dark:text-ink-faded uppercase">
                                Grimoire Codex • 2026
                            </span>
                        </div>
                    </button>

                    {/* Ribbon Bookmarks Navigation (Desktop) */}
                    <nav className="hidden lg:flex items-center gap-1.5" aria-label="Book Chapters">
                        {chapters.map((chapter) => {
                            const isActive = isCoverOpen && currentSpread === chapter.index;
                            return (
                                <button
                                    key={chapter.name}
                                    onClick={(e) => handleNavClick(e, chapter.index)}
                                    disabled={isFlipping}
                                    className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-cinzel text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                                        isActive
                                            ? 'bg-gold-foil/25 text-gold-light border border-gold-foil/60 shadow-sm'
                                            : 'text-parchment-sheet/80 dark:text-ink-secondary hover:text-parchment-sheet dark:hover:text-ink-primary hover:bg-parchment-sheet/10 dark:hover:bg-gold-border/10'
                                    }`}
                                >
                                    <span className={isActive ? 'text-gold-foil' : 'opacity-60 group-hover:opacity-100 group-hover:text-gold-foil'}>
                                        {chapter.icon}
                                    </span>
                                    <span>{chapter.name}</span>
                                </button>
                            );
                        })}
                    </nav>

                    {/* Right Tools: TOC Drawer, Candlelight Toggle & Sealed Resume */}
                    <div className="hidden md:flex items-center gap-2.5">
                        
                        {/* Table of Contents Button */}
                        <button
                            onClick={toggleToc}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-parchment-border/30 dark:border-gold-border/40 text-parchment-sheet dark:text-ink-primary hover:border-gold-foil bg-parchment-sheet/5 hover:bg-gold-foil/10 transition-all font-cinzel text-xs font-semibold cursor-pointer"
                            title="Open Table of Contents"
                        >
                            <ListOrdered size={14} className="text-gold-foil" />
                            <span>Contents</span>
                        </button>

                        {/* Candlelight / Grimoire Theme Switcher */}
                        <button
                            onClick={toggleTheme}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-parchment-border/30 dark:border-gold-border/40 text-parchment-sheet dark:text-ink-primary hover:border-gold-foil bg-parchment-sheet/5 hover:bg-gold-foil/10 transition-all font-cinzel text-xs font-semibold cursor-pointer"
                            title={theme === 'dark' ? "Kindle Daylight Parchment" : "Extinguish to Dark Grimoire"}
                        >
                            {theme === 'dark' ? (
                                <>
                                    <Flame size={15} className="text-yellow-400 animate-pulse" />
                                    <span>Parchment</span>
                                </>
                            ) : (
                                <>
                                    <Moon size={15} className="text-blue-300" />
                                    <span>Grimoire</span>
                                </>
                            )}
                        </button>

                        {/* Close Book Action (if open) */}
                        {isCoverOpen && (
                            <button
                                onClick={closeCover}
                                className="p-2 rounded-xl border border-parchment-border/30 text-parchment-sheet dark:text-ink-secondary hover:text-gold-foil hover:border-gold-foil transition-all cursor-pointer"
                                title="Close Book to Cover"
                                aria-label="Close Book Cover"
                            >
                                <Lock size={14} />
                            </button>
                        )}

                        {/* Wax Sealed Resume Button */}
                        <a
                            href={ResumePDF}
                            target="_blank"
                            rel="noopener noreferrer"
                            download="Aniket_Gawade_Resume.pdf"
                            className="wax-seal px-4 py-1.5 rounded-full text-white font-cinzel text-xs font-bold tracking-wider flex items-center gap-1.5 shadow-lg hover:scale-105 transition-transform"
                        >
                            <Download size={13} />
                            <span>Resume</span>
                        </a>
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex lg:hidden items-center gap-2">
                        <button
                            onClick={toggleToc}
                            className="p-2 rounded-lg border border-parchment-border/30 text-parchment-sheet dark:text-ink-primary cursor-pointer"
                            aria-label="Table of Contents"
                            title="Table of Contents"
                        >
                            <ListOrdered size={16} className="text-gold-foil" />
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg border border-parchment-border/30 text-parchment-sheet dark:text-ink-primary cursor-pointer"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? <Flame size={16} className="text-yellow-400" /> : <Moon size={16} className="text-blue-300" />}
                        </button>
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg border border-parchment-border/30 text-parchment-sheet dark:text-ink-primary cursor-pointer"
                            aria-label="Toggle navigation"
                        >
                            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>

                </div>

                {/* Mobile Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden mt-2 p-4 rounded-2xl bg-leather-shell/98 dark:bg-[#120e0b]/98 border border-parchment-border/40 backdrop-blur-xl shadow-2xl space-y-2 animate-in fade-in slide-in-from-top-2">
                        {chapters.map((chapter) => {
                            const isActive = isCoverOpen && currentSpread === chapter.index;
                            return (
                                <button
                                    key={chapter.name}
                                    onClick={(e) => handleNavClick(e, chapter.index)}
                                    className={`w-full flex items-center justify-between p-2.5 rounded-xl font-cinzel text-sm text-left cursor-pointer transition-all ${
                                        isActive
                                            ? 'bg-gold-foil/25 text-gold-light font-bold border border-gold-foil/40'
                                            : 'text-parchment-sheet/90 dark:text-ink-primary hover:bg-gold-foil/15'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-gold-foil">{chapter.icon}</span>
                                        <span>{chapter.name}</span>
                                    </div>
                                    <div className="flex items-center gap-1 font-serif text-xs opacity-60 text-parchment-border">
                                        <span>{chapter.title}</span>
                                        <ChevronRight size={14} />
                                    </div>
                                </button>
                            );
                        })}

                        {isCoverOpen && (
                            <button
                                onClick={() => { setMobileMenuOpen(false); closeCover(); }}
                                className="w-full flex items-center justify-between p-2.5 rounded-xl font-cinzel text-sm text-ink-faded hover:text-gold-foil border border-parchment-border/30 cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <Lock size={15} />
                                    <span>Close Book Cover</span>
                                </div>
                            </button>
                        )}

                        <div className="pt-2 border-t border-parchment-border/20 flex justify-center">
                            <a
                                href={ResumePDF}
                                target="_blank"
                                rel="noopener noreferrer"
                                download="Aniket_Gawade_Resume.pdf"
                                className="wax-seal w-full py-2.5 rounded-xl text-white font-cinzel text-xs font-bold tracking-wider flex items-center justify-center gap-2"
                            >
                                <Download size={14} />
                                <span>Download Sealed Resume</span>
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
