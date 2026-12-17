import React, { useState } from 'react';
import { BookOpen, Compass, Layers } from 'lucide-react';

const INTRO_IMAGE_PATH = '/src/assets/images/intro_quran_closeup_1796438705276.jpg';

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: '114 Surahs',
    subtitle: 'Complete traditional sequence',
  },
  {
    icon: Layers,
    title: '30 Juz',
    subtitle: 'Structured for reflection',
  },
  {
    icon: Compass,
    title: 'Arabic Quran Reading',
    subtitle: 'Verified Uthmani script',
  },
];

export const QuranIntroduction: React.FC = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="the-quran" className="bg-[#111111] py-20 sm:py-24 lg:py-28 border-t border-[rgba(214,180,92,0.14)]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-lg border border-[rgba(214,180,92,0.25)] bg-[#191919] shadow-2xl aspect-[4/3]">
              {!imageFailed ? (
                <img
                  src={INTRO_IMAGE_PATH}
                  alt="Close-up of an open leather-bound Holy Quran illuminated by warm natural light"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(214,180,92,0.14),#111111)] p-8 text-center">
                  <BookOpen className="h-10 w-10 text-[#D6B45C]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg text-[#F7F3E9]">The Holy Quran</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/45 via-transparent to-transparent"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
              DIVINE GUIDANCE
            </p>
            <h2
              className="mt-3 font-display font-medium text-[#F7F3E9] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', lineHeight: 1.15 }}
            >
              A Message for Every Heart
            </h2>
            <p className="mt-5 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[#A6A29A]">
              Explore the timeless words of the Holy Quran through an elegant digital experience
              designed to make reading, discovering, and reflecting easier.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(214,180,92,0.2)] border-t border-b border-[rgba(214,180,92,0.2)]">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[rgba(214,180,92,0.28)] bg-[#191919] text-[#D6B45C]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-base font-medium text-[#F7F3E9]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#A6A29A]">{item.subtitle}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
