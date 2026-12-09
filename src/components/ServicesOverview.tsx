import React from 'react';
import technicianImg from '../assets/images/technician_consultation_1792449412100.jpg';
import {
  Search,
  Layout,
  BarChart3,
  Flame,
  Wrench,
  MapPin,
  Building2,
} from 'lucide-react';
import { Language } from '../i18n';

interface ServicesOverviewProps {
  language: Language;
}

const COPY: Record<
  Language,
  {
    heading: string;
    subtitle: string;
    pillars: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    imageAlt: string;
    audienceHeading: string;
    audienceDesc: string;
    audiences: [string, string, string, string];
  }
> = {
  de: {
    heading: 'Relevante Anfragen statt ungenutzter Klicks.',
    subtitle:
      'Wir verbinden gezielte Google Ads mit fokussierten Landingpages und sauberer Erfolgsmessung – damit aus regionalen Suchanfragen echte Kundenkontakte entstehen.',
    pillars: [
      {
        title: 'Aktive Nachfrage abholen',
        desc: 'Erreichen Sie Eigentümer und Betriebe genau dann, wenn diese konkret nach einer Wärmepumpe, einem Heizungstausch oder einer lokalen Dienstleistung suchen.',
      },
      {
        title: 'Zur Anfrage führen',
        desc: 'Werbeklicks landen auf einer spezialisierten Landingpage statt auf einer allgemeinen Website – mit klarer Struktur und einfacher Kontaktaufnahme.',
      },
      {
        title: 'Messen & verbessern',
        desc: 'Relevante Conversions wie Formularanfragen und Anrufklicks werden erfasst, damit Kampagnen datenbasiert nachgeschärft werden können.',
      },
    ],
    imageAlt: 'Heizungs- und Wärmepumpeninstallateur im Beratungsgespräch vor Ort',
    audienceHeading:
      'Spezialisiert auf Heizung & Wärmepumpe – offen für regionale Fachbetriebe',
    audienceDesc:
      'Unser Fokus liegt auf Betrieben in Österreich und Slowenien, die konkrete Projektanfragen aus ihrer Region gewinnen möchten:',
    audiences: [
      'Heizung & Wärmepumpen',
      'Installations- & Handwerksbetriebe',
      'Lokale Dienstleister',
      'Regionale Fachunternehmen',
    ],
  },
  si: {
    heading: 'Ustrezna povpraševanja namesto neizkoriščenih klikov.',
    subtitle:
      'Povezujemo ciljane Google Ads oglase s fokusiranimi pristajalnimi stranmi in natančnim merjenjem rezultatov – da se regionalna iskanja spremenijo v prave stike strank.',
    pillars: [
      {
        title: 'Ujemite aktivno povpraševanje',
        desc: 'Dosezite lastnike nepremičnin in podjetja natančno takrat, ko konkretno iščejo toplotno črpalko, menjavo ogrevanja ali lokalno strokovno storitev.',
      },
      {
        title: 'Usmerite k povpraševanju',
        desc: 'Kliki na oglase vodijo na specializirano pristajalno stran namesto na splošno spletno mesto – z jasno strukturo in enostavnim oddajanjem povpraševanja.',
      },
      {
        title: 'Merite in izboljšujte',
        desc: 'Beležijo se ključne konverzije, kot so oddani obrazci in kliki za klic, kar omogoča sprotno izboljševanje kampanj na podlagi podatkov.',
      },
    ],
    imageAlt: 'Monter ogrevanja in toplotnih črpalk na svetovanju pri stranki na lokaciji',
    audienceHeading:
      'Specializirani za ogrevanje in toplotne črpalke – odprti tudi za druga regionalna podjetja',
    audienceDesc:
      'Osredotočeni smo na podjetja v Avstriji in Sloveniji, ki želijo pridobivati konkretna projektna povpraševanja iz svoje regije:',
    audiences: [
      'Ogrevanje in toplotne črpalke',
      'Inštalaterska in obrtniška podjetja',
      'Lokalni ponudniki storitev',
      'Regionalna strokovna podjetja',
    ],
  },
};

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({ language }) => {
  const t = COPY[language];

  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF] text-[#122526] relative">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#122526]/80 font-['Montserrat']">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">

          <div className="p-7 rounded-[28px] bg-[#EEF8F8] border border-[#57BBBD]/30 hover:border-[#57BBBD] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#57BBBD] flex items-center justify-center text-[#122526] mb-5 shadow-sm">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-['Lilita_One'] text-2xl text-[#122526] mb-2">
              {t.pillars[0].title}
            </h3>
            <p className="text-sm text-[#122526]/80 font-['Montserrat'] leading-relaxed">
              {t.pillars[0].desc}
            </p>
          </div>

          <div className="p-7 rounded-[28px] bg-[#EEF8F8] border border-[#57BBBD]/30 hover:border-[#57BBBD] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#FF9F1C] flex items-center justify-center text-[#122526] mb-5 shadow-sm">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="font-['Lilita_One'] text-2xl text-[#122526] mb-2">
              {t.pillars[1].title}
            </h3>
            <p className="text-sm text-[#122526]/80 font-['Montserrat'] leading-relaxed">
              {t.pillars[1].desc}
            </p>
          </div>

          <div className="p-7 rounded-[28px] bg-[#EEF8F8] border border-[#57BBBD]/30 hover:border-[#57BBBD] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#122526] flex items-center justify-center text-[#57BBBD] mb-5 shadow-sm">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="font-['Lilita_One'] text-2xl text-[#122526] mb-2">
              {t.pillars[2].title}
            </h3>
            <p className="text-sm text-[#122526]/80 font-['Montserrat'] leading-relaxed">
              {t.pillars[2].desc}
            </p>
          </div>

        </div>

        {/* Who we help split block */}
        <div className="rounded-[36px] bg-[#F8F8F8] border-2 border-slate-200/80 p-7 sm:p-11 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Image */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] overflow-hidden shadow-lg border-2 border-white">
                <img
                  src={technicianImg}
                  alt={t.imageAlt}
                  className="w-full h-64 sm:h-72 object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Target Audience List */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h3 className="font-['Lilita_One'] text-2xl sm:text-3xl text-[#122526] mb-3">
                {t.audienceHeading}
              </h3>
              <p className="text-sm sm:text-base text-[#122526]/80 font-['Montserrat'] mb-6 leading-relaxed">
                {t.audienceDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-['Montserrat'] text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                  <Flame className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                  <span className="font-semibold text-[#122526]">{t.audiences[0]}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                  <Wrench className="w-4 h-4 text-[#57BBBD] shrink-0" />
                  <span className="font-semibold text-[#122526]">{t.audiences[1]}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                  <MapPin className="w-4 h-4 text-[#57BBBD] shrink-0" />
                  <span className="font-semibold text-[#122526]">{t.audiences[2]}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200">
                  <Building2 className="w-4 h-4 text-[#57BBBD] shrink-0" />
                  <span className="font-semibold text-[#122526]">{t.audiences[3]}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

