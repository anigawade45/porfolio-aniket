import React from 'react';

const BookSpread = ({
    id,
    chapterNumber,
    chapterTitle,
    leftContent,
    rightContent,
    leftPageNumber,
    rightPageNumber,
    className = ""
}) => {
    return (
        <section id={id} className={`py-12 md:py-20 relative scroll-mt-20 ${className}`}>
            <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8">
                
                {/* Book Outer Leather Shell */}
                <div className="book-leather-shell rounded-3xl p-3 sm:p-5 md:p-7 relative isolate">
                    {/* Leather Stitched Border */}
                    <div className="leather-stitching" />
                    
                    {/* Antique Brass Corner Clasps */}
                    <div className="brass-corner-tl" />
                    <div className="brass-corner-tr" />
                    <div className="brass-corner-bl" />
                    <div className="brass-corner-br" />

                    {/* Open Book Parchment Surface Spread */}
                    <div className="relative rounded-2xl grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden shadow-2xl border border-parchment-border/60">
                        
                        {/* LEFT PARCHMENT PAGE */}
                        <div className="parchment-sheet spine-gutter-left stacked-edges-left p-6 sm:p-8 md:p-12 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-parchment-border/70 relative">
                            {/* Decorative Manuscript Top Header */}
                            <div className="flex items-center justify-between border-b border-parchment-border/50 pb-3 mb-6 font-cinzel text-[10px] sm:text-xs tracking-[3px] text-ink-faded uppercase select-none">
                                <span>Liber Aniket • Codex</span>
                                {chapterNumber && <span>{chapterNumber}</span>}
                            </div>

                            {/* Left Page Body Content */}
                            <div className="flex-1">
                                {leftContent}
                            </div>

                            {/* Left Page Footer & Folio Number */}
                            {leftPageNumber && (
                                <div className="pt-6 mt-6 border-t border-parchment-border/40 flex items-center justify-between font-serif text-xs text-ink-faded italic select-none">
                                    <span>~ {chapterTitle || 'Manuscript'} ~</span>
                                    <span className="font-cinzel text-xs not-italic font-bold">{leftPageNumber}</span>
                                </div>
                            )}
                        </div>

                        {/* CENTER SPINE CREASE (Desktop only) */}
                        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-parchment-border/80 z-30 pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.6)]">
                            {/* Central Gold Spine Stitch Accents */}
                            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-1.5 h-6 rounded-full bg-gold-foil/70 shadow-sm" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-8 rounded-full bg-gold-foil/70 shadow-sm" />
                            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-1.5 h-6 rounded-full bg-gold-foil/70 shadow-sm" />
                        </div>

                        {/* RIGHT PARCHMENT PAGE */}
                        <div className="parchment-sheet spine-gutter-right stacked-edges-right p-6 sm:p-8 md:p-12 lg:p-14 flex flex-col justify-between relative">
                            {/* Decorative Manuscript Top Header */}
                            <div className="flex items-center justify-between border-b border-parchment-border/50 pb-3 mb-6 font-cinzel text-[10px] sm:text-xs tracking-[3px] text-ink-faded uppercase select-none">
                                <span>{chapterTitle || 'Tome of Software Craft'}</span>
                                <span className="text-gold-foil font-bold">Anno MMXXVI</span>
                            </div>

                            {/* Right Page Body Content */}
                            <div className="flex-1">
                                {rightContent}
                            </div>

                            {/* Right Page Footer & Folio Number */}
                            {rightPageNumber && (
                                <div className="pt-6 mt-6 border-t border-parchment-border/40 flex items-center justify-between font-serif text-xs text-ink-faded italic select-none">
                                    <span className="font-cinzel text-xs not-italic font-bold">{rightPageNumber}</span>
                                    <span>~ Finis Folio ~</span>
                                </div>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default BookSpread;
