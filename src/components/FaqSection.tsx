import React, { useState, useRef } from 'react';
import { ChevronDown, ChevronsUpDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/seo-data';

export const FaqSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  const toggleAll = () => {
    const next = !allExpanded;
    setAllExpanded(next);
    const items = sectionRef.current?.querySelectorAll('details');
    items?.forEach((el) => {
      el.open = next;
    });
  };

  const syncExpandedState = () => {
    const items = sectionRef.current?.querySelectorAll('details');
    if (!items || items.length === 0) return;
    setAllExpanded(Array.from(items).every((el) => el.open));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-extrabold text-anime-cream tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-base text-anime-cream/70">
              Click any question to expand the answer.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={allExpanded}
            onClick={toggleAll}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full bg-graphite-900/90 border border-anime-green/35 px-4 text-sm font-semibold text-anime-green hover:bg-graphite-850 transition-colors"
          >
            <ChevronsUpDown className="h-4 w-4" aria-hidden="true" />
            <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              className="m3-faq-item neo-glass-card"
              open={idx === 0}
              onToggle={syncExpandedState}
            >
              <summary className="m3-faq-summary">
                <span className="text-base sm:text-lg font-bold text-anime-cream leading-snug">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="m3-faq-chevron inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-anime-cream"
                >
                  <ChevronDown className="h-5 w-5" />
                </span>
              </summary>
              <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base leading-relaxed text-anime-cream/80">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
