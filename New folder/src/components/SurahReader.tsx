import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Volume2,
} from 'lucide-react';
import { ALL_SURAHS, formatSurahNumber } from '../data/surahs';
import {
  AyahContent,
  fetchSurahDetail,
  RECITER_EDITIONS,
  SurahDetail,
  TRANSLATION_EDITIONS,
} from '../services/quranApi';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { IslamicDivider } from './GeometricMotifs';

interface SurahReaderProps {
  surahNumber: number;
  isSurahBookmarked: boolean;
  onToggleSurahBookmark: (surahNumber: number) => void;
  bookmarkedAyahKeys: string[];
  onToggleAyahBookmark: (ayahKey: string) => void;
  onSelectSurah: (surahNumber: number) => void;
  onBackToDirectory: () => void;
}

export const SurahReader: React.FC<SurahReaderProps> = ({
  surahNumber,
  isSurahBookmarked,
  onToggleSurahBookmark,
  bookmarkedAyahKeys,
  onToggleAyahBookmark,
  onSelectSurah,
  onBackToDirectory,
}) => {
  const [translationId, setTranslationId] = useLocalStorage<string>(
    'noor_translation_edition',
    'en.sahih',
  );
  const [reciterId, setReciterId] = useLocalStorage<string>(
    'noor_reciter_edition',
    'ar.alafasy',
  );
  const [arabicFontSize, setArabicFontSize] = useLocalStorage<number>('noor_arabic_size', 34);

  const [surahDetail, setSurahDetail] = useState<SurahDetail | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState<number>(0);

  const [playingAyahNumber, setPlayingAyahNumber] = useState<number | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ayahElementsRef = useRef<Record<number, HTMLElement | null>>({});

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current = null;
    }
    setIsAudioPlaying(false);
    setPlayingAyahNumber(null);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    stopAudio();
    setAudioError(null);
  }, [surahNumber, stopAudio]);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setErrorMessage(null);

    fetchSurahDetail(surahNumber, translationId, reciterId)
      .then((detail) => {
        if (!active) return;
        setSurahDetail(detail);
        setIsLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setSurahDetail(null);
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Unable to load verified Quran text from the data provider.',
        );
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [surahNumber, translationId, reciterId, retryToken]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  useEffect(() => {
    const updateScrollProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };
    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, [surahDetail]);

  const playAyahAtIndex = useCallback(
    (ayahs: AyahContent[], index: number) => {
      if (index < 0 || index >= ayahs.length) {
        stopAudio();
        return;
      }

      const targetAyah = ayahs[index];
      if (!targetAyah.audioUrl) {
        setAudioError('Verified audio recitation is unavailable for this verse.');
        stopAudio();
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      setAudioError(null);
      const audio = new Audio(targetAyah.audioUrl);
      audioRef.current = audio;
      setPlayingAyahNumber(targetAyah.numberInSurah);
      setIsAudioPlaying(true);

      const el = ayahElementsRef.current[targetAyah.numberInSurah];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      audio.onended = () => {
        if (index + 1 < ayahs.length) {
          playAyahAtIndex(ayahs, index + 1);
        } else {
          stopAudio();
        }
      };

      audio.onerror = () => {
        setAudioError('Recitation playback encountered a network error.');
        stopAudio();
      };

      audio.play().catch(() => {
        setAudioError('Audio playback could not be started.');
        stopAudio();
      });
    },
    [stopAudio],
  );

  const handleToggleSurahPlayback = () => {
    if (!surahDetail?.ayahs?.length) return;
    if (isAudioPlaying) {
      stopAudio();
      return;
    }
    const startIndex =
      playingAyahNumber !== null
        ? Math.max(
            0,
            surahDetail.ayahs.findIndex((a) => a.numberInSurah === playingAyahNumber),
          )
        : 0;
    playAyahAtIndex(surahDetail.ayahs, startIndex);
  };

  const handleToggleSingleAyah = (ayah: AyahContent, index: number) => {
    if (!surahDetail?.ayahs?.length) return;
    if (isAudioPlaying && playingAyahNumber === ayah.numberInSurah) {
      stopAudio();
      return;
    }
    playAyahAtIndex(surahDetail.ayahs, index);
  };

  const handleCopyVerse = async (ayah: AyahContent) => {
    const surahName = surahDetail?.name ?? ALL_SURAHS.find((s) => s.number === surahNumber)?.name ?? '';
    const lines = [ayah.arabicText];
    if (ayah.translationText) {
      lines.push(ayah.translationText);
    }
    lines.push(`— Quran ${surahNumber}:${ayah.numberInSurah} (${surahName})`);
    try {
      await navigator.clipboard.writeText(lines.join('\n\n'));
      const key = `${surahNumber}:${ayah.numberInSurah}`;
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const canonical = ALL_SURAHS.find((s) => s.number === surahNumber);
  const prevSurah = surahNumber > 1 ? ALL_SURAHS.find((s) => s.number === surahNumber - 1) : null;
  const nextSurah = surahNumber < 114 ? ALL_SURAHS.find((s) => s.number === surahNumber + 1) : null;
  const isUrdu = translationId === 'ur.jalandhry';

  return (
    <div className="min-h-screen bg-[#090909] pt-16 pb-24">
      <div
        aria-label="Reading progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        className="fixed top-16 inset-x-0 z-30 h-[2px] bg-[#191919]"
      >
        <div
          className="h-full gold-gradient-bg transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(214,180,92,0.2)] pb-5">
          <button
            type="button"
            onClick={onBackToDirectory}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.28)] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#E7CC83] transition-colors hover:bg-[rgba(214,180,92,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to 114 Surahs</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSurahBookmark(surahNumber)}
            aria-pressed={isSurahBookmarked}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C] ${
              isSurahBookmarked
                ? 'border-[#D6B45C] bg-[rgba(214,180,92,0.14)] text-[#E7CC83]'
                : 'border-[rgba(214,180,92,0.25)] text-[#F7F3E9]/85 hover:border-[#D6B45C]'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${isSurahBookmarked ? 'fill-[#D6B45C] text-[#D6B45C]' : 'text-[#D6B45C]'}`}
              aria-hidden="true"
            />
            <span>{isSurahBookmarked ? 'Bookmarked' : 'Bookmark Surah'}</span>
          </button>
        </div>

        <header className="py-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B45C] tabular-nums">
            SURAH {formatSurahNumber(surahNumber)}
          </p>

          <h1
            className="mt-3 font-display font-medium text-[#F7F3E9] text-balance"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', lineHeight: 1.15 }}
          >
            {canonical?.name ?? surahDetail?.name}
          </h1>

          {surahDetail?.arabicName && (
            <p
              dir="rtl"
              lang="ar"
              className="mt-3 font-arabic text-3xl sm:text-4xl text-[#E7CC83]"
            >
              {surahDetail.arabicName}
            </p>
          )}

          {surahDetail && (
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#A6A29A]">
              <span>{surahDetail.englishNameTranslation}</span>
              <span aria-hidden="true" className="text-[#D6B45C]">·</span>
              <span className="tabular-nums">{surahDetail.numberOfAyahs} Verses</span>
              <span aria-hidden="true" className="text-[#D6B45C]">·</span>
              <span>{surahDetail.revelationType}</span>
            </p>
          )}

          <IslamicDivider className="mt-7" />
        </header>

        <div className="rounded-lg border border-[rgba(214,180,92,0.24)] bg-[#111111] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="reader-translation-select"
                className="block text-xs font-medium text-[#A6A29A] mb-1.5"
              >
                Translation
              </label>
              <select
                id="reader-translation-select"
                value={translationId}
                onChange={(e) => setTranslationId(e.target.value)}
                className="min-h-[42px] w-full rounded-md border border-[rgba(214,180,92,0.28)] bg-[#191919] px-3 py-2 text-xs sm:text-sm text-[#F7F3E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
              >
                {TRANSLATION_EDITIONS.map((edition) => (
                  <option key={edition.id} value={edition.id}>
                    {edition.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="reader-reciter-select"
                className="block text-xs font-medium text-[#A6A29A] mb-1.5"
              >
                Reciter
              </label>
              <select
                id="reader-reciter-select"
                value={reciterId}
                onChange={(e) => {
                  stopAudio();
                  setReciterId(e.target.value);
                }}
                className="min-h-[42px] w-full rounded-md border border-[rgba(214,180,92,0.28)] bg-[#191919] px-3 py-2 text-xs sm:text-sm text-[#F7F3E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
              >
                {RECITER_EDITIONS.map((reciter) => (
                  <option key={reciter.id} value={reciter.id}>
                    {reciter.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center rounded-md border border-[rgba(214,180,92,0.28)] bg-[#191919]">
                <button
                  type="button"
                  onClick={() => setArabicFontSize((size) => Math.max(26, size - 2))}
                  aria-label="Decrease Arabic font size"
                  className="inline-flex h-[40px] w-10 items-center justify-center text-[#F7F3E9] hover:text-[#E7CC83]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs text-[#A6A29A] tabular-nums">
                  {arabicFontSize}px
                </span>
                <button
                  type="button"
                  onClick={() => setArabicFontSize((size) => Math.min(44, size + 2))}
                  aria-label="Increase Arabic font size"
                  className="inline-flex h-[40px] w-10 items-center justify-center text-[#F7F3E9] hover:text-[#E7CC83]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleSurahPlayback}
                disabled={isLoading || !surahDetail}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md gold-gradient-bg px-4 py-2 text-xs sm:text-sm font-semibold text-[#090909] whitespace-nowrap disabled:opacity-50 transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CC83]"
              >
                {isAudioPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause ({playingAyahNumber})</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Listen</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {audioError && (
            <p role="alert" className="mt-3 flex items-center gap-2 text-xs text-[#E7CC83]">
              <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{audioError}</span>
            </p>
          )}
        </div>

        <main className="mt-8">
          {isLoading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading Surah verses">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className="animate-pulse rounded-lg border border-[rgba(214,180,92,0.14)] bg-[#111111] p-6 sm:p-8"
                >
                  <div className="h-4 w-16 rounded bg-[#191919]" />
                  <div className="mt-6 ml-auto h-8 w-3/4 rounded bg-[#191919]" />
                  <div className="mt-6 h-4 w-full rounded bg-[#191919]" />
                  <div className="mt-2 h-4 w-2/3 rounded bg-[#191919]" />
                </div>
              ))}
            </div>
          ) : errorMessage || !surahDetail ? (
            <div
              role="alert"
              className="rounded-lg border border-[rgba(214,180,92,0.28)] bg-[#111111] p-8 sm:p-10 text-center"
            >
              <AlertCircle className="mx-auto h-9 w-9 text-[#D6B45C]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl text-[#F7F3E9]">
                Unable to Load Verified Quranic Text
              </h2>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#A6A29A]">
                {errorMessage ??
                  'The verified Quran data source could not be reached right now. Please check your connection and try again.'}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setRetryToken((prev) => prev + 1)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md gold-gradient-bg px-5 py-2 text-sm font-semibold text-[#090909]"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToDirectory}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.3)] px-5 py-2 text-sm font-medium text-[#E7CC83]"
                >
                  <span>Return to Directory</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[rgba(214,180,92,0.16)] rounded-lg border border-[rgba(214,180,92,0.2)] bg-[#111111]/70">
              {surahDetail.ayahs.map((ayah, index) => {
                const ayahKey = `${surahDetail.number}:${ayah.numberInSurah}`;
                const isActivePlaying =
                  isAudioPlaying && playingAyahNumber === ayah.numberInSurah;
                const isAyahBookmarked = bookmarkedAyahKeys.includes(ayahKey);
                const isCopied = copiedKey === ayahKey;

                return (
                  <article
                    key={ayahKey}
                    ref={(el) => {
                      ayahElementsRef.current[ayah.numberInSurah] = el;
                    }}
                    className={`p-5 sm:p-8 transition-colors duration-200 ${
                      isActivePlaying ? 'bg-[rgba(214,180,92,0.08)]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-xs text-[#A6A29A] tabular-nums">
                        <span className="font-semibold text-[#D6B45C]">{ayahKey}</span>
                        <span aria-hidden="true">·</span>
                        <span>Juz {ayah.juz}</span>
                        <span aria-hidden="true">·</span>
                        <span>Page {ayah.page}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {ayah.audioUrl && (
                          <button
                            type="button"
                            onClick={() => handleToggleSingleAyah(ayah, index)}
                            aria-label={
                              isActivePlaying
                                ? `Pause verse ${ayah.numberInSurah}`
                                : `Play verse ${ayah.numberInSurah}`
                            }
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
                              isActivePlaying
                                ? 'border-[#D6B45C] bg-[rgba(214,180,92,0.16)] text-[#E7CC83]'
                                : 'border-[rgba(214,180,92,0.2)] text-[#A6A29A] hover:border-[#D6B45C] hover:text-[#E7CC83]'
                            }`}
                          >
                            {isActivePlaying ? (
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleCopyVerse(ayah)}
                          aria-label={`Copy verse ${ayahKey}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[rgba(214,180,92,0.2)] px-2.5 text-xs text-[#A6A29A] transition-colors hover:border-[#D6B45C] hover:text-[#E7CC83]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#D6B45C]" aria-hidden="true" />
                              <span className="text-[#E7CC83]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span className="hidden sm:inline">Copy</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleAyahBookmark(ayahKey)}
                          aria-pressed={isAyahBookmarked}
                          aria-label={
                            isAyahBookmarked
                              ? `Remove bookmark for verse ${ayahKey}`
                              : `Bookmark verse ${ayahKey}`
                          }
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
                            isAyahBookmarked
                              ? 'border-[#D6B45C] bg-[rgba(214,180,92,0.14)] text-[#E7CC83]'
                              : 'border-[rgba(214,180,92,0.2)] text-[#A6A29A] hover:border-[#D6B45C] hover:text-[#E7CC83]'
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${isAyahBookmarked ? 'fill-[#D6B45C]' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="mt-6 font-arabic text-right text-[#F7F3E9] leading-[2.35]"
                      style={{ fontSize: `${arabicFontSize}px` }}
                    >
                      {ayah.arabicText}
                    </p>

                    {ayah.translationText && (
                      <p
                        dir={isUrdu ? 'rtl' : 'ltr'}
                        className={`mt-5 text-[15px] sm:text-base leading-relaxed text-[#F7F3E9]/85 ${
                          isUrdu ? 'text-right' : 'text-left'
                        }`}
                      >
                        {ayah.translationText}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </main>

        {surahDetail && (
          <p className="mt-5 text-center text-xs text-[#A6A29A]">
            Arabic Uthmani script{surahDetail.translationLabel ? ` · ${surahDetail.translationLabel}` : ''} · Audio: {surahDetail.reciterLabel} (AlQuran Cloud)
          </p>
        )}

        <nav
          aria-label="Surah chapter navigation"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[rgba(214,180,92,0.2)] pt-8"
        >
          {prevSurah ? (
            <button
              type="button"
              onClick={() => onSelectSurah(prevSurah.number)}
              className="flex items-center justify-between rounded-md border border-[rgba(214,180,92,0.22)] bg-[#111111] px-5 py-4 text-left transition-colors hover:border-[#D6B45C] hover:bg-[#191919]"
            >
              <div>
                <span className="block text-xs text-[#A6A29A]">Previous Surah</span>
                <span className="mt-1 block font-display text-lg text-[#F7F3E9]">
                  {formatSurahNumber(prevSurah.number)} · {prevSurah.name}
                </span>
              </div>
              <ArrowLeft className="h-4 w-4 text-[#D6B45C]" aria-hidden="true" />
            </button>
          ) : (
            <div />
          )}

          {nextSurah ? (
            <button
              type="button"
              onClick={() => onSelectSurah(nextSurah.number)}
              className="flex items-center justify-between rounded-md border border-[rgba(214,180,92,0.22)] bg-[#111111] px-5 py-4 text-left transition-colors hover:border-[#D6B45C] hover:bg-[#191919]"
            >
              <div>
                <span className="block text-xs text-[#A6A29A]">Next Surah</span>
                <span className="mt-1 block font-display text-lg text-[#F7F3E9]">
                  {formatSurahNumber(nextSurah.number)} · {nextSurah.name}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-[#D6B45C]" aria-hidden="true" />
            </button>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
};
