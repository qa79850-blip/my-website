import React from 'react';
import { ArrowRight, Bookmark } from 'lucide-react';
import { formatSurahNumber, SurahMetadata } from '../data/surahs';

interface SurahCardProps {
  surah: SurahMetadata;
  isBookmarked: boolean;
  onSelect: (surahNumber: number) => void;
}

export const SurahCard: React.FC<SurahCardProps> = ({ surah, isBookmarked, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(surah.number)}
      className="group flex w-full items-center justify-between gap-3 rounded-sm border-b border-[rgba(214,180,92,0.16)] bg-transparent px-3 py-3 text-left transition-colors duration-150 hover:border-[rgba(214,180,92,0.45)] hover:bg-[rgba(214,180,92,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <span className="w-8 shrink-0 font-sans text-xs font-semibold tracking-wider text-[#D6B45C] tabular-nums">
          {formatSurahNumber(surah.number)}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[15px] font-medium text-[#F7F3E9] transition-colors group-hover:text-[#E7CC83]">
              {surah.name}
            </span>
            {isBookmarked && (
              <Bookmark
                className="h-3 w-3 shrink-0 fill-[#D6B45C] text-[#D6B45C]"
                aria-label="Bookmarked"
              />
            )}
          </div>
          {surah.numberOfAyahs ? (
            <span className="block text-[11px] text-[#A6A29A] tabular-nums">
              {surah.numberOfAyahs} Verses
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {surah.arabicName && (
          <span
            dir="rtl"
            lang="ar"
            className="font-arabic text-base text-[#E7CC83]/85 group-hover:text-[#E7CC83]"
          >
            {surah.arabicName}
          </span>
        )}
        <ArrowRight
          className="h-3.5 w-3.5 text-[#D6B45C] opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
          aria-hidden="true"
        />
      </div>
    </button>
  );
};
