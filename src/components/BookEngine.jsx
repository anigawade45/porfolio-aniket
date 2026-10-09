import React, { useRef, useEffect, useState, forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { useBook } from '../lib/BookContext';
import { TOTAL_SPREADS, SPREAD_NAMES, PROJECTS_DATA } from '../lib/bookConstants';
import { HeroLeft, HeroRight } from '../sections/Hero';
import { AboutLeft, AboutRight } from '../sections/About';
import { SkillsLeft, SkillsRight } from '../sections/Skills';
import { ProjectsLeft, ProjectsRight } from '../sections/Projects';
import { ContactLeft, ContactRight } from '../sections/Contact';
import ChapterIndexModal from './ChapterIndexModal';
import ClosedBookIntro from './ClosedBookIntro';
import { ChevronLeft, ChevronRight, ListOrdered, Lock, BookOpen, Sparkles, Feather, ArrowUpRight, Globe, Github, X } from 'lucide-react';
import { Modal, IconButton } from '@mui/material';

// Custom Page component required by react-pageflip with forwardRef
const Page = forwardRef(({ children, density = "soft", className = "" }, ref) => {
    return (
        <div
            className={`page-sheet h-full w-full select-text ${className}`}
            ref={ref}
            data-density={density}
            style={{ height: '100%', width: '100%', overflow: 'hidden' }}
        >
            <div className="h-full w-full flex flex-col justify-between">
                {children}
            </div>
        </div>
    );
});

Page.displayName = 'Page';

// Standard Single Page Frame for parchment pages
const PageFrame = ({ headerLeft, headerRight, footerLeft, footerRight, children, spineSide = "left" }) => {
    return (
        <div className={`parchment-sheet ${spineSide === 'left' ? 'spine-gutter-left stacked-edges-left' : 'spine-gutter-right stacked-edges-right'} p-3 sm:p-4 md:p-5 lg:p-6 flex flex-col justify-between h-full relative`}>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-parchment-border/50 pb-1.5 mb-2 font-cinzel text-[10px] sm:text-xs tracking-[2.5px] text-ink-faded uppercase select-none shrink-0">
                <span>{headerLeft}</span>
                <span className="text-gold-foil font-bold">{headerRight}</span>
            </div>

            {/* Content Body */}
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
                {children}
            </div>

            {/* Footer */}
            <div className="pt-2 mt-2 border-t border-parchment-border/40 flex items-center justify-between font-serif text-xs text-ink-faded italic select-none shrink-0">
                <span>{footerLeft}</span>
                <span className="font-cinzel text-xs not-italic font-bold text-ink-primary">{footerRight}</span>
            </div>
        </div>
    );
};

const LAST_SPREAD_INDEX = TOTAL_SPREADS - 1;
const LAST_PAGE_INDEX = (TOTAL_SPREADS * 2) - 1;
const LAST_SPREAD_START_PAGE = LAST_SPREAD_INDEX * 2;

const BookEngine = () => {
    const {
        isCoverOpen,
        openCover,
        closeCover,
        toggleToc,
        isTocOpen,
        currentSpread,
        goToSpread: contextGoToSpread,
        syncSpread,
        spreads
    } = useBook();

    const bookRef = useRef(null);
    const [pageNumber, setPageNumber] = useState(0);
    const [selectedProject, setSelectedProject] = useState(PROJECTS_DATA[0]);
    const [modalProject, setModalProject] = useState(null);

    const activeSpreadIdx = Math.max(0, Math.min(TOTAL_SPREADS - 1, Math.floor(pageNumber / 2)));
    const activeSpread = SPREAD_NAMES[activeSpreadIdx];

    // Sync external context navigation to react-pageflip
    const turnToSpread = (spreadIndex) => {
        if (!bookRef.current) return;
        const targetPage = spreadIndex * 2;
        try {
            bookRef.current.pageFlip().flip(targetPage);
        } catch {
            // fallback if out of bounds
        }
    };

    // Watch currentSpread changes from BookContext (Sidebar / TOC / URL hash)
    useEffect(() => {
        if (!bookRef.current) return;
        const currentTargetPage = currentSpread * 2;
        try {
            const currentPage = bookRef.current.pageFlip()?.getCurrentPageIndex();
            if (currentPage !== undefined && Math.floor(currentPage / 2) !== currentSpread) {
                bookRef.current.pageFlip().flip(currentTargetPage);
            }
        } catch { }
    }, [currentSpread]);

    const handleNext = () => {
        if (!bookRef.current || activeSpreadIdx >= LAST_SPREAD_INDEX) return;
        try {
            bookRef.current.pageFlip().flipNext();
        } catch { }
    };

    const handlePrev = () => {
        if (!bookRef.current || activeSpreadIdx <= 0) return;
        try {
            bookRef.current.pageFlip().flipPrev();
        } catch { }
    };

    const handleFlip = (e) => {
        const pageIdx = e.data;
        setPageNumber(pageIdx);
        const spreadIdx = Math.max(0, Math.min(TOTAL_SPREADS - 1, Math.floor(pageIdx / 2)));
        if (syncSpread) {
            syncSpread(spreadIdx);
        }
        if (SPREAD_NAMES[spreadIdx]) {
            window.history.replaceState(null, '', `#${SPREAD_NAMES[spreadIdx].id}`);
        }
    };

    // Keyboard navigation (Scoped and guarded)
    useEffect(() => {
        const handleKeyDown = (e) => {
            // If project modal is active, allow Escape to close it and prevent book flipping
            if (modalProject) {
                if (e.key === 'Escape') {
                    setModalProject(null);
                }
                return;
            }

            // Ignore keystrokes inside form fields, textareas, selects, or editable elements
            const activeTag = document.activeElement?.tagName;
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag) || document.activeElement?.isContentEditable) {
                return;
            }

            if (e.key === 'ArrowRight' || e.key === 'PageDown') {
                e.preventDefault();
                handleNext();
            } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
                e.preventDefault();
                handlePrev();
            } else if (e.key === 'Home') {
                e.preventDefault();
                try {
                    bookRef.current?.pageFlip()?.flip(0);
                } catch { }
            } else if (e.key === 'End') {
                e.preventDefault();
                try {
                    bookRef.current?.pageFlip()?.flip(LAST_SPREAD_START_PAGE);
                } catch { }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [modalProject, activeSpreadIdx]);

    if (!isCoverOpen) {
        return <ClosedBookIntro onOpen={openCover} />;
    }

    return (
        <section
            id="book-codex"
            className="h-full w-full py-2 sm:py-3 px-2 sm:px-4 flex flex-col justify-between items-center select-none overflow-hidden"
        >
            <ChapterIndexModal onSelectSpread={(idx) => turnToSpread(idx)} />

            <div className="max-w-[920px] md:max-w-[980px] lg:max-w-[1020px] w-full mx-auto flex-1 flex flex-col justify-center min-h-0 book-3d-stage">

                {/* 3D Physical Book Shell Container */}
                <div className="book-3d-shell my-auto">

                    {/* Leather Hardcover Casing with Extended Lip */}
                    <div className="book-hardcover-casing relative isolate">

                        {/* Leather Stitching & Brass Corners */}
                        <div className="leather-stitching" />
                        <div className="brass-corner-tl" />
                        <div className="brass-corner-tr" />
                        <div className="brass-corner-bl" />
                        <div className="brass-corner-br" />

                        {/* Antique Spine Headbands (Top & Bottom Center Notches) */}
                        <div className="book-spine-headband-top" />
                        <div className="book-spine-headband-bottom" />

                        {/* 3D Stacked Page Block Frame (Stratified Pack of Aged Leaves) */}
                        <div className="book-page-block-wrapper flex justify-center items-center rounded-lg shadow-2xl">
                            <HTMLFlipBook
                                ref={bookRef}
                                width={410}
                                height={520}
                                size="stretch"
                                minWidth={260}
                                maxWidth={520}
                                minHeight={340}
                                maxHeight={560}
                                maxShadowOpacity={0.45}
                                showCover={false}
                                mobileScrollSupport={true}
                                usePortrait={true}
                                startPage={0}
                                onFlip={handleFlip}
                                className="antique-flip-book shadow-2xl"
                                style={{ margin: '0 auto' }}
                            >
                                {/* Page 0: Hero Left (Frontispiece) */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="ANIKET GAWADE · PORTFOLIO"
                                        headerRight="INTRODUCTION"
                                        footerLeft="~ The Author ~"
                                        footerRight="Page 1"
                                        spineSide="left"
                                    >
                                        <HeroLeft />
                                    </PageFrame>
                                </Page>

                                {/* Page 2: Hero Right (The Prologue) */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="PROLOGUE · OVERVIEW"
                                        headerRight="PORTFOLIO 2026"
                                        footerLeft="Page 2"
                                        footerRight="~ Welcome ~"
                                        spineSide="right"
                                    >
                                        <HeroRight />
                                    </PageFrame>
                                </Page>

                                {/* Page 3: About Left (Chapter I) */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Aniket Gawade • Portfolio"
                                        headerRight="Chapter I"
                                        footerLeft="~ Education & Background ~"
                                        footerRight="Page 3"
                                        spineSide="left"
                                    >
                                        <AboutLeft />
                                    </PageFrame>
                                </Page>

                                {/* Page 4: About Right */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Education & Background"
                                        headerRight="Portfolio 2026"
                                        footerLeft="Page 4"
                                        footerRight="~ End of Section ~"
                                        spineSide="right"
                                    >
                                        <AboutRight />
                                    </PageFrame>
                                </Page>

                                {/* Page 5: Skills Left (Chapter II) */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Aniket Gawade • Portfolio"
                                        headerRight="Chapter II"
                                        footerLeft="~ Technical Skills ~"
                                        footerRight="Page 5"
                                        spineSide="left"
                                    >
                                        <SkillsLeft />
                                    </PageFrame>
                                </Page>

                                {/* Page 6: Skills Right */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Technical Skills & Tools"
                                        headerRight="Portfolio 2026"
                                        footerLeft="Page 6"
                                        footerRight="~ End of Section ~"
                                        spineSide="right"
                                    >
                                        <SkillsRight />
                                    </PageFrame>
                                </Page>

                                {/* Page 7: Projects Left (Chapter III) */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Aniket Gawade • Portfolio"
                                        headerRight="Chapter III"
                                        footerLeft="~ Featured Projects ~"
                                        footerRight="Page 7"
                                        spineSide="left"
                                    >
                                        <ProjectsLeft
                                            selectedProject={selectedProject}
                                            onSelectProject={setSelectedProject}
                                            onOpenModal={setModalProject}
                                        />
                                    </PageFrame>
                                </Page>

                                {/* Page 8: Projects Right */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Featured Projects"
                                        headerRight="Portfolio 2026"
                                        footerLeft="Page 8"
                                        footerRight="~ End of Section ~"
                                        spineSide="right"
                                    >
                                        <ProjectsRight
                                            selectedProject={selectedProject}
                                            onSelectProject={setSelectedProject}
                                            onOpenModal={setModalProject}
                                        />
                                    </PageFrame>
                                </Page>

                                {/* Page 9: Contact Left (Chapter IV) */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Aniket Gawade • Portfolio"
                                        headerRight="Chapter IV"
                                        footerLeft="~ Contact & Connect ~"
                                        footerRight="Page 9"
                                        spineSide="left"
                                    >
                                        <ContactLeft />
                                    </PageFrame>
                                </Page>

                                {/* Page 10: Contact Right */}
                                <Page density="soft">
                                    <PageFrame
                                        headerLeft="Contact & Social Channels"
                                        headerRight="Portfolio 2026"
                                        footerLeft="Page 10"
                                        footerRight="~ End of Book ~"
                                        spineSide="right"
                                    >
                                        <ContactRight />
                                    </PageFrame>
                                </Page>
                            </HTMLFlipBook>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Navigation Toolbar */}
            <div className="mt-1.5 sm:mt-2 flex items-center justify-between gap-2 max-w-[920px] md:max-w-[980px] lg:max-w-[1020px] w-full bg-leather-shell/90 backdrop-blur-md border border-parchment-border/30 rounded-xl px-3 sm:px-5 py-1.5 shadow-xl shrink-0">

                {/* Previous Chapter */}
                <button
                    onClick={handlePrev}
                    disabled={pageNumber <= 0}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-cinzel text-xs font-bold tracking-wider transition-all cursor-pointer ${pageNumber <= 0
                            ? 'opacity-30 cursor-not-allowed text-parchment-border'
                            : 'wax-seal text-white shadow-md hover:scale-105'
                        }`}
                    aria-label="Turn to Previous Page"
                >
                    <ChevronLeft size={16} />
                    <span className="hidden sm:inline">Previous</span>
                </button>

                {/* Spread Indicators */}
                <div className="flex flex-col items-center gap-1 text-center">
                    <div className="flex items-center gap-2">
                        {spreads.map((s, idx) => (
                            <button
                                key={s.id}
                                onClick={() => turnToSpread(idx)}
                                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${activeSpreadIdx === idx
                                        ? 'bg-gold-foil scale-125 shadow-[0_0_8px_var(--gold-foil)]'
                                        : 'bg-parchment-border/40 hover:bg-gold-foil/50'
                                    }`}
                                title={`Jump to ${s.chapter}: ${s.title}`}
                                aria-label={`Jump to ${s.chapter}`}
                            />
                        ))}
                    </div>
                    <div className="font-cinzel text-[11px] sm:text-xs text-parchment-sheet font-semibold">
                        <span className="text-gold-foil font-bold">{activeSpread?.chapter || 'Manuscript'}: </span>
                        <span>{activeSpread?.title}</span>
                    </div>
                </div>

                {/* Next Chapter & Index Actions */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={toggleToc}
                        className="p-1.5 sm:p-2 rounded-xl border border-parchment-border/30 text-parchment-sheet hover:border-gold-foil transition-all cursor-pointer"
                        title="Open Table of Contents"
                        aria-label="Table of Contents"
                    >
                        <ListOrdered size={16} className="text-gold-foil" />
                    </button>

                    <button
                        onClick={() => turnToSpread(0)}
                        className="p-1.5 sm:p-2 rounded-xl border border-parchment-border/30 text-parchment-sheet hover:text-gold-foil transition-all cursor-pointer"
                        title="Return to Frontispiece & Prologue"
                        aria-label="Return to Folio I"
                    >
                        <BookOpen size={15} />
                    </button>

                    <button
                        onClick={closeCover}
                        className="p-1.5 sm:p-2 rounded-xl border border-parchment-border/30 text-parchment-sheet hover:text-gold-foil transition-all cursor-pointer"
                        title="Close Book & Return to Cover"
                        aria-label="Close Book Cover"
                    >
                        <Lock size={15} />
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={activeSpreadIdx >= LAST_SPREAD_INDEX}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-cinzel text-xs font-bold tracking-wider transition-all cursor-pointer ${activeSpreadIdx >= LAST_SPREAD_INDEX
                                ? 'opacity-30 cursor-not-allowed text-parchment-border'
                                : 'wax-seal text-white shadow-md hover:scale-105'
                            }`}
                        aria-label="Turn to Next Page"
                    >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight size={16} />
                    </button>
                </div>

            </div>

            {/* Antique Blueprint Detail Modal */}
            <Modal
                open={!!modalProject}
                onClose={() => setModalProject(null)}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2,
                    backdropFilter: 'blur(10px)',
                    backgroundColor: 'rgba(10, 8, 6, 0.75)',
                    zIndex: 9999
                }}
            >
                <div className="book-leather-shell max-w-3xl w-full p-4 sm:p-6 rounded-3xl relative animate-in fade-in zoom-in-95 outline-none max-h-[90vh] overflow-y-auto no-scrollbar border-2 border-gold-foil/40">
                    <IconButton
                        onClick={() => setModalProject(null)}
                        className="wax-seal"
                        sx={{
                            position: 'absolute',
                            right: 16,
                            top: 16,
                            color: '#fff',
                            zIndex: 30
                        }}
                    >
                        <X size={18} />
                    </IconButton>

                    <div className="parchment-sheet p-6 sm:p-8 rounded-2xl border border-parchment-border space-y-5">
                        <div className="aspect-[16/9] rounded-xl overflow-hidden border border-parchment-border shadow-inner bg-black/20">
                            <img
                                src={modalProject?.image}
                                alt={modalProject?.title}
                                className="w-full h-full object-cover object-top"
                            />
                        </div>

                        <div>
                            <span className="font-cinzel text-xs uppercase tracking-widest text-gold-foil font-bold block mb-1">
                                Project Details • {modalProject?.period}
                            </span>
                            <h3 className="font-cinzel text-2xl sm:text-3xl font-black text-ink-primary">
                                {modalProject?.title}
                            </h3>
                            <p className="font-serif italic text-sm text-ink-secondary mt-1">
                                {modalProject?.subtitle}
                            </p>
                        </div>

                        <p className="font-serif text-sm sm:text-base text-ink-secondary leading-relaxed">
                            {modalProject?.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {Array.isArray(modalProject?.tech) && modalProject.tech.map((t) => (
                                <span
                                    key={t}
                                    className="px-3 py-1 rounded-full bg-parchment-sheet border border-gold-foil/40 font-cinzel text-xs font-bold text-ink-primary shadow-sm"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-parchment-border/60">
                            {modalProject?.live ? (
                                <a
                                    href={modalProject.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="wax-seal px-8 py-3 rounded-full text-white font-cinzel text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"
                                >
                                    <Globe size={16} />
                                    <span>Launch Live App</span>
                                </a>
                            ) : (
                                <span className="px-6 py-3 rounded-full text-ink-faded font-cinzel text-xs sm:text-sm font-semibold border border-parchment-border/40 opacity-50 flex items-center gap-2 cursor-not-allowed">
                                    <Globe size={16} />
                                    <span>No Live Link</span>
                                </span>
                            )}

                            {modalProject?.github ? (
                                <a
                                    href={modalProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 rounded-full text-ink-primary hover:text-gold-foil font-cinzel text-xs sm:text-sm font-bold tracking-wider border border-gold-foil/40 bg-[#8c6721]/5 hover:bg-[#8c6721]/15 transition-all flex items-center gap-2"
                                >
                                    <Github size={16} />
                                    <span>View GitHub Repository</span>
                                </a>
                            ) : (
                                <span className="px-6 py-3 rounded-full text-ink-faded font-cinzel text-xs sm:text-sm font-semibold border border-parchment-border/40 opacity-50 flex items-center gap-2 cursor-not-allowed">
                                    <Github size={16} />
                                    <span>Private Repository</span>
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </Modal>
        </section>
    );
};

export default BookEngine;
