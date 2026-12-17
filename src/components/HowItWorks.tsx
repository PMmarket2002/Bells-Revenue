import React from 'react';
import { Compass, Layout, ShieldCheck, BarChart3, ArrowRight } from 'lucide-react';
import { Language } from '../i18n';

interface HowItWorksProps {
  language: Language;
}

const COPY: Record<
  Language,
  {
    heading: string;
    subtitle: string;
    stepPrefix: string;
    stepMid: string;
    steps: Array<{
      step: string;
      title: string;
      desc: string;
      icon: typeof Compass;
      color: string;
    }>;
    deliverablesTitle: string;
    deliverablesDesc: string;
    evaluationTitle: string;
    evaluationDesc: string;
  }
> = {
  de: {
    heading: 'Klare Leistungen. Nachvollziehbare Ergebnisse.',
    subtitle:
      'Sie wissen, welche Leistungen vereinbart sind, wie Ihr Werbebudget eingesetzt wird und welche Ergebnisse gemessen werden. Wir konzentrieren uns auf die Maßnahmen, die für Ihren Heizungsbetrieb relevant sind.',
    stepPrefix: 'Schritt ',
    stepMid: ' von 4',
    steps: [
      {
        step: '01',
        title: 'Betrieb & Ziele verstehen',
        desc: 'Wir klären Ihre Leistungen, Ihre Zielregion und welche Kundenanfragen für Ihren Alltag wirklich passend sind.',
        icon: Compass,
        color: '#57BBBD',
      },
      {
        step: '02',
        title: 'Strategie & Landingpage',
        desc: 'Wir entwickeln die passende Google-Ads-Struktur sowie eine klare Landingpage – abgestimmt auf Ihren Betrieb.',
        icon: Layout,
        color: '#FF9F1C',
      },
      {
        step: '03',
        title: 'Tracking & Freigabe',
        desc: 'Wir richten sauberes Conversion-Tracking ein. Erst nach Ihrer Ansicht und Freigabe geht die Kampagne live.',
        icon: ShieldCheck,
        color: '#122526',
      },
      {
        step: '04',
        title: 'Auswerten & optimieren',
        desc: 'Wir beobachten Suchbegriffe sowie reale Anfragen und schärfen Anzeigen und Seite anhand der Daten nach.',
        icon: BarChart3,
        color: '#57BBBD',
      },
    ],
    deliverablesTitle: 'Was Sie konkret erhalten',
    deliverablesDesc:
      'Eine einsatzbereite Landingpage, eine sauber strukturierte Google-Ads-Kampagne in Ihrem eigenen Konto und klar eingerichtete Conversion-Ereignisse – vor dem Start anhand unserer Arbeitsprobe nachvollziehbar.',
    evaluationTitle: 'Wie Erfolg beurteilt wird',
    evaluationDesc:
      'Nicht über leere Impressionen, sondern über echte Kontaktanfragen, Anrufklicks, Kosten pro Anfrage und Ihre Rückmeldung zur Qualität der Gespräche.',
  },
  si: {
    heading: 'Jasne storitve. Sledljivi rezultati.',
    subtitle:
      'Vedno veste, katere storitve so dogovorjene, kako se porablja vaš oglaševalski proračun in kateri rezultati se merijo. Osredotočamo se na ukrepe, ki so pomembni za vaše ogrevalno podjetje.',
    stepPrefix: 'Korak ',
    stepMid: ' od 4',
    steps: [
      {
        step: '01',
        title: 'Razumevanje podjetja in ciljev',
        desc: 'Opredelimo vaše storitve, ciljno regijo in kakšna povpraševanja so za vaše vsakodnevno delo zares ustrezna.',
        icon: Compass,
        color: '#57BBBD',
      },
      {
        step: '02',
        title: 'Strategija in pristajalna stran',
        desc: 'Pripravimo ustrezno strukturo Google Ads oglasov in jasno pristajalno stran – prilagojeno vašemu podjetju.',
        icon: Layout,
        color: '#FF9F1C',
      },
      {
        step: '03',
        title: 'Sledenje in potrditev',
        desc: 'Nastavimo zanesljivo sledenje konverzijam. Kampanja se zažene šele po vašem pregledu in potrditvi.',
        icon: ShieldCheck,
        color: '#122526',
      },
      {
        step: '04',
        title: 'Analiza in optimizacija',
        desc: 'Spremljamo iskalne pojme in dejanska povpraševanja ter na podlagi podatkov sprotno izboljšujemo oglase in stran.',
        icon: BarChart3,
        color: '#57BBBD',
      },
    ],
    deliverablesTitle: 'Kaj konkretno prejmete',
    deliverablesDesc:
      'Pripravljeno pristajalno stran, pregledno urejeno Google Ads kampanjo v vašem lastnem računu ter natančno nastavljene dogodke konverzij – vse preverljivo že pred zagonom prek našega delovnega vzorca.',
    evaluationTitle: 'Kako ocenjujemo uspeh',
    evaluationDesc:
      'Ne prek praznih prikazov, temveč prek dejanskih oddanih povpraševanj, klikov za klic, stroška na povpraševanje in vaše povratne informacije o kakovosti pogovorov.',
  },
};

export const HowItWorks: React.FC<HowItWorksProps> = ({ language }) => {
  const t = COPY[language];

  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-[#F8F8F8] text-[#122526] relative">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#122526]/80 font-['Montserrat']">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative mb-10">
          {t.steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-[32px] p-7 border-2 border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="font-['Lilita_One'] text-4xl"
                      style={{ color: item.color }}
                    >
                      {item.step}
                    </span>
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center"
                      style={{
                        backgroundColor: item.color,
                        color: item.color === '#FF9F1C' ? '#122526' : '#FFFFFF',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-['Lilita_One'] text-xl text-[#122526] mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#122526]/80 font-['Montserrat'] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>
                    {t.stepPrefix}
                    {idx + 1}
                    {t.stepMid}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#57BBBD]" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Deliverables & Evaluation Summary */}
        <div className="bg-white rounded-[28px] p-6 sm:p-8 border-2 border-slate-200/80 max-w-4xl mx-auto font-['Montserrat']">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#122526]/85 leading-relaxed">
            <div>
              <div className="font-bold text-[#122526] mb-1">{t.deliverablesTitle}</div>
              <p>{t.deliverablesDesc}</p>
            </div>
            <div>
              <div className="font-bold text-[#122526] mb-1">{t.evaluationTitle}</div>
              <p>{t.evaluationDesc}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

