import React from 'react';
import { Check, Info, HelpCircle } from 'lucide-react';
import { Language } from '../i18n';
import { BackgroundPattern } from './BackgroundPattern';

interface PackagesProps {
  language: Language;
  onSelectPackage: (pkg: 'STARTER' | 'ADVANCED' | 'PREMIUM') => void;
}

interface PackageCardCopy {
  eyebrow: string;
  desc: string;
  setupPrice: string;
  monthlyPrice: string;
  budgetNote: string;
  bullets: string[];
  scopeNote?: string;
}

const COPY: Record<
  Language,
  {
    heading: string;
    subtitle: string;
    cta: string;
    recommendedBadge: string;
    starter: PackageCardCopy;
    advanced: PackageCardCopy;
    premium: PackageCardCopy;
    transparency: {
      leftTitle: string;
      leftDesc: string;
      rightTitle: string;
      rightDesc: string;
    };
    faq: {
      eyebrow: string;
      heading: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
  }
> = {
  de: {
    heading: 'Drei klare Pakete für Ihren Bedarf.',
    subtitle:
      'Klare Trennung zwischen einmaliger Einrichtung und monatlicher Betreuungsgebühr – transparent und ohne versteckte Kosten.',
    cta: 'Kostenloses Erstgespräch anfragen',
    recommendedBadge: 'EMPFOHLEN',
    starter: {
      eyebrow: 'Einfacher Einstieg',
      desc: 'Für Betriebe, die unkompliziert erste Kundenanfragen direkt per E-Mail erhalten möchten.',
      setupPrice: '500 € einmalig',
      monthlyPrice: '300 € pro Monat',
      budgetNote: 'zzgl. Google-Ads-Werbebudget (separat direkt an Google)',
      bullets: [
        '1 individuelle Landingpage für eine Leistung oder Zielgruppe',
        '2 Google-Ads-Anzeigen (Einrichtung & Basisbetreuung)',
        'Anfrage-Erfassung über das Formular & automatische Benachrichtigung an Ihren Betrieb bei jeder neuen Anfrage',
        'Technische Grundeinrichtung von Landingpage & Anfrageformular',
        'Optional: SMS-Benachrichtigung (sofern vereinbart & eingerichtet)',
      ],
      scopeNote:
        'Bewusst schlank: Fokus auf laufende Anfragen per E-Mail – ohne Conversion-Dashboards, Detail-Analysen oder monatliche Berichte zu Kosten pro Anfrage.',
    },
    advanced: {
      eyebrow: 'Messbare Ergebnisse & Optimierung',
      desc: 'Für Betriebe, die Anfragen messen, Kosten pro Anfrage im Blick behalten und Kontakte strukturiert verfolgen wollen.',
      setupPrice: '800 € einmalig',
      monthlyPrice: '500 € pro Monat',
      budgetNote: 'zzgl. Google-Ads-Werbebudget (separat direkt an Google)',
      bullets: [
        '1 individuelle Landingpage für Ihre zentrale Leistung oder Zielgruppe',
        '3 Google-Ads-Anzeigen inkl. laufender Optimierung',
        'Alle Starter-Leistungen (Formular-Erfassung & automatische Benachrichtigung bei neuen Anfragen)',
        'Übersichtliche Anfragenliste mit Status-Verfolgung & einfachen automatisierten Folgeschritten (einrichtbar nach Bedarf)',
        'Conversion-Tracking für Formularanfragen & Telefonklicks',
        'Auswertung von Klicks, Kosten, Conversion-Rate & Kosten pro Anfrage',
        'Monatlicher Ergebnisbericht mit laufender Seiten- & Anzeigenoptimierung',
      ],
    },
    premium: {
      eyebrow: 'Mehrkanal-System & Ablauf',
      desc: 'Für Betriebe mit höherem Anfragevolumen, Google & Meta Ads sowie individuell eingerichtetem Automatisierungs-Ablauf.',
      setupPrice: '1.300 € einmalig',
      monthlyPrice: '900 € pro Monat',
      budgetNote: 'zzgl. Google- & Meta-Ads-Werbebudget (separat an Google bzw. Meta)',
      bullets: [
        '2 individuelle Landingpages für unterschiedliche Leistungen oder Zielgruppen',
        '6 Google-Ads-Anzeigen inkl. laufender Betreuung & Optimierung',
        'Einrichtung & Betreuung von Meta Ads (Facebook & Instagram)',
        'Erweiterter Automatisierungs-Ablauf: sofortige KI-Antworten, Vorqualifizierung von Anfragen & Hilfe bei der Terminvereinbarung (individuell einrichtbar)',
        'Optionale Google-Calendar-Anbindung, automatische Erinnerungen & Übersicht der Anfragen, die persönlichen Kontakt erfordern',
        'Erweiterte Auswertung von Kosten pro Anfrage, Conversion-Rate, Kanälen & Anfragequalität (inkl. Betriebsrückmeldung)',
        'Erweiterter Monatsbericht & bevorzugte Betreuung im vereinbarten Umfang',
      ],
      scopeNote:
        'Hinweis zur Umsetzung: Alle erweiterten Automatisierungen und Integrationen (z. B. KI-Antworten, Kalender, Erinnerungen) werden je nach Betrieb eingerichtet; manuelle Kontaktaufnahme durch unsere Agentur ist nicht automatisch enthalten.',
    },
    transparency: {
      leftTitle: 'Werbebudget nicht in den Paketpreisen enthalten:',
      leftDesc:
        'Das Werbebudget für Google Ads wird separat direkt an Google bezahlt (bei Premium gilt dies ebenso für das Meta-Ads-Budget). Die Paketgebühren decken ausschließlich die vereinbarten Agenturleistungen von Bell´s Revenue ab.',
      rightTitle: 'Externe Tools & einmalige Einrichtung:',
      rightDesc:
        'Die einmalige Gebühr deckt die vereinbarte Ersteinrichtung, die enthaltenen Landingpages und die initiale Konfiguration ab. Zusatzgebühren für SMS, KI-Dienste, CRM oder Kalendertools sind nicht automatisch enthalten.',
    },
    faq: {
      eyebrow: 'Preise, Integrationen & Zusammenarbeit transparent erklärt',
      heading: 'Häufige Fragen zu Kosten, Tools und Ergebnissen',
      items: [
        {
          question: 'Ist das Google-Ads-Budget im Preis enthalten?',
          answer:
            'Nein. Das Werbebudget wird separat direkt an Google bezahlt. Bei Premium gilt dies ebenso für das Werbebudget auf Meta (Facebook und Instagram). Die monatlichen Gebühren von Bell´s Revenue decken ausschließlich die vereinbarten Agenturleistungen ab.',
        },
        {
          question: 'Welche Kosten fallen einmalig an?',
          answer:
            'Die einmalige Gebühr deckt die vereinbarte Ersteinrichtung, die Erstellung der im Paket enthaltenen Landingpages und die initiale technische Konfiguration ab. Zusätzliche Seiten oder größere Änderungen außerhalb des vereinbarten Umfangs werden separat vereinbart.',
        },
        {
          question: 'Wer betreut und optimiert die Kampagnen?',
          answer:
            'Bell´s Revenue übernimmt die vereinbarte Betreuung und Optimierung entsprechend dem gewählten Paket: eine grundlegende laufende Betreuung bei Starter, eine datenbasierte Optimierung von Kampagnen und Landingpages bei Advanced und eine kanalübergreifende Betreuung über Google Ads und Meta Ads bei Premium.',
        },
        {
          question: 'Sind SMS, Chatbot und externe Tools enthalten?',
          answer:
            'Zusätzliche Gebühren für SMS-Versand, KI-Dienste, CRM-Systeme, Kalenderintegrationen oder andere externe Dienste sind nicht automatisch in den Paketpreisen enthalten. Sofern eine bestimmte Integration im Paket vorgesehen ist, erfolgt die Einrichtung im konkret vereinbarten Umfang – ohne unbegrenzte Nutzungskontingente oder kostenlose Drittanbieterleistungen.',
        },
        {
          question: 'Gibt es eine Garantie für neue Kunden?',
          answer:
            'Nein. Eine bestimmte Anzahl an Anfragen, Aufträgen oder Umsätzen wird nicht garantiert. Bell´s Revenue betreut und optimiert die Kampagnen anhand verfügbarer Daten, während die tatsächlichen Ergebnisse auch vom Markt, dem Wettbewerb, dem Werbebudget, Ihrem Angebot und der Bearbeitung der Anfragen abhängen.',
        },
        {
          question: 'Wie wird die Qualität der Anfragen beurteilt?',
          answer:
            'Abgesendete Formulare und weitere vereinbarte Aktionen können über das Tracking gemessen werden. Die tatsächliche Qualität der Anfragen wird anhand verfügbarer Informationen und Rückmeldungen des Betriebs beurteilt. Die Verfolgung von Besichtigungen, Angeboten und gewonnenen Aufträgen setzt eine entsprechende Datenerfassung und Integration voraus.',
        },
      ],
    },
  },
  si: {
    heading: 'Trije jasni paketi za vaše potrebe.',
    subtitle:
      'Jasna ločitev med enkratnim stroškom vzpostavitve in mesečnim nadomestilom za storitve – brez skritih stroškov ali nerealnih obljub.',
    cta: 'Zahtevajte brezplačni uvodni posvet',
    recommendedBadge: 'PRIPOROČENO',
    starter: {
      eyebrow: 'Enostaven vstop',
      desc: 'Za podjetja, ki želijo preprosto pridobivati prva povpraševanja neposredno po e-pošti.',
      setupPrice: '500 € enkratno',
      monthlyPrice: '300 € na mesec',
      budgetNote: 'brez Google Ads proračuna (ločeno neposredno Googlu)',
      bullets: [
        '1 individualna pristajalna stran za izbrano storitev ali ciljno skupino',
        '2 Google Ads oglasa (vzpostavitev & osnovno vodenje)',
        'Osnovno zbiranje povpraševanj prek obrazca in samodejno obvestilo podjetju o novem leadu',
        'Tehnična nastavitev strani in obrazca za povpraševanje',
        'Opcijsko: SMS-obvestilo (če je dogovorjeno in vzpostavljeno)',
      ],
      scopeNote:
        'Zavestno preprosto: poudarek na delujoči dostavi povpraševanj po e-pošti – brez nadzornih plošč, poglobljenih analiz konverzij ali mesečnih poročil o strošku na povpraševanje.',
    },
    advanced: {
      eyebrow: 'Merljivi rezultati & optimizacija',
      desc: 'Za podjetja, ki želijo meriti povpraševanja, spremljati stroške in imeti urejeno evidenco leadov.',
      setupPrice: '800 € enkratno',
      monthlyPrice: '500 € na mesec',
      budgetNote: 'brez Google Ads proračuna (ločeno neposredno Googlu)',
      bullets: [
        '1 individualna pristajalna stran za osrednjo storitev ali ciljno skupino',
        '3 Google Ads oglasi s sprotno optimizacijo',
        'Vse iz paketa Starter (zajem prek obrazca & samodejno obvestilo o novem leadu)',
        'Organizirana evidenca leadov s sledenjem statusu in osnovnimi avtomatiziranimi nadaljnjimi koraki (konfiguracija po dogovoru)',
        'Sledenje konverzijam za oddane obrazce in telefonske klike',
        'Analiza klikov, stroškov, konverzijske stopnje & stroška na povpraševanje',
        'Mesečno poročilo s sprotno optimizacijo oglasov in pristajalne strani',
      ],
    },
    premium: {
      eyebrow: 'Večkanalni sistem & potek dela',
      desc: 'Za podjetja z večjim obsegom povpraševanj, Google & Meta Ads ter naprednejšim avtomatiziranim procesom.',
      setupPrice: '1.300 € enkratno',
      monthlyPrice: '900 € na mesec',
      budgetNote: 'brez Google & Meta Ads proračuna (ločeno ponudnikoma)',
      bullets: [
        '2 individualni pristajalni strani za različne storitve ali ciljne skupine',
        '6 Google Ads oglasov z vodenjem in optimizacijo',
        'Vzpostavitev in vodenje Meta Ads oglasov (Facebook & Instagram)',
        'Naprednejši avtomatizirani proces: takojšnji AI-odgovori, kvalifikacija strank & pomoč pri dogovarjanju terminov (možnost nastavitve po meri)',
        'Opcijska povezava z Google Calendar, samodejni opomniki in pregled leadov, ki zahtevajo ročni stik',
        'Napredna analiza CPL, konverzijske stopnje, kanalov & kakovosti povpraševanj (s povratno informacijo podjetja)',
        'Obsežnejše mesečno poročilo & prednostna podpora v dogovorjenem obsegu',
      ],
      scopeNote:
        'Opomba k izvedbi: Napredne avtomatizacije in integracije (npr. AI-odgovori, koledar, opomniki) se implementirajo in konfigurirajo za posameznega naročnika; ročno kontaktiranje strank s strani naše agencije ni samodejno vključeno.',
    },
    transparency: {
      leftTitle: 'Oglaševalski proračun ni vključen v cene paketov:',
      leftDesc:
        'Oglaševalski proračun za Google Ads se plačuje ločeno neposredno Googlu (pri paketu Premium to velja tudi za proračun na platformi Meta). Mesečno nadomestilo pokriva izključno dogovorjene agencijske storitve Bell´s Revenue.',
      rightTitle: 'Zunanja orodja in enkratni strošek vzpostavitve:',
      rightDesc:
        'Enkratno nadomestilo krije začetno vzpostavitev, vključene pristajalne strani in začetno tehnično konfiguracijo. Dodatni stroški za SMS, AI-storitve, CRM ali koledarska orodja niso samodejno vključeni.',
    },
    faq: {
      eyebrow: 'Pregledna pojasnila o cenah, integracijah in sodelovanju',
      heading: 'Pogosta vprašanja o stroških, orodjih in rezultatih',
      items: [
        {
          question: 'Ali je Google Ads proračun vključen v ceno?',
          answer:
            'Ne. Oglaševalski proračun se plačuje ločeno neposredno Googlu. Pri paketu Premium to enako velja za oglaševalski proračun na platformi Meta (Facebook in Instagram). Mesečne storitve Bell´s Revenue pokrivajo izključno dogovorjeno agencijsko delo.',
        },
        {
          question: 'Kateri stroški so enkratni?',
          answer:
            'Enkratno nadomestilo krije dogovorjeno začetno vzpostavitev, izdelavo pristajalnih strani v paketu in začetno tehnično konfiguracijo. Dodatne strani ali večje spremembe zunaj dogovorjenega obsega se dogovorijo posebej.',
        },
        {
          question: 'Kdo vodi in optimizira kampanje?',
          answer:
            'Bell´s Revenue prevzame dogovorjeno vodenje in optimizacijo glede na izbrani paket: osnovno sprotno vodenje pri paketu Starter, podatkovno podprto optimizacijo kampanj in strani pri paketu Advanced ter medkanalno vodenje Google Ads in Meta Ads pri paketu Premium.',
        },
        {
          question: 'Ali so SMS, klepetalnik in zunanja orodja vključeni?',
          answer:
            'Dodatni stroški za pošiljanje SMS-ov, AI-storitve, CRM-sisteme, koledarske integracije ali druge zunanje storitve niso samodejno vključeni v cene paketov. Če je določena integracija del paketa, je njen obseg konkretno dogovorjen – brez neomejenih kvot ali brezplačnih storitev tretjih ponudnikov.',
        },
        {
          question: 'Ali obstaja garancija za nove stranke?',
          answer:
            'Ne. Zagotovljenega števila povpraševanj, naročil ali prihodkov ne obljubljamo. Bell´s Revenue kampanje vodi in optimizira na podlagi razpoložljivih podatkov, dejanski rezultati pa so odvisni tudi od trga, konkurence, proračuna, vaše ponudbe in obravnave povpraševanj.',
        },
        {
          question: 'Kako se ocenjuje kakovost povpraševanj?',
          answer:
            'Oddaje obrazcev in druge dogovorjene konverzije je mogoče meriti s sledenjem. Dejanska kakovost povpraševanj se ocenjuje na podlagi razpoložljivih informacij in povratnih informacij podjetja. Sledenje ogledom, ponudbam in pridobljenim naročilom pa zahteva ustrezen zajem podatkov in integracijo.',
        },
      ],
    },
  },
};

export const Packages: React.FC<PackagesProps> = ({ language, onSelectPackage }) => {
  const t = COPY[language];

  return (
    <section
      id="packages"
      className="py-20 lg:py-28 bg-[#122526] text-white relative overflow-hidden border-y-4 border-[#57BBBD]"
    >
      <BackgroundPattern variant="dark" />
      {/* Decorative ambient teal glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#57BBBD]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#FF9F1C]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-white mb-3">
            {t.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#EEF8F8]/85 font-['Montserrat'] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Equal-Height & Aligned Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-10">

          {/* 1. STARTER */}
          <div className="h-full rounded-[32px] bg-[#1E3031] border border-white/15 p-8 flex flex-col justify-between hover:border-[#57BBBD] transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#57BBBD] mb-2 font-['Montserrat']">
                {t.starter.eyebrow}
              </div>
              <h3 className="font-['Lilita_One'] text-3xl text-white mb-2">
                STARTER
              </h3>
              <p className="text-sm text-slate-300 font-['Montserrat'] mb-5 lg:min-h-[3.75rem]">
                {t.starter.desc}
              </p>

              {/* Pricing Block */}
              <div className="pb-5 mb-6 border-b border-white/15 font-['Montserrat'] space-y-1">
                <div className="font-['Lilita_One'] text-2xl sm:text-3xl text-[#FF9F1C] leading-tight">
                  {t.starter.setupPrice}
                </div>
                <div className="text-lg font-bold text-white">
                  + {t.starter.monthlyPrice}
                </div>
                <div className="text-[11px] font-medium text-slate-300 pt-1 lg:min-h-[2.25rem]">
                  {t.starter.budgetNote}
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-200 font-['Montserrat'] mb-5">
                {t.starter.bullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {t.starter.scopeNote && (
                <div className="p-3.5 rounded-2xl bg-[#293A3B] border border-white/10 text-[11px] text-slate-300 leading-relaxed font-['Montserrat'] mb-6">
                  {t.starter.scopeNote}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('STARTER')}
              className="btn-swoop-outline !text-white !border-white/30 hover:!border-white !w-full !text-base !py-3 !px-5 !whitespace-normal leading-snug mt-auto"
            >
              {t.cta}
            </button>
          </div>

          {/* 2. ADVANCED (Highlighted, Same Card Dimensions & Alignment) */}
          <div className="h-full rounded-[32px] bg-[#57BBBD] text-[#122526] p-8 flex flex-col justify-between shadow-2xl relative border-4 border-white">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF9F1C] text-[#122526] font-['Lilita_One'] text-xs uppercase px-4 py-1 rounded-full shadow-md tracking-wider whitespace-nowrap">
              {t.recommendedBadge}
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1F6B6F] mb-2 font-['Montserrat']">
                {t.advanced.eyebrow}
              </div>
              <h3 className="font-['Lilita_One'] text-3xl text-[#122526] mb-2">
                ADVANCED
              </h3>
              <p className="text-sm text-[#122526]/85 font-['Montserrat'] mb-5 lg:min-h-[3.75rem]">
                {t.advanced.desc}
              </p>

              {/* Pricing Block */}
              <div className="pb-5 mb-6 border-b border-[#122526]/20 font-['Montserrat'] space-y-1">
                <div className="font-['Lilita_One'] text-2xl sm:text-3xl text-[#122526] leading-tight">
                  {t.advanced.setupPrice}
                </div>
                <div className="text-lg font-extrabold text-[#122526]">
                  + {t.advanced.monthlyPrice}
                </div>
                <div className="text-[11px] font-semibold text-[#122526]/85 pt-1 lg:min-h-[2.25rem]">
                  {t.advanced.budgetNote}
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[#122526] font-medium font-['Montserrat'] mb-6">
                {t.advanced.bullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#122526] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('ADVANCED')}
              className="btn-swoop-primary !w-full shadow-lg !text-base !py-3 !px-5 !border-2 !border-transparent !whitespace-normal leading-snug mt-auto"
            >
              {t.cta}
            </button>
          </div>

          {/* 3. PREMIUM */}
          <div className="h-full rounded-[32px] bg-[#1E3031] border border-white/15 p-8 flex flex-col justify-between hover:border-[#57BBBD] transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#57BBBD] mb-2 font-['Montserrat']">
                {t.premium.eyebrow}
              </div>
              <h3 className="font-['Lilita_One'] text-3xl text-white mb-2">
                PREMIUM
              </h3>
              <p className="text-sm text-slate-300 font-['Montserrat'] mb-5 lg:min-h-[3.75rem]">
                {t.premium.desc}
              </p>

              {/* Pricing Block */}
              <div className="pb-5 mb-6 border-b border-white/15 font-['Montserrat'] space-y-1">
                <div className="font-['Lilita_One'] text-2xl sm:text-3xl text-[#FF9F1C] leading-tight">
                  {t.premium.setupPrice}
                </div>
                <div className="text-lg font-bold text-white">
                  + {t.premium.monthlyPrice}
                </div>
                <div className="text-[11px] font-medium text-slate-300 pt-1 lg:min-h-[2.25rem]">
                  {t.premium.budgetNote}
                </div>
              </div>

              <ul className="space-y-3 text-sm text-slate-200 font-['Montserrat'] mb-5">
                {t.premium.bullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#57BBBD] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {t.premium.scopeNote && (
                <div className="p-3.5 rounded-2xl bg-[#293A3B] border border-white/10 text-[11px] text-slate-300 leading-relaxed font-['Montserrat'] mb-6">
                  {t.premium.scopeNote}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelectPackage('PREMIUM')}
              className="btn-swoop-outline !text-white !border-white/30 hover:!border-white !w-full !text-base !py-3 !px-5 !whitespace-normal leading-snug mt-auto"
            >
              {t.cta}
            </button>
          </div>

        </div>

        {/* Commercial Transparency Box */}
        <div className="rounded-2xl bg-[#1E3031] border border-white/15 p-5 sm:p-6 max-w-4xl mx-auto font-['Montserrat'] mb-14">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FF9F1C] shrink-0 mt-0.5" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <div>
                <strong className="text-white block mb-0.5">{t.transparency.leftTitle}</strong>
                {t.transparency.leftDesc}
              </div>
              <div>
                <strong className="text-white block mb-0.5">{t.transparency.rightTitle}</strong>
                {t.transparency.rightDesc}
              </div>
            </div>
          </div>
        </div>

        {/* Mandatory Pricing & Collaboration FAQ */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#57BBBD] mb-2 font-['Montserrat']">
              {t.faq.eyebrow}
            </div>
            <h3 className="font-['Lilita_One'] text-2xl sm:text-3xl text-white">
              {t.faq.heading}
            </h3>
          </div>

          <div className="space-y-3.5 font-['Montserrat']">
            {t.faq.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#1E3031] border border-white/15 p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-[#FF9F1C] shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.question}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};


