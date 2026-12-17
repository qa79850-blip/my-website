import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FinalCTAProps {
  onExploreSurahs: () => void;
  onReturnHome: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  onExploreSurahs,
  onReturnHome,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#090909] py-24 sm:py-28 border-t border-[rgba(214,180,92,0.18)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,180,92,0.11),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
          TIMELESS GUIDANCE
        </p>
        <h2
          className="mt-4 font-display font-medium text-[#F7F3E9] text-balance"
          style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)', lineHeight: 1.12 }}
        >
          Begin Your Journey with the Quran
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#A6A29A]">
          Explore the Surahs, discover meaningful passages, and make time for reading and reflection.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            type="button"
            onClick={onExploreSurahs}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-md gold-gradient-bg px-8 py-3 text-sm sm:text-base font-semibold text-[#090909] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CC83]"
          >
            Explore All Surahs
          </button>

          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#E7CC83] hover:text-[#F7F3E9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C] rounded px-3"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Return to Home</span>
          </button>
        </div>
      </div>
    </section>
  );
};
