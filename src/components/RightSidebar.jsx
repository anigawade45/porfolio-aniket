import React from 'react';
import { 
    Github, 
    Linkedin, 
    Instagram, 
    MessageCircle, 
    Mail, 
    Code2, 
    Download, 
    ExternalLink, 
    Sparkles,
    FileText
} from 'lucide-react';
import { useBook } from '../lib/BookContext';
import ResumePDF from '../assets/Aniket_Resume.pdf';

const RightSidebar = () => {
    const { isCoverOpen, goToSpread } = useBook();

    if (!isCoverOpen) return null;

    const socialLinks = [
        {
            name: 'GitHub',
            handle: '@anigawade45',
            url: 'https://github.com/anigawade45',
            icon: <Github size={15} />
        },
        {
            name: 'LinkedIn',
            handle: 'Aniket Gawade',
            url: 'https://www.linkedin.com/in/aniket-gawade-5095b52b2/',
            icon: <Linkedin size={15} />
        },
        {
            name: 'LeetCode',
            handle: '700+ Solved',
            url: 'https://leetcode.com/u/anigawade45/',
            icon: <Code2 size={15} />
        },
        {
            name: 'WhatsApp',
            handle: '+91 8830837435',
            url: 'https://wa.me/918830837435',
            icon: <MessageCircle size={15} />
        },
        {
            name: 'Email',
            handle: 'anigawade05@gmail.com',
            url: 'mailto:anigawade05@gmail.com',
            icon: <Mail size={15} />
        },
        {
            name: 'Instagram',
            handle: '@ani_gawade_45',
            url: 'https://www.instagram.com/ani_gawade_45/',
            icon: <Instagram size={15} />
        }
    ];

    return (
        <aside className="hidden lg:flex w-56 xl:w-64 h-screen max-h-screen bg-[#1c120a] border-l border-[#d4af37]/30 p-4 flex-col justify-between shadow-[-15px_0_35px_rgba(0,0,0,0.7)] select-none shrink-0 z-40">
            
            {/* 1. Top: Resume Download */}
            <div className="space-y-2 pb-3 border-b border-[#d4af37]/25 text-center">
                <div className="font-cinzel text-[10px] font-bold tracking-[2px] uppercase text-[#d4af37] flex items-center justify-center gap-1.5">
                    <FileText size={13} className="text-[#ffd580]" />
                    <span>Curriculum Vitae</span>
                </div>
                <a
                    href={ResumePDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Aniket_Gawade_Resume.pdf"
                    className="wax-seal w-full py-2.5 px-3 rounded-xl text-white font-cinzel text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all group border border-red-400/40"
                >
                    <Download size={14} className="group-hover:-translate-y-0.5 transition-transform" />
                    <span>Download Resume (PDF)</span>
                </a>
            </div>

            {/* 2. Middle: Connect & Social Links */}
            <div className="flex-1 py-3 overflow-y-auto space-y-1.5 custom-scrollbar">
                <div className="px-2 pb-1 font-cinzel text-[10px] font-bold tracking-[2px] uppercase text-[#d4af37] flex items-center justify-between">
                    <span>Connect & Links</span>
                    <Sparkles size={12} className="text-[#ffd580]" />
                </div>

                {socialLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-between p-2 rounded-xl text-left border border-transparent hover:border-[#d4af37]/40 bg-[#2a1a0f] hover:bg-[#3d2412] transition-all duration-200 group"
                        title={link.name}
                    >
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="p-1.5 rounded-lg bg-black/40 border border-[#d4af37]/20 text-[#d4af37] group-hover:text-[#ffd580] group-hover:border-[#ffd580]/50 transition-colors">
                                {link.icon}
                            </span>
                            <div className="flex flex-col min-w-0">
                                <span className="font-cinzel text-xs font-bold text-[#fcf8f0] group-hover:text-[#ffd580] transition-colors truncate">
                                    {link.name}
                                </span>
                                <span className="font-serif text-[11px] text-[#cfbca0] truncate">
                                    {link.handle}
                                </span>
                            </div>
                        </div>

                        <ExternalLink size={12} className="text-[#d4af37]/60 group-hover:text-[#ffd580] transition-colors shrink-0" />
                    </a>
                ))}
            </div>

            {/* 3. Bottom: Author & Location */}
            <div className="pt-3 border-t border-[#d4af37]/25 text-center space-y-1">
                <button
                    onClick={() => goToSpread(0)}
                    className="font-cinzel text-xs font-bold text-[#fcf8f0] hover:text-[#ffd580] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                    <span className="wax-seal w-5 h-5 rounded-full text-[9px] text-white">AG</span>
                    <span>Aniket Gawade • 2026</span>
                </button>
                <p className="font-serif text-[11px] text-[#cfbca0]">
                    Sawantwadi, India • Class of 2027
                </p>
            </div>

        </aside>
    );
};

export default RightSidebar;
