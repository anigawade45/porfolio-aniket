import React from 'react';
import { Mail, MessageCircle, Phone, Github, Linkedin, Code2, Instagram, Globe, ExternalLink } from 'lucide-react';
import BookSpread from '../components/BookSpread';

const socialLinks = [
    {
        name: 'GitHub Profile',
        icon: <Github size={17} />,
        url: 'https://github.com/anigawade45',
        label: 'github.com/anigawade45',
    },
    {
        name: 'LinkedIn Network',
        icon: <Linkedin size={17} />,
        url: 'https://www.linkedin.com/in/aniket-gawade-5095b52b2/',
        label: 'linkedin.com/in/aniket-gawade',
    },
    {
        name: 'LeetCode Profile',
        icon: <Code2 size={17} />,
        url: 'https://leetcode.com/u/anigawade45/',
        label: '700+ Problems Solved',
    },
    {
        name: 'Instagram',
        icon: <Instagram size={17} />,
        url: 'https://www.instagram.com/ani_gawade_45/',
        label: '@ani_gawade_45',
    }
];

export const ContactLeft = () => {
    return (
        <div className="space-y-3.5 sm:space-y-4">
            <div>
                <span className="text-gold-foil font-cinzel font-bold text-[10px] sm:text-xs tracking-[2.5px] uppercase block mb-0.5">
                    Chapter IV • Contact & Connect
                </span>
                <h2 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-black text-ink-primary leading-tight">
                    Get In <br />
                    <span className="gold-foil-text font-cinzel-dec">Touch.</span>
                </h2>
                <p className="font-serif italic text-[11px] sm:text-xs text-ink-secondary mt-0.5">
                    Open to full-time Software Engineer roles, internships, and project collaborations.
                </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-2.5">
                {/* Email */}
                <a
                    href="mailto:anigawade05@gmail.com"
                    className="parchment-card p-3 rounded-xl border border-parchment-border hover:border-gold-foil transition-all flex items-center justify-between group block"
                >
                    <div className="flex items-center gap-2.5">
                        <div className="wax-seal w-9 h-9 rounded-lg text-white shrink-0 shadow-sm flex items-center justify-center">
                            <Mail size={16} />
                        </div>
                        <div>
                            <span className="font-cinzel text-[8.5px] uppercase tracking-wider text-ink-faded font-bold block">
                                Email Address
                            </span>
                            <span className="font-cinzel text-xs font-bold text-ink-primary group-hover:text-gold-foil transition-colors">
                                anigawade05@gmail.com
                            </span>
                        </div>
                    </div>
                    <ExternalLink size={14} className="text-ink-faded group-hover:text-gold-foil transition-colors" />
                </a>

                {/* WhatsApp */}
                <a
                    href="https://wa.me/918830837435"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="parchment-card p-3 rounded-xl border border-parchment-border hover:border-gold-foil transition-all flex items-center justify-between group block"
                >
                    <div className="flex items-center gap-2.5">
                        <div className="wax-seal w-9 h-9 rounded-lg text-white shrink-0 shadow-sm flex items-center justify-center">
                            <MessageCircle size={16} />
                        </div>
                        <div>
                            <span className="font-cinzel text-[8.5px] uppercase tracking-wider text-ink-faded font-bold block">
                                WhatsApp Direct
                            </span>
                            <span className="font-cinzel text-xs font-bold text-ink-primary group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                +91 8830837435
                            </span>
                        </div>
                    </div>
                    <ExternalLink size={14} className="text-ink-faded group-hover:text-gold-foil transition-colors" />
                </a>

                {/* Phone */}
                <a
                    href="tel:8830837435"
                    className="parchment-card p-3 rounded-xl border border-parchment-border hover:border-gold-foil transition-all flex items-center justify-between group block"
                >
                    <div className="flex items-center gap-2.5">
                        <div className="wax-seal w-9 h-9 rounded-lg text-white shrink-0 shadow-sm flex items-center justify-center">
                            <Phone size={16} />
                        </div>
                        <div>
                            <span className="font-cinzel text-[8.5px] uppercase tracking-wider text-ink-faded font-bold block">
                                Mobile / Phone
                            </span>
                            <span className="font-cinzel text-xs font-bold text-ink-primary group-hover:text-gold-foil transition-colors">
                                +91 8830837435
                            </span>
                        </div>
                    </div>
                    <ExternalLink size={14} className="text-ink-faded group-hover:text-gold-foil transition-colors" />
                </a>
            </div>
        </div>
    );
};

export const ContactRight = () => {
    return (
        <div className="space-y-3">
            <div className="border-b border-parchment-border/60 pb-1.5">
                <span className="font-cinzel text-xs uppercase tracking-widest text-gold-foil font-bold block">
                    Profiles & Social Networks
                </span>
                <p className="font-serif italic text-[11px] text-ink-secondary">
                    Follow algorithmic problem-solving, open-source repositories, and professional updates.
                </p>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {socialLinks.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="parchment-card p-2.5 rounded-xl border border-parchment-border/80 hover:border-gold-foil transition-all flex items-center gap-2 group"
                    >
                        <div className="p-1.5 rounded-lg bg-parchment-sheet border border-parchment-border text-gold-foil group-hover:scale-105 transition-transform">
                            {social.icon}
                        </div>
                        <div className="min-w-0">
                            <span className="font-cinzel text-[11.5px] font-bold text-ink-primary block group-hover:text-gold-foil truncate">
                                {social.name}
                            </span>
                            <span className="font-serif text-[9.5px] text-ink-faded block truncate">
                                {social.label}
                            </span>
                        </div>
                    </a>
                ))}
            </div>

            {/* Location & Availability Card */}
            <div className="parchment-card p-3 rounded-xl border border-parchment-border/80 space-y-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-cinzel text-xs font-bold text-ink-primary">
                        <Globe size={14} className="text-gold-foil" />
                        <span>Location & Availability</span>
                    </div>
                    <span className="wax-seal px-2 py-0.2 rounded-full text-[8.5px] font-cinzel text-white">
                        Available Now
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-2 font-serif text-xs">
                    <div>
                        <span className="font-cinzel text-[8.5px] text-ink-faded uppercase font-bold block">Location</span>
                        <strong className="text-ink-primary font-serif text-xs sm:text-sm">Sawantwadi, India 🇮🇳</strong>
                    </div>
                    <div>
                        <span className="font-cinzel text-[8.5px] text-ink-faded uppercase font-bold block">Response Time</span>
                        <strong className="text-ink-primary font-serif text-xs sm:text-sm">&lt; 24 Hours</strong>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Contact = () => {
    return (
        <BookSpread
            id="contact"
            chapterNumber="Chapter IV"
            chapterTitle="Contact & Connect"
            leftContent={<ContactLeft />}
            rightContent={<ContactRight />}
            leftPageNumber="Page 9"
            rightPageNumber="Page 10"
        />
    );
};

export default Contact;

