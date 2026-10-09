import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { TOTAL_SPREADS, SPREAD_NAMES } from './bookConstants';

const BookContext = createContext(null);

export const BookProvider = ({ children }) => {
    // Initial reduced motion computed synchronously
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    // Initial state: Closed book on root URL (e.g. http://localhost:5173 or /#)
    // Only auto-open if explicitly deep-linked to an interior chapter (e.g. #about, #skills, #projects, #contact)
    const [isCoverOpen, setIsCoverOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        const hash = window.location.hash.replace('#', '').trim().toLowerCase();
        // Interior sections that should skip closed cover
        const isInteriorSection = Boolean(
            hash && 
            hash !== 'intro' && 
            hash !== 'prologue' && 
            hash !== 'hero' && 
            SPREAD_NAMES.some(s => s.id === hash && s.index > 0)
        );
        return isInteriorSection;
    });

    // Initial spread computed synchronously from URL hash
    const [currentSpread, setCurrentSpread] = useState(() => {
        if (typeof window === 'undefined') return 0;
        const hash = window.location.hash.replace('#', '');
        const matched = SPREAD_NAMES.find(s => s.id === hash);
        return matched ? matched.index : 0;
    });

    const [isFlipping, setIsFlipping] = useState(false);
    const [flipDirection, setFlipDirection] = useState(null); // 'forward' | 'backward' | null
    const [flippingFromSpread, setFlippingFromSpread] = useState(0);
    const [targetSpread, setTargetSpread] = useState(0);
    const [isTocOpen, setIsTocOpen] = useState(false);
    
    const flipTimeoutRef = useRef(null);

    // Subscribe to system reduced-motion changes
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const listener = (e) => setPrefersReducedMotion(e.matches);
        mediaQuery.addEventListener('change', listener);
        return () => mediaQuery.removeEventListener('change', listener);
    }, []);

    // Subscribe to browser back/forward buttons (hashchange)
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '');
            const matched = SPREAD_NAMES.find(s => s.id === hash);
            if (matched) {
                setCurrentSpread(matched.index);
                setIsCoverOpen(true);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    // Clean up timer on unmount
    useEffect(() => {
        return () => {
            if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
        };
    }, []);

    const openCover = useCallback(() => {
        setIsCoverOpen(true);
    }, []);

    const closeCover = useCallback(() => {
        setIsCoverOpen(false);
        setIsTocOpen(false);
        try {
            sessionStorage.removeItem('book_opened');
            const cleanUrl = window.location.pathname + window.location.search;
            window.history.replaceState(null, '', cleanUrl);
        } catch {}
    }, []);

    const toggleToc = useCallback(() => {
        setIsTocOpen(prev => !prev);
    }, []);

    const closeToc = useCallback(() => {
        setIsTocOpen(false);
    }, []);

    const completeFlip = useCallback((newIndex) => {
        setCurrentSpread(newIndex);
        setIsFlipping(false);
        setFlipDirection(null);
        window.history.replaceState(null, '', `#${SPREAD_NAMES[newIndex].id}`);
    }, []);

    const goToSpread = useCallback((targetIndex) => {
        if (!isCoverOpen) {
            openCover();
        }
        setIsTocOpen(false);

        if (isFlipping || targetIndex === currentSpread) return;
        if (targetIndex < 0 || targetIndex >= TOTAL_SPREADS) return;

        const direction = targetIndex > currentSpread ? 'forward' : 'backward';
        
        if (prefersReducedMotion) {
            completeFlip(targetIndex);
            return;
        }

        setIsFlipping(true);
        setFlipDirection(direction);
        setFlippingFromSpread(currentSpread);
        setTargetSpread(targetIndex);

        const duration = 750; // 750ms realistic turn duration
        flipTimeoutRef.current = setTimeout(() => {
            completeFlip(targetIndex);
        }, duration);
    }, [isCoverOpen, isFlipping, currentSpread, prefersReducedMotion, openCover, completeFlip]);

    const nextSpread = useCallback(() => {
        if (!isCoverOpen) {
            openCover();
            return;
        }
        if (currentSpread < TOTAL_SPREADS - 1 && !isFlipping) {
            goToSpread(currentSpread + 1);
        }
    }, [isCoverOpen, currentSpread, isFlipping, openCover, goToSpread]);

    const prevSpread = useCallback(() => {
        if (currentSpread > 0 && !isFlipping) {
            goToSpread(currentSpread - 1);
        }
    }, [currentSpread, isFlipping, goToSpread]);



    const syncSpread = useCallback((newIndex) => {
        setCurrentSpread(newIndex);
    }, []);

    return (
        <BookContext.Provider
            value={{
                isCoverOpen,
                openCover,
                closeCover,
                isTocOpen,
                toggleToc,
                closeToc,
                currentSpread,
                totalSpreads: TOTAL_SPREADS,
                spreads: SPREAD_NAMES,
                currentSpreadMeta: SPREAD_NAMES[currentSpread],
                isFlipping,
                flipDirection,
                flippingFromSpread,
                targetSpread,
                prefersReducedMotion,
                goToSpread,
                syncSpread,
                nextSpread,
                prevSpread
            }}
        >
            {children}
        </BookContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useBook = () => {
    const context = useContext(BookContext);
    if (!context) {
        throw new Error('useBook must be used within a BookProvider');
    }
    return context;
};
