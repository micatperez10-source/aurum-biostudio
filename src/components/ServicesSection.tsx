import React from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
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
    largerTitle: isEn
      ? 'Need a larger volume or batch-by-batch follow-up?'
      : '¿Necesitás analizar un volumen mayor o seguimiento por lote?',
    largerText: isEn
      ? 'After the Data Verdict, you can move to an expanded analysis or recurring data quality control, quoted according to the number of samples.'
      : 'Después del Veredicto podés pasar a un análisis ampliado o control recurrente de calidad de datos, cotizado a medida según cantidad de muestras.',
    largerCta: isEn ? 'Ask about a larger scope' : 'Consultar alcance mayor',
    exclusionsTitle: isEn
      ? 'What this service does NOT include'
      : 'Qué NO incluye este servicio',
    exclusions: isEn
      ? 'Clinical or patient data, medical diagnosis, identifiable human information, regulatory sign-off/license, or wet-lab work.'
      : 'Datos clínicos o de pacientes, diagnóstico médico, información humana identificable, firma/matrícula regulatoria ni trabajo de laboratorio húmedo (wet-lab).',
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
          <p className="mt-3 font-serif font-normal italic text-base leading-relaxed text-[#655A2A] sm:text-lg">
            {t.services.intro}
          </p>
        </div>

        {main && (
          <div className="mx-auto mt-10 max-w-xl sm:mt-12">
            <article
              id={`service-card-${main.id}`}
              className="flex flex-col rounded-2xl border-2 border-[#255643] bg-white p-6 shadow-[0_18px_40px_-24px_rgba(37,86,67,0.45)] sm:p-8"
            >
              <h3 className="font-serif text-2xl font-bold text-[#255643] sm:text-3xl">
                {main.title}
              </h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#2F3A36]">
                {main.description}
              </p>

              <div className="mt-5 border-b border-[#D9CFBE] pb-4">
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

              <ul className="mt-5 space-y-2.5 text-base font-medium text-[#2F3A36]">
                {main.features.map((feature, idx) => {
                  const isGuarantee = idx === main.features.length - 1;
                  return (
                    <li key={`${main.id}-f-${idx}`} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#255643]" aria-hidden="true" />
                      <span className={`leading-relaxed ${isGuarantee ? 'font-bold text-[#255643]' : ''}`}>{feature}</span>
                    </li>
                  );
                })}
              </ul>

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
            </article>
          </div>
        )}

        <div className="mx-auto mt-6 max-w-xl rounded-xl border border-[#D9CFBE] p-5 text-center">
          <h4 className="font-serif text-lg font-bold text-[#255643]">{copy.largerTitle}</h4>
          <p className="mt-2 text-sm font-medium leading-relaxed text-[#4A5550]">{copy.largerText}</p>
          <button
            type="button"
            onClick={() => onContactService('custom')}
            className="mt-3 cursor-pointer text-sm font-semibold text-[#255643] underline underline-offset-4 hover:text-[#1C4232]"
          >
            {copy.largerCta}
          </button>
        </div>

        <div className="mx-auto mt-6 flex max-w-xl items-start gap-2.5 rounded-xl border border-[#8B3A2E]/40 bg-[#8B3A2E]/5 p-4 text-sm font-semibold text-[#8B3A2E] shadow-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />

          <div>
            <span className="block font-serif text-base font-bold">
              {copy.exclusionsTitle}
            </span>

            <span className="mt-1 block font-normal leading-relaxed">
              {copy.exclusions}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
