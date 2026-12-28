import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP configuration helper
const gsapConfig = {
  // Default timeline settings
  defaultEase: 'power3.out',
  defaultDuration: 0.5,
  defaultClearProps: 'transform,opacity',
  
  // Respect reduced motion preference
  respectReducedMotion: (fn: () => void) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      // Skip animations or apply minimal styles
      fn();
    } else {
      fn();
    }
  },
};
import { ChallengesSlide, CoverSlide } from './components/HeroAndOverview';
import { PortfolioCasesSlide, PortfolioStatsSlide } from './components/PortfolioSlides';
import { Navbar } from './components/Navbar';
import { PresenterBar } from './components/PresenterBar';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';
import {
  ClosingSlide,
  ExperienceSlide,
  LampiranSlide,
  PackagesSlide,
  QualitySlide,
  WhyChooseSlide,
} from './components/ProofAndClosing';
import { SlideRail } from './components/SlideRail';
import {
  HardwareSlide,
  ProcessSlide,
  SolutionSlide,
  SupportSlide,
} from './components/SolutionsAndProcess';
import { VoteNowSlide } from './components/VoteNowSlide';
import {
  DEFAULT_HARDWARE_SPECS,
  DEFAULT_PITCH_PROFILE,
  HardwareSpecOverride,
  PITCH_SECTIONS,
  PitchProfile,
} from './data/pitchData';

gsap.registerPlugin(ScrollTrigger);

const PROFILE_STORAGE_KEY = 'ptbit_pitch_profile_v1';
const SPECS_STORAGE_KEY = 'ptbit_hardware_specs_v1';
const TOTAL_SLIDES = PITCH_SECTIONS.length;

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<'slide' | 'scroll'>('slide');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<'down' | 'up'>('down');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [editorOpen, setEditorOpen] = useState<boolean>(false);

  // Shared interactive states across both Slide & Scroll views
  const [selectedPackageId, setSelectedPackageId] = useState<string>('paket-3');
  const [inquiryOpen, setInquiryOpen] = useState<boolean>(false);

  const [profile, setProfile] = useState<PitchProfile>(() =>
    loadStored(PROFILE_STORAGE_KEY, DEFAULT_PITCH_PROFILE)
  );
  const [hardwareSpecs, setHardwareSpecs] = useState<HardwareSpecOverride>(() =>
    loadStored(SPECS_STORAGE_KEY, DEFAULT_HARDWARE_SPECS)
  );

  const slideScrollRef = useRef<HTMLDivElement | null>(null);
  const activeSlideContentRef = useRef<HTMLDivElement | null>(null);
  const scrollMainRef = useRef<HTMLElement | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const activeSection = PITCH_SECTIONS[activeIndex]?.id ?? 'cover';

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, nextIndex));
      if (clamped === activeIndex) return;
      setDirection(clamped > activeIndex ? 'down' : 'up');
      setActiveIndex(clamped);
      if (slideScrollRef.current) {
        slideScrollRef.current.scrollTop = 0;
      }
    },
    [activeIndex]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const idx = PITCH_SECTIONS.findIndex((s) => s.id === sectionId);
      if (viewMode === 'slide') {
        if (idx !== -1) goToSlide(idx);
      } else {
        if (idx !== -1) setActiveIndex(idx);
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [viewMode, goToSlide]
  );

  const handleSelectPackage = useCallback(
    (pkgId: string, openForm = false) => {
      setSelectedPackageId(pkgId);
      if (openForm) {
        setInquiryOpen(true);
        handleNavigateSection('kontak');
      }
    },
    [handleNavigateSection]
  );

  const handleToggleViewMode = useCallback(
    (nextMode: 'slide' | 'scroll') => {
      setViewMode(nextMode);
      if (nextMode === 'scroll') {
        const targetId = PITCH_SECTIONS[activeIndex]?.id;
        requestAnimationFrame(() => {
          if (targetId) {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
          ScrollTrigger.refresh();
        });
      }
    },
    [activeIndex]
  );

  // GSAP Slide Mode entrance choreography + ambient starburst rotation
  useLayoutEffect(() => {
    if (viewMode !== 'slide') return;
    const node = activeSlideContentRef.current;
    if (!node) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Kill any existing animations on this node to prevent overlap
    gsap.killTweensOf(node);
    const headings = node.querySelectorAll('h1, h2');
    gsap.killTweensOf(headings);
    const cards = node.querySelectorAll('article, section img');
    gsap.killTweensOf(cards);
    const starburst = node.querySelector('.gsap-starburst');
    if (starburst) {
      gsap.killTweensOf(starburst);
    }

    if (prefersReducedMotion) {
      // Apply minimal styles for reduced motion
      gsap.set(node, { opacity: 1, y: 0, scale: 1, clearProps: 'all' });
      gsap.set(headings, { opacity: 1, y: 0, clearProps: 'all' });
      gsap.set(cards, { opacity: 1, y: 0, scale: 1, clearProps: 'all' });
      if (starburst) {
        gsap.set(starburst, { rotation: 0 });
      }
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const yOffset = direction === 'down' ? 38 : -38;
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
      });

      // Use fromTo for more explicit control
      tl.fromTo(
        node,
        { opacity: 0, y: yOffset, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5 }
      );

      const headings = node.querySelectorAll('h1, h2');
      if (headings.length > 0) {
        tl.from(
          headings,
          { opacity: 0, y: direction === 'down' ? 18 : -18, duration: 0.42 },
          '-=0.3'
        );
      }

      const cards = node.querySelectorAll('article, section img');
      if (cards.length > 0) {
        tl.from(
          cards,
          {
            opacity: 0,
            y: direction === 'down' ? 20 : -14,
            scale: 0.97,
            duration: 0.42,
            stagger: { amount: 0.18, from: 'start' },
          },
          '-=0.25'
        );
      }

      const starburst = node.querySelector('.gsap-starburst');
      if (starburst) {
        gsap.to(starburst, {
          rotation: 360,
          duration: 28,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
          overwrite: 'auto',
        });
      }
    });

    return () => {
      mm.revert();
      // Clean up all animations on exit
      gsap.killTweensOf(node);
      const headings = node.querySelectorAll('h1, h2');
      gsap.killTweensOf(headings);
      const cards = node.querySelectorAll('article, section img');
      gsap.killTweensOf(cards);
      const starburst = node.querySelector('.gsap-starburst');
      if (starburst) {
        gsap.killTweensOf(starburst);
      }
    };
  }, [viewMode, activeIndex, direction]);

  // Global cleanup on unmount
  useEffect(() => {
    return () => {
      // Kill all GSAP animations and ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.killTweensOf('*');
    };
  }, []);

  // GSAP ScrollTrigger reveals in Scroll mode
  useLayoutEffect(() => {
    if (viewMode !== 'scroll') return;
    const root = scrollMainRef.current;
    if (!root) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Kill any existing animations
    const sections = root.querySelectorAll('section');
    gsap.killTweensOf(sections);
    sections.forEach((section) => {
      const starburst = section.querySelector('.gsap-starburst');
      if (starburst) {
        gsap.killTweensOf(starburst);
      }
    });

    if (prefersReducedMotion) {
      // Apply minimal styles for reduced motion
      gsap.set(sections, { opacity: 1, y: 0, clearProps: 'all' });
      sections.forEach((section) => {
        const starburst = section.querySelector('.gsap-starburst');
        if (starburst) {
          gsap.set(starburst, { rotation: 0 });
        }
      });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sections = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('section'));
      sections.forEach((section, idx) => {
        if (idx === 0) {
          gsap.fromTo(
            section,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
          const starburst = section.querySelector('.gsap-starburst');
          if (starburst) {
            gsap.to(starburst, {
              rotation: 360,
              duration: 28,
              repeat: -1,
              ease: 'none',
              transformOrigin: '50% 50%',
              overwrite: 'auto',
            });
          }
          return;
        }

        gsap.from(section, {
          opacity: 0,
          y: 34,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      const sections = root.querySelectorAll('section');
      gsap.killTweensOf(sections);
      sections.forEach((section) => {
        const starburst = section.querySelector('.gsap-starburst');
        if (starburst) {
          gsap.killTweensOf(starburst);
        }
      });
    };
  }, [viewMode]);

  // Wheel-to-switch-slide handler (Slide mode)
  useEffect(() => {
    if (viewMode !== 'slide') return;
    const container = slideScrollRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (editorOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (Math.abs(e.deltaY) < 18) return;

      const now = Date.now();
      if (now < wheelLockRef.current) {
        e.preventDefault();
        return;
      }

      const scrollingDown = e.deltaY > 0;
      const canScrollDown =
        container.scrollHeight - container.clientHeight - container.scrollTop > 8;
      const canScrollUp = container.scrollTop > 8;

      if (scrollingDown && canScrollDown) return;
      if (!scrollingDown && canScrollUp) return;

      e.preventDefault();
      const targetIdx = scrollingDown
        ? Math.min(TOTAL_SLIDES - 1, activeIndex + 1)
        : Math.max(0, activeIndex - 1);

      if (targetIdx !== activeIndex) {
        wheelLockRef.current = now + 560;
        goToSlide(targetIdx);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (editorOpen || touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(deltaY) < 52) return;
      const now = Date.now();
      if (now < wheelLockRef.current) return;

      const swipingDown = deltaY > 0;
      const canScrollDown =
        container.scrollHeight - container.clientHeight - container.scrollTop > 8;
      const canScrollUp = container.scrollTop > 8;

      if (swipingDown && canScrollDown) return;
      if (!swipingDown && canScrollUp) return;

      const targetIdx = swipingDown
        ? Math.min(TOTAL_SLIDES - 1, activeIndex + 1)
        : Math.max(0, activeIndex - 1);

      if (targetIdx !== activeIndex) {
        wheelLockRef.current = now + 480;
        goToSlide(targetIdx);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [viewMode, activeIndex, editorOpen, goToSlide]);

  // Keyboard navigation (Slide mode)
  useEffect(() => {
    if (viewMode !== 'slide') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (editorOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'BUTTON' ||
          target.tagName === 'A')
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goToSlide(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(activeIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, activeIndex, editorOpen, goToSlide]);

  // Scroll mode progress + scroll-spy
  useEffect(() => {
    if (viewMode !== 'scroll') {
      setScrollProgress((activeIndex + 1) / TOTAL_SLIDES);
      return;
    }

    // Refresh ScrollTrigger on resize (throttled)
    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const elements = PITCH_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible.length > 0) {
          const foundIdx = PITCH_SECTIONS.findIndex((s) => s.id === visible[0].target.id);
          if (foundIdx !== -1) setActiveIndex(foundIdx);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [viewMode, activeIndex]);

  const handleSaveData = useCallback((nextProfile: PitchProfile, nextSpecs: HardwareSpecOverride) => {
    setProfile(nextProfile);
    setHardwareSpecs(nextSpecs);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
      localStorage.setItem(SPECS_STORAGE_KEY, JSON.stringify(nextSpecs));
    } catch {
      // ignore storage quota failures
    }
  }, []);

  const renderSlideById = (id: string) => {
    switch (id) {
      case 'cover':
        return (
          <CoverSlide
            profile={profile}
            onNavigateSection={handleNavigateSection}
            onOpenPresenter={() => goToSlide(1)}
          />
        );
      case 'overview':
        return <PortfolioStatsSlide />;
      case 'kapabilitas':
        return <PortfolioCasesSlide />;
      case 'tantangan':
        return <ChallengesSlide />;
      case 'solusi':
        return <SolutionSlide />;
      case 'votenow':
        return <VoteNowSlide />;
      case 'perangkat':
        return <HardwareSlide hardwareSpecs={hardwareSpecs} />;
      case 'proses':
        return <ProcessSlide />;
      case 'dukungan':
        return <SupportSlide profile={profile} />;
      case 'pengalaman':
        return <ExperienceSlide profile={profile} />;
      case 'kualitas':
        return <QualitySlide />;
      case 'keunggulan':
        return <WhyChooseSlide />;
      case 'penawaran':
        return (
          <PackagesSlide
            selectedPackageId={selectedPackageId}
            onSelectPackage={handleSelectPackage}
          />
        );
      case 'kontak':
        return (
          <ClosingSlide
            profile={profile}
            selectedPackageId={selectedPackageId}
            onSelectPackage={setSelectedPackageId}
            inquiryOpen={inquiryOpen}
            onToggleInquiry={setInquiryOpen}
          />
        );
      case 'lampiran':
        return (
          <LampiranSlide
            profile={profile}
            viewMode={viewMode}
            onToggleViewMode={handleToggleViewMode}
            onNavigateSection={handleNavigateSection}
            onOpenEditor={() => setEditorOpen(true)}
          />
        );
      default:
        return null;
    }
  };

  if (viewMode === 'slide') {
    const currentSlide = PITCH_SECTIONS[activeIndex] ?? PITCH_SECTIONS[0];
    return (
      <div className="h-[100dvh] flex flex-col overflow-hidden">
        <div
          className="no-print h-[4px] w-full bg-light-surface-container-high/80 overflow-hidden shrink-0"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-light-secondary via-accent-cobalt to-accent-amber transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>

        <main
          ref={slideScrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden slide-scroll-area slide-mode-stage flex flex-col"
        >
          <div className="flex-1 w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 xl:pr-20 py-4 sm:py-6 flex items-center justify-center">
            <div
              key={currentSlide.id}
              ref={activeSlideContentRef}
              className={`w-full ${direction === 'down' ? 'slide-enter-down' : 'slide-enter-up'}`}
            >
              {renderSlideById(currentSlide.id)}
            </div>
          </div>
        </main>

        <SlideRail activeIndex={activeIndex} onSelectSlide={goToSlide} />

        <PresenterBar
          viewMode={viewMode}
          activeIndex={activeIndex}
          logoDataUrl={profile.logoDataUrl}
          onSelectIndex={goToSlide}
          onToggleViewMode={handleToggleViewMode}
        />

        <ProfileEditorDrawer
          open={editorOpen}
          onClose={() => setEditorOpen(false)}
          profile={profile}
          hardwareSpecs={hardwareSpecs}
          onSave={handleSaveData}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        logoDataUrl={profile.logoDataUrl}
        onNavigateSection={handleNavigateSection}
      />

      <main
        ref={scrollMainRef}
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col gap-12 sm:gap-14 pb-20"
      >
        {PITCH_SECTIONS.map((s) => (
          <div key={s.id}>{renderSlideById(s.id)}</div>
        ))}
      </main>

      <div className="no-print sticky bottom-0 z-30">
        <PresenterBar
          viewMode={viewMode}
          activeIndex={activeIndex}
          logoDataUrl={profile.logoDataUrl}
          onSelectIndex={(idx) => handleNavigateSection(PITCH_SECTIONS[idx].id)}
          onToggleViewMode={handleToggleViewMode}
        />
      </div>

      <ProfileEditorDrawer
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        profile={profile}
        hardwareSpecs={hardwareSpecs}
        onSave={handleSaveData}
      />
    </div>
  );
}
