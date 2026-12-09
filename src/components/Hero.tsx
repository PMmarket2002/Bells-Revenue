import React from 'react';
import heroHeatpumpImg from '../assets/images/hero_austrian_heatpump_home_1792449410978.jpg';
import { ArrowRight, CheckCircle2, Search, Layout, MessageSquare } from 'lucide-react';
import { Language } from '../i18n';

interface HeroProps {
  language: Language;
  onPrimaryCtaClick: () => void;
  onSecondaryCtaClick: () => void;
}

const COPY: Record<
  Language,
  {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    bullets: [string, string, string];
    browserTitle: string;
    imageAlt: string;
    cardBadge: string;
    cardSubtitle: string;
    cardButton: string;
    flowHeading: string;
    flowSteps: [
      { title: string; sub: string },
      { title: string; sub: string },
      { title: string; sub: string },
    ];
  }
> = {
  de: {
    headline: 'Mehr Anfragen für Ihren Heizungs- und Wärmepumpenbetrieb.',
    subheadline:
      'Mit gezielten Google Ads und einer überzeugenden Landingpage erreichen Sie Menschen, die aktiv nach einer neuen Heizung oder Wärmepumpe suchen.',
    primaryCta: 'Kostenloses Erstgespräch anfragen',
    secondaryCta: 'Demo ansehen',
    bullets: [
      'Fokus Heizung, Wärmepumpe & Fachbetriebe',
      'Messbare Anfragen in Ihrer Region',
      'Klarer Ablauf ohne Fachchinesisch',
    ],
    browserTitle: 'Arbeitsprobe: Heizungs-Landingpage',
    imageAlt:
      'Vorschau einer modernen Landingpage für einen Heizungs- und Wärmepumpenbetrieb in Österreich',
    cardBadge: 'Demo-Vorschau · Österreich & Slowenien',
    cardSubtitle: 'Wärmepumpe & Heizungstausch vor Ort',
    cardButton: 'Ansehen',
    flowHeading: 'So greift alles ineinander',
    flowSteps: [
      { title: 'Google Ads', sub: 'Aktive Suche' },
      { title: 'Landingpage', sub: 'Klares Angebot' },
      { title: 'Anfrage', sub: 'Direkter Kontakt' },
    ],
  },
  si: {
    headline: 'Več povpraševanj za vaše podjetje za ogrevanje in toplotne črpalke.',
    subheadline:
      'S ciljanimi Google Ads oglasi in prepričljivo pristajalno stranjo dosežete ljudi, ki aktivno iščejo novo ogrevanje ali toplotno črpalko.',
    primaryCta: 'Zahtevajte brezplačni uvodni posvet',
    secondaryCta: 'Oglejte si demo',
    bullets: [
      'Fokus: ogrevanje, toplotne črpalke in strokovni izvajalci',
      'Merljiva povpraševanja v vaši regiji',
      'Jasen potek brez zapletenega žargona',
    ],
    browserTitle: 'Delovni vzorec: pristajalna stran za ogrevanje',
    imageAlt:
      'Predogled sodobne pristajalne strani za podjetje za ogrevanje in toplotne črpalke',
    cardBadge: 'Demo predogled · Avstrija in Slovenija',
    cardSubtitle: 'Toplotne črpalke in menjava ogrevanja na terenu',
    cardButton: 'Ogled',
    flowHeading: 'Kako se vse poveže v celoto',
    flowSteps: [
      { title: 'Google Ads', sub: 'Aktivno iskanje' },
      { title: 'Pristajalna stran', sub: 'Jasna ponudba' },
      { title: 'Povpraševanje', sub: 'Neposreden stik' },
    ],
  },
};

export const Hero: React.FC<HeroProps> = ({
  language,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
}) => {
  const t = COPY[language];

  return (
    <section className="relative overflow-hidden bg-[#57BBBD] text-[#122526] pt-10 pb-14 lg:pt-16 lg:pb-22 border-b-4 border-[#122526]/10">
      {/* Decorative Swoop-style subtle ambient circles */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#122526]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-['Lilita_One'] text-[#122526] leading-[1.1] tracking-tight mb-4 sm:mb-5 text-balance">
              {t.headline}
            </h1>

            {/* Concise Supporting Text */}
            <p className="text-base sm:text-xl text-[#122526]/90 font-['Montserrat'] leading-relaxed mb-7 max-w-xl font-medium">
              {t.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-7">
              <button
                type="button"
                onClick={onPrimaryCtaClick}
                className="btn-swoop-primary group !text-base sm:!text-lg !py-3.5 !px-7 shadow-xl lg:!bg-[#122526] lg:!text-white lg:hover:!bg-[#1c383a]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onSecondaryCtaClick}
                className="btn-swoop-outline !text-base sm:!text-lg !py-3 !px-6 !bg-white/90 hover:!bg-[#122526] hover:!text-white"
              >
                {t.secondaryCta}
              </button>
            </div>

            {/* Quick 3 Value Points */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs sm:text-sm font-semibold text-[#122526]/85 font-['Montserrat']">
              {t.bullets.map((bullet, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#122526] shrink-0" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Visual Column: Heating Landing Page Preview + Simple 3-Step Flow */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Swoop frame backdrop */}
              <div
                className="absolute -inset-3 rounded-[36px] bg-[#122526] rotate-2 -z-10 shadow-xl opacity-90"
                aria-hidden="true"
              />

              <div className="rounded-[30px] overflow-hidden shadow-2xl border-4 border-white bg-white">
                {/* Browser Preview Top Bar */}
                <div className="bg-[#122526] px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#57BBBD]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF9F1C]" />
                  </div>
                  <span className="text-[11px] text-slate-300 font-['Montserrat'] font-semibold">
                    {t.browserTitle}
                  </span>
                </div>

                {/* Authentic Austrian Heat Pump Home Image */}
                <div className="relative">
                  <img
                    src={heroHeatpumpImg}
                    alt={t.imageAlt}
                    className="w-full h-56 sm:h-64 object-cover"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div className="bg-[#EEF8F8] px-4 py-3 border-t border-slate-200 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#1F6B6F]">
                        {t.cardBadge}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#122526]">
                        {t.cardSubtitle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onSecondaryCtaClick}
                      className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#122526] text-white hover:bg-[#1F6B6F] transition-colors shrink-0 cursor-pointer"
                    >
                      {t.cardButton}
                    </button>
                  </div>
                </div>

                {/* Simple Visual Flow: Google Ads -> Landingpage -> Kundenanfrage */}
                <div className="p-4 bg-white border-t border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#43A4AA] mb-2.5 text-center font-['Montserrat']">
                    {t.flowHeading}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center font-['Montserrat']">
                    <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                      <Search className="w-4 h-4 text-[#122526] mx-auto mb-1" />
                      <div className="text-[11px] font-bold text-[#122526]">{t.flowSteps[0].title}</div>
                      <div className="text-[10px] text-slate-500 leading-tight">{t.flowSteps[0].sub}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#EEF8F8] border border-[#57BBBD]/40">
                      <Layout className="w-4 h-4 text-[#1F6B6F] mx-auto mb-1" />
                      <div className="text-[11px] font-bold text-[#122526]">{t.flowSteps[1].title}</div>
                      <div className="text-[10px] text-slate-500 leading-tight">{t.flowSteps[1].sub}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8F8F8] border border-slate-200">
                      <MessageSquare className="w-4 h-4 text-[#FF9F1C] mx-auto mb-1" />
                      <div className="text-[11px] font-bold text-[#122526]">{t.flowSteps[2].title}</div>
                      <div className="text-[10px] text-slate-500 leading-tight">{t.flowSteps[2].sub}</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

