import React from 'react';
import { BookOpen, Compass, Headphones } from 'lucide-react';

const BENEFITS = [
  {
    icon: Compass,
    title: 'Explore the Quran',
    description:
      'Discover the complete collection of 114 Surahs through a clean and organized reading experience.',
  },
  {
    icon: BookOpen,
    title: 'Read with Clarity',
    description:
      'Enjoy an accessible interface designed for comfortable reading and reflection.',
  },
  {
    icon: Headphones,
    title: 'Listen and Reflect',
    description:
      'Where verified recitations are available, experience the beauty of Quranic audio.',
  },
];

export const LearningBenefits: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#111111] py-20 sm:py-24 border-t border-[rgba(214,180,92,0.16)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
            DESIGNED FOR REFLECTION
          </p>
          <h2
            className="mt-3 font-display font-medium text-[#F7F3E9] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', lineHeight: 1.15 }}
          >
            Discover, Read, Reflect
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-lg border border-[rgba(214,180,92,0.22)] bg-[#141414] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(214,180,92,0.45)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[rgba(214,180,92,0.3)] bg-[#090909] text-[#D6B45C]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium text-[#F7F3E9]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A6A29A]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
