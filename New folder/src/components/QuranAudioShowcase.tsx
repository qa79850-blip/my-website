import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Headphones, Pause, Play, Volume2 } from 'lucide-react';
import { ALL_SURAHS, formatSurahNumber } from '../data/surahs';
import { fetchSurahDetail, RECITER_EDITIONS } from '../services/quranApi';

interface QuranAudioShowcaseProps {
  onOpenSurah: (surahNumber: number) => void;
}

const ARCH_IMAGE_PATH = '/src/assets/images/islamic_arch_light_1796438705481.jpg';
const SAMPLE_SURAH_NUMBERS = [1, 36, 55, 67, 112];

export const QuranAudioShowcase: React.FC<QuranAudioShowcaseProps> = ({ onOpenSurah }) => {
  const [selectedSurah, setSelectedSurah] = useState<number>(1);
  const [selectedReciter, setSelectedReciter] = useState<string>(RECITER_EDITIONS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentAyahLabel, setCurrentAyahLabel] = useState<string>('Ayah 1');
  const [imageFailed, setImageFailed] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const handleTogglePlay = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    setAudioError(null);
    setIsLoadingAudio(true);

    try {
      const detail = await fetchSurahDetail(selectedSurah, 'en.sahih', selectedReciter);
      const firstAyahWithAudio = detail.ayahs.find((a) => Boolean(a.audioUrl));
      if (!firstAyahWithAudio?.audioUrl) {
        throw new Error('No verified recitation audio is available for this selection.');
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(firstAyahWithAudio.audioUrl);
      audioRef.current = audio;
      setCurrentAyahLabel(`Verse ${firstAyahWithAudio.numberInSurah} of ${detail.numberOfAyahs}`);

      audio.onended = () => {
        setIsPlaying(false);
      };
      audio.onerror = () => {
        setIsPlaying(false);
        setAudioError('Recitation audio stream could not be played right now.');
      };

      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      setAudioError(
        err instanceof Error ? err.message : 'Unable to connect to the recitation source.',
      );
      setIsPlaying(false);
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const surahInfo = ALL_SURAHS.find((s) => s.number === selectedSurah) ?? ALL_SURAHS[0];

  return (
    <section
      id="listen"
      className="bg-[#111111] py-20 sm:py-24 border-t border-[rgba(214,180,92,0.14)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-[rgba(214,180,92,0.25)] bg-[#090909] p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
                READ &amp; LISTEN
              </p>
              <h2
                className="mt-3 font-display font-medium text-[#F7F3E9] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.15 }}
              >
                Tranquil Recitation &amp; Focused Study
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A6A29A]">
                Listen to verified Quranic recitations verse by verse or enter the distraction-free
                reading view with Arabic Uthmani script and translations.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="showcase-surah-select"
                    className="block text-xs font-medium text-[#A6A29A] mb-1.5"
                  >
                    Select Surah
                  </label>
                  <select
                    id="showcase-surah-select"
                    value={selectedSurah}
                    onChange={(e) => {
                      stopPlayback();
                      setSelectedSurah(Number(e.target.value));
                      setCurrentAyahLabel('Verse 1');
                    }}
                    className="w-full min-h-[44px] rounded-md border border-[rgba(214,180,92,0.28)] bg-[#141414] px-3 py-2 text-sm text-[#F7F3E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
                  >
                    {SAMPLE_SURAH_NUMBERS.map((num) => {
                      const s = ALL_SURAHS.find((item) => item.number === num);
                      if (!s) return null;
                      return (
                        <option key={s.number} value={s.number}>
                          {formatSurahNumber(s.number)} · {s.name}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="showcase-reciter-select"
                    className="block text-xs font-medium text-[#A6A29A] mb-1.5"
                  >
                    Reciter
                  </label>
                  <select
                    id="showcase-reciter-select"
                    value={selectedReciter}
                    onChange={(e) => {
                      stopPlayback();
                      setSelectedReciter(e.target.value);
                    }}
                    className="w-full min-h-[44px] rounded-md border border-[rgba(214,180,92,0.28)] bg-[#141414] px-3 py-2 text-sm text-[#F7F3E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
                  >
                    {RECITER_EDITIONS.map((reciter) => (
                      <option key={reciter.id} value={reciter.id}>
                        {reciter.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[rgba(214,180,92,0.18)] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    disabled={isLoadingAudio}
                    aria-label={isPlaying ? 'Pause recitation preview' : 'Play recitation preview'}
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full gold-gradient-bg text-[#090909] transition-transform duration-150 hover:brightness-105 active:scale-[0.97] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CC83]"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5" aria-hidden="true" />
                    )}
                  </button>
                  <div>
                    <p className="font-display text-base font-medium text-[#F7F3E9]">
                      Surah {surahInfo.name}
                    </p>
                    <p className="flex items-center gap-2 text-xs text-[#A6A29A] tabular-nums">
                      <Volume2 className="h-3.5 w-3.5 text-[#D6B45C]" aria-hidden="true" />
                      <span>
                        {isLoadingAudio
                          ? 'Connecting recitation...'
                          : isPlaying
                            ? `Playing · ${currentAyahLabel}`
                            : `Preview opening verse · ${formatSurahNumber(surahInfo.number)}`}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    stopPlayback();
                    onOpenSurah(selectedSurah);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[rgba(214,180,92,0.35)] px-4 py-2 text-sm font-medium text-[#E7CC83] whitespace-nowrap transition-colors hover:bg-[rgba(214,180,92,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Open Full Reader</span>
                </button>
              </div>

              {audioError && (
                <p role="alert" className="mt-3 text-xs text-[#E7CC83]">
                  {audioError}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 relative overflow-hidden rounded-lg border border-[rgba(214,180,92,0.25)] bg-[#191919] min-h-[300px] lg:min-h-full">
            {!imageFailed ? (
              <img
                src={ARCH_IMAGE_PATH}
                alt="Tranquil Islamic architectural pavilion with geometric arches and warm golden light"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(214,180,92,0.12),#090909)] p-8 text-center">
                <Headphones className="h-10 w-10 text-[#D6B45C]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg text-[#F7F3E9]">Verified Recitations</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6B45C]">
                CONTEMPLATIVE SPACE
              </p>
              <p className="mt-1.5 font-display text-xl sm:text-2xl text-[#F7F3E9]">
                Continuous verse-by-verse audio &amp; Arabic clarity
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
