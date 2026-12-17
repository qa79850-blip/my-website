import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DIRECTORY_COLUMN_RANGES, SurahMetadata } from '../data/surahs';
import { SurahCard } from './SurahCard';

type DirectoryFilter = 'traditional' | 'alphabetical' | 'bookmarked';

interface SurahDirectoryProps {
  surahs: SurahMetadata[];
  bookmarkedSurahs: number[];
  onSelectSurah: (surahNumber: number) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

export const SurahDirectory: React.FC<SurahDirectoryProps> = ({
  surahs,
  bookmarkedSurahs,
  onSelectSurah,
  searchInputRef,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<DirectoryFilter>('traditional');

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredSurahs = useMemo(() => {
    let list = [...surahs];

    if (filterMode === 'bookmarked') {
      list = list.filter((s) => bookmarkedSurahs.includes(s.number));
    }

    if (trimmedQuery) {
      const normalizedQuery = trimmedQuery.replace(/[-'\s]/g, '');
      list = list.filter((s) => {
        const normalizedName = s.name.toLowerCase().replace(/[-'\s]/g, '');
        const numStr = String(s.number);
        const paddedStr = numStr.padStart(3, '0');
        return (
          s.name.toLowerCase().includes(trimmedQuery) ||
          normalizedName.includes(normalizedQuery) ||
          numStr === trimmedQuery ||
          paddedStr.includes(trimmedQuery) ||
          (s.arabicName ? s.arabicName.includes(searchQuery.trim()) : false)
        );
      });
    }

    if (filterMode === 'alphabetical') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => a.number - b.number);
    }

    return list;
  }, [surahs, filterMode, trimmedQuery, searchQuery, bookmarkedSurahs]);

  const showFourChronologicalColumns =
    filterMode === 'traditional' && trimmedQuery.length === 0;

  return (
    <section
      id="surahs"
      className="bg-[#090909] py-20 sm:py-24 lg:py-28 border-t border-[rgba(214,180,92,0.16)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
            COMPLETE DIRECTORY
          </p>
          <h2
            className="mt-3 font-display font-medium text-[#F7F3E9] text-balance"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}
          >
            <span className="text-[#E7CC83]">114 Surahs</span> of the Holy Quran
          </h2>
          <p className="mt-4 text-base text-[#A6A29A] leading-relaxed">
            Explore the complete collection of Surahs in their traditional Quranic order.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-[rgba(214,180,92,0.2)] pb-6">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B45C]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="surah-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search a Surah..."
              aria-label="Search a Surah by name or number"
              className="min-h-[44px] w-full rounded-md border border-[rgba(214,180,92,0.28)] bg-[#111111] pl-10 pr-10 py-2.5 text-sm text-[#F7F3E9] placeholder:text-[#A6A29A]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded text-[#A6A29A] hover:text-[#E7CC83] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Surah directory order and filter"
            className="flex flex-wrap items-center gap-1.5 rounded-md border border-[rgba(214,180,92,0.2)] bg-[#111111] p-1"
          >
            <button
              type="button"
              onClick={() => setFilterMode('traditional')}
              className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                filterMode === 'traditional'
                  ? 'gold-gradient-bg text-[#090909] font-semibold'
                  : 'text-[#A6A29A] hover:text-[#F7F3E9]'
              }`}
            >
              Traditional Order
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('alphabetical')}
              className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                filterMode === 'alphabetical'
                  ? 'gold-gradient-bg text-[#090909] font-semibold'
                  : 'text-[#A6A29A] hover:text-[#F7F3E9]'
              }`}
            >
              Alphabetical (A–Z)
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('bookmarked')}
              className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors tabular-nums ${
                filterMode === 'bookmarked'
                  ? 'gold-gradient-bg text-[#090909] font-semibold'
                  : 'text-[#A6A29A] hover:text-[#F7F3E9]'
              }`}
            >
              Bookmarked ({bookmarkedSurahs.length})
            </button>
          </div>
        </div>

        {showFourChronologicalColumns ? (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {DIRECTORY_COLUMN_RANGES.map((range) => {
              const columnSurahs = surahs.filter(
                (s) => s.number >= range.start && s.number <= range.end,
              );
              return (
                <div
                  key={range.label}
                  className="rounded-md border border-[rgba(214,180,92,0.16)] bg-[#111111]/60 p-3 sm:p-4"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[rgba(214,180,92,0.22)] px-3 pb-2.5">
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#D6B45C] tabular-nums">
                      {range.label}
                    </span>
                    <span className="text-[11px] text-[#A6A29A] tabular-nums">
                      {columnSurahs.length} Surahs
                    </span>
                  </div>
                  <div className="flex flex-col">
                    {columnSurahs.map((surah) => (
                      <SurahCard
                        key={surah.number}
                        surah={surah}
                        isBookmarked={bookmarkedSurahs.includes(surah.number)}
                        onSelect={onSelectSurah}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : filteredSurahs.length > 0 ? (
          <div className="mt-10">
            <p className="mb-4 text-xs text-[#A6A29A] tabular-nums">
              Showing {filteredSurahs.length} {filteredSurahs.length === 1 ? 'Surah' : 'Surahs'}
            </p>
            <div className="grid grid-cols-1 gap-x-6 gap-y-1 md:grid-cols-2 lg:grid-cols-4 rounded-md border border-[rgba(214,180,92,0.16)] bg-[#111111]/60 p-3 sm:p-5">
              {filteredSurahs.map((surah) => (
                <SurahCard
                  key={surah.number}
                  surah={surah}
                  isBookmarked={bookmarkedSurahs.includes(surah.number)}
                  onSelect={onSelectSurah}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 rounded-lg border border-[rgba(214,180,92,0.22)] bg-[#111111] px-6 py-14 text-center">
            <p className="font-display text-xl text-[#F7F3E9]">
              {filterMode === 'bookmarked' && !trimmedQuery
                ? 'No bookmarked Surahs yet.'
                : 'No Surahs found. Try another search.'}
            </p>
            <p className="mt-2 text-sm text-[#A6A29A]">
              {filterMode === 'bookmarked' && !trimmedQuery
                ? 'Open any Surah and select Bookmark to save it here for quick return.'
                : 'Search by Surah name (for example Ya-Sin, Rahman, Kahf) or number (1–114).'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilterMode('traditional');
              }}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md border border-[rgba(214,180,92,0.35)] px-5 py-2 text-sm font-medium text-[#E7CC83] hover:bg-[rgba(214,180,92,0.1)]"
            >
              Show All 114 Surahs
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
