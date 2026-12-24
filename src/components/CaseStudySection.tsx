import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_EMAIL } from '../data/contact';

interface CaseStudySectionProps {
  lang: Language;
  onContactService: (serviceId: string) => void;
}

export const CaseStudySection: React.FC<CaseStudySectionProps> = ({ lang }) => {
  const [activeFigureIndex, setActiveFigureIndex] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = TRANSLATIONS[lang].caseStudy;
  const activeFigure = t.figures[activeFigureIndex] ?? t.figures[0];

  const selectFigure = (index: number, focusTab = false) => {
    setActiveFigureIndex(index);
    if (focusTab) {
      tabRefs.current[index]?.focus();
    }
  };

  const showPreviousFigure = () => {
    selectFigure((activeFigureIndex - 1 + t.figures.length) % t.figures.length);
  };

  const showNextFigure = () => {
    selectFigure((activeFigureIndex + 1) % t.figures.length);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectFigure((activeFigureIndex + 1) % t.figures.length, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectFigure((activeFigureIndex - 1 + t.figures.length) % t.figures.length, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectFigure(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectFigure(t.figures.length - 1, true);
    }
  };

  const openLightbox = () => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setLightboxOpen(true);
  };

  const renderFigureTabs = (figures: typeof t.figures, startIndex: number) =>
    figures.map((figure, offset) => {
      const index = startIndex + offset;

      return (
        <button
          key={figure.src}
          ref={(element) => {
            tabRefs.current[index] = element;
          }}
          type="button"
          role="tab"
          id={`case-figure-tab-${index}`}
          aria-selected={index === activeFigureIndex}
          aria-controls="case-figure-panel"
          tabIndex={index === activeFigureIndex ? 0 : -1}
          onClick={() => selectFigure(index)}
          className={`case-mono -mb-px whitespace-nowrap border-b-2 pb-3 pt-1 text-[10px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87634] sm:text-[11px] ${
            index === activeFigureIndex
              ? 'border-[#1E4637] text-[#1E4637]'
              : 'border-transparent text-[#52605B] hover:text-[#1E4637]'
          }`}
        >
          {figure.tabLabel}
        </button>
      );
    });

  useEffect(() => {
    if (!lightboxOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        setActiveFigureIndex((index) => (index + 1) % t.figures.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveFigureIndex((index) => (index - 1 + t.figures.length) % t.figures.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [lightboxOpen, t.figures.length]);

  return (
    <section id="case-study" aria-labelledby="case-study-title" className="bg-[#DDD6C9] py-14 sm:py-20">
      <style>{`
        .case-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }

        .case-accordion-summary {
          list-style: none;
        }

        .case-accordion-summary::-webkit-details-marker {
          display: none;
        }

        .case-accordion-plus {
          transition: transform 180ms ease;
        }

        details[open] .case-accordion-plus {
          transform: rotate(45deg);
        }

        @keyframes caseFigureEnter {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .case-figure-enter {
          animation: caseFigureEnter 220ms ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .case-figure-enter {
            animation: none;
          }

          .case-accordion-plus {
            transition: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="case-refined">
          <header className="case-refined-head">
            <p className="case-refined-tag">{t.tag}</p>
            <h2 id="case-study-title" className="case-refined-title">
              {t.title}
            </h2>
            <p className="case-refined-note">{t.nonSensitiveNote}</p>
          </header>

          <ol className="case-refined-rows">
            <li className="case-refined-row">
              <span className="case-refined-label">{t.caseRowLabels[0]}</span>
              <div className="case-refined-body">
                <p>{t.contextItems[0]}</p>
              </div>
            </li>
            <li className="case-refined-row">
              <span className="case-refined-label">{t.caseRowLabels[1]}</span>
              <div className="case-refined-body">
                <p>{t.verdictText}</p>
              </div>
            </li>
            <li className="case-refined-row">
              <span className="case-refined-label">{t.caseRowLabels[2]}</span>
              <div className="case-refined-body">
                <p>{t.decisionText}</p>
                <span className="case-refined-repro">{t.reproducibleNote}</span>
              </div>
            </li>
          </ol>

          <p className="case-refined-foot">
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.viabilityLink)}`}>
              {t.viabilityLink}
            </a>
          </p>
        </div>

        <div className="case-legacy">
        <header className="max-w-3xl">
          <p className="case-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#A87634] sm:text-[11px]">
            {t.tag}
          </p>
          <span className="case-mono mt-3 inline-flex border border-[#A87634]/50 bg-[#FAF7F0] px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#A87634]">
            {t.badge}
          </span>
          <h2
            className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-[#1E4637] sm:text-4xl"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52605B] sm:text-base">{t.neutralNote}</p>
        </header>

        <article className="mt-8 border border-[#DCD3C2] bg-[#FAF7F0] p-6 sm:p-8 lg:p-10">
          <div className="border-b border-[#DCD3C2] pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-serif text-xl font-bold text-[#1E4637] sm:text-2xl">{t.verdictTitle}</h3>
              <span className="case-mono border border-[#A87634]/50 px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#A87634]">
                {t.verdictBadge}
              </span>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#222B28] sm:text-base">{t.verdictText}</p>
            <div className="mt-5 border-l-[3px] border-[#A87634] pl-4">
              <p className="text-sm leading-relaxed text-[#52605B]">
                <span className="font-semibold text-[#1E4637]">{t.decisionLabel}: </span>
                {t.decisionText}
              </p>
            </div>
          </div>

          <div className="border-b border-[#DCD3C2] py-6">
            <div className="case-tabs-wrap">
              <div>
                <p className="case-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#52605B]">
                  {t.realDataLabel} · Example qPCR.xlsx
                </p>
                <div className="-mx-1 mt-2 overflow-x-auto px-1">
                  <div
                    role="tablist"
                    aria-label={`${t.realDataLabel} · Example qPCR.xlsx`}
                    className="flex min-w-max items-center gap-6 border-b border-[#DCD3C2]"
                    onKeyDown={handleTabKeyDown}
                  >
                    {renderFigureTabs(t.figures.slice(0, 3), 0)}
                  </div>
                </div>
              </div>

              <div>
                <p className="case-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#52605B]">
                  {t.simulatedLabel} · Scenario 7
                </p>
                <div className="-mx-1 mt-2 overflow-x-auto px-1">
                  <div
                    role="tablist"
                    aria-label={`${t.simulatedLabel} · Scenario 7`}
                    className="flex min-w-max items-center gap-6 border-b border-[#DCD3C2]"
                    onKeyDown={handleTabKeyDown}
                  >
                    {renderFigureTabs(t.figures.slice(3), 3)}
                  </div>
                </div>
              </div>
            </div>

            <div
              key={activeFigure.src}
              id="case-figure-panel"
              role="tabpanel"
              aria-labelledby={`case-figure-tab-${activeFigureIndex}`}
              className="case-figure-enter mt-5"
            >
              <figure>
                <button
                  type="button"
                  onClick={openLightbox}
                  className="block w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87634]"
                  aria-label={`${t.expandFigure}: ${activeFigure.alt}`}
                >
                  <img
                    src={activeFigure.src}
                    alt={activeFigure.alt}
                    loading="eager"
                    decoding="async"
                    className="mx-auto h-auto w-full"
                  />
                </button>
                <figcaption className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-[#52605B] sm:text-sm">{activeFigure.shortCaption}</p>
                  <button
                    type="button"
                    onClick={openLightbox}
                    className="case-mono inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start text-[10px] uppercase tracking-[0.12em] text-[#A87634] transition-colors hover:text-[#1E4637] sm:self-auto"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.expandFigure}</span>
                  </button>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="border-b border-[#DCD3C2] py-6">
            <p className="case-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#52605B]">
              {t.comparisonTitle}
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-[1.5px] border-[#1E4637]">
                    {t.comparisonHeaders.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="case-mono px-0 py-2.5 pr-4 text-left text-[10px] font-medium uppercase tracking-[0.12em] text-[#52605B] last:pr-0"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.comparisonRows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-[#DCD3C2] last:border-b-0">
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className={`px-0 py-3 pr-4 align-top last:pr-0 ${
                            cellIndex === 0 ? 'font-semibold text-[#1E4637]' : ''
                          } ${cellIndex >= 1 ? 'tabular-nums text-[#222B28]' : ''} ${
                            cellIndex >= 4 ? 'case-mono text-[11px] leading-relaxed text-[#52605B]' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <details className="group case-accordion">
            <summary className="case-accordion-summary flex cursor-pointer items-center justify-between gap-4 py-1 text-sm font-semibold text-[#1E4637] transition-colors hover:text-[#A87634]">
              <span>{t.accordionSummary}</span>
              <span className="case-accordion-indicator case-mono" aria-hidden="true">
                <span className="case-accordion-open">−</span>
                <span className="case-accordion-closed">+</span>
              </span>
            </summary>

            <div className="case-accordion-body">
              <div className="case-accordion-grid">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1E4637]">{t.contextTitle}</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#222B28]">
                    {t.contextItems.map((item, index) => (
                      <li key={index} className="flex gap-2.5">
                        <span className="mt-2 h-px w-3 shrink-0 bg-[#A87634]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1E4637]">{t.risksTitle}</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#222B28]">
                    {t.risks.map((risk, index) => (
                      <li key={index} className="flex gap-2.5">
                        <span className="mt-2 h-px w-3 shrink-0 bg-[#A87634]" aria-hidden="true" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="case-accordion-next">
                <h4 className="font-serif text-lg font-bold text-[#1E4637]">{t.nextTitle}</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#222B28]">
                  {t.nextSteps.map((step, index) => (
                    <li key={index} className="flex gap-2.5">
                      <span className="mt-2 h-px w-3 shrink-0 bg-[#A87634]" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="case-accordion-source">
                <span className="font-semibold text-[#222B28]">{t.sourceLabel}: </span>
                {t.sourceText}
              </p>
            </div>
          </details>
        </article>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1E4637]/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-lightbox-title"
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#DCD3C2] bg-[#FAF7F0]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#DCD3C2] px-4 py-3">
              <div className="min-w-0">
                <p id="case-lightbox-title" className="truncate font-serif text-sm font-bold text-[#1E4637] sm:text-base">
                  {activeFigure.tabLabel}
                </p>
                <p className="case-mono text-[11px] text-[#52605B]">
                  {activeFigureIndex + 1} / {t.figures.length}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={showPreviousFigure}
                  aria-label={t.previousFigure}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#DCD3C2] text-[#1E4637] transition-colors hover:border-[#A87634] hover:text-[#A87634]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNextFigure}
                  aria-label={t.nextFigure}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#DCD3C2] text-[#1E4637] transition-colors hover:border-[#A87634] hover:text-[#A87634]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label={t.closeLightbox}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#DCD3C2] text-[#1E4637] transition-colors hover:border-[#A87634] hover:text-[#A87634]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-[#FAF7F0] p-3 sm:p-5">
              <img
                key={activeFigure.src}
                src={activeFigure.src}
                alt={activeFigure.alt}
                className="case-figure-enter mx-auto h-auto max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <p className="border-t border-[#DCD3C2] px-4 py-3 text-xs leading-relaxed text-[#52605B] sm:text-sm">
              {activeFigure.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
