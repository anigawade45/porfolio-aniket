import React from 'react';
import { useBook } from '../lib/BookContext';
import { BookOpen, Sparkles, Feather, ShieldCheck } from 'lucide-react';

const BookCover = () => {
    const { openCover, goToSpread } = useBook();

    return (
        <div className="min-h-[82vh] flex items-center justify-center py-6 sm:py-10 px-3 sm:px-6">
            <div className="w-full max-w-[580px] sm:max-w-[660px] relative perspective-[2000px]">
                
                {/* Closed Antique Leather Tome Cover */}
                <div className="book-leather-shell rounded-3xl p-6 sm:p-10 md:p-14 relative isolate border-4 border-[#3f2714] shadow-[0_35px_80px_rgba(0,0,0,0.85),inset_0_0_60px_rgba(0,0,0,0.8)] text-center space-y-6 sm:space-y-8">
                    
                    {/* Leather Stitched Border & Brass Corners */}
                    <div className="leather-stitching" />
                    <div className="brass-corner-tl" />
                    <div className="brass-corner-tr" />
                    <div className="brass-corner-bl" />
                    <div className="brass-corner-br" />

                    {/* Outer Gold Filigree Stamping Frame */}
                    <div className="border border-gold-foil/40 p-5 sm:p-8 rounded-2xl relative">
                        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-foil pointer-events-none" />
                        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-foil pointer-events-none" />
                        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-foil pointer-events-none" />
                        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-foil pointer-events-none" />

                        {/* Top Inscription Header */}
                        <div className="flex items-center justify-center gap-2 text-gold-foil font-cinzel text-xs sm:text-sm font-bold tracking-[5px] uppercase opacity-90 mb-3">
                            <span>✦ Liber Scholaris ✦</span>
                        </div>

                        {/* Title & Scholar Name */}
                        <div className="space-y-2">
                            <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-black text-parchment-sheet tracking-wider leading-tight drop-shadow-md">
                                ANIKET GAWADE
                            </h1>
                            <p className="gold-foil-text font-cinzel text-xs sm:text-sm md:text-base font-bold tracking-[3px] uppercase">
                                Software Development Engineer & Architect
                            </p>
                        </div>

                        {/* Central Botanical / Alchemical Engraving Emblem */}
                        <div className="my-6 sm:my-8 flex justify-center">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-gold-foil/50 p-2 relative flex items-center justify-center bg-black/40 shadow-inner">
                                <div className="w-full h-full rounded-full border border-dashed border-gold-foil/60 flex items-center justify-center">
                                    <span className="font-cinzel-dec font-black text-4xl sm:text-5xl text-gold-foil select-none">
                                        AG
                                    </span>
                                </div>
                                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-leather-shell px-2 text-gold-foil text-[10px] font-cinzel font-bold">
                                    MMXXVI
                                </div>
                            </div>
                        </div>

                        {/* Latin Inscription & Academic Credentials */}
                        <div className="space-y-1.5 max-w-md mx-auto">
                            <p className="font-serif italic text-sm sm:text-base text-parchment-border opacity-90 leading-relaxed">
                                "Compilatio Operum, Structurarum Datorum & Architecturae Systematum."
                            </p>
                            <p className="font-cinzel text-[10px] sm:text-xs tracking-widest text-parchment-border/70 uppercase">
                                Computer Science Scholar • D.Y. Patil COE (8.8 CGPA)
                            </p>
                        </div>

                        {/* Wax Seal Clasp: Open Book Action */}
                        <div className="pt-6 sm:pt-8 flex flex-col items-center gap-3">
                            <button
                                onClick={openCover}
                                className="wax-seal px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-white font-cinzel text-sm sm:text-base font-black tracking-widest uppercase shadow-2xl hover:scale-105 transition-all flex items-center gap-3 border border-red-400/50 cursor-pointer"
                                aria-label="Open the Antique Manuscript Book"
                            >
                                <BookOpen size={18} />
                                <span>Unseal & Open Folio</span>
                            </button>

                            <button
                                onClick={() => goToSpread(3)}
                                className="font-serif italic text-xs text-parchment-border/70 hover:text-gold-foil transition-colors underline decoration-parchment-border/40 cursor-pointer pt-1"
                            >
                                Or jump directly to Project Archives
                            </button>
                        </div>

                    </div>

                    {/* Bottom Cover Metadata */}
                    <div className="flex items-center justify-between font-cinzel text-[9px] sm:text-[10px] tracking-widest text-parchment-border/60 uppercase select-none pt-2">
                        <span>Sawantwadi, India</span>
                        <span>520+ LeetCode Solved</span>
                        <span>MERN & Next.js</span>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default BookCover;
