import React from 'react';
import { NoorLogoMark } from './GeometricMotifs';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onStartReading: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onStartReading,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-[rgba(214,180,92,0.2)] pt-16 pb-10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <button
              type="button"
              onClick={() => onNavigateSection('home')}
              className="inline-flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C] rounded"
            >
              <NoorLogoMark className="w-7 h-7" />
              <span className="font-display text-lg font-semibold tracking-[0.18em] text-[#F7F3E9]">
                ALNOOR
              </span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A6A29A]">
              An elegant digital space to explore the Holy Quran.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B45C]">
              EXPLORE
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('home')}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('surahs')}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  All Surahs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('popular-surahs')}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  Popular Surahs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onStartReading}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  Quran Reading
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B45C]">
              RESOURCES
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('about')}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('faq')}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('daily-ayah')}
                  className="text-[#A6A29A] transition-colors hover:text-[#E7CC83]"
                >
                  Verse of the Day
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B45C]">
              CONNECT
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#A6A29A]">
              Verified Uthmani Quran text, translations, and audio recitations are retrieved via the
              public AlQuran Cloud API.
            </p>
            <p className="mt-3 text-xs text-[#A6A29A]/80">
              Bookmarks and reading preferences remain privately in your browser.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[rgba(214,180,92,0.18)] pt-7 text-xs text-[#A6A29A] sm:flex-row">
          <p>&copy; {currentYear} ALNOOR — The Quran Experience.</p>
          <p>Designed with care and respect.</p>
        </div>
      </div>
    </footer>
  );
};
