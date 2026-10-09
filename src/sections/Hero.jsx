import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TextType from '../components/TextType';
import { useBook } from '../lib/BookContext';
import { ArrowRight, Mail } from 'lucide-react';

import Profile1 from '../assets/Profile1.jpeg';
import Profile2 from '../assets/Profile2.jpeg';

export const HeroLeft = () => {
    const [currentImage, setCurrentImage] = useState(0);
    const images = [Profile1, Profile2];

    return (
        <div className="flex flex-col items-center justify-between h-full text-center py-1 sm:py-2">
            
            {/* 1. Portrait Centerpiece */}
            <div className="my-auto flex flex-col items-center">
                <div className="relative group max-w-[185px] sm:max-w-[210px] md:max-w-[225px] w-full mx-auto">
                    <div className="p-1 sm:p-1.5 rounded-xl border border-[#9B7B3C]/40 shadow-md relative overflow-hidden bg-[#9B7B3C]/5">
                        
                        {/* Thin Gold Corner Filigrees */}
                        <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t border-l border-[#9B7B3C] z-20 pointer-events-none" />
                        <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t border-r border-[#9B7B3C] z-20 pointer-events-none" />
                        <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b border-l border-[#9B7B3C] z-20 pointer-events-none" />
                        <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b border-r border-[#9B7B3C] z-20 pointer-events-none" />

                        {/* Image Plate with Gentle Vignette */}
                        <div 
                            className="relative aspect-[4/5] rounded-lg overflow-hidden cursor-pointer group border border-[#9B7B3C]/20"
                            onClick={() => setCurrentImage((prev) => (prev + 1) % images.length)}
                            title="Click to alternate portrait"
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentImage}
                                    src={images[currentImage]}
                                    alt="Aniket Gawade - Software Development Engineer"
                                    initial={{ opacity: 0, scale: 1.03 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-full h-full object-cover sepia-[0.08] contrast-[1.04] group-hover:scale-105 transition-transform duration-500"
                                />
                            </AnimatePresence>

                            {/* Soft Natural Vignette */}
                            <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/25 pointer-events-none" />
                            
                            {/* Hover Alternate Tag */}
                            <div className="absolute top-2 right-2 bg-[#30251B]/90 px-2 py-0.5 rounded text-[8.5px] font-cinzel text-[#F2E7CF] opacity-0 group-hover:opacity-100 transition-opacity">
                                Flip Photo
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Label (Cleanly Below Portrait, No Overlap) */}
                <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#9B7B3C]/35 bg-[#9B7B3C]/10 font-cinzel text-[9px] font-bold text-[#30251B] tracking-wider uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    <span>Open to Roles</span>
                </div>
            </div>

            {/* 2. Formal Manuscript Inscription */}
            <div className="pt-2 pb-1 max-w-[300px] space-y-1">
                <h2 className="font-cinzel text-lg sm:text-xl font-black text-[#30251B] tracking-wider">
                    ANIKET GAWADE
                </h2>
                <p className="font-serif italic text-xs sm:text-[13px] text-[#806846]">
                    Full-Stack Developer · CSE Student
                </p>
                <div className="text-[10px] text-[#9B7B3C] my-0.5">
                    ✦
                </div>
                <p className="font-serif text-[11px] sm:text-xs text-[#806846]">
                    D. Y. Patil College of Engineering & Tech
                </p>
            </div>

        </div>
    );
};

export const HeroRight = () => {
    const { goToSpread } = useBook();

    return (
        <div className="flex flex-col justify-between h-full py-1 sm:py-2 space-y-3">
            
            {/* 1. Header Overline & Title */}
            <div>
                <span className="font-cinzel text-[10px] sm:text-[11px] font-bold tracking-[3px] text-[#9B7B3C] uppercase block mb-1">
                    ✧ CHAPTER ZERO
                </span>
                
                <h1 className="font-cinzel text-2xl sm:text-3xl lg:text-[2.1rem] font-black text-[#30251B] leading-[1.15] tracking-tight">
                    Engineering with <br />
                    <span className="text-[#9B7B3C] font-cinzel-dec">Purpose.</span>
                </h1>

                {/* Subtitle / Typewriter */}
                <div className="mt-1 font-serif italic text-xs sm:text-sm text-[#806846] flex items-center gap-1.5 min-h-[1.4em]">
                    <span className="text-[#9B7B3C] not-italic">▸</span>
                    <TextType
                        text={[
                            'Full-Stack Developer · Problem Solver',
                            'MERN & Next.js Architect',
                            '700+ LeetCode Problem Solver',
                            'High-Performance System Engineer'
                        ]}
                        typingSpeed={55}
                        deletingSpeed={30}
                        loop
                        className="font-semibold text-[#30251B] not-italic"
                    />
                </div>
            </div>

            {/* 2. Body Paragraph (Editorial Serif) */}
            <div className="font-serif text-xs sm:text-[13.5px] text-[#30251B] leading-relaxed">
                <span className="illuminated-cap">C</span>
                <span>
                    omputer Science student graduating in 2027 (8.8 CGPA), building full-stack applications and exploring algorithms, software architecture, and efficient systems. Dedicated to crafting elegant digital products with clean engineering principles.
                </span>
            </div>

            {/* 3. Editorial Achievement Metric Cards */}
            <div className="grid grid-cols-3 gap-2 py-0.5">
                <div className="p-2 rounded-lg text-center border border-[#9B7B3C]/35 bg-[#ede0c8]/40">
                    <span className="block font-cinzel text-lg sm:text-xl font-black text-[#30251B]">
                        700+
                    </span>
                    <span className="font-cinzel text-[8.5px] sm:text-[9.5px] text-[#806846] uppercase tracking-wider font-bold block">
                        PROBLEMS
                    </span>
                </div>

                <div className="p-2 rounded-lg text-center border border-[#9B7B3C]/35 bg-[#ede0c8]/40">
                    <span className="block font-cinzel text-lg sm:text-xl font-black text-[#30251B]">
                        8.8
                    </span>
                    <span className="font-cinzel text-[8.5px] sm:text-[9.5px] text-[#806846] uppercase tracking-wider font-bold block">
                        CGPA
                    </span>
                </div>

                <div className="p-2 rounded-lg text-center border border-[#9B7B3C]/35 bg-[#ede0c8]/40">
                    <span className="block font-cinzel text-lg sm:text-xl font-black text-[#30251B]">
                        Top 15
                    </span>
                    <span className="font-cinzel text-[8.5px] sm:text-[9.5px] text-[#806846] uppercase tracking-wider font-bold block">
                        HACKATHON
                    </span>
                </div>
            </div>

            {/* 4. Action Buttons (Primary Oxblood + Secondary Parchment) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <button
                    onClick={() => goToSpread(3)}
                    className="wax-seal px-5 sm:px-6 py-2 rounded-full text-white font-cinzel text-xs font-bold tracking-wider flex items-center gap-1.5 shadow-md hover:scale-105 transition-all cursor-pointer bg-[#74241D] border border-[#5c1a14]"
                >
                    <span>EXPLORE PORTFOLIO</span>
                    <ArrowRight size={13} />
                </button>

                <button
                    onClick={() => goToSpread(4)}
                    className="px-4 sm:px-5 py-2 rounded-full text-[#30251B] hover:text-[#9B7B3C] font-cinzel text-xs font-bold tracking-wider border border-[#9B7B3C]/60 bg-transparent hover:bg-[#9B7B3C]/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                    <Mail size={13} className="text-[#9B7B3C]" />
                    <span>CONTACT ME</span>
                </button>
            </div>

        </div>
    );
};

export default HeroLeft;
