import React, { useState } from 'react';
import { useTheme } from '../lib/ThemeContext';
import { useBook } from '../lib/BookContext';
import { 
    BookOpen, 
    User, 
    Code2, 
    FolderGit2, 
    Mail, 
    ListOrdered, 
    Lock, 
    Sun, 
    Moon, 
    Menu, 
    X,
    ChevronRight,
    Compass
} from 'lucide-react';

const LeftSidebar = () => {
    const { theme, toggleTheme } = useTheme();
    const { currentSpread, goToSpread, isFlipping, toggleToc, closeCover, isCoverOpen, openCover } = useBook();
    const [mobileOpen, setMobileOpen] = useState(false);

    if (!isCoverOpen) return null;

    const chapters = [
        { index: 0, numeral: '01', name: 'Introduction', subtitle: 'Overview & Bio', icon: <BookOpen size={16} /> },
        { index: 1, numeral: '02', name: 'About Me', subtitle: 'Experience & Education', icon: <User size={16} /> },
        { index: 2, numeral: '03', name: 'Skills', subtitle: 'Tech Stack & Tools', icon: <Code2 size={16} /> },
        { index: 3, numeral: '04', name: 'Projects', subtitle: 'Featured Works & Blueprints', icon: <FolderGit2 size={16} /> },
        { index: 4, numeral: '05', name: 'Contact', subtitle: 'Get in Touch & Socials', icon: <Mail size={16} /> },
    ];

    const handleChapterClick = (index) => {
        setMobileOpen(false);
        if (!isCoverOpen) {
            openCover();
        }
        goToSpread(index);
    };

    return (
        <>
            {/* Mobile Top Navigation Trigger */}
            <div className="lg:hidden fixed top-3 left-3 z-50">
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="p-2.5 rounded-xl bg-[#24170e]/95 border border-[#d4af37]/40 text-[#fcf8f0] shadow-2xl backdrop-blur-md cursor-pointer flex items-center gap-2 hover:border-[#ffd580] transition-colors"
                    aria-label="Toggle navigation menu"
                >
                    {mobileOpen ? <X size={18} className="text-[#ffd580]" /> : <Menu size={18} className="text-[#ffd580]" />}
                    <span className="font-cinzel text-xs font-bold text-[#ffd580]">Sections</span>
                </button>
            </div>

            {/* Backdrop for Mobile Drawer */}
            {mobileOpen && (
                <div 
                    className="lg:hidden fixed inset-0 bg-black/75 backdrop-blur-sm z-40 animate-fade-in"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Left Sidebar Container */}
            <aside 
                className={`fixed lg:static top-0 left-0 bottom-0 z-50 w-64 sm:w-70 lg:w-60 xl:w-64 h-screen max-h-screen bg-[#1c120a] border-r border-[#d4af37]/30 p-4 flex flex-col justify-between shadow-[15px_0_35px_rgba(0,0,0,0.7)] transition-transform duration-300 select-none ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                }`}
            >
                {/* 1. Header & Identity */}
                <div className="space-y-3 pb-3 border-b border-[#d4af37]/25">
                    <button
                        onClick={() => handleChapterClick(0)}
                        className="w-full flex items-center gap-3 text-left group cursor-pointer"
                        title="Return to Introduction"
                    >
                        <div className="wax-seal w-10 h-10 rounded-full font-cinzel-dec font-bold text-lg text-white shadow-md group-hover:scale-105 transition-transform shrink-0 border border-red-400/40">
                            A
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="font-cinzel text-sm sm:text-base font-black tracking-wider text-[#fcf8f0] group-hover:text-[#ffd580] transition-colors truncate">
                                ANIKET GAWADE
                            </span>
                            <span className="font-cinzel text-[10px] font-bold tracking-widest text-[#d4af37] uppercase truncate">
                                FULL-STACK DEVELOPER
                            </span>
                        </div>
                    </button>

                    <div className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#2a1a0f] border border-[#d4af37]/30 font-cinzel text-[9.5px]">
                        <span className="flex items-center gap-1.5 font-bold text-[#ffd580]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            AVAILABLE FOR ROLES
                        </span>
                        <span className="text-[#e8dac2] font-semibold">2026</span>
                    </div>
                </div>

                {/* 2. Chapters Navigation (Clean English Bookmarks) */}
                <div className="flex-1 py-3 overflow-y-auto space-y-1.5 custom-scrollbar">
                    <div className="px-2 pb-1 font-cinzel text-[10px] font-bold tracking-[2px] uppercase text-[#d4af37] flex items-center gap-1.5">
                        <Compass size={13} className="text-[#ffd580]" />
                        <span>Portfolio Sections</span>
                    </div>

                    {chapters.map((chapter) => {
                        const isActive = isCoverOpen && currentSpread === chapter.index;
                        return (
                            <button
                                key={chapter.name}
                                onClick={() => handleChapterClick(chapter.index)}
                                disabled={isFlipping}
                                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all duration-200 group cursor-pointer border ${
                                    isActive
                                        ? 'bg-[#3d2412] border-[#d4af37] text-white shadow-lg'
                                        : 'border-transparent text-[#e8dac2] hover:text-[#fcf8f0] hover:bg-[#2e1c0f] hover:border-[#d4af37]/30'
                                }`}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <span className={`p-1.5 rounded-lg border transition-colors ${
                                        isActive 
                                            ? 'bg-[#d4af37]/30 border-[#ffd580] text-[#ffd580]' 
                                            : 'bg-black/30 border-[#d4af37]/20 text-[#d4af37] group-hover:text-[#ffd580] group-hover:border-[#ffd580]/40'
                                    }`}>
                                        {chapter.icon}
                                    </span>
                                    <div className="flex flex-col min-w-0">
                                        <span className={`font-cinzel text-xs font-bold tracking-wide truncate ${
                                            isActive ? 'text-[#ffd580]' : 'text-[#fcf8f0] group-hover:text-[#ffd580]'
                                        }`}>
                                            {chapter.name}
                                        </span>
                                        <span className="font-serif text-[11px] text-[#cfbca0] truncate">
                                            {chapter.subtitle}
                                        </span>
                                    </div>
                                </div>

                                <span className={`font-cinzel text-[10px] font-bold shrink-0 ${
                                    isActive ? 'text-[#ffd580]' : 'text-[#d4af37]/70'
                                }`}>
                                    {chapter.numeral}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* 3. Bottom Utility Actions */}
                <div className="pt-3 border-t border-[#d4af37]/25 space-y-2">
                    {/* Table of Contents Drawer Button */}
                    <button
                        onClick={toggleToc}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-[#d4af37]/30 text-[#fcf8f0] hover:border-[#ffd580] hover:text-[#ffd580] bg-[#2a1a0f] hover:bg-[#3d2412] transition-all font-cinzel text-xs font-semibold cursor-pointer"
                        title="Open Table of Contents"
                    >
                        <div className="flex items-center gap-2">
                            <ListOrdered size={14} className="text-[#ffd580]" />
                            <span>Table of Contents</span>
                        </div>
                        <ChevronRight size={14} className="text-[#d4af37]" />
                    </button>

                    {/* Theme Switcher & Close Cover */}
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={toggleTheme}
                            className="flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl border border-[#d4af37]/30 text-[#fcf8f0] hover:border-[#ffd580] hover:text-[#ffd580] bg-[#2a1a0f] hover:bg-[#3d2412] transition-all font-cinzel text-[11px] font-semibold cursor-pointer"
                            title={theme === 'dark' ? "Switch to Daylight Theme" : "Switch to Night Theme"}
                        >
                            {theme === 'dark' ? (
                                <>
                                    <Sun size={13} className="text-yellow-400" />
                                    <span>Daylight</span>
                                </>
                            ) : (
                                <>
                                    <Moon size={13} className="text-blue-300" />
                                    <span>Night</span>
                                </>
                            )}
                        </button>

                        <button
                            onClick={closeCover}
                            className="flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl border border-[#d4af37]/30 text-[#fcf8f0] hover:border-red-400/60 hover:text-red-300 bg-[#2a1a0f] hover:bg-[#3d2412] transition-all font-cinzel text-[11px] font-semibold cursor-pointer"
                            title="Close Portfolio Cover"
                        >
                            <Lock size={13} className="text-[#ffd580]" />
                            <span>Close</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default LeftSidebar;
