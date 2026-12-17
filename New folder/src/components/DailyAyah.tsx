import React, { useEffect, useState } from 'react';
import { BookOpen, Check, Copy, RefreshCw, Share2 } from 'lucide-react';
import { DailyVerseData, fetchVerifiedVerse, getDailyVerseReference } from '../services/quranApi';
import { IslamicDivider, IslamicLatticeBackdrop } from './GeometricMotifs';

interface DailyAyahProps {
  onOpenSurah: (surahNumber: number) => void;
  onExploreDirectory: () => void;
}

export const DailyAyah: React.FC<DailyAyahProps> = ({
  onOpenSurah,
  onExploreDirectory,
}) => {
  const [offset, setOffset] = useState(0);
  const [verse, setVerse] = useState<DailyVerseData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setHasError(false);

    const ref = getDailyVerseReference(offset);
    fetchVerifiedVerse(ref.surah, ref.ayah)
      .then((data) => {
        if (!active) return;
        setVerse(data);
        setIsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setVerse(null);
        setHasError(true);
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [offset]);

  const handleCopy = async () => {
    if (!verse) return;
    const text = `${verse.arabicText}\n\n"${verse.translationText}"\n— Surah ${verse.surahName}, Verse ${verse.numberInSurah} (${verse.translationSource})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleShare = async () => {
    if (!verse) return;
    const shareText = `${verse.arabicText}\n\n"${verse.translationText}"\n— Surah ${verse.surahName} (${verse.surahNumber}:${verse.numberInSurah})`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `AL-NOOR — Surah ${verse.surahName} (${verse.surahNumber}:${verse.numberInSurah})`,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or share unsupported, fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setShareFeedback('Copied for sharing');
      window.setTimeout(() => setShareFeedback(null), 2200);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="daily-ayah"
      className="relative overflow-hidden bg-[#090909] py-20 sm:py-28 border-t border-[rgba(214,180,92,0.16)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,180,92,0.09),transparent_65%)]"
      />
      <IslamicLatticeBackdrop />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
          DAILY REFLECTION
        </p>
        <h2
          className="mt-3 font-display font-medium text-[#F7F3E9]"
          style={{ fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', lineHeight: 1.15 }}
        >
          Verse of the Day
        </h2>

        <IslamicDivider className="mt-6" />

        {isLoading ? (
          <div className="mt-10 space-y-5 animate-pulse" aria-busy="true">
            <div className="mx-auto h-10 w-4/5 rounded bg-[#191919]" />
            <div className="mx-auto h-5 w-3/4 rounded bg-[#191919]" />
            <div className="mx-auto h-4 w-44 rounded bg-[#191919]" />
          </div>
        ) : hasError || !verse ? (
          <div className="mt-10 rounded-lg border border-[rgba(214,180,92,0.22)] bg-[#111111]/90 p-8 sm:p-10">
            <p className="font-display text-xl text-[#F7F3E9]">
              Explore Verified Verses in the Directory
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A6A29A]">
              Today&apos;s verified verse could not be retrieved from the external Quran data
              service. You can retry loading or browse the complete 114 Surahs directory directly.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setOffset((prev) => prev)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.35)] px-4 py-2 text-sm font-medium text-[#E7CC83] hover:bg-[rgba(214,180,92,0.1)]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Retry</span>
              </button>
              <button
                type="button"
                onClick={onExploreDirectory}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md gold-gradient-bg px-5 py-2 text-sm font-semibold text-[#090909]"
              >
                <span>Explore All 114 Surahs</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-[#F7F3E9] leading-[2.25]"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)' }}
            >
              {verse.arabicText}
            </p>

            <blockquote className="mx-auto mt-7 max-w-2xl font-display text-lg sm:text-xl italic leading-relaxed text-[#F7F3E9]/90">
              &ldquo;{verse.translationText}&rdquo;
            </blockquote>

            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#D6B45C]">
              <span>Surah {verse.surahName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Verse {verse.surahNumber}:{verse.numberInSurah}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A6A29A]">{verse.translationSource}</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.28)] bg-[#111111] px-4 py-2 text-xs sm:text-sm font-medium text-[#F7F3E9] transition-colors hover:border-[#D6B45C] hover:text-[#E7CC83]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#D6B45C]" aria-hidden="true" />
                    <span className="text-[#E7CC83]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#D6B45C]" aria-hidden="true" />
                    <span>Copy Verse</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.28)] bg-[#111111] px-4 py-2 text-xs sm:text-sm font-medium text-[#F7F3E9] transition-colors hover:border-[#D6B45C] hover:text-[#E7CC83]"
              >
                <Share2 className="h-4 w-4 text-[#D6B45C]" aria-hidden="true" />
                <span>{shareFeedback ?? 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenSurah(verse.surahNumber)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.28)] bg-[#111111] px-4 py-2 text-xs sm:text-sm font-medium text-[#E7CC83] transition-colors hover:border-[#D6B45C] hover:bg-[rgba(214,180,92,0.1)]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read Surah {verse.surahName}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
