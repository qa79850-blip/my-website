import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { formatSurahNumber, POPULAR_SURAH_NUMBERS, SurahMetadata } from '../data/surahs';
import { IslamicCornerOrnament } from './GeometricMotifs';

interface PopularSurahsProps {
  surahs: SurahMetadata[];
  onSelectSurah: (surahNumber: number) => void;
}

export const PopularSurahs: React.FC<PopularSurahsProps> = ({ surahs, onSelectSurah }) => {
  const popularList = POPULAR_SURAH_NUMBERS.map((num) =>
    surahs.find((s) => s.number === num),
  ).filter((s): s is SurahMetadata => Boolean(s));

  return (
    <section
      id="popular-surahs"
      className="bg-[#090909] py-20 sm:py-24 border-t border-[rgba(214,180,92,0.16)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
            BELOVED CHAPTERS
          </p>
          <h2
            className="mt-3 font-display font-medium text-[#F7F3E9] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', lineHeight: 1.15 }}
          >
            Explore Beloved Surahs
          </h2>
          <p className="mt-4 text-base text-[#A6A29A] leading-relaxed">
            Begin your reading with chapters frequently turned to for reflection and prayer.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularList.map((surah) => (
            <button
              key={surah.number}
              type="button"
              onClick={() => onSelectSurah(surah.number)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[rgba(214,180,92,0.22)] bg-[#111111] p-7 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(214,180,92,0.5)] hover:bg-[#151515] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
            >
              <IslamicCornerOrnament className="pointer-events-none absolute top-0 left-0 h-14 w-14 opacity-80 transition-opacity group-hover:opacity-100" />

              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#D6B45C] tabular-nums">
                    SURAH {formatSurahNumber(surah.number)}
                  </span>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[rgba(214,180,92,0.25)] bg-[#191919] text-[#D6B45C] transition-colors group-hover:border-[#D6B45C]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium text-[#F7F3E9] group-hover:text-[#E7CC83] transition-colors">
                    {surah.name}
                  </h3>
                  {surah.arabicName && (
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-2xl text-[#E7CC83]"
                    >
                      {surah.arabicName}
                    </span>
                  )}
                </div>

                {(surah.numberOfAyahs || surah.revelationType) && (
                  <p className="mt-2.5 flex items-center gap-2 text-xs text-[#A6A29A] tabular-nums">
                    {surah.numberOfAyahs && <span>{surah.numberOfAyahs} Verses</span>}
                    {surah.numberOfAyahs && surah.revelationType && (
                      <span aria-hidden="true" className="text-[#D6B45C]">·</span>
                    )}
                    {surah.revelationType && <span>{surah.revelationType}</span>}
                  </p>
                )}
              </div>

              <div className="mt-7 flex items-center gap-2 border-t border-[rgba(214,180,92,0.14)] pt-4 text-sm font-medium text-[#E7CC83]">
                <span>Read Surah</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
