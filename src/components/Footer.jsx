import React from 'react';
import { Github, Linkedin, Instagram, MessageCircle, Mail, Code2 } from 'lucide-react';
import { useBook } from '../lib/BookContext';

const Footer = () => {
    const year = new Date().getFullYear();
    const { goToSpread, isCoverOpen } = useBook();

    if (!isCoverOpen) return null;

    const socialLinks = [
        {
            name: 'GitHub',
            url: 'https://github.com/anigawade45',
            icon: <Github size={16} />
        },
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/aniket-gawade-5095b52b2/',
            icon: <Linkedin size={16} />
        },
        {
            name: 'LeetCode',
            url: 'https://leetcode.com/u/anigawade45/',
            icon: <Code2 size={16} />
        },
        {
            name: 'Instagram',
            url: 'https://www.instagram.com/ani_gawade_45/',
            icon: <Instagram size={16} />
        },
        {
            name: 'WhatsApp',
            url: 'https://wa.me/918830837435',
            icon: <MessageCircle size={16} />
        },
        {
            name: 'Email',
            url: 'mailto:anigawade05@gmail.com',
            icon: <Mail size={16} />
        }
    ];

    return (
        <footer className="w-full py-8 relative border-t border-parchment-border/40 mt-8 bg-leather-shell/40 dark:bg-black/40">
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                
                {/* Colophon Inscription */}
                <div className="space-y-1">
                    <button
                        onClick={() => goToSpread(0)}
                        className="flex items-center justify-center md:justify-start gap-2 font-cinzel text-sm font-bold text-ink-primary hover:text-gold-foil transition-colors cursor-pointer"
                        title="Return to Prologue (Frontispiece)"
                    >
                        <span className="wax-seal w-6 h-6 rounded-full text-[10px] text-white">AG</span>
                        <span>Ex Libris Aniket Gawade • Anno {year}</span>
                    </button>
                    <p className="font-serif italic text-xs text-ink-faded">
                        Handcrafted with React, Vite & Antique Grimoire Aesthetics.
                    </p>
                </div>

                {/* Social Guild Seals */}
                <div className="flex items-center justify-center gap-2.5">
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl parchment-card border border-parchment-border/80 text-ink-primary hover:text-gold-foil hover:border-gold-foil transition-all shadow-sm hover:scale-105"
                            title={link.name}
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>

            </div>
        </footer>
    );
};

export default Footer;
