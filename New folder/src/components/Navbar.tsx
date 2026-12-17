import React, { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { NoorLogoMark } from './GeometricMotifs';

export type NavSectionId = 'home' | 'the-quran' | 'surahs' | 'listen' | 'about';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigateSection: (section: NavSectionId) => void;
  onSearchClick: () => void;
  onStartReading: () => void;
  isReaderOpen: boolean;
}

const NAV_LINKS: Array<{ id: NavSectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'the-quran', label: 'The Quran' },
  { id: 'surahs', label: '114 Surahs' },
  { id: 'listen', label: 'Listen' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigateSection,
  onSearchClick,
  onStartReading,
  isReaderOpen,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkSelect = (section: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(section);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b ${
        isScrolled || isReaderOpen || mobileMenuOpen
          ? 'bg-[#090909]/95 backdrop-blur-md border-[rgba(214,180,92,0.28)]'
          : 'bg-[#090909]/45 backdrop-blur-sm border-[rgba(214,180,92,0.16)]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleLinkSelect('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
          aria-label="ALNOOR — Return to Home"
        >
          <NoorLogoMark className="w-7 h-7 shrink-0" />
          <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.18em] text-[#F7F3E9]">
            ALNOOR
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((item) => {
            const isActive = !isReaderOpen && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkSelect(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C] rounded ${
                  isActive
                    ? 'text-[#E7CC83]'
                    : 'text-[#F7F3E9]/80 hover:text-[#E7CC83]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#D6B45C] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSearchClick();
            }}
            aria-label="Search Surahs"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[rgba(214,180,92,0.22)] text-[#F7F3E9]/85 hover:text-[#E7CC83] hover:border-[rgba(214,180,92,0.5)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartReading();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md gold-gradient-bg px-4 py-2 text-xs sm:text-sm font-semibold text-[#090909] whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7CC83] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
          >
            Start Reading
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md border border-[rgba(214,180,92,0.25)] text-[#F7F3E9] hover:text-[#E7CC83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[rgba(214,180,92,0.2)] bg-[#090909]/98 px-4 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = !isReaderOpen && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkSelect(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-md px-3 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[rgba(214,180,92,0.1)] text-[#E7CC83]'
                      : 'text-[#F7F3E9]/85 hover:bg-[#191919] hover:text-[#E7CC83]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#D6B45C]" aria-hidden="true" />}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[rgba(214,180,92,0.18)]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onStartReading();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md gold-gradient-bg px-4 py-2.5 text-sm font-semibold text-[#090909]"
              >
                Start Reading
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
