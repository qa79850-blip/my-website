import React, { useState } from 'react';
import { ArrowDown, BookOpen } from 'lucide-react';
import { IslamicLatticeBackdrop } from './GeometricMotifs';

interface HeroSectionProps {
  onExploreSurahs: () => void;
  onStartReading: () => void;
  onScrollDown: () => void;
  lastReadSurah?: { number: number; name: string } | null;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_quran_rehal_1796438705776.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSurahs,
  onStartReading,
  onScrollDown,
  lastReadSurah,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[660px] lg:min-h-[780px] w-full items-center justify-center overflow-hidden bg-[#090909] pt-20 pb-14"
    >
      {!imageFailed ? (
        <img
          src={HERO_IMAGE_PATH}
          alt="An open Holy Quran resting on a traditional carved wooden rehal illuminated by warm golden lantern light"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="animate-hero-zoom pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,180,92,0.16),#090909_70%)]"
        />
      )}

      <IslamicLatticeBackdrop />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090909]/85 via-[#090909]/65 to-[#090909]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#090909_92%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center px-4 sm:px-6 lg:px-8 text-center">
        <p
          className="animate-fade-up text-xs font-medium uppercase tracking-[0.26em] text-[#D6B45C]"
          style={{ animationDelay: '40ms' }}
        >
          THE HOLY QURAN
        </p>

        <h1
          className="animate-fade-up mt-5 max-w-4xl font-display font-medium leading-[1.08] tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2.4rem, 5.2vw, 4.75rem)',
            animationDelay: '120ms',
          }}
        >
          <span className="block text-[#F7F3E9]">Discover the Beauty</span>
          <span className="block gold-gradient-text mt-1">of the Holy Quran</span>
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F7F3E9]/85"
          style={{ animationDelay: '220ms' }}
        >
          Explore all 114 Surahs, read beautiful Quranic verses, and experience the timeless
          guidance of the Holy Quran.
        </p>

        <div
          className="animate-fade-up mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          style={{ animationDelay: '320ms' }}
        >
          <button
            type="button"
            onClick={onExploreSurahs}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-md gold-gradient-bg px-7 py-3 text-sm sm:text-base font-semibold text-[#090909] whitespace-nowrap transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CC83] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
          >
            Explore All 114 Surahs
          </button>

          <button
            type="button"
            onClick={onStartReading}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-[rgba(214,180,92,0.45)] bg-[#090909]/65 px-7 py-3 text-sm sm:text-base font-medium text-[#F7F3E9] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#D6B45C] hover:bg-[rgba(214,180,92,0.1)] hover:text-[#E7CC83] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
          >
            <BookOpen className="h-4 w-4 text-[#D6B45C]" aria-hidden="true" />
            <span>
              {lastReadSurah
                ? `Continue: ${lastReadSurah.name}`
                : 'Start Reading'}
            </span>
          </button>
        </div>

        <p
          className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-wide text-[#A6A29A]"
          style={{ animationDelay: '400ms' }}
        >
          <span>114 Surahs</span>
          <span aria-hidden="true" className="text-[#D6B45C]">·</span>
          <span>30 Juz</span>
          <span aria-hidden="true" className="text-[#D6B45C]">·</span>
          <span>One Divine Message</span>
        </p>

        <button
          type="button"
          onClick={onScrollDown}
          aria-label="Scroll down to Quran introduction"
          className="mt-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(214,180,92,0.28)] text-[#D6B45C] transition-colors hover:border-[#D6B45C] hover:bg-[rgba(214,180,92,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
