import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ServicesSectionProps {
  lang: Language;
  onOpenDataReview: () => void;
  onOpenAnalysisReport: () => void;
  onContactService: (serviceId: string) => void;
  onOpenOngoingSupport: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onContactService,
}) => {
  const t = TRANSLATIONS[lang];
  const isEn = lang === 'en';
  const main = t.services.packages.find((p) => p.id === 'data-verdict');

  const copy = {
    founder: isEn
      ? 'Founding price (first 3 projects in exchange for a short testimonial) · Regular price: US$ 300'
      : 'Precio fundador (primeros 3 proyectos a cambio de testimonio breve) · Precio regular: US$ 300',
  };

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-36 overflow-visible bg-[#DDD6C9] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#255643] sm:text-sm">
            {t.services.tag}
          </p>
          <h2
            id="services-title"
            className="mt-3 font-serif text-2xl font-bold tracking-tight text-[#255643] sm:text-3xl md:text-4xl"
          >
            {t.services.title}
          </h2>
        </div>

        {main && (
          <div className="sv-container mx-auto mt-10 max-w-xl sm:mt-12">
            <article
              id={`service-card-${main.id}`}
              className="flex flex-col rounded-2xl border-2 border-[#255643] bg-white p-6 shadow-[0_18px_40px_-24px_rgba(37,86,67,0.45)] sm:p-8"
            >
              <div className="sv-left">
                <p className="text-base font-medium leading-relaxed text-[#2F3A36]">
                  {main.description}
                </p>

                <div className="sv-price">
                  <span className="lining-nums block font-serif text-3xl font-bold text-[#255643]">
                    {main.price}
                  </span>
                  {main.timeline && (
                    <span className="mt-1.5 block text-sm font-semibold text-[#4A5550]">
                      {main.timeline}
                    </span>
                  )}
                  <span className="mt-1.5 block text-sm font-medium text-[#655A2A]">
                    {copy.founder}
                  </span>
                </div>

                <button
                  id="service-main-cta"
                  type="button"
                  onClick={() => onContactService(main.id)}
                  aria-haspopup="dialog"
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#255643] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1C4232]"
                >
                  <span>{main.ctaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="sv-guarantee text-base font-medium leading-relaxed text-[#2F3A36]">
                  {t.services.guarantee}
                </p>
              </div>

              <div className="sv-right">
                <ul className="space-y-2.5 text-base font-medium text-[#2F3A36]">
                  {main.features.map((feature, idx) => (
                    <li key={`${main.id}-f-${idx}`} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#255643]" aria-hidden="true" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        )}

        <div className="sv-foot">
          <p className="sv-foot-note">{t.services.footerExclusions}</p>
          <button
            type="button"
            onClick={() => onContactService('custom')}
            className="sv-foot-link"
          >
            {t.services.footerLink}
          </button>
        </div>

      </div>
    </section>
  );
};
