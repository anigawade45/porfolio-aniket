import React, { useState } from 'react';
import { Modal, IconButton } from '@mui/material';
import {
    X,
    Github,
    Globe,
    Calendar,
    ArrowUpRight,
    ExternalLink,
    Code2,
    Check
} from 'lucide-react';
import { PROJECTS_DATA as projects } from '../lib/bookConstants';

export const ProjectsLeft = ({ selectedProject, onSelectProject, onOpenModal }) => {
    const activeProject = selectedProject || projects[0];

    return (
        <div className="h-full flex flex-col justify-between space-y-2 select-none">
            {/* Page Header */}
            <div>
                <span className="text-gold-foil font-cinzel font-bold text-[9px] sm:text-[10px] tracking-[2.5px] uppercase block mb-0.5">
                    Chapter III • Portfolio Works
                </span>
                <h2 className="font-cinzel text-xl sm:text-2xl font-black text-ink-primary leading-tight">
                    Featured <span className="gold-foil-text font-cinzel-dec">Projects.</span>
                </h2>
                <p className="font-serif italic text-[10.5px] sm:text-[11px] text-ink-secondary mt-0.5">
                    Select a project on the right page to view details and launch the live app.
                </p>
            </div>

            {/* Featured Showcase Card */}
            <div className="parchment-card p-2.5 rounded-xl border border-gold-foil/40 shadow-sm relative overflow-hidden flex flex-col justify-between flex-1 min-h-0 my-0.5 space-y-2">
                {/* Media Preview Container */}
                <div
                    className="relative aspect-[16/9] w-full max-h-[145px] sm:max-h-[160px] rounded-lg overflow-hidden cursor-pointer group border border-parchment-border shadow-inner bg-black/10 shrink-0"
                    onClick={() => onOpenModal && onOpenModal(activeProject)}
                    title="Click to expand detailed schematic"
                >
                    <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 sepia-[0.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute top-1.5 left-1.5">
                        <span className="font-cinzel text-[8px] tracking-wider font-bold uppercase bg-[#352518]/90 text-parchment-sheet px-2 py-0.5 rounded-full border border-gold-foil/40 shadow">
                            Project #{activeProject.id}
                        </span>
                    </div>

                    <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-white">
                        <span className="font-serif italic text-[10px] text-parchment-sheet/90">
                            {activeProject.subtitle}
                        </span>
                        <span className="font-cinzel text-[9px] font-bold flex items-center gap-0.5 bg-[#74241D]/90 text-white px-2 py-0.5 rounded-full border border-gold-foil/30 shadow group-hover:bg-[#8e2d24] transition-colors">
                            Details <ArrowUpRight size={11} />
                        </span>
                    </div>
                </div>

                {/* Project Title & Description */}
                <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1">
                        <h3 className="font-cinzel font-bold text-xs sm:text-sm text-ink-primary truncate">
                            {activeProject.title}
                        </h3>
                        <span className="font-serif italic text-[9.5px] text-ink-faded flex items-center gap-1 shrink-0">
                            <Calendar size={10} />
                            {activeProject.period}
                        </span>
                    </div>

                    <p className="font-serif text-[11px] text-ink-secondary leading-relaxed line-clamp-2">
                        {activeProject.description}
                    </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1">
                    {Array.isArray(activeProject?.tech) && activeProject.tech.slice(0, 5).map((t) => (
                        <span
                            key={t}
                            className="px-1.5 py-0.2 rounded-full bg-[#8c6721]/10 border border-gold-foil/30 font-cinzel text-[8px] font-bold text-ink-primary"
                        >
                            {t}
                        </span>
                    ))}
                    {Array.isArray(activeProject?.tech) && activeProject.tech.length > 5 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-parchment-sheet border border-parchment-border font-cinzel text-[8px] text-ink-faded">
                            +{activeProject.tech.length - 5}
                        </span>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-1.5 border-t border-parchment-border/60 shrink-0">
                    {activeProject?.live ? (
                        <a
                            href={activeProject.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="wax-seal flex-1 py-1.5 rounded-lg text-white font-cinzel text-[11px] font-bold tracking-wider flex items-center justify-center gap-1.5 shadow hover:scale-[1.02] transition-transform"
                        >
                            <Globe size={13} />
                            <span>Launch Live App</span>
                        </a>
                    ) : (
                        <span className="flex-1 py-1.5 rounded-lg text-ink-faded border border-parchment-border font-cinzel text-[11px] font-bold text-center opacity-50 cursor-not-allowed">
                            Demo Pending
                        </span>
                    )}

                    {activeProject?.github ? (
                        <a
                            href={activeProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg text-ink-primary hover:text-gold-foil border border-parchment-border hover:border-gold-foil bg-[#8c6721]/5 hover:bg-[#8c6721]/15 transition-all flex items-center justify-center shrink-0"
                            title="View source code on GitHub"
                        >
                            <Github size={15} />
                        </a>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export const ProjectsRight = ({ selectedProject, onSelectProject, onOpenModal }) => {
    const activeProject = selectedProject || projects[0];

    return (
        <div className="h-full flex flex-col justify-between space-y-1.5 select-none">
            {/* Directory Header */}
            <div>
                <div className="border-b border-parchment-border/60 pb-1 mb-1.5 flex items-center justify-between">
                    <span className="font-cinzel text-[11px] uppercase tracking-widest text-gold-foil font-bold">
                        Project Directory
                    </span>
                    <span className="font-serif text-[10.5px] text-ink-faded italic">4 Featured Applications</span>
                </div>

                {/* Project List */}
                <div className="space-y-1.5">
                    {projects.map((proj) => {
                        const isSelected = activeProject.id === proj.id;
                        return (
                            <div
                                key={proj.id}
                                onClick={() => onSelectProject && onSelectProject(proj)}
                                className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer group flex items-center gap-2.5 ${
                                    isSelected
                                        ? 'border-gold-foil bg-[#8c6721]/15 shadow-sm ring-1 ring-gold-foil/50'
                                        : 'border-parchment-border/60 bg-[#8c6721]/5 hover:border-gold-foil/50 hover:bg-[#8c6721]/10'
                                }`}
                            >
                                {/* Thumbnail */}
                                <div className="w-13 h-10 sm:w-14 sm:h-11 rounded-lg overflow-hidden shrink-0 border border-parchment-border relative bg-black/10">
                                    <img
                                        src={proj.image}
                                        alt={proj.title}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-0.5 left-0.5 bg-[#352518]/90 px-1 py-0.2 rounded text-[7px] font-cinzel text-parchment-sheet border border-gold-foil/40 font-bold">
                                        #{proj.id}
                                    </div>
                                </div>

                                {/* Project Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-1">
                                        <h4 className="font-cinzel font-bold text-[11.5px] sm:text-xs text-ink-primary truncate group-hover:text-gold-foil transition-colors">
                                            {proj.title}
                                        </h4>
                                        {isSelected && (
                                            <span className="wax-seal w-3.5 h-3.5 rounded-full text-[7px] text-white shrink-0 flex items-center justify-center shadow">
                                                <Check size={9} />
                                            </span>
                                        )}
                                    </div>
                                    <p className="font-serif italic text-[9.5px] sm:text-[10px] text-ink-faded truncate">
                                        {proj.subtitle}
                                    </p>
                                    <div className="flex items-center gap-1 mt-0.5 overflow-hidden">
                                        {Array.isArray(proj.tech) && proj.tech.slice(0, 3).map((t) => (
                                            <span key={t} className="text-[7.5px] font-cinzel px-1 py-0.2 bg-parchment-sheet rounded border border-parchment-border/60 text-ink-secondary">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Engineering Note */}
            <div className="p-1.5 sm:p-2 rounded-xl border border-parchment-border/60 font-serif text-[9.5px] sm:text-[10px] text-ink-secondary text-center bg-[#8c6721]/5 shrink-0">
                <span className="text-gold-foil font-cinzel font-bold">✦ Full-Stack Standards ✦</span> Automated testing, responsive design, and production cloud deployments.
            </div>
        </div>
    );
};

export const ProjectsSpread = () => {
    const [selectedProject, setSelectedProject] = useState(projects[0]);
    const [modalProject, setModalProject] = useState(null);

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 h-full">
                <div className="h-full">
                    <ProjectsLeft
                        selectedProject={selectedProject}
                        onSelectProject={setSelectedProject}
                        onOpenModal={setModalProject}
                    />
                </div>
                <div className="h-full">
                    <ProjectsRight
                        selectedProject={selectedProject}
                        onSelectProject={setSelectedProject}
                        onOpenModal={setModalProject}
                    />
                </div>
            </div>

            {/* Detail Modal */}
            <Modal
                open={!!modalProject}
                onClose={() => setModalProject(null)}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2,
                    backdropFilter: 'blur(10px)',
                    backgroundColor: 'rgba(10, 8, 6, 0.75)'
                }}
            >
                <div className="book-leather-shell max-w-3xl w-full p-4 sm:p-6 rounded-3xl relative animate-in fade-in zoom-in-95 outline-none max-h-[90vh] overflow-y-auto no-scrollbar">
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
                                Project Overview • {modalProject?.period}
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
                                    href={modalProject?.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="wax-seal px-8 py-3 rounded-full text-white font-cinzel text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"
                                >
                                    <Globe size={16} />
                                    <span>Launch Live Demo</span>
                                </a>
                            ) : null}

                            {modalProject?.github ? (
                                <a
                                    href={modalProject?.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 rounded-full text-ink-primary hover:text-gold-foil font-cinzel text-xs sm:text-sm font-bold tracking-wider border border-gold-foil/40 bg-[#8c6721]/5 hover:bg-[#8c6721]/15 transition-all flex items-center gap-2"
                                >
                                    <Github size={16} />
                                    <span>View GitHub Repository</span>
                                </a>
                            ) : null}
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-12 md:py-20 relative scroll-mt-20">
            <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8">
                <div className="book-leather-shell rounded-3xl p-3 sm:p-5 md:p-7 relative isolate">
                    <div className="leather-stitching" />
                    <div className="brass-corner-tl" />
                    <div className="brass-corner-tr" />
                    <div className="brass-corner-bl" />
                    <div className="brass-corner-br" />

                    <div className="relative rounded-2xl parchment-sheet p-6 sm:p-8 md:p-12 overflow-hidden shadow-2xl border border-parchment-border/60">
                        <ProjectsSpread />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;

