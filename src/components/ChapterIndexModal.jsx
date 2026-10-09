import React from 'react';
import { Modal, IconButton } from '@mui/material';
import { X, BookOpen, Scroll, Sparkles, Award, Feather, ArrowRight, Lock } from 'lucide-react';
import { useBook } from '../lib/BookContext';

const ChapterIndexModal = ({ onSelectSpread }) => {
    const { isTocOpen, closeToc, goToSpread, currentSpread, closeCover } = useBook();

    const chapters = [
        {
            index: 0,
            number: "Section 01",
            name: "Introduction & Bio",
            description: "Personal introduction, illuminated portrait, core metrics (700+ LeetCode, 8.8 CGPA).",
            folios: "Page 1 - 2",
            icon: <BookOpen className="text-gold-foil" size={18} />
        },
        {
            index: 1,
            number: "Section 02",
            name: "About Me & Career",
            description: "DYPCET Computer Science degree, AI Pathshaala internship, hackathon accolades & verified certificates.",
            folios: "Page 3 - 4",
            icon: <Scroll className="text-gold-foil" size={18} />
        },
        {
            index: 2,
            number: "Section 03",
            name: "Technical Skills",
            description: "Categorized stack across Core CS, Frontend, Backend, Databases & Cloud Tooling.",
            folios: "Page 5 - 6",
            icon: <Sparkles className="text-gold-foil" size={18} />
        },
        {
            index: 3,
            number: "Section 04",
            name: "Featured Projects",
            description: "Blueprints for AI Career Coach, Audit Management, LMS Platform, and 3D Portfolio.",
            folios: "Page 7 - 8",
            icon: <Award className="text-gold-foil" size={18} />
        },
        {
            index: 4,
            number: "Section 05",
            name: "Contact & Connections",
            description: "Direct contact via Email, WhatsApp, Telephone, and developer social links.",
            folios: "Page 9 - 10",
            icon: <Feather className="text-gold-foil" size={18} />
        }
    ];

    const handleSelect = (idx) => {
        if (onSelectSpread) {
            onSelectSpread(idx);
        } else {
            goToSpread(idx);
        }
        closeToc();
    };

    return (
        <Modal
            open={isTocOpen}
            onClose={closeToc}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2,
                backdropFilter: 'blur(10px)',
                backgroundColor: 'rgba(12, 9, 7, 0.8)'
            }}
        >
            <div className="book-leather-shell max-w-2xl w-full p-4 sm:p-6 md:p-8 rounded-3xl relative outline-none max-h-[90vh] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95">
                
                {/* Close X Button */}
                <IconButton
                    onClick={closeToc}
                    className="wax-seal"
                    sx={{
                        position: 'absolute',
                        right: { xs: 16, sm: 24 },
                        top: { xs: 16, sm: 24 },
                        color: '#fff',
                        zIndex: 30
                    }}
                    aria-label="Close Table of Contents"
                >
                    <X size={18} />
                </IconButton>

                <div className="parchment-sheet p-6 sm:p-8 rounded-2xl border border-parchment-border space-y-6">
                    
                    {/* Header */}
                    <div className="text-center border-b border-parchment-border/60 pb-4">
                        <span className="font-cinzel text-xs uppercase tracking-[4px] text-gold-foil font-bold block mb-1">
                            ✦ Portfolio Index ✦
                        </span>
                        <h2 className="font-cinzel text-2xl sm:text-3xl font-black text-ink-primary">
                            Table of Contents
                        </h2>
                        <p className="font-serif italic text-xs text-ink-secondary mt-1">
                            Select any section to turn the book immediately to those pages.
                        </p>
                    </div>

                    {/* Chapters List */}
                    <div className="space-y-3">
                        {chapters.map((ch) => {
                            const isCurrent = currentSpread === ch.index;
                            return (
                                <button
                                    key={ch.index}
                                    onClick={() => handleSelect(ch.index)}
                                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start justify-between gap-3 group cursor-pointer ${
                                        isCurrent
                                            ? 'border-gold-foil bg-gold-foil/15 ring-1 ring-gold-foil shadow-md'
                                            : 'parchment-card border-parchment-border/80 hover:border-gold-foil/60'
                                    }`}
                                >
                                    <div className="flex items-start gap-3.5">
                                        <div className="p-2 rounded-lg bg-parchment-sheet border border-parchment-border shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                                            {ch.icon}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-cinzel text-[10px] uppercase font-bold text-gold-foil">
                                                    {ch.number}
                                                </span>
                                                <span className="font-serif text-xs text-ink-faded italic">
                                                    • {ch.folios}
                                                </span>
                                            </div>
                                            <h3 className="font-cinzel font-bold text-sm sm:text-base text-ink-primary group-hover:text-gold-foil transition-colors">
                                                {ch.name}
                                            </h3>
                                            <p className="font-serif text-xs text-ink-secondary mt-0.5 line-clamp-2">
                                                {ch.description}
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowRight size={16} className="text-ink-faded group-hover:text-gold-foil transition-colors shrink-0 mt-2" />
                                </button>
                            );
                        })}
                    </div>

                    {/* Footer Actions: Close Book */}
                    <div className="pt-3 border-t border-parchment-border/60 flex items-center justify-between">
                        <button
                            onClick={closeCover}
                            className="flex items-center gap-2 font-cinzel text-xs text-ink-faded hover:text-ink-primary transition-colors cursor-pointer"
                        >
                            <Lock size={13} />
                            <span>Close Book to Cover</span>
                        </button>

                        <button
                            onClick={closeToc}
                            className="wax-seal px-5 py-2 rounded-full text-white font-cinzel text-xs font-bold tracking-wider"
                        >
                            Resume Reading
                        </button>
                    </div>

                </div>

            </div>
        </Modal>
    );
};

export default ChapterIndexModal;
