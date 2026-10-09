import React from 'react';
import { User, MapPin, Briefcase, GraduationCap, CheckCircle2, Award, Trophy, Scroll } from 'lucide-react';
import BookSpread from '../components/BookSpread';

export const AboutLeft = () => {
    return (
        <div className="space-y-3 sm:space-y-3.5">
            <div>
                <span className="text-gold-foil font-cinzel font-bold text-[10px] sm:text-xs tracking-[2.5px] uppercase block mb-0.5">
                    Chapter I • Education & Background
                </span>
                <h2 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-black text-ink-primary leading-tight">
                    About My <br />
                    <span className="gold-foil-text font-cinzel-dec">Journey.</span>
                </h2>
            </div>

            <div className="space-y-2 font-serif text-xs sm:text-[13px] text-ink-secondary leading-relaxed">
                <p>
                    I am a <strong className="text-ink-primary font-bold">B.Tech Computer Science and Engineering Student</strong> (Class of 2027 • <span className="text-gold-foil font-bold">8.8 / 10 CGPA</span>) at <strong className="text-ink-primary font-bold">D. Y. Patil College of Engineering and Technology, Kolhapur</strong>. I have built a solid foundation in Java, C++, Data Structures & Algorithms, Object-Oriented Programming, and Database Systems.
                </p>
                <p>
                    With <strong className="text-ink-primary font-bold">700+ algorithmic problems solved</strong> across LeetCode and competitive programming platforms, I build robust full-stack applications using <span className="text-ink-primary font-bold underline decoration-gold-foil/50">React, Next.js, Node.js, Express, MongoDB, & PostgreSQL</span>.
                </p>
            </div>

            {/* AI Pathshaala Internship Plate */}
            <div className="parchment-card p-3 sm:p-3.5 rounded-xl border border-parchment-border/80 relative overflow-hidden space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1 border-b border-parchment-border/60 pb-1.5">
                    <div>
                        <span className="font-cinzel text-[8.5px] uppercase tracking-widest text-gold-foil font-bold block">
                            Internship Experience
                        </span>
                        <h3 className="font-cinzel text-xs sm:text-sm font-black text-ink-primary">
                            Web Development Intern
                        </h3>
                        <p className="font-serif italic text-[11px] text-ink-secondary">AI Pathshaala • Remote</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-parchment-sheet border border-parchment-border font-cinzel text-[9.5px] font-bold text-ink-primary">
                        June 2025 – Aug 2025
                    </span>
                </div>

                <ul className="space-y-1.5 font-serif text-xs text-ink-secondary">
                    {[
                        "Engineered responsive full-stack features using React.js and Node.js in Agile sprints.",
                        "Implemented secure JWT-based authentication, protected routing, and reusable UI components.",
                        "Developed and optimized RESTful APIs and database queries across production environments."
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                            <CheckCircle2 size={12} className="text-gold-foil shrink-0 mt-0.5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export const AboutRight = () => {
    return (
        <div className="space-y-2.5 sm:space-y-3">
            {/* At a Glance Overview */}
            <div className="parchment-card p-2.5 sm:p-3 rounded-xl border border-parchment-border/80">
                <h3 className="font-cinzel text-xs sm:text-sm font-bold text-ink-primary mb-2 flex items-center gap-1.5 text-gold-foil">
                    <Scroll size={14} />
                    <span>At a Glance • Quick Overview</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-serif text-xs">
                    <div className="flex items-center gap-1.5">
                        <User size={13} className="text-gold-foil shrink-0" />
                        <div>
                            <span className="block font-cinzel text-[8px] uppercase tracking-wider text-ink-faded font-bold">Name</span>
                            <strong className="text-ink-primary">Aniket Gawade</strong>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Briefcase size={13} className="text-gold-foil shrink-0" />
                        <div>
                            <span className="block font-cinzel text-[8px] uppercase tracking-wider text-ink-faded font-bold">Role</span>
                            <strong className="text-ink-primary">Full-Stack Developer</strong>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-gold-foil shrink-0" />
                        <div>
                            <span className="block font-cinzel text-[8px] uppercase tracking-wider text-ink-faded font-bold">Location</span>
                            <strong className="text-ink-primary">Sawantwadi, Maharashtra, India</strong>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <GraduationCap size={13} className="text-gold-foil shrink-0" />
                        <div>
                            <span className="block font-cinzel text-[8px] uppercase tracking-wider text-ink-faded font-bold">Institution</span>
                            <strong className="text-ink-primary">DYPCET, Kolhapur (8.8 CGPA)</strong>
                        </div>
                    </div>
                </div>
            </div>

            {/* Achievements & Competitions */}
            <div className="parchment-card p-2.5 sm:p-3 rounded-xl border border-parchment-border/80">
                <div className="flex items-center gap-1.5 font-cinzel font-bold text-[11px] uppercase tracking-wider text-ink-primary mb-1.5">
                    <Trophy size={14} className="text-amber-500" />
                    <span>Achievements & Competitions</span>
                </div>
                <div className="space-y-1 font-serif text-xs text-ink-secondary">
                    {[
                        "700+ Algorithmic Problems Solved (LeetCode & Competitive Coding)",
                        "Top 15 — WCE National Hackathon 2026 (out of 1,500+ teams)",
                        "Top 52 in Maharashtra — Codeshetra 2026",
                        "Top 120 Nationwide — Project Morphosis 2026",
                        "Rank 1 — 100 Days Coding Challenge (Coding Club DYPCET)"
                    ].map((ach, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                            <span className="text-gold-foil font-bold">✦</span>
                            <span>{ach}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Certifications */}
            <div className="parchment-card p-2.5 sm:p-3 rounded-xl border border-parchment-border/80">
                <div className="flex items-center gap-1.5 font-cinzel font-bold text-[11px] uppercase tracking-wider text-ink-primary mb-1.5">
                    <Award size={14} className="text-emerald-500" />
                    <span>Certifications</span>
                </div>
                <div className="space-y-1 font-serif text-xs">
                    {[
                        { title: "Alpha: DSA with Java", org: "Apna College", id: "6a316b476a79b1d1970b7482" },
                        { title: "Full Stack Web Development (2024)", org: "Apna College", id: "677c2348f6166b543509d390" },
                        { title: "Cisco Cybersecurity Internship (2025)", org: "Cisco", id: "STU668d345987e1d1720530009" }
                    ].map((cert, idx) => (
                        <div key={idx} className="p-1.5 rounded-lg bg-parchment-sheet/60 border border-parchment-border/50 flex items-center justify-between gap-2">
                            <p className="font-bold text-ink-primary text-xs truncate">{cert.title}</p>
                            <p className="text-ink-faded text-[9px] shrink-0 font-mono text-gold-foil">{cert.org}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const About = () => {
    return (
        <BookSpread
            id="about"
            chapterNumber="Chapter I"
            chapterTitle="About Me & Background"
            leftContent={<AboutLeft />}
            rightContent={<AboutRight />}
            leftPageNumber="Page 3"
            rightPageNumber="Page 4"
        />
    );
};

export default About;
