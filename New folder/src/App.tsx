import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_SURAHS, SurahMetadata } from './data/surahs';
import { fetchAllSurahMetadata } from './services/quranApi';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Navbar, NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuranIntroduction } from './components/QuranIntroduction';
import { SurahDirectory } from './components/SurahDirectory';
import { QuranAudioShowcase } from './components/QuranAudioShowcase';
import { PopularSurahs } from './components/PopularSurahs';
import { DailyAyah } from './components/DailyAyah';
import { LearningBenefits } from './components/LearningBenefits';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { SurahReader } from './components/SurahReader';

function parseSurahFromUrl(): number | null {
  const params = new URLSearchParams(window.location.search);
  const queryVal = params.get('surah');
  if (queryVal) {
    const parsed = Number(queryVal);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 114) {
      return parsed;
    }
  }
  const pathMatch = window.location.pathname.match(/\/surah\/(\d+)/);
  if (pathMatch) {
    const parsed = Number(pathMatch[1]);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 114) {
      return parsed;
    }
  }
  return null;
}

export function App() {
  const [surahs, setSurahs] = useState<SurahMetadata[]>(() =>
    ALL_SURAHS.map((item) => ({ ...item })),
  );
  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number | null>(() =>
    parseSurahFromUrl(),
  );
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  const [bookmarkedSurahs, setBookmarkedSurahs] = useLocalStorage<number[]>(
    'noor_bookmarked_surahs',
    [],
  );
  const [bookmarkedAyahKeys, setBookmarkedAyahKeys] = useLocalStorage<string[]>(
    'noor_bookmarked_ayahs',
    [],
  );
  const [lastReadSurahNum, setLastReadSurahNum] = useLocalStorage<number | null>(
    'noor_last_read_surah',
    null,
  );

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchAllSurahMetadata()
      .then((enriched) => {
        if (active) {
          setSurahs(enriched);
        }
      })
      .catch(() => {
        // Preserve canonical 114 Surah names cleanly if catalog enrichment is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setSelectedSurahNumber(parseSurahFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (selectedSurahNumber !== null) {
      const surah = ALL_SURAHS.find((s) => s.number === selectedSurahNumber);
      document.title = surah
        ? `Surah ${surah.name} (${surah.number}) — ALNOOR`
        : 'ALNOOR — Explore the Holy Quran and All 114 Surahs';
      setLastReadSurahNum(selectedSurahNumber);
    } else {
      document.title = 'ALNOOR — Explore the Holy Quran and All 114 Surahs';
    }
  }, [selectedSurahNumber, setLastReadSurahNum]);

  useEffect(() => {
    if (selectedSurahNumber !== null) return;

    const sectionIds: NavSectionId[] = ['home', 'the-quran', 'surahs', 'listen', 'about'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current: NavSectionId = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedSurahNumber]);

  const openSurah = useCallback((surahNumber: number) => {
    setSelectedSurahNumber(surahNumber);
    const url = new URL(window.location.href);
    url.searchParams.set('surah', String(surahNumber));
    url.hash = '';
    window.history.pushState({ surah: surahNumber }, '', url.toString());
  }, []);

  const closeReaderAndScroll = useCallback((sectionId?: string) => {
    setSelectedSurahNumber(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('surah');
    if (url.pathname.startsWith('/surah/')) {
      url.pathname = '/';
    }
    window.history.pushState({}, '', url.toString());

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (selectedSurahNumber !== null) {
        closeReaderAndScroll(sectionId);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [selectedSurahNumber, closeReaderAndScroll],
  );

  const handleSearchClick = useCallback(() => {
    const focusInput = () => {
      const directory = document.getElementById('surahs');
      if (directory) {
        directory.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 320);
    };

    if (selectedSurahNumber !== null) {
      setSelectedSurahNumber(null);
      const url = new URL(window.location.href);
      url.searchParams.delete('surah');
      window.history.pushState({}, '', url.toString());
      window.setTimeout(focusInput, 80);
    } else {
      focusInput();
    }
  }, [selectedSurahNumber]);

  const handleStartReading = useCallback(() => {
    const targetSurah =
      lastReadSurahNum && lastReadSurahNum >= 1 && lastReadSurahNum <= 114
        ? lastReadSurahNum
        : 1;
    openSurah(targetSurah);
  }, [lastReadSurahNum, openSurah]);

  const toggleSurahBookmark = useCallback(
    (surahNumber: number) => {
      setBookmarkedSurahs((prev) =>
        prev.includes(surahNumber)
          ? prev.filter((id) => id !== surahNumber)
          : [...prev, surahNumber],
      );
    },
    [setBookmarkedSurahs],
  );

  const toggleAyahBookmark = useCallback(
    (ayahKey: string) => {
      setBookmarkedAyahKeys((prev) =>
        prev.includes(ayahKey)
          ? prev.filter((k) => k !== ayahKey)
          : [...prev, ayahKey],
      );
    },
    [setBookmarkedAyahKeys],
  );

  const lastReadSurahObj = lastReadSurahNum
    ? ALL_SURAHS.find((s) => s.number === lastReadSurahNum) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#090909] text-[#F7F3E9]">
      <Navbar
        activeSection={activeSection}
        onNavigateSection={(id) => handleNavigateSection(id)}
        onSearchClick={handleSearchClick}
        onStartReading={handleStartReading}
        isReaderOpen={selectedSurahNumber !== null}
      />

      {selectedSurahNumber !== null ? (
        <SurahReader
          surahNumber={selectedSurahNumber}
          isSurahBookmarked={bookmarkedSurahs.includes(selectedSurahNumber)}
          onToggleSurahBookmark={toggleSurahBookmark}
          bookmarkedAyahKeys={bookmarkedAyahKeys}
          onToggleAyahBookmark={toggleAyahBookmark}
          onSelectSurah={openSurah}
          onBackToDirectory={() => closeReaderAndScroll('surahs')}
        />
      ) : (
        <main>
          <HeroSection
            onExploreSurahs={() => handleNavigateSection('surahs')}
            onStartReading={handleStartReading}
            onScrollDown={() => handleNavigateSection('the-quran')}
            lastReadSurah={lastReadSurahObj}
          />

          <QuranIntroduction />

          <SurahDirectory
            surahs={surahs}
            bookmarkedSurahs={bookmarkedSurahs}
            onSelectSurah={openSurah}
            searchInputRef={searchInputRef}
          />

          <QuranAudioShowcase onOpenSurah={openSurah} />

          <PopularSurahs surahs={surahs} onSelectSurah={openSurah} />

          <DailyAyah
            onOpenSurah={openSurah}
            onExploreDirectory={() => handleNavigateSection('surahs')}
          />

          <LearningBenefits />

          <FAQSection />

          <FinalCTA
            onExploreSurahs={() => handleNavigateSection('surahs')}
            onReturnHome={() => handleNavigateSection('home')}
          />
        </main>
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onStartReading={handleStartReading}
      />
    </div>
  );
}

export default App;
