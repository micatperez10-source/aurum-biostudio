import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Sparkles,
  Clock,
  Shield,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CONTACT_EMAIL } from '../data/contact';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const scrollToContact = () => {
    const el = document.getElementById('contact');

    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatYouGet = t.whatIDo.items;
  const viabilityMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    t.hero.viabilityMailSubject,
  )}&body=${encodeURIComponent(t.hero.viabilityMailBody)}`;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#DDD6C9] pt-12 pb-20 sm:pt-16 sm:pb-28"
    >
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="mx-auto max-w-4xl text-4xl font-serif font-medium leading-[1.1] tracking-tight text-[#3B5745] sm:text-5xl md:text-6xl lg:text-7xl">
          {t.hero.title}
          {t.hero.titleHighlight && (
            <>
              {' '}
              <span className="mt-1 block font-normal italic text-[#958965]">
                {t.hero.titleHighlight}
              </span>
            </>
          )}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-sans text-lg font-medium leading-relaxed text-[#827D75] sm:text-xl md:text-2xl">
          {t.hero.subtitle}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10">
          <a
            id="hero-cta-btn"
            href={viabilityMailto}
            className="inline-flex transform cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#255643] px-8 py-4 text-lg font-semibold text-[#E6E4DF] shadow-md transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg"
          >
            <span>{t.hero.ctaButton}</span>
            <ArrowRight
              className="h-5 w-5 text-[#958965]"
              aria-hidden="true"
            />
          </a>

          <p className="flex items-center justify-center gap-1.5 text-base font-medium text-[#827D75]">
            <Clock
              className="inline-block h-4 w-4 text-[#BFA690]"
              aria-hidden="true"
            />
            <span>{t.hero.ctaNote}</span>
          </p>

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[#E6E4DF] bg-[#DDD6C9] px-8 py-4 text-lg font-semibold text-[#255643] transition-colors hover:brightness-110"
          >
            <span>{t.hero.secondaryCtaButton}</span>
          </button>

          <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-[#827D75] sm:text-sm">
            <Sparkles
              className="h-3.5 w-3.5 text-[#BFA690]"
              aria-hidden="true"
            />
            <span>{t.hero.eyebrow}</span>
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-[#E6E4DF] bg-[#DDD6C9] p-4 text-left shadow-sm sm:mt-16 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#E6E4DF] pb-4 text-base text-[#827D75]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#255643]" />
              <span className="font-sans font-semibold text-[#827D75]">
                {t.whatIDo.title}
              </span>
            </div>

            <span className="hidden font-sans text-base text-[#827D75] sm:inline">
              Aurum BioStudio • Data Analysis
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-4 text-base md:grid-cols-3">
            <div className="space-y-1.5 rounded-xl border border-[#E6E4DF]/60 bg-[#DDD6C9] p-3.5">
              <div className="flex items-center gap-1.5 font-sans text-base font-semibold text-[#827D75]">
                <BarChart3
                  className="h-4 w-4 text-[#255643]"
                  aria-hidden="true"
                />
                <span>{whatYouGet[0]?.title}</span>
              </div>

              <p className="font-sans text-base leading-relaxed text-[#827D75]">
                {whatYouGet[0]?.description}
              </p>
            </div>

            <div className="space-y-1.5 rounded-xl border border-[#E6E4DF]/60 bg-[#DDD6C9] p-3.5">
              <div className="flex items-center gap-1.5 font-sans text-base font-semibold text-[#827D75]">
                <CheckCircle
                  className="h-4 w-4 text-[#255643]"
                  aria-hidden="true"
                />
                <span>{whatYouGet[1]?.title}</span>
              </div>

              <p className="font-sans text-base leading-relaxed text-[#827D75]">
                {whatYouGet[1]?.description}
              </p>
            </div>

            <div className="space-y-1.5 rounded-xl border border-[#E6E4DF]/60 bg-[#DDD6C9] p-3.5">
              <div className="flex items-center gap-1.5 font-sans text-base font-semibold text-[#827D75]">
                <Shield
                  className="h-4 w-4 text-[#255643]"
                  aria-hidden="true"
                />
                <span>{whatYouGet[2]?.title}</span>
              </div>

              <p className="font-sans text-base leading-relaxed text-[#827D75]">
                {whatYouGet[2]?.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};