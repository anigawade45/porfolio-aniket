import React, { useState } from 'react';
import {
    Code2,
    Server,
    Database,
    Terminal,
    Github,
    Cpu,
    Globe,
    Monitor,
    Palette,
    Key,
    Leaf,
    Zap,
    Workflow,
    Waves,
    Atom,
    SquareCode,
    Box,
    Send,
    Triangle,
    Cloud,
    ShieldCheck,
    FlaskConical,
    Sparkles
} from 'lucide-react';
import BookSpread from '../components/BookSpread';

const skillGroups = [
    {
        category: "Programming Languages & Core CS",
        description: "Core programming fundamentals, data structures, and computer systems.",
        icon: <Code2 className="w-5 h-5 text-gold-foil" />,
        skills: [
            { name: "Java", icon: <SquareCode size={14} />, level: "Expert" },
            { name: "C++", icon: <Code2 size={14} />, level: "Advanced" },
            { name: "JavaScript", icon: <Code2 size={14} />, level: "Expert" },
            { name: "Python", icon: <Code2 size={14} />, level: "Advanced" },
            { name: "SQL", icon: <Database size={14} />, level: "Advanced" },
            { name: "DSA", icon: <Cpu size={14} />, level: "Expert (700+ Solved)" },
            { name: "OOPs & DBMS", icon: <Server size={14} />, level: "Expert" },
            { name: "OS & Networks", icon: <Globe size={14} />, level: "Advanced" }
        ]
    },
    {
        category: "Frontend Development",
        description: "Modern reactive interfaces, state management, and component systems.",
        icon: <Monitor className="w-5 h-5 text-gold-foil" />,
        skills: [
            { name: "React.js", icon: <Atom size={14} />, level: "Expert" },
            { name: "Next.js", icon: <Triangle size={14} />, level: "Expert" },
            { name: "Redux", icon: <Zap size={14} />, level: "Advanced" },
            { name: "Zustand", icon: <Box size={14} />, level: "Advanced" },
            { name: "Zod", icon: <ShieldCheck size={14} />, level: "Advanced" },
            { name: "Tailwind CSS", icon: <Waves size={14} />, level: "Expert" },
            { name: "Material UI", icon: <Box size={14} />, level: "Advanced" },
            { name: "shadcn/ui", icon: <Palette size={14} />, level: "Advanced" },
            { name: "Chart.js", icon: <Palette size={14} />, level: "Intermediate" }
        ]
    },
    {
        category: "Backend & Databases",
        description: "Server architectures, RESTful APIs, authentication, and database design.",
        icon: <Server className="w-5 h-5 text-gold-foil" />,
        skills: [
            { name: "Node.js", icon: <Terminal size={14} />, level: "Expert" },
            { name: "Express.js", icon: <Server size={14} />, level: "Expert" },
            { name: "RESTful APIs", icon: <Globe size={14} />, level: "Expert" },
            { name: "JWT Auth", icon: <Key size={14} />, level: "Expert" },
            { name: "OAuth", icon: <ShieldCheck size={14} />, level: "Advanced" },
            { name: "MongoDB", icon: <Leaf size={14} />, level: "Expert" },
            { name: "PostgreSQL", icon: <Database size={14} />, level: "Advanced" },
            { name: "MySQL", icon: <Database size={14} />, level: "Advanced" }
        ]
    },
    {
        category: "Cloud, DevOps & Developer Tools",
        description: "Cloud hosting, containerization, automated testing, and developer workflows.",
        icon: <Workflow className="w-5 h-5 text-gold-foil" />,
        skills: [
            { name: "AWS (EC2, S3, IAM)", icon: <Cloud size={14} />, level: "Advanced" },
            { name: "Vercel", icon: <Triangle size={14} />, level: "Expert" },
            { name: "Render", icon: <Cloud size={14} />, level: "Advanced" },
            { name: "Git & GitHub", icon: <Github size={14} />, level: "Expert" },
            { name: "Postman", icon: <Send size={14} />, level: "Expert" },
            { name: "Hoppscotch", icon: <Send size={14} />, level: "Advanced" },
            { name: "Jest", icon: <FlaskConical size={14} />, level: "Advanced" }
        ]
    }
];

export const SkillsLeft = () => {
    const [activeSkill, setActiveSkill] = useState(null);

    return (
        <div className="space-y-2.5 sm:space-y-3">
            <div>
                <span className="text-gold-foil font-cinzel font-bold text-[10px] sm:text-xs tracking-[2.5px] uppercase block mb-0.5">
                    Chapter II • Technical Skills
                </span>
                <h2 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-black text-ink-primary leading-tight">
                    Technical Skills & <br />
                    <span className="gold-foil-text font-cinzel-dec">Expertise.</span>
                </h2>
                <p className="font-serif italic text-[11px] sm:text-xs text-ink-secondary mt-0.5">
                    Explore programming languages, frameworks, and engineering tools.
                </p>
            </div>

            {/* Interactive Inspector Card */}
            <div className="parchment-card p-2.5 sm:p-3 rounded-xl border border-gold-foil/40 min-h-[68px] flex items-center justify-between shadow-sm">
                {activeSkill ? (
                    <div className="flex items-center gap-2.5 w-full">
                        <div className="wax-seal w-9 h-9 rounded-lg text-white shrink-0 shadow-md">
                            {React.cloneElement(activeSkill.icon, { size: 18 })}
                        </div>
                        <div className="flex-1">
                            <span className="font-cinzel text-[8.5px] uppercase tracking-widest text-gold-foil font-bold block">
                                {activeSkill.category}
                            </span>
                            <h4 className="font-cinzel text-sm sm:text-base font-black text-ink-primary leading-tight">
                                {activeSkill.name}
                            </h4>
                            <span className="font-serif text-[11px] text-ink-secondary">
                                Proficiency: <strong className="text-gold-foil font-cinzel font-bold">{activeSkill.level}</strong>
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center w-full gap-2 font-cinzel text-[11px] sm:text-xs text-ink-faded italic">
                        <Sparkles size={14} className="text-gold-foil animate-pulse" />
                        <span>Select or hover over any skill to view proficiency & domain</span>
                    </div>
                )}
            </div>

            {/* Group 0: Programming Languages & Core CS */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-gold-foil/30 bg-[#8c6721]/4 space-y-1.5">
                <div className="flex items-center gap-2 border-b border-parchment-border/40 pb-1">
                    <div className="p-1 rounded-md bg-gold-foil/10 border border-gold-foil/30 text-gold-foil">
                        {skillGroups[0].icon}
                    </div>
                    <div>
                        <h3 className="font-cinzel font-bold text-xs sm:text-sm text-ink-primary">
                            {skillGroups[0].category}
                        </h3>
                        <p className="font-serif italic text-[10px] sm:text-[11px] text-ink-faded leading-tight">
                            {skillGroups[0].description}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-0.5">
                    {skillGroups[0].skills.map((skill) => (
                        <button
                            key={skill.name}
                            onMouseEnter={() => setActiveSkill({ ...skill, category: skillGroups[0].category })}
                            onClick={() => setActiveSkill({ ...skill, category: skillGroups[0].category })}
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#8c6721]/6 hover:bg-gold-foil/20 border border-gold-foil/30 hover:border-gold-foil font-cinzel text-[10.5px] font-semibold text-ink-primary transition-all duration-200 cursor-pointer"
                        >
                            <span className="text-gold-foil">{skill.icon}</span>
                            <span>{skill.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Group 1: Frontend Development */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-gold-foil/30 bg-[#8c6721]/4 space-y-1.5">
                <div className="flex items-center gap-2 border-b border-parchment-border/40 pb-1">
                    <div className="p-1 rounded-md bg-gold-foil/10 border border-gold-foil/30 text-gold-foil">
                        {skillGroups[1].icon}
                    </div>
                    <div>
                        <h3 className="font-cinzel font-bold text-xs sm:text-sm text-ink-primary">
                            {skillGroups[1].category}
                        </h3>
                        <p className="font-serif italic text-[10px] sm:text-[11px] text-ink-faded leading-tight">
                            {skillGroups[1].description}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-0.5">
                    {skillGroups[1].skills.map((skill) => (
                        <button
                            key={skill.name}
                            onMouseEnter={() => setActiveSkill({ ...skill, category: skillGroups[1].category })}
                            onClick={() => setActiveSkill({ ...skill, category: skillGroups[1].category })}
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#8c6721]/6 hover:bg-gold-foil/20 border border-gold-foil/30 hover:border-gold-foil font-cinzel text-[10.5px] font-semibold text-ink-primary transition-all duration-200 cursor-pointer"
                        >
                            <span className="text-gold-foil">{skill.icon}</span>
                            <span>{skill.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const SkillsRight = () => {
    return (
        <div className="space-y-2.5 sm:space-y-3">
            <div className="border-b border-parchment-border/60 pb-1">
                <span className="font-cinzel text-xs uppercase tracking-widest text-gold-foil font-bold block">
                    Backend & Cloud Infrastructure
                </span>
                <p className="font-serif italic text-xs text-ink-secondary">
                    Engineered for scalability, data integrity, and high availability.
                </p>
            </div>

            {/* Group 2: Backend & Databases */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-gold-foil/30 bg-[#8c6721]/4 space-y-1.5">
                <div className="flex items-center gap-2 border-b border-parchment-border/40 pb-1">
                    <div className="p-1 rounded-md bg-gold-foil/10 border border-gold-foil/30 text-gold-foil">
                        {skillGroups[2].icon}
                    </div>
                    <div>
                        <h3 className="font-cinzel font-bold text-xs sm:text-sm text-ink-primary">
                            {skillGroups[2].category}
                        </h3>
                        <p className="font-serif italic text-[10px] sm:text-[11px] text-ink-faded leading-tight">
                            {skillGroups[2].description}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-0.5">
                    {skillGroups[2].skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#8c6721]/6 border border-gold-foil/30 font-cinzel text-[10.5px] font-semibold text-ink-primary"
                        >
                            <span className="text-gold-foil">{skill.icon}</span>
                            <span>{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Group 3: Cloud, DevOps & Developer Tools */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-gold-foil/30 bg-[#8c6721]/4 space-y-1.5">
                <div className="flex items-center gap-2 border-b border-parchment-border/40 pb-1">
                    <div className="p-1 rounded-md bg-gold-foil/10 border border-gold-foil/30 text-gold-foil">
                        {skillGroups[3].icon}
                    </div>
                    <div>
                        <h3 className="font-cinzel font-bold text-xs sm:text-sm text-ink-primary">
                            {skillGroups[3].category}
                        </h3>
                        <p className="font-serif italic text-[10px] sm:text-[11px] text-ink-faded leading-tight">
                            {skillGroups[3].description}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-0.5">
                    {skillGroups[3].skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#8c6721]/6 border border-gold-foil/30 font-cinzel text-[10.5px] font-semibold text-ink-primary"
                        >
                            <span className="text-gold-foil">{skill.icon}</span>
                            <span>{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Problem Solving Summary Card */}
            <div className="p-2.5 rounded-xl border border-gold-foil/30 bg-[#8c6721]/5 flex items-center gap-3">
                <div className="wax-seal w-8 h-8 rounded-full text-white font-cinzel font-black text-[11px] shrink-0">
                    700+
                </div>
                <div className="font-serif text-xs text-ink-secondary">
                    <strong className="text-ink-primary font-cinzel block text-xs">Problem Solving & Algorithms</strong>
                    700+ problems solved across Data Structures, Algorithms, Dynamic Programming, and Graph Theory.
                </div>
            </div>
        </div>
    );
};

const Skills = () => {
    return (
        <BookSpread
            id="skills"
            chapterNumber="Chapter II"
            chapterTitle="Technical Skills & Stack"
            leftContent={<SkillsLeft />}
            rightContent={<SkillsRight />}
            leftPageNumber="Page 5"
            rightPageNumber="Page 6"
        />
    );
};

export default Skills;
