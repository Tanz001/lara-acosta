import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PRIMARY_CTA_LABEL, PRIMARY_CTA_URL } from './data/siteData';

import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { StageEdge } from './components/ui/StageEdge';
import { VideoModal } from './components/ui/VideoModal';
import { ExitIntentModal } from './components/ui/ExitIntentModal';

import { TopBarNav } from './components/sections/TopBarNav';
import { HeroSection } from './components/sections/HeroSection';
import { BoringNicheSection } from './components/sections/BoringNicheSection';
import { FreeTrainingSection } from './components/sections/FreeTrainingSection';
import { GuaranteeSection } from './components/sections/GuaranteeSection';
import { CompareSection } from './components/sections/CompareSection';
import { StoryTimelineSection } from './components/sections/StoryTimelineSection';
import { KnownSystemSection } from './components/sections/KnownSystemSection';
import { PipelineSimulatorSection } from './components/sections/PipelineSimulatorSection';
import { ResultsSection } from './components/sections/ResultsSection';
import { NumbersBandSection } from './components/sections/NumbersBandSection';
import { EcosystemSection } from './components/sections/EcosystemSection';
import { MediaNewsletterSection } from './components/sections/MediaNewsletterSection';
import { PressPodcastsSection } from './components/sections/PressPodcastsSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { FooterSection } from './components/sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('training');
  const [hideMobileCta, setHideMobileCta] = useState(false);
  const [videoModal, setVideoModal] = useState<{
    open: boolean;
    title: string;
    duration: string;
  }>({ open: false, title: 'Free Training Preview', duration: '12 min' });

  const finalCtaRef = useRef<HTMLElement>(null);

  // Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  // Scroll progress + active nav section tracking
  useEffect(() => {
    const sectionIds = ['training', 'story', 'system', 'results', 'ecosystem', 'media', 'contact'];

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide sticky mobile CTA bar when final CTA section is in view
  useEffect(() => {
    const target = finalCtaRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      (entries) => setHideMobileCta(entries[0].isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const openVideo = (title = 'Free Training Preview', duration = '12 min') => {
    setVideoModal({ open: true, title, duration });
  };

  return (
    <div className="relative min-h-screen bg-[#FBF8F3] text-[#111111]">
      {/* Subtle 3% paper grain overlay across site */}
      <div className="paper-grain fixed inset-0 z-[50]" aria-hidden="true" />

      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CustomCursor />

      <TopBarNav scrollProgress={scrollProgress} activeSection={activeSection} />

      <main>
        {/* 01. HERO (ivory + beige marquee) */}
        <HeroSection ready={preloaderDone} />

        {/* 02. BORING NICHE (white) */}
        <BoringNicheSection />

        {/* 03. FREE TRAINING (beige) */}
        <FreeTrainingSection onOpenVideo={() => openVideo('Free Training Preview', '12 min')} />

        {/* Stage edge beige -> dark */}
        <StageEdge topColor="#F3ECE1" bottomColor="#0B0B0C" variant="arch-up" />

        {/* 04. GUARANTEE (dark) */}
        <GuaranteeSection />

        {/* Stage edge dark -> ivory */}
        <StageEdge topColor="#0B0B0C" bottomColor="#FBF8F3" variant="arch-up" />

        {/* 05. POSTING MORE vs POSTING RIGHT (ivory) */}
        <CompareSection />

        {/* 06. MEET LARA STORY (white, pinned horizontal timeline) */}
        <StoryTimelineSection />

        {/* Stage edge white -> dark */}
        <StageEdge topColor="#FFFFFF" bottomColor="#0B0B0C" variant="arch-up" />

        {/* 07. THE KNOWN CLUB SYSTEM (dark, pinned storytelling) */}
        <KnownSystemSection />

        {/* Stage edge dark -> beige */}
        <StageEdge topColor="#0B0B0C" bottomColor="#F3ECE1" variant="arch-up" />

        {/* 08. POST-TO-PIPELINE SIMULATOR (beige) */}
        <PipelineSimulatorSection />

        {/* 09. RESULTS & SOCIAL PROOF (white) */}
        <ResultsSection onOpenVideo={() => openVideo('Client Story (Placeholder)', '03:45')} />

        {/* Stage edge white -> dark */}
        <StageEdge topColor="#FFFFFF" bottomColor="#0B0B0C" variant="arch-up" />

        {/* 10. NUMBERS BAND (dark) */}
        <NumbersBandSection />

        {/* Stage edge dark -> ivory */}
        <StageEdge topColor="#0B0B0C" bottomColor="#FBF8F3" variant="arch-up" />

        {/* 11. WORK WITH LARA ECOSYSTEM (ivory) */}
        <EcosystemSection />

        {/* 12. YOUTUBE + NEWSLETTER (beige) */}
        <MediaNewsletterSection onOpenVideo={openVideo} />

        {/* 13. PRESS & PODCASTS (white) */}
        <PressPodcastsSection />

        {/* 14. FAQ (ivory) */}
        <FaqSection />

        {/* 15. CONTACT US / SEND MESSAGE (beige) */}
        <ContactSection />

        {/* Stage edge beige -> dark */}
        <StageEdge topColor="#F3ECE1" bottomColor="#0B0B0C" variant="arch-up" />

        {/* 16. FINAL CTA (dark) */}
        <FinalCtaSection sectionRef={finalCtaRef} />

        {/* Stage edge dark -> ivory */}
        <StageEdge topColor="#0B0B0C" bottomColor="#FBF8F3" variant="arch-up" />
      </main>

      {/* 16. FOOTER (ivory) */}
      <FooterSection scrollProgress={scrollProgress} />

      {/* Sticky mobile bottom CTA bar (hides when final CTA is in view) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-[55] border-t border-[#E4D9C6] bg-[#FBF8F3]/92 px-4 py-2.5 backdrop-blur-md transition-transform duration-300 sm:hidden ${
          hideMobileCta ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <a
          href={PRIMARY_CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A2C] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(255,90,44,0.45)]"
        >
          <span>{PRIMARY_CTA_LABEL}</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </a>
      </div>

      {/* Modals */}
      <VideoModal
        open={videoModal.open}
        onClose={() => setVideoModal((v) => ({ ...v, open: false }))}
        title={videoModal.title}
        duration={videoModal.duration}
      />
      <ExitIntentModal />
    </div>
  );
}
