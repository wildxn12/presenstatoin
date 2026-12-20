/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { PRESENTATION_SECTIONS, type SectionMeta } from './data/presentationData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroductionSection } from './components/IntroductionSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { UserManagementSection } from './components/UserManagementSection';
import { ExamplesSection } from './components/ExamplesSection';
import { ApplicationSection } from './components/ApplicationSection';
import { ConclusionSection } from './components/ConclusionSection';
import { SlideControls } from './components/SlideControls';
import { PageTransition } from './components/PageTransition';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Curtain page-transition state
  const [transitionActive, setTransitionActive] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);
  const [transitionDir, setTransitionDir] = useState<'forward' | 'backward'>('forward');
  const [targetSection, setTargetSection] = useState<SectionMeta | null>(null);
  const [arrivedSectionId, setArrivedSectionId] = useState<string | null>(null);
  const [keyFlash, setKeyFlash] = useState<'prev' | 'next' | null>(null);

  const isTransitioningRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const flashKeyButton = useCallback((kind: 'prev' | 'next') => {
    setKeyFlash(kind);
    const id = window.setTimeout(() => setKeyFlash(null), 260);
    timersRef.current.push(id);
  }, []);

  const navigateToIndex = useCallback(
    (nextIdx: number, source: 'keyboard' | 'click' = 'click') => {
      const clampedIdx = Math.max(0, Math.min(PRESENTATION_SECTIONS.length - 1, nextIdx));
      const dest = PRESENTATION_SECTIONS[clampedIdx];
      if (!dest) return;

      const currentIdx = activeIndexRef.current;
      const direction: 'forward' | 'backward' =
        clampedIdx >= currentIdx ? 'forward' : 'backward';

      if (source === 'keyboard') {
        if (clampedIdx === currentIdx) {
          // Even at edges, provide subtle button feedback
          flashKeyButton(clampedIdx === 0 ? 'prev' : 'next');
          return;
        }
        flashKeyButton(direction === 'forward' ? 'next' : 'prev');
      }

      if (clampedIdx === currentIdx) {
        const el = document.getElementById(dest.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        const el = document.getElementById(dest.id);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
        setActiveIndex(clampedIdx);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      // Clear any previous transition timers safely
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];

      setTransitionDir(direction);
      setTargetSection(dest);
      setTransitionKey((k) => k + 1);
      setTransitionActive(true);

      // Jump cleanly behind the opaque curtain at peak coverage (~285ms)
      const jumpTimer = window.setTimeout(() => {
        const target = document.getElementById(dest.id);
        if (target) {
          const headerOffset = 64;
          const y = Math.max(0, target.offsetTop - headerOffset);
          window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        }
        setActiveIndex(clampedIdx);
        setArrivedSectionId(dest.id);
      }, 285);

      // Finish curtain animation cleanly
      const endTimer = window.setTimeout(() => {
        setTransitionActive(false);
        isTransitioningRef.current = false;
      }, 780);

      // Clear arrival class so it can replay on subsequent jumps
      const arrivalClearTimer = window.setTimeout(() => {
        setArrivedSectionId(null);
      }, 950);

      timersRef.current.push(jumpTimer, endTimer, arrivalClearTimer);
    },
    [flashKeyButton]
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const idx = PRESENTATION_SECTIONS.findIndex((s) => s.id === sectionId);
      if (idx >= 0) {
        navigateToIndex(idx, 'click');
      }
    },
    [navigateToIndex]
  );

  const handlePrevSlide = useCallback(
    (source: 'keyboard' | 'click' = 'click') => {
      navigateToIndex(activeIndexRef.current - 1, source);
    },
    [navigateToIndex]
  );

  const handleNextSlide = useCallback(
    (source: 'keyboard' | 'click' = 'click') => {
      navigateToIndex(activeIndexRef.current + 1, source);
    },
    [navigateToIndex]
  );

  const handleBackToTop = useCallback(() => {
    navigateToIndex(0, 'click');
  }, [navigateToIndex]);

  // Track overall scroll progress and Back to Top button visibility
  useEffect(() => {
    let rafId = 0;

    const updateScrollMetrics = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;

      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);

      if (isTransitioningRef.current) return;

      // Determine active section by viewport focal line
      const focalY = scrollTop + window.innerHeight * 0.35;
      let currentIdx = 0;

      for (let i = 0; i < PRESENTATION_SECTIONS.length; i += 1) {
        const el = document.getElementById(PRESENTATION_SECTIONS[i].id);
        if (el && el.offsetTop <= focalY) {
          currentIdx = i;
        }
      }

      if (docHeight > 0 && scrollTop >= docHeight - 60) {
        currentIdx = PRESENTATION_SECTIONS.length - 1;
      }

      setActiveIndex(currentIdx);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateScrollMetrics);
    };

    updateScrollMetrics();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Full keyboard slide navigation: ArrowRight/ArrowDown/PageDown & ArrowLeft/ArrowUp/PageUp
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      // Skip modifier combos (e.g., Alt+ArrowLeft browser back)
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown' ||
        event.key === 'PageDown'
      ) {
        event.preventDefault();
        handleNextSlide('keyboard');
      } else if (
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageUp'
      ) {
        event.preventDefault();
        handlePrevSlide('keyboard');
      } else if (event.key === 'Home') {
        event.preventDefault();
        navigateToIndex(0, 'keyboard');
      } else if (event.key === 'End') {
        event.preventDefault();
        navigateToIndex(PRESENTATION_SECTIONS.length - 1, 'keyboard');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNextSlide, handlePrevSlide, navigateToIndex]);

  const activeSection = PRESENTATION_SECTIONS[activeIndex] ?? PRESENTATION_SECTIONS[0];

  const getSectionAnimClass = (id: string) =>
    arrivedSectionId === id
      ? transitionDir === 'forward'
        ? 'section-arrive-forward'
        : 'section-arrive-backward'
      : '';

  return (
    <div className="min-h-screen bg-[#F7F2E4] text-[#1B2A3D]">
      <Navbar
        activeSectionId={activeSection.id}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
      />

      <PageTransition
        transitionKey={transitionKey}
        direction={transitionDir}
        targetSection={targetSection}
        active={transitionActive}
      />

      <main className="overflow-x-clip">
        <div className={getSectionAnimClass('hero')}>
          <HeroSection
            onExplore={() => scrollToSection('introduction')}
            onJumpToSection={scrollToSection}
          />
        </div>

        <div className={getSectionAnimClass('introduction')}>
          <IntroductionSection />
        </div>

        <div className={getSectionAnimClass('how-it-works')}>
          <HowItWorksSection />
        </div>

        <div className={getSectionAnimClass('user-management')}>
          <UserManagementSection />
        </div>

        <div className={getSectionAnimClass('examples')}>
          <ExamplesSection />
        </div>

        <div className={getSectionAnimClass('application')}>
          <ApplicationSection />
        </div>

        <div className={getSectionAnimClass('conclusion')}>
          <ConclusionSection
            onBackToTop={handleBackToTop}
            onJumpToSection={scrollToSection}
          />
        </div>
      </main>

      <SlideControls
        activeIndex={activeIndex}
        showBackToTop={showBackToTop}
        keyFlash={keyFlash}
        onPrev={() => handlePrevSlide('click')}
        onNext={() => handleNextSlide('click')}
        onJumpTo={scrollToSection}
        onBackToTop={handleBackToTop}
      />
    </div>
  );
}
