import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How many Surahs are in the Holy Quran?',
    answer: 'The Holy Quran contains 114 Surahs.',
  },
  {
    question: 'What is a Surah?',
    answer: 'A Surah is a chapter of the Holy Quran.',
  },
  {
    question: 'Can I explore all 114 Surahs?',
    answer: 'Yes. Use the Surah directory to explore the complete collection in order.',
  },
  {
    question: 'Can I read the Quran on mobile?',
    answer:
      'Yes. The website is designed to work across smartphones, tablets, and desktop devices.',
  },
  {
    question: 'Can I listen to Quran recitations?',
    answer:
      'Audio playback is available for Surahs when a verified recitation source is connected and accessible.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#090909] py-20 sm:py-24 border-t border-[rgba(214,180,92,0.16)]"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B45C]">
            GUIDANCE &amp; HELP
          </p>
          <h2
            className="mt-3 font-display font-medium text-[#F7F3E9]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', lineHeight: 1.15 }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[rgba(214,180,92,0.2)] border-t border-b border-[rgba(214,180,92,0.2)]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#E7CC83] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B45C]"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-[#F7F3E9]">
                      {item.question}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[rgba(214,180,92,0.25)] text-[#D6B45C]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-10 text-[15px] sm:text-base leading-relaxed text-[#A6A29A]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
