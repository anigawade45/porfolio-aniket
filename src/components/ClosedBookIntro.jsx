import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { useBook } from '../lib/BookContext';

const ClosedBookIntro = ({ onOpen }) => {
    const { prefersReducedMotion } = useBook();
    const [isOpening, setIsOpening] = useState(false);

    const handleOpenBook = () => {
        if (isOpening) return;

        if (prefersReducedMotion) {
            onOpen && onOpen();
            return;
        }

        setIsOpening(true);
        setTimeout(() => {
            onOpen && onOpen();
        }, 1100);
    };

    // Keyboard support: Enter / Space opens the book, Escape skips
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (isOpening) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenBook();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                onOpen && onOpen();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpening]);

    return (
        <section
            className="min-h-screen w-full flex flex-col items-center justify-center py-10 px-4 relative overflow-hidden select-none bg-[#120e0a]"
            aria-label="Antique Chronicle Book"
        >
            {/* Atmospheric Background Glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Top Header Banner in Clean English */}
            <div className="text-center mb-6 sm:mb-8 z-20 space-y-1.5">
                <span className="font-cinzel text-xs sm:text-sm tracking-[5px] uppercase text-[#d4af37] font-bold block drop-shadow-md">
                    ✦ ANIKET GAWADE • DEVELOPER PORTFOLIO ✦
                </span>
                <p className="font-serif italic text-sm sm:text-base text-[#ebd6b0] tracking-wide drop-shadow-sm">
                    “Some stories are meant to be explored.”
                </p>
            </div>

            {/* Main Closed Book Object matching reference image */}
            <div className="antique-book-stage relative flex items-center justify-center z-10 my-2">
                
                <div
                    onClick={handleOpenBook}
                    tabIndex={0}
                    role="button"
                    aria-label="Antique Chronicle of Aniket Gawade. Click or press Enter to open."
                    className={`antique-closed-book-object ${isOpening ? 'is-opening' : ''}`}
                >
                    {/* 1. Natural Contact Shadow on Surface */}
                    <div className="antique-book-shadow" />

                    {/* 2. Back Leather Cover (Extends as a Lip on Bottom & Right) */}
                    <div className="antique-book-back-cover" />

                    {/* 3. Aged Paper Block (Visible on Right Fore-Edge & Bottom) */}
                    <div className="antique-book-paper-block" />

                    {/* 4. Inside First Parchment Sheet (Revealed as cover opens) */}
                    <div className="antique-book-interior-sheet">
                        <div className="p-8 flex flex-col justify-between h-full text-center border border-parchment-border/60">
                            <span className="font-cinzel text-[11px] tracking-[4px] text-ink-faded uppercase font-semibold">
                                ✦ Introduction & Prologue ✦
                            </span>
                            <div className="space-y-2.5">
                                <h3 className="font-cinzel text-2xl font-black text-ink-primary">
                                    Chronicle Revealed
                                </h3>
                                <p className="font-serif italic text-xs sm:text-sm text-ink-secondary max-w-xs mx-auto leading-relaxed">
                                    Full-Stack Engineer specializing in scalable web systems, data structures, and interactive experiences.
                                </p>
                            </div>
                            <span className="font-cinzel text-[10px] tracking-widest text-ink-faded uppercase font-bold">
                                Folio I • Inscription
                            </span>
                        </div>
                    </div>

                    {/* 5. Front Leather Cover (Hinged on Left Edge) */}
                    <div className="antique-book-front-cover">
                        
                        {/* Front Face: Rich Textured Dark Espresso Leather */}
                        <div className="front-cover-face flex flex-col justify-between p-6 sm:p-8">
                            
                            {/* Embossed Perimeter Border */}
                            <div className="cover-border-frame">
                                
                                {/* Top Ornate Filigree Scrollwork matching reference image */}
                                <div className="pt-2 text-center">
                                    <svg
                                        viewBox="0 0 240 70"
                                        className="w-44 sm:w-52 mx-auto drop-shadow-md"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        {/* Ruby/Garnet Jewels */}
                                        <path d="M120 12 C116 22 120 32 120 32 C120 32 124 22 120 12 Z" fill="#9e1f1f" stroke="#e0be60" strokeWidth="1.2" />
                                        <path d="M106 18 C102 26 106 34 106 34 C106 34 110 26 106 18 Z" fill="#9e1f1f" stroke="#e0be60" strokeWidth="1.2" />
                                        <path d="M134 18 C130 26 134 34 134 34 C134 34 138 26 134 18 Z" fill="#9e1f1f" stroke="#e0be60" strokeWidth="1.2" />

                                        {/* Gold Filigree Curves */}
                                        <path
                                            d="M30 45 C45 25 70 25 85 45 C95 58 110 40 120 35 C130 40 145 58 155 45 C170 25 195 25 210 45"
                                            stroke="#e0be60"
                                            strokeWidth="2.4"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M50 42 C65 28 80 48 95 38 C105 30 115 35 120 38 C125 35 135 30 145 38 C160 48 175 28 190 42"
                                            stroke="#f7deb0"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M70 48 C85 58 100 48 120 54 C140 48 155 58 170 48"
                                            stroke="#cca44c"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                        />

                                        {/* Scrollwork End Spirals */}
                                        <circle cx="30" cy="45" r="3" fill="#e0be60" />
                                        <circle cx="210" cy="45" r="3" fill="#e0be60" />
                                    </svg>
                                </div>

                                {/* Center Title & Hierarchy in Clean English */}
                                <div className="text-center my-auto space-y-3.5 py-3">
                                    <div className="font-cinzel text-[11px] sm:text-xs font-bold tracking-[4px] text-[#e0be60] uppercase">
                                        ✦ PERSONAL ARCHIVE ✦
                                    </div>

                                    <div className="space-y-1">
                                        <h1 className="font-cinzel text-3xl sm:text-4xl font-black text-[#fbf5e8] tracking-wider leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                            ANIKET GAWADE
                                        </h1>
                                        <p className="font-cinzel text-xs sm:text-sm font-bold tracking-[2.5px] text-[#d8b873] uppercase">
                                            FULL-STACK DEVELOPER
                                        </p>
                                    </div>

                                    <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#e0be60] to-transparent mx-auto opacity-80" />

                                    <p className="font-serif italic text-xs sm:text-[13px] text-[#e3ceaa] max-w-xs mx-auto leading-relaxed drop-shadow-sm">
                                        “Building thoughtful applications, solving problems, and exploring the art of software.”
                                    </p>
                                </div>

                                {/* Bottom Colophon & Action */}
                                <div className="text-center pt-2">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenBook();
                                        }}
                                        className="wax-seal px-7 sm:px-9 py-2.5 sm:py-3 rounded-full text-white font-cinzel text-xs sm:text-sm font-bold tracking-[2.5px] uppercase shadow-2xl hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer border border-red-400/50"
                                    >
                                        <span className="text-base text-[#ffd580] leading-none">♧</span>
                                        <span>CLICK TO OPEN</span>
                                    </button>

                                    <div className="flex items-center justify-between font-cinzel text-[9px] font-semibold tracking-widest text-[#d8be8d] uppercase pt-3 border-t border-[#d4af37]/30 mt-3">
                                        <span>SAWANTWADI, INDIA</span>
                                        <span>•</span>
                                        <span>B.TECH CSE</span>
                                        <span>•</span>
                                        <span>CLASS OF 2027</span>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Back Face of Front Cover */}
                        <div className="front-cover-back-face" />
                    </div>

                </div>

            </div>

            {/* Direct Skip Navigation in Clean English */}
            <div className="mt-6 text-center z-20">
                <button
                    onClick={() => onOpen && onOpen()}
                    className="font-serif italic text-xs sm:text-sm text-[#d4af37] hover:text-[#f7deb0] transition-colors underline decoration-[#d4af37]/50 cursor-pointer inline-flex items-center gap-1.5 drop-shadow"
                >
                    <span>Skip introduction & open portfolio directly</span>
                    <ArrowRight size={13} />
                </button>
            </div>
        </section>
    );
};

export default ClosedBookIntro;
