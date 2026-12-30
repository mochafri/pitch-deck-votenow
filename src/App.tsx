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
import { PortfolioStatsSlide } from './components/PortfolioSlides';
import { Navbar } from './components/Navbar';
import { PresenterBar } from './components/PresenterBar';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';
import {
  ClosingSlide,
  QualitySlide,
  WhyChooseSlide,
} from './components/ProofAndClosing';
import { SlideRail } from './components/SlideRail';
import {
  HardwareSlide,
  SolutionSlide,
  SupportSlide,
} from './components/SolutionsAndProcess';
import { VoteNowSlide } from './components/VoteNowSlide';
import { V2Slide } from './components/slide2/V2Slide';
import { V3Slide } from './components/slide3/V3Slide';
import {
  buildPdfFromSlideImages,
  captureSlideToJpeg,
  getSlideFontEmbedCSS,
} from './utils/exportSlide';
import { ExportPdfDialog } from './components/ExportPdfDialog';
import {
  DEFAULT_HARDWARE_SPECS,
  DEFAULT_PITCH_PROFILE,
  HardwareSpecOverride,
  PITCH_SECTIONS,
  PitchProfile,
  V2_SECTIONS,
  V3_SECTIONS,
} from './data/pitchData';

gsap.registerPlugin(ScrollTrigger);

const PROFILE_STORAGE_KEY = 'ptbit_pitch_profile_v2';
const SPECS_STORAGE_KEY = 'ptbit_hardware_specs_v2';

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
  const [part, setPart] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState<'down' | 'up'>('down');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [editorOpen, setEditorOpen] = useState<boolean>(false);
  const [exportDialogOpen, setExportDialogOpen] = useState<boolean>(false);
  const [exportingPdf, setExportingPdf] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number }>({
    current: 0,
    total: 0,
  });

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
  const exportingRef = useRef<boolean>(false);

  // Bagian (part) presentasi: 1 = deck utama, 2 = deck VoteNow, 3 = Best Practice
  const sections = part === 3 ? V3_SECTIONS : part === 2 ? V2_SECTIONS : PITCH_SECTIONS;
  const totalSlides = sections.length;
  const activeSection = sections[activeIndex]?.id ?? 'cover';

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (clamped === activeIndex) return;
      setDirection(clamped > activeIndex ? 'down' : 'up');
      setActiveIndex(clamped);
      if (slideScrollRef.current) {
        slideScrollRef.current.scrollTop = 0;
      }
    },
    [activeIndex, totalSlides]
  );

  const handleSelectPart = useCallback((nextPart: 1 | 2 | 3) => {
    setPart(nextPart);
    setActiveIndex(0);
    setDirection('down');
    if (slideScrollRef.current) {
      slideScrollRef.current.scrollTop = 0;
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const idx = sections.findIndex((s) => s.id === sectionId);
      if (viewMode === 'slide') {
        if (idx !== -1) goToSlide(idx);
      } else {
        if (idx !== -1) setActiveIndex(idx);
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [viewMode, goToSlide, sections]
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
        const targetId = sections[activeIndex]?.id;
        requestAnimationFrame(() => {
          if (targetId) {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
          ScrollTrigger.refresh();
        });
      }
    },
    [activeIndex, sections]
  );

  const handleExportPdf = useCallback(() => {
    setExportDialogOpen(true);
  }, []);

  const runPdfExport = useCallback(
    async (selectedKeys: string[]) => {
      const sectionsByPart: Record<number, readonly { id: string; number: string; title: string }[]> = {
        1: PITCH_SECTIONS,
        2: V2_SECTIONS,
        3: V3_SECTIONS,
      };

      const items = selectedKeys
        .map((key) => {
          const [partStr, id] = key.split(':');
          const part = Number(partStr) as 1 | 2 | 3;
          const sections = sectionsByPart[part];
          const idx = sections?.findIndex((s) => s.id === id) ?? -1;
          return { part, id, idx };
        })
        .filter((it) => it.idx >= 0)
        .sort((a, b) => (a.part !== b.part ? a.part - b.part : a.idx - b.idx));

      if (items.length === 0) return;

      const prevViewMode = viewMode;
      const prevActiveIndex = activeIndex;
      const prevPart = part;

      setExportDialogOpen(false);
      exportingRef.current = true;
      setExportingPdf(true);
      setExportProgress({ current: 0, total: items.length });
      setViewMode('slide');

      const pages: Array<{ dataUrl: string; width: number; height: number }> = [];

      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }

        let fontEmbedCSS: string | undefined;

        for (let k = 0; k < items.length; k += 1) {
          const { part: itemPart, id, idx } = items[k];
          setExportProgress({ current: k + 1, total: items.length });
          setDirection('down');
          // Switch part if needed so the correct deck renders.
          setPart(itemPart);
          setActiveIndex(idx);

          // Wait for React to render the slide and for layout/images to settle.
          await new Promise<void>((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
          });
          await new Promise<void>((resolve) => setTimeout(resolve, 300));

          const el = document.getElementById(id);
          if (!el) continue;

          if (!fontEmbedCSS) {
            fontEmbedCSS = await getSlideFontEmbedCSS(el);
          }
          // Retry font embedding if it came back empty, to avoid fallback font metrics.
          if (!fontEmbedCSS) {
            await new Promise<void>((resolve) => setTimeout(resolve, 200));
            fontEmbedCSS = await getSlideFontEmbedCSS(el);
          }

          const page = await captureSlideToJpeg(el, fontEmbedCSS);
          pages.push(page);
        }

        if (pages.length > 0) {
          await buildPdfFromSlideImages(pages, 'PT-BIT-Pitch-Deck.pdf');
        }
      } catch (error) {
        console.error('Gagal mengekspor PDF:', error);
        window.alert('Gagal mengekspor PDF. Silakan coba lagi.');
      } finally {
        exportingRef.current = false;
        setExportingPdf(false);
        setExportProgress({ current: 0, total: 0 });
        setViewMode(prevViewMode);
        setPart(prevPart);
        setActiveIndex(prevActiveIndex);
      }
    },
    [activeIndex, viewMode, part]
  );

  // GSAP Slide Mode entrance choreography + ambient starburst rotation
  useLayoutEffect(() => {
    if (viewMode !== 'slide') return;
    const node = activeSlideContentRef.current;
    if (!node) return;

    // Part 1 animates article/img cards. Parts 2 and 3 (v2/v3 decks) animate their
    // card, image and template boxes inside the deck section.
    const CARD_SELECTOR =
      'article, section img, .v2-deck .card-offset, .v2-deck .card-offset-sm, .v2-deck .template-slot, .v3-deck .card-offset, .v3-deck .card-offset-sm, .v3-deck .template-slot';
    const pickHeadings = () => Array.from(node.querySelectorAll<HTMLElement>('h1, h2'));
    const pickCards = () =>
      Array.from(node.querySelectorAll<HTMLElement>(CARD_SELECTOR)).filter((el) => {
        // Skip deck images inside a card that already animates on its own.
        if (el.tagName === 'IMG' && el.closest('.v2-deck, .v3-deck')) {
          const parentCard = el.closest<HTMLElement>('.card-offset, .card-offset-sm');
          if (parentCard && parentCard !== el) return false;
        }
        return true;
      });

    // Skip entrance choreography while exporting slides so captures are static/complete.
    if (exportingRef.current) {
      const staticEls = [...pickHeadings(), ...pickCards()];
      gsap.killTweensOf(node);
      gsap.killTweensOf(staticEls);
      gsap.set(node, { opacity: 1, y: 0, scale: 1, clearProps: 'all' });
      gsap.set(staticEls, { opacity: 1, y: 0, scale: 1, clearProps: 'all' });
      const starburst = node.querySelector('.gsap-starburst');
      if (starburst) {
        gsap.killTweensOf(starburst);
        gsap.set(starburst, { rotation: 0 });
      }
      return;
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Kill any existing animations on this node to prevent overlap
    gsap.killTweensOf(node);
    const headings = pickHeadings();
    gsap.killTweensOf(headings);
    const cards = pickCards();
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

      const headings = pickHeadings();
      if (headings.length > 0) {
        tl.from(
          headings,
          { opacity: 0, y: direction === 'down' ? 18 : -18, duration: 0.42 },
          '-=0.3'
        );
      }

      const cards = pickCards();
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
      const headings = pickHeadings();
      gsap.killTweensOf(headings);
      const cards = pickCards();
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
        ? Math.min(totalSlides - 1, activeIndex + 1)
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
        ? Math.min(totalSlides - 1, activeIndex + 1)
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
  }, [viewMode, activeIndex, editorOpen, goToSlide, totalSlides]);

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
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, activeIndex, editorOpen, goToSlide, totalSlides]);

  // Scroll mode progress + scroll-spy
  useEffect(() => {
    if (viewMode !== 'scroll') {
      setScrollProgress((activeIndex + 1) / totalSlides);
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

    const elements = sections.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible.length > 0) {
          const foundIdx = sections.findIndex((s) => s.id === visible[0].target.id);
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
  }, [viewMode, activeIndex, sections, totalSlides]);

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
    if (id.startsWith('v2-')) {
      return <V2Slide id={id} onNext={() => goToSlide(activeIndex + 1)} />;
    }
    if (id.startsWith('v3-')) {
      return <V3Slide id={id} onNext={() => goToSlide(activeIndex + 1)} />;
    }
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
      case 'tantangan':
        return <ChallengesSlide />;
      case 'solusi':
        return <SolutionSlide />;
      case 'votenow':
        return <VoteNowSlide />;
      case 'perangkat':
        return <HardwareSlide hardwareSpecs={hardwareSpecs} />;
      case 'dukungan':
        return <SupportSlide profile={profile} />;
      case 'kualitas':
        return <QualitySlide />;
      case 'keunggulan':
        return <WhyChooseSlide />;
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
      default:
        return null;
    }
  };

  const exportDialog = (
    <ExportPdfDialog
      open={exportDialogOpen && !exportingPdf}
      onClose={() => setExportDialogOpen(false)}
      onExport={(ids) => void runPdfExport(ids)}
    />
  );

  const exportOverlay = exportingPdf ? (
    <div
      className="no-print fixed inset-0 z-[95] flex flex-col items-center justify-center gap-3 bg-light-surface/95 backdrop-blur-sm"
      role="status"
      aria-live="polite"
    >
      <div className="w-10 h-10 rounded-full border-4 border-light-primary/20 border-t-light-secondary animate-spin" />
      <p className="font-headline text-sm font-bold text-light-primary">Mengekspor PDF…</p>
      <p className="font-label text-xs font-semibold text-light-on-surface-variant tabular-nums">
        Slide {exportProgress.current} dari {exportProgress.total}
      </p>
    </div>
  ) : null;

  if (viewMode === 'slide') {
    const currentSlide = sections[activeIndex] ?? sections[0];
    return (
      <div className="slide-mode-root h-[100dvh] flex flex-col overflow-hidden">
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

        <SlideRail sections={sections} activeIndex={activeIndex} onSelectSlide={goToSlide} />

        <PresenterBar
          viewMode={viewMode}
          activeIndex={activeIndex}
          sections={sections}
          part={part}
          onSelectPart={handleSelectPart}
          logoDataUrl={profile.logoDataUrl}
          onSelectIndex={goToSlide}
          onToggleViewMode={handleToggleViewMode}
          onExportPdf={handleExportPdf}
        />

        <ProfileEditorDrawer
          open={editorOpen}
          onClose={() => setEditorOpen(false)}
          profile={profile}
          hardwareSpecs={hardwareSpecs}
          onSave={handleSaveData}
        />

        {exportDialog}
        {exportOverlay}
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
        {sections.map((s) => (
          <div key={s.id}>{renderSlideById(s.id)}</div>
        ))}
      </main>

      <div className="no-print sticky bottom-0 z-30">
        <PresenterBar
          viewMode={viewMode}
          activeIndex={activeIndex}
          sections={sections}
          part={part}
          onSelectPart={handleSelectPart}
          logoDataUrl={profile.logoDataUrl}
          onSelectIndex={(idx) => handleNavigateSection(sections[idx].id)}
          onToggleViewMode={handleToggleViewMode}
          onExportPdf={handleExportPdf}
        />
      </div>

      <ProfileEditorDrawer
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        profile={profile}
        hardwareSpecs={hardwareSpecs}
        onSave={handleSaveData}
      />

      {exportDialog}
      {exportOverlay}
    </div>
  );
}
