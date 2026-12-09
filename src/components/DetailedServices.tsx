import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Search,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { Language } from '../i18n';

interface DetailedServicesProps {
  language: Language;
  onCtaClick: () => void;
}

const BUILDER_DEFAULTS: Record<
  Language,
  {
    company: string;
    service: string;
    location: string;
    benefit: string;
    cta: string;
  }
> = {
  de: {
    company: 'Wagner Heizung & Wärmepumpe',
    service: 'Wärmepumpe & Heizungstausch',
    location: 'Graz & Steiermark',
    benefit: 'Vor-Ort-Check & transparentes Angebot',
    cta: 'Kostenloses Angebot anfordern',
  },
  si: {
    company: 'Kovač Ogrevanje & Toplotne črpalke',
    service: 'Toplotna črpalka in menjava ogrevanja',
    location: 'Maribor & Štajerska',
    benefit: 'Ogled na lokaciji in jasna ponudba',
    cta: 'Zahtevajte brezplačno ponudbo',
  },
};

const COPY: Record<
  Language,
  {
    ctaButton: string;
    s1: {
      bubble: string;
      heading: string;
      subtitle: string;
      builderTitle: string;
      formHeader: string;
      formHint: string;
      labels: {
        company: string;
        service: string;
        location: string;
        benefit: string;
        cta: string;
      };
      placeholders: {
        company: string;
        service: string;
        location: string;
        benefit: string;
        cta: string;
      };
      previewHintTitle: string;
      previewHintDesktop: string;
      previewHintMobile: string;
      previewHintRest: string;
      browserUrl: string;
      sslBadge: string;
      fallbackCompany: string;
      fallbackLocation: string;
      fallbackService: string;
      fallbackServiceTitle: string;
      fallbackBenefit: string;
      fallbackOrt: string;
      fallbackCta: string;
      specialistPrefix: string;
      heroPrefix: string;
      heroDescPrefix: string;
      benefitLabel: string;
      formBoxTitle: string;
      projectPrefix: string;
      locationPrefix: string;
      previewFootnote: string;
      footerLine: string;
    };
    s2: {
      bubble: string;
      heading: string;
      subtitle: string;
      journeyIntro: string;
      steps: [
        { title: string; desc: string },
        { title: string; desc: string },
        { title: string; desc: string },
        { title: string; desc: string },
      ];
      desktopQueryStep0: string;
      desktopQueryOther: string;
      mobileQuery: string;
      tabs: {
        all: string;
        images: string;
        maps: string;
        shopping: string;
        videos: string;
        news: string;
      };
      schematicLabel: string;
      step0: {
        title: string;
        badge: string;
        desc: string;
        boxLabel: string;
        query: string;
        note: string;
      };
      step1: {
        title: string;
        badge: string;
        desc: string;
        adBrand: string;
        adUrlDesktop: string;
        adUrlMobile: string;
        sponsored: string;
        adTitleDesktop: string;
        adTitleMobile: string;
        adDescDesktop: string;
        adDescMobile: string;
        sitelinksDesktop: [string, string];
        sitelinksMobile: [string, string];
        callBadgeDesktop: string;
        callHintDesktop: string;
        callBadgeMobile: string;
        callHintMobile: string;
      };
      step2: {
        title: string;
        badge: string;
        desc: string;
        cardTitle: string;
        cardSub: string;
        cardBadge: string;
        bullet1Label: string;
        bullet1Text: string;
        bullet2Label: string;
        bullet2Text: string;
        bottomNote: string;
      };
      step3: {
        title: string;
        badge: string;
        desc: string;
        cardTitle: string;
        row1Label: string;
        row1Value: string;
        row2Label: string;
        row2Value: string;
        row3Label: string;
        row3Value: string;
        bottomNote: string;
      };
      back: string;
      next: string;
      stepCounterPrefix: string;
      stepCounterMid: string;
      footerLine: string;
    };
    s3: {
      bubble: string;
      heading: string;
      subtitleBeforeStrong1: string;
      subtitleAfterStrong1: string;
      subtitleAfterStrong2: string;
      simIntro: string;
      tabs: [string, string, string, string, string];
      chatHeader: string;
      stepPrefix: string;
      stepTotal: string;
      customerInitial: string;
      msg1: string;
      msg2: string;
      msg3: string;
      msg4: string;
      clickNextHint: string;
      leadSheetTitle: string;
      leadSheetSub: string;
      rows: {
        customerLabel: string;
        customerActive: string;
        customerWaiting: string;
        projectLabel: string;
        projectActive: string;
        projectWaiting: string;
        detailsLabel: string;
        detailsActive: string;
        detailsWaiting: string;
        statusLabel: string;
        statusStep5: string;
        statusStep4: string;
        statusOtherPrefix: string;
        statusOtherSuffix: string;
      };
      step5Note: string;
      prevStep: string;
      nextStep: string;
      footerLine: string;
    };
    s4: {
      bubble: string;
      heading: string;
      subtitle: string;
      eyebrow: string;
      cardTitle: string;
      cardBadge: string;
      metrics: Array<{
        key: 'klicks' | 'besuche' | 'anfragen' | 'cvr';
        label: string;
        val: string;
        sub: string;
      }>;
      chartTitlePrefix: string;
      chartTimelineRange: string;
      chartWeeks: [string, string, string, string];
      footnote: string;
      footerLine: string;
    };
    s5: {
      heading: string;
      subtitle: string;
      intro: string;
      stages: [
        { id: 'analysieren'; num: string; title: string; desc: string },
        { id: 'anpassen'; num: string; title: string; desc: string },
        { id: 'messen'; num: string; title: string; desc: string },
        { id: 'verfeinern'; num: string; title: string; desc: string },
      ];
      phaseLabels: [string, string, string, string];
      details: {
        analysieren: {
          title: string;
          desc: string;
          boxTitle: string;
          bullets: [string, string, string];
        };
        anpassen: {
          title: string;
          desc: string;
          boxTitle: string;
          bullets: [string, string, string];
        };
        messen: {
          title: string;
          desc: string;
          boxTitle: string;
          bullets: [string, string, string];
        };
        verfeinern: {
          title: string;
          desc: string;
          boxTitle: string;
          text: string;
        };
      };
      footerLine: string;
    };
    s6: {
      heading: string;
      subtitle: string;
      eyebrow: string;
      modules: [
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
        { step: string; title: string; desc: string },
      ];
      feedbackTitle: string;
      feedbackDesc: string;
      feedbackBadge: string;
      flexibilityStrong: string;
      flexibilityRest: string;
    };
  }
> = {
  de: {
    ctaButton: 'Kostenloses Erstgespräch anfragen',
    s1: {
      bubble: '„Was passiert eigentlich nach dem Klick?“',
      heading: 'Aus Besuchern werden Anfragen.',
      subtitle:
        'Eine fokussierte Landingpage beantwortet die wichtigsten Fragen auf einen Blick und macht Interessenten die Kontaktaufnahme einfach.',
      builderTitle: 'Passen Sie die Landingpage interaktiv an Ihren Betrieb an',
      formHeader: 'Ihre Betriebsdaten eintragen',
      formHint: 'Tippen zum Testen',
      labels: {
        company: 'Unternehmensname:',
        service: 'Angebot / Gewerk:',
        location: 'Region / Einzugsgebiet:',
        benefit: 'Hauptvorteil für Kunden:',
        cta: 'Button-Aufschrift (CTA):',
      },
      placeholders: {
        company: 'z.B. Meisterbetrieb Schmidt',
        service: 'z.B. Badsanierung & Sanitär',
        location: 'z.B. Wien & Umland',
        benefit: 'z.B. Festpreisgarantie & 24h Vor-Ort',
        cta: 'z.B. Kostenloses Angebot anfordern',
      },
      previewHintTitle: 'Beispiel-Vorschau:',
      previewHintDesktop: 'rechts',
      previewHintMobile: 'unten',
      previewHintRest:
        ' in Echtzeit, wie Ihre Angaben in einer fokussierten Landingpage sofort Vertrauen stiften.',
      browserUrl: 'https://ihre-domain.at/angebot',
      sslBadge: '✓ SSL-gesichert',
      fallbackCompany: 'Ihr Meisterbetrieb',
      fallbackLocation: 'Ihre Region',
      fallbackService: 'Ihre Leistung',
      fallbackServiceTitle: 'qualitative Facharbeit',
      fallbackBenefit: 'Faire Festpreise & termingerechte Fertigstellung',
      fallbackOrt: 'Vor Ort',
      fallbackCta: 'Jetzt unverbindlich anfragen',
      specialistPrefix: 'Spezialist für ',
      heroPrefix: 'Ihr zuverlässiger Partner für ',
      heroDescPrefix:
        'Wir begleiten Sie von der ersten unverbindlichen Beratung bis zur sauberen Übergabe direkt in ',
      benefitLabel: 'Ihr Kunden-Vorteil',
      formBoxTitle: 'Unverbindliche Anfrage in 1 Minute:',
      projectPrefix: 'Projekt: ',
      locationPrefix: 'Ort: ',
      previewFootnote:
        '*Dies ist eine interaktive Vorschau. Bell´s Revenue baut jede Landingpage individuell, professionell getextet und technisch schlüsselfertig für Ihren Betrieb.',
      footerLine: 'Ein klarer Weg vom Klick zur konkreten Anfrage.',
    },
    s2: {
      bubble: '„Wie finden mich Kunden in meiner Region?“',
      heading: 'Seien Sie sichtbar, wenn Kunden nach Ihrer Leistung suchen.',
      subtitle:
        'Mit Google Ads erreichen Sie Menschen genau dann, wenn diese aktiv nach einer Heizung, Wärmepumpe oder Fachleistung in Ihrer Region suchen.',
      journeyIntro: 'Von der Google-Suche zur Anfrage: Klicken Sie durch die 4 Schritte',
      steps: [
        { title: '1. Sichtbarkeit', desc: 'Aktive Google-Suche' },
        { title: '2. Gezielte Werbung', desc: 'Relevante Besucher' },
        { title: '3. Landingpage', desc: 'Leichte Anfrage' },
        { title: '4. Messbare Anfragen', desc: 'Conversions erfassen' },
      ],
      desktopQueryStep0: 'wärmepumpe einbauen graz angebote preise',
      desktopQueryOther: 'wärmepumpe installateur graz',
      mobileQuery: 'wärmepumpe installateur graz',
      tabs: {
        all: 'Alle',
        images: 'Bilder',
        maps: 'Maps',
        shopping: 'Shopping',
        videos: 'Videos',
        news: 'News',
      },
      schematicLabel: 'Beispiel-Suchansicht (schematische Darstellung)',
      step0: {
        title: 'Schritt 1 – Sichtbarkeit: Aktive Suche auf Google',
        badge: 'Konkreter Bedarf',
        desc: 'Potenzielle Kunden suchen bei Google aktiv nach einer passenden Dienstleistung – zum Beispiel einem Heizungstausch oder einer Wärmepumpe in ihrer Region.',
        boxLabel: 'Typische Google-Suchanfrage:',
        query: 'wärmepumpe einbauen graz angebote preise',
        note: 'Sie erreichen genau Personen in Ihrem Einzugsgebiet, die bereits nach einem Fachbetrieb suchen.',
      },
      step1: {
        title: 'Schritt 2 – Gezielte Werbung: Relevante Besucher gewinnen',
        badge: 'Google Ads',
        desc: 'Google Ads bringt genau diese Suchenden über klare Anzeigen mit regionalem Bezug auf die passende Seite Ihres Betriebs.',
        adBrand: 'Ihr Heizungsbetrieb',
        adUrlDesktop: 'https://www.ihr-betrieb.at/waermepumpe',
        adUrlMobile: 'ihr-betrieb.at',
        sponsored: 'Gesponsert',
        adTitleDesktop: 'Wärmepumpe & Heizungstausch Graz | Regionaler Fachbetrieb',
        adTitleMobile: 'Wärmepumpe & Heizungstausch Graz | Fachbetrieb',
        adDescDesktop:
          'Fachgerechte Planung & Montage Ihrer neuen Wärmepumpe. Persönliche Vor-Ort-Beratung und klares Angebot anfragen.',
        adDescMobile:
          'Planung & Montage Ihrer neuen Wärmepumpe. Persönliche Vor-Ort-Beratung und Angebot anfragen.',
        sitelinksDesktop: ['✓ Kostenlose Vor-Ort-Beratung', '✓ Heizungstausch & Service'],
        sitelinksMobile: ['✓ Vor-Ort-Beratung', '✓ Heizungstausch'],
        callBadgeDesktop: '📞 Telefonische Beratung',
        callHintDesktop: 'Direkt anrufen oder online anfragen',
        callBadgeMobile: '📞 Direkt anrufen',
        callHintMobile: 'oder Formular nutzen',
      },
      step2: {
        title: 'Schritt 3 – Überzeugende Landingpage',
        badge: 'Klare Struktur',
        desc: 'Die Landingpage greift genau die gesuchte Leistung auf, erklärt das Angebot verständlich und erleichtert die Kontaktaufnahme ohne Umwege.',
        cardTitle: 'Passende Zielseite statt allgemeiner Startseite',
        cardSub: 'Übersichtlich auf Smartphone & PC',
        cardBadge: 'Fokussiert',
        bullet1Label: 'Klare Antworten:',
        bullet1Text: 'Leistungen, Einsatzgebiet und Ablauf auf einen Blick.',
        bullet2Label: 'Einfacher Kontakt:',
        bullet2Text: 'Kurzes Formular oder direkter Anruf-Button im Blickfeld.',
        bottomNote: 'Besucher erkennen sofort, ob Ihr Betrieb zu ihrem Vorhaben passt.',
      },
      step3: {
        title: 'Schritt 4 – Messbare Anfragen',
        badge: 'Conversion-Tracking',
        desc: 'Abgesendete Anfragen und Anrufklicks werden als Conversions erfasst – damit die Kampagne sauber ausgewertet und gezielt verbessert werden kann.',
        cardTitle: 'Beispiel einer strukturierten Anfrage:',
        row1Label: 'Kontakt:',
        row1Value: 'Beispielkunde — Rückrufbitte',
        row2Label: 'Vorhaben:',
        row2Value: 'Luft-Wasser-Wärmepumpe (Einfamilienhaus)',
        row3Label: 'Region:',
        row3Value: 'Steiermark / Graz-Umgebung',
        bottomNote: 'Jede erfasste Anfrage fließt in die Auswertung Ihrer Suchbegriffe zurück.',
      },
      back: 'Zurück',
      next: 'Weiter',
      stepCounterPrefix: 'Schritt ',
      stepCounterMid: ' von 4',
      footerLine: 'Planbare Sichtbarkeit für genau die Leistungen, die Sie anbieten.',
    },
    s3: {
      bubble: '„Wie lässt sich der Ablauf vereinfachen?“',
      heading: 'Weniger manuelle Arbeit. Besser organisierte Anfragen.',
      subtitleBeforeStrong1: 'Im Paket ',
      subtitleAfterStrong1: ' und ',
      subtitleAfterStrong2:
        ' werden eingehende Anfragen direkt bestätigt und mit den wichtigsten Projektdaten strukturiert an Ihren Betrieb übergeben.',
      simIntro: 'Interaktiver Ablauf-Simulator: Klicken Sie die Schritte durch',
      tabs: ['1. Anfrage', '2. Antwort', '3. Eckdaten', '4. Bestätigung', '5. Übergabe'],
      chatHeader: 'Simulator: Kunden-Dialog',
      stepPrefix: 'Schritt ',
      stepTotal: ' von 5',
      customerInitial: 'K',
      msg1: '„Guten Tag, wir möchten unsere alte Ölheizung gegen eine Wärmepumpe tauschen und bitten um ein Angebot in Graz.“',
      msg2: '„Vielen Dank für Ihre Anfrage! Zur Vorbereitung: Wie groß ist die Wohnfläche ca. und wann ist der Tausch geplant?“',
      msg3: '„Ca. 160 m² Einfamilienhaus, Fußbodenheizung vorhanden. Umsetzung im Frühjahr geplant. Tel: 0664 / 123 45 67.“',
      msg4: '„Vielen Dank für die Informationen! Unser Servicetechniker wird sich in Kürze mit Ihnen in Verbindung setzen, um einen passenden Vor-Ort-Termin zu vereinbaren.“',
      clickNextHint: 'Klicken Sie auf „Nächster Schritt“, um den weiteren Dialog zu sehen.',
      leadSheetTitle: 'STRUKTURIERTES LEAD-BLATT',
      leadSheetSub: 'Automatische Erfassung',
      rows: {
        customerLabel: 'Kunde:',
        customerActive: 'Beispielkunde (Graz)',
        customerWaiting: 'Warte auf Anfrage...',
        projectLabel: 'Vorhaben:',
        projectActive: 'Heizungstausch / Wärmepumpe',
        projectWaiting: 'Noch offen',
        detailsLabel: 'Eckdaten:',
        detailsActive: '160 m² · Frühjahr',
        detailsWaiting: 'Wird abgefragt',
        statusLabel: 'Status:',
        statusStep5: '✓ Bereit für Techniker-Termin',
        statusStep4: 'Bestätigung an Kunden versendet',
        statusOtherPrefix: 'Stufe ',
        statusOtherSuffix: '/5 aktiv',
      },
      step5Note:
        '✓ Alle Projektdaten liegen geordnet vor. Ihr Servicetechniker kann direkt mit den passenden Infos in die Terminabstimmung starten.',
      prevStep: 'Vorheriger Schritt',
      nextStep: 'Nächster Schritt',
      footerLine: 'Geordnete Erstkontakte statt verpasster Rückrufe.',
    },
    s4: {
      bubble: '„Welche Anfragen entstehen daraus?“',
      heading: 'Messen, was wirklich zählt.',
      subtitle:
        'Reine Klickzahlen zeigen noch keinen Erfolg. Sauberes Conversion-Tracking macht sichtbar, welche Suchbegriffe tatsächlich zu Formularanfragen oder Anrufen führen.',
      eyebrow: 'SO WIRD CONVERSION-TRACKING AUSGEWERTET',
      cardTitle: 'Messpunkte interaktiv ansehen',
      cardBadge: 'Schematische Beispielwerte',
      metrics: [
        { key: 'klicks', label: 'Anzeigen-Klicks', val: 'Beispiel A', sub: 'Suchbegriff-Ebene' },
        { key: 'besuche', label: 'Seiten-Aufrufe', val: 'Beispiel B', sub: 'Landingpage-Ladezeit' },
        { key: 'anfragen', label: 'Conversions', val: 'Beispiel C', sub: 'Formular & Anrufklick' },
        { key: 'cvr', label: 'Anfrage-Quote', val: 'Beispiel D', sub: 'Basis für Optimierung' },
      ],
      chartTitlePrefix: 'Beispielhafter Entwicklungsverlauf',
      chartTimelineRange: 'Woche 1 → Woche 4',
      chartWeeks: ['Start (Woche 1)', 'Woche 2', 'Woche 3', 'Auswertung (Woche 4)'],
      footnote:
        '*Schematische Darstellung ohne reale Kundendaten. Bell´s Revenue richtet saubere Conversion-Ereignisse (Formularanfragen & Anrufklicks) datenschutzkonform in Ihrem Konto ein.',
      footerLine:
        'Klare Sicht darauf, wohin Ihr Budget fließt und welche Ergebnisse entstehen.',
    },
    s5: {
      heading: 'Nicht nur starten. Kontinuierlich verbessern.',
      subtitle:
        'Suchverhalten und Wettbewerb verändern sich laufend – darum werten wir die Daten regelmäßig aus und schärfen Anzeigen sowie Landingpage nach.',
      intro: 'Interaktiver Kreislauf: Wählen Sie eine Phase aus',
      stages: [
        { id: 'analysieren', num: '01', title: 'Analysieren', desc: 'Suchdaten & Klicks prüfen' },
        { id: 'anpassen', num: '02', title: 'Anpassen', desc: 'Texte & Keywords schärfen' },
        { id: 'messen', num: '03', title: 'Messen', desc: 'Wirkung auf Anfragen prüfen' },
        { id: 'verfeinern', num: '04', title: 'Verfeinern', desc: 'Gewinner-Kampagnen ausbauen' },
      ],
      phaseLabels: ['Phase 01', 'Phase 02', 'Phase 03', 'Phase 04'],
      details: {
        analysieren: {
          title: 'Echte Nutzerdaten und Suchmuster auswerten',
          desc: 'Wir prüfen regelmäßig, welche Suchbegriffe von Interessenten tatsächlich eingetippt wurden und welche Anzeigen die höchste Aufmerksamkeit erzeugen.',
          boxTitle: 'Was wird analysiert?',
          bullets: [
            'Tatsächliche Google-Suchbegriffe',
            'Klickraten der Anzeigentexte',
            'Verweildauer auf der Landingpage',
          ],
        },
        anpassen: {
          title: 'Gezielte Feinjustierung der Anzeigen & Seiten',
          desc: 'Auf Basis der Auswertung werden unpassende Klicks ausgeschlossen, Texte noch präziser formuliert und Buttons auf der Landingpage optimal positioniert.',
          boxTitle: 'Konkrete Maßnahmen:',
          bullets: [
            'Ausschluss von Streuverlust-Suchbegriffen',
            'Verfeinern der regionalen Ansprache',
            'Vereinfachen der Formular-Eingabe',
          ],
        },
        messen: {
          title: 'Auswirkung auf Anfragen und Kosten kontrollieren',
          desc: 'Jede Anpassung wird gemessen: Führt die Änderung zu mehr qualifizierten Kontakten? Sinken die Kosten je eingegangener Anfrage?',
          boxTitle: 'Messbare Kontrollpunkte:',
          bullets: [
            'Anzahl eingegangener Formulare',
            'Kosten pro qualifizierter Anfrage',
            'Rückmeldung des Betriebs zur Lead-Qualität',
          ],
        },
        verfeinern: {
          title: 'Erkenntnisse sichern und Budget gezielt skalieren',
          desc: 'Was nachweislich funktioniert, wird ausgebaut. Das Werbebudget wird dorthin gelenkt, wo die meisten und besten Kundenanfragen entstehen.',
          boxTitle: 'Der Skalierungseffekt:',
          text: 'Kampagnen werden mit jedem Monat zielgerichteter und wirtschaftlicher für Ihr Unternehmen.',
        },
      },
      footerLine: 'Fundierte Entscheidungen statt blinder Vermutungen.',
    },
    s6: {
      heading: 'Alle Bausteine greifen ineinander.',
      subtitle:
        'Die einzelnen Module ergänzen sich zu einem klaren System – und je nach Paket wählen Sie genau den Umfang, der zu Ihrem Betrieb passt.',
      eyebrow: '5 Module – 1 geschlossener Wachstumskreislauf',
      modules: [
        {
          step: 'Schritt 1',
          title: 'Google Ads',
          desc: 'Bringt relevante Besucher mit echter Kaufabsicht.',
        },
        {
          step: 'Schritt 2',
          title: 'Landingpage',
          desc: 'Erklärt das Angebot & motiviert zur schnellen Anfrage.',
        },
        {
          step: 'Schritt 3',
          title: 'Tracking',
          desc: 'Misst vereinbarte Aktionen & liefert exakte Daten.',
        },
        {
          step: 'Schritt 4',
          title: 'Automation',
          desc: 'Organisiert & strukturiert eingehende Kundenanfragen.',
        },
        {
          step: 'Schritt 5',
          title: 'Optimierung',
          desc: 'Nutzt Messdaten zur stetigen Verfeinerung des Systems.',
        },
      ],
      feedbackTitle: 'Kontinuierlicher Feedback-Loop',
      feedbackDesc:
        'Jede neue Anfrage macht das Gesamtsystem schlauer: Erkenntnisse aus Messung & Vorqualifizierung fließen direkt zurück in schärfere Google-Anzeigen und höhere Landingpage-Abschlussquoten.',
      feedbackBadge: 'Stetiger Lerneffekt ↺',
      flexibilityStrong: 'Maximale Flexibilität:',
      flexibilityRest:
        ' Sie können einzelne Bausteine gezielt buchen oder das Gesamtsystem als durchdachtes Komplettpaket nutzen.',
    },
  },
  si: {
    ctaButton: 'Zahtevajte brezplačni uvodni posvet',
    s1: {
      bubble: '„Kaj se dejansko zgodi po kliku?“',
      heading: 'Obiskovalci postanejo povpraševanja.',
      subtitle:
        'Fokusirana pristajalna stran na enem mestu odgovori na najpomembnejša vprašanja in strankam poenostavi vzpostavitev stika.',
      builderTitle: 'Prilagodite pristajalno stran interaktivno svojemu podjetju',
      formHeader: 'Vnesite podatke vašega podjetja',
      formHint: 'Vtipkajte za preizkus',
      labels: {
        company: 'Ime podjetja:',
        service: 'Ponudba / dejavnost:',
        location: 'Regija / območje dela:',
        benefit: 'Glavna prednost za stranke:',
        cta: 'Napis na gumbu (CTA):',
      },
      placeholders: {
        company: 'npr. Inštalacije Novak',
        service: 'npr. Prenova kopalnice in vodovod',
        location: 'npr. Ljubljana in okolica',
        benefit: 'npr. Jasna cena in ogled v 24 urah',
        cta: 'npr. Zahtevajte brezplačno ponudbo',
      },
      previewHintTitle: 'Predogled primera:',
      previewHintDesktop: 'desno',
      previewHintMobile: 'spodaj',
      previewHintRest:
        ' v realnem času preverite, kako vaši podatki na jasni pristajalni strani takoj vzbudijo zaupanje.',
      browserUrl: 'https://vasa-domena.si/ponudba',
      sslBadge: '✓ SSL-zaščiteno',
      fallbackCompany: 'Vaše strokovno podjetje',
      fallbackLocation: 'Vaša regija',
      fallbackService: 'Vaša storitev',
      fallbackServiceTitle: 'kakovostno strokovno izvedbo',
      fallbackBenefit: 'Pregledna ponudba in izvedba v dogovorjenem roku',
      fallbackOrt: 'Na lokaciji',
      fallbackCta: 'Pošljite neobvezujoče povpraševanje',
      specialistPrefix: 'Specialist za ',
      heroPrefix: 'Vaš zanesljiv partner za ',
      heroDescPrefix:
        'Spremljamo vas od prvega neobvezujočega svetovanja do natančne izvedbe neposredno na območju ',
      benefitLabel: 'Prednost za vaše stranke',
      formBoxTitle: 'Neobvezujoče povpraševanje v 1 minuti:',
      projectPrefix: 'Projekt: ',
      locationPrefix: 'Kraj: ',
      previewFootnote:
        '*To je interaktivni predogled. Bell´s Revenue vsako pristajalno stran izdela individualno, s strokovno pripravljenimi besedili in tehnično pripravljeno za vaše podjetje.',
      footerLine: 'Jasna pot od klika do konkretnega povpraševanja.',
    },
    s2: {
      bubble: '„Kako me stranke najdejo v moji regiji?“',
      heading: 'Bodite vidni takrat, ko stranke iščejo vašo storitev.',
      subtitle:
        'Z Google Ads dosežete ljudi natančno v trenutku, ko aktivno iščejo ogrevanje, toplotno črpalko ali strokovnega izvajalca v vaši regiji.',
      journeyIntro: 'Od iskanja na Googlu do povpraševanja: kliknite skozi 4 korake',
      steps: [
        { title: '1. Vidnost', desc: 'Aktivno iskanje na Googlu' },
        { title: '2. Ciljano oglaševanje', desc: 'Ustrezni obiskovalci' },
        { title: '3. Pristajalna stran', desc: 'Enostavno povpraševanje' },
        { title: '4. Merljiva povpraševanja', desc: 'Beleženje konverzij' },
      ],
      desktopQueryStep0: 'vgradnja toplotne črpalke maribor ponudba cena',
      desktopQueryOther: 'monter toplotne črpalke maribor',
      mobileQuery: 'monter toplotne črpalke maribor',
      tabs: {
        all: 'Vse',
        images: 'Slike',
        maps: 'Zemljevidi',
        shopping: 'Nakupovanje',
        videos: 'Videoposnetki',
        news: 'Novice',
      },
      schematicLabel: 'Primer prikaza iskanja (shematski prikaz)',
      step0: {
        title: 'Korak 1 – Vidnost: Aktivno iskanje na Googlu',
        badge: 'Konkretna potreba',
        desc: 'Potencialne stranke na Googlu aktivno iščejo ustrezno storitev – na primer menjavo ogrevanja ali toplotno črpalko v svoji regiji.',
        boxLabel: 'Tipično iskalno povpraševanje na Googlu:',
        query: 'vgradnja toplotne črpalke maribor ponudba cena',
        note: 'Dosežete natančno tiste osebe na vašem območju, ki že iščejo strokovnega izvajalca.',
      },
      step1: {
        title: 'Korak 2 – Ciljano oglaševanje: Pridobivanje pravih obiskovalcev',
        badge: 'Google Ads',
        desc: 'Google Ads prav te iskalce prek jasnih oglasov z regionalnim poudarkom pripelje na ustrezno stran vašega podjetja.',
        adBrand: 'Vaše ogrevalno podjetje',
        adUrlDesktop: 'https://www.vase-podjetje.si/toplotne-crpalke',
        adUrlMobile: 'vase-podjetje.si',
        sponsored: 'Sponzorirano',
        adTitleDesktop: 'Toplotne črpalke & menjava ogrevanja Maribor | Strokovni izvajalec',
        adTitleMobile: 'Toplotne črpalke & ogrevanje Maribor | Izvajalec',
        adDescDesktop:
          'Strokovno načrtovanje in montaža vaše nove toplotne črpalke. Zahtevajte osebno svetovanje na terenu in jasno ponudbo.',
        adDescMobile:
          'Načrtovanje in montaža toplotne črpalke. Zahtevajte svetovanje na terenu in ponudbo.',
        sitelinksDesktop: ['✓ Brezplačno svetovanje na terenu', '✓ Menjava ogrevanja & servis'],
        sitelinksMobile: ['✓ Ogled na terenu', '✓ Menjava ogrevanja'],
        callBadgeDesktop: '📞 Telefonsko svetovanje',
        callHintDesktop: 'Pokličite neposredno ali oddajte povpraševanje',
        callBadgeMobile: '📞 Pokličite takoj',
        callHintMobile: 'ali uporabite obrazec',
      },
      step2: {
        title: 'Korak 3 – Prepričljiva pristajalna stran',
        badge: 'Jasna struktura',
        desc: 'Pristajalna stran natančno povzame iskano storitev, razumljivo pojasni ponudbo in omogoči stik brez odvečnih korakov.',
        cardTitle: 'Namenska ciljna stran namesto splošne domače strani',
        cardSub: 'Pregledna na telefonu in računalniku',
        cardBadge: 'Fokusirano',
        bullet1Label: 'Jasni odgovori:',
        bullet1Text: 'Storitve, območje dela in potek sodelovanja na enem mestu.',
        bullet2Label: 'Preprost stik:',
        bullet2Text: 'Kratek obrazec ali gumb za takojšen klic vedno na vidnem mestu.',
        bottomNote: 'Obiskovalci takoj prepoznajo, ali vaše podjetje ustreza njihovemu projektu.',
      },
      step3: {
        title: 'Korak 4 – Merljiva povpraševanja',
        badge: 'Sledenje konverzijam',
        desc: 'Oddana povpraševanja in kliki za klic se beležijo kot konverzije – da lahko kampanjo pregledno ovrednotimo in ciljano izboljšamo.',
        cardTitle: 'Primer strukturiranega povpraševanja:',
        row1Label: 'Kontakt:',
        row1Value: 'Primer stranke — prošnja za povratni klic',
        row2Label: 'Projekt:',
        row2Value: 'Toplotna črpalka zrak–voda (enodružinska hiša)',
        row3Label: 'Regija:',
        row3Value: 'Štajerska / Maribor z okolico',
        bottomNote: 'Vsako zabeleženo povpraševanje se vrne v analizo vaših iskalnih pojmov.',
      },
      back: 'Nazaj',
      next: 'Naprej',
      stepCounterPrefix: 'Korak ',
      stepCounterMid: ' od 4',
      footerLine: 'Načrtna vidnost natančno za tiste storitve, ki jih ponujate.',
    },
    s3: {
      bubble: '„Kako poenostaviti celoten potek?“',
      heading: 'Manj ročnega dela. Bolje organizirana povpraševanja.',
      subtitleBeforeStrong1: 'V paketih ',
      subtitleAfterStrong1: ' in ',
      subtitleAfterStrong2:
        ' so prispela povpraševanja takoj potrjena ter z najpomembnejšimi podatki o projektu strukturirano posredovana vašemu podjetju.',
      simIntro: 'Interaktivni simulator poteka: kliknite skozi korake',
      tabs: ['1. Povpraševanje', '2. Odgovor', '3. Podatki', '4. Potrditev', '5. Predaja'],
      chatHeader: 'Simulator: pogovor s stranko',
      stepPrefix: 'Korak ',
      stepTotal: ' od 5',
      customerInitial: 'S',
      msg1: '„Dober dan, staro oljno peč želimo zamenjati s toplotno črpalko in prosimo za ponudbo v Mariboru.“',
      msg2: '„Hvala za vaše povpraševanje! Za pripravo ponudbe: kakšna je okvirna ogrevalna površina in kdaj načrtujete menjavo?“',
      msg3: '„Približno 160 m² enodružinska hiša, talno ogrevanje že urejeno. Izvedba spomladi. Tel: 040 / 123 456.“',
      msg4: '„Hvala za informacije! Naš servisni tehnik vas bo v kratkem kontaktiral za uskladitev primernega termina ogleda na lokaciji.“',
      clickNextHint: 'Kliknite na „Naslednji korak“, da vidite nadaljevanje pogovora.',
      leadSheetTitle: 'STRUKTURIRAN POVZETEK POVPRAŠEVANJA',
      leadSheetSub: 'Samodejni zajem',
      rows: {
        customerLabel: 'Stranka:',
        customerActive: 'Primer stranke (Maribor)',
        customerWaiting: 'Čaka na povpraševanje...',
        projectLabel: 'Projekt:',
        projectActive: 'Menjava ogrevanja / Toplotna črpalka',
        projectWaiting: 'Še odprto',
        detailsLabel: 'Ključni podatki:',
        detailsActive: '160 m² · Pomlad',
        detailsWaiting: 'V pridobivanju',
        statusLabel: 'Status:',
        statusStep5: '✓ Pripravljeno za termin tehnika',
        statusStep4: 'Potrdilo poslano stranki',
        statusOtherPrefix: 'Faza ',
        statusOtherSuffix: '/5 aktivna',
      },
      step5Note:
        '✓ Vsi podatki o projektu so pregledno zbrani. Vaš servisni tehnik lahko takoj začne z usklajevanjem termina na podlagi jasnih informacij.',
      prevStep: 'Prejšnji korak',
      nextStep: 'Naslednji korak',
      footerLine: 'Urejeni prvi stiki namesto zgrešenih povratnih klicev.',
    },
    s4: {
      bubble: '„Katera povpraševanja nastanejo iz tega?“',
      heading: 'Merite tisto, kar zares šteje.',
      subtitle:
        'Sami kliki še ne pomenijo uspeha. Natančno sledenje konverzijam pokaže, kateri iskalni pojmi dejansko prinašajo izpolnjene obrazce ali klice.',
      eyebrow: 'KAKO SE OVREDNOTI SLEDENJE KONVERZIJAM',
      cardTitle: 'Interaktivni pregled merilnih točk',
      cardBadge: 'Shematski vzorčni podatki',
      metrics: [
        { key: 'klicks', label: 'Kliki na oglas', val: 'Primer A', sub: 'Raven iskalnih pojmov' },
        { key: 'besuche', label: 'Ogledi strani', val: 'Primer B', sub: 'Hitrost nalaganja strani' },
        { key: 'anfragen', label: 'Konverzije', val: 'Primer C', sub: 'Obrazec in klik za klic' },
        { key: 'cvr', label: 'Stopnja povpraševanj', val: 'Primer D', sub: 'Osnova za optimizacijo' },
      ],
      chartTitlePrefix: 'Primer gibanja kazalnika',
      chartTimelineRange: '1. teden → 4. teden',
      chartWeeks: ['Začetek (1. teden)', '2. teden', '3. teden', 'Analiza (4. teden)'],
      footnote:
        '*Shematski prikaz brez resničnih podatkov strank. Bell´s Revenue v vašem računu nastavi čiste dogodke konverzij (oddaja obrazca in kliki za klic) skladno z varstvom podatkov.',
      footerLine: 'Jasen pregled nad tem, kam gre vaš proračun in kakšni rezultati nastajajo.',
    },
    s5: {
      heading: 'Ne le zagon. Nenehno izboljševanje.',
      subtitle:
        'Iskalne navade in konkurenca se stalno spreminjajo – zato redno pregledujemo podatke ter izostrimo oglase in pristajalno stran.',
      intro: 'Interaktivni cikel: izberite fazo',
      stages: [
        { id: 'analysieren', num: '01', title: 'Analiza', desc: 'Pregled iskanj in klikov' },
        { id: 'anpassen', num: '02', title: 'Prilagoditev', desc: 'Izostritev besedil in ključnih besed' },
        { id: 'messen', num: '03', title: 'Merjenje', desc: 'Preverjanje vpliva na povpraševanja' },
        { id: 'verfeinern', num: '04', title: 'Nadgradnja', desc: 'Širitev uspešnih kampanj' },
      ],
      phaseLabels: ['Faza 01', 'Faza 02', 'Faza 03', 'Faza 04'],
      details: {
        analysieren: {
          title: 'Vrednotenje dejanskih podatkov uporabnikov in iskalnih vzorcev',
          desc: 'Redno preverjamo, katere iskalne pojme so potencialne stranke dejansko vpisale in kateri oglasi pritegnejo največ pozornosti.',
          boxTitle: 'Kaj analiziramo?',
          bullets: [
            'Dejanske iskalne pojme na Googlu',
            'Razmerje klikov pri besedilih oglasov',
            'Čas zadrževanja na pristajalni strani',
          ],
        },
        anpassen: {
          title: 'Ciljana prilagoditev oglasov in pristajalne strani',
          desc: 'Na podlagi analize izključimo neustrezne klike, še natančneje oblikujemo besedila ter optimalno postavimo gumbe na pristajalni strani.',
          boxTitle: 'Konkretni ukrepi:',
          bullets: [
            'Izključitev neustreznih iskalnih pojmov',
            'Izboljšava regionalnega nagovora strank',
            'Poenostavitev vnosa v obrazec',
          ],
        },
        messen: {
          title: 'Nadzor vpliva na povpraševanja in stroške',
          desc: 'Vsako prilagoditev izmerimo: ali sprememba prinese več ustreznih kontaktov in ali se strošek na prejeto povpraševanje zniža?',
          boxTitle: 'Merljive kontrolne točke:',
          bullets: [
            'Število oddanih obrazcev',
            'Strošek na kakovostno povpraševanje',
            'Povratna informacija podjetja o kakovosti stikov',
          ],
        },
        verfeinern: {
          title: 'Ohranitev spoznanj in ciljno usmerjanje proračuna',
          desc: 'Kar dokazano deluje, okrepimo. Oglaševalski proračun usmerimo tja, kjer nastaja največ najboljših povpraševanj strank.',
          boxTitle: 'Učinek rasti:',
          text: 'Kampanje postajajo z vsakim mesecem bolj ciljno usmerjene in ekonomične za vaše podjetje.',
        },
      },
      footerLine: 'Preudarne odločitve na podlagi podatkov namesto ugibanj.',
    },
    s6: {
      heading: 'Vsi gradniki delujejo usklajeno.',
      subtitle:
        'Posamezni moduli se povezujejo v pregleden sistem – glede na izbrani paket pa izberete obseg, ki najbolj ustreza vašemu podjetju.',
      eyebrow: '5 modulov – 1 sklenjen krog rasti',
      modules: [
        {
          step: 'Korak 1',
          title: 'Google Ads',
          desc: 'Pripelje ustrezne obiskovalce z resničnim namenom povpraševanja.',
        },
        {
          step: 'Korak 2',
          title: 'Pristajalna stran',
          desc: 'Jasno predstavi ponudbo in spodbudi h hitri oddaji povpraševanja.',
        },
        {
          step: 'Korak 3',
          title: 'Sledenje',
          desc: 'Meri dogovorjene aktivnosti in zagotavlja natančne podatke.',
        },
        {
          step: 'Korak 4',
          title: 'Avtomatizacija',
          desc: 'Uredi in strukturira prispela povpraševanja strank.',
        },
        {
          step: 'Korak 5',
          title: 'Optimizacija',
          desc: 'Uporablja merilne podatke za sprotno izpopolnjevanje sistema.',
        },
      ],
      feedbackTitle: 'Nenehna povratna zanka',
      feedbackDesc:
        'Vsako novo povpraševanje izboljša celoten sistem: spoznanja iz meritev in predhodnega zajema se neposredno vračajo v natančnejše Google oglase in višjo uspešnost pristajalne strani.',
      feedbackBadge: 'Stalno učenje ↺',
      flexibilityStrong: 'Največja prilagodljivost:',
      flexibilityRest:
        ' posamezne gradnike lahko vključite ciljano ali uporabite celoten sistem kot premišljen celovit paket.',
    },
  },
};

// Hand-drawn SVG doodle accents
const HandDrawnUnderline: React.FC<{ color?: string; className?: string }> = ({
  color = '#FF9F1C',
  className = 'w-36 h-3',
}) => (
  <svg
    viewBox="0 0 160 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    <path
      d="M3 11C42 4 118 3 157 11C112 7 48 8 12 13"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DetailedServices: React.FC<DetailedServicesProps> = ({
  language,
  onCtaClick,
}) => {
  const t = COPY[language];

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE A: Build Your Own Landing Page State
  // ---------------------------------------------------------------------------
  const [builderCompany, setBuilderCompany] = useState(BUILDER_DEFAULTS[language].company);
  const [builderService, setBuilderService] = useState(BUILDER_DEFAULTS[language].service);
  const [builderLocation, setBuilderLocation] = useState(BUILDER_DEFAULTS[language].location);
  const [builderBenefit, setBuilderBenefit] = useState(BUILDER_DEFAULTS[language].benefit);
  const [builderCta, setBuilderCta] = useState(BUILDER_DEFAULTS[language].cta);

  useEffect(() => {
    const next = BUILDER_DEFAULTS[language];
    const other = BUILDER_DEFAULTS[language === 'de' ? 'si' : 'de'];
    setBuilderCompany((prev) => (prev === other.company ? next.company : prev));
    setBuilderService((prev) => (prev === other.service ? next.service : prev));
    setBuilderLocation((prev) => (prev === other.location ? next.location : prev));
    setBuilderBenefit((prev) => (prev === other.benefit ? next.benefit : prev));
    setBuilderCta((prev) => (prev === other.cta ? next.cta : prev));
  }, [language]);

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE B: Google Ads Journey Explorer State
  // ---------------------------------------------------------------------------
  const [adsJourneyStep, setAdsJourneyStep] = useState<number>(0);

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE D: Communication Automation Simulator State
  // ---------------------------------------------------------------------------
  const [commSimStep, setCommSimStep] = useState<number>(1);

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE E: Tracking Dashboard Metric Selector State
  // ---------------------------------------------------------------------------
  const [trackingMetric, setTrackingMetric] = useState<'klicks' | 'besuche' | 'anfragen' | 'cvr'>(
    'anfragen'
  );

  // ---------------------------------------------------------------------------
  // INTERACTIVE EXPERIENCE F: Continuous Optimization Stage State
  // ---------------------------------------------------------------------------
  const [optStage, setOptStage] = useState<'analysieren' | 'anpassen' | 'messen' | 'verfeinern'>(
    'analysieren'
  );

  const activeMetricObj = t.s4.metrics.find((m) => m.key === trackingMetric);

  return (
    <div className="w-full overflow-hidden">
      {/* =========================================================================
          SERVICE 1: LANDINGPAGES
          Background: Warm Beige-Grey (#F5F3EF)
          Features: Hand-drawn details, Speech bubbles & Interactive Landing Page Builder
          ========================================================================= */}
      <section
        id="service-landingpages"
        className="py-20 lg:py-28 bg-[#F5F3EF] text-[#122526] border-t border-slate-300/60 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header with Speech Bubble */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-[#57BBBD] items-center gap-2 text-xs font-bold font-['Montserrat'] rotate-1">
              <span className="text-[#FF9F1C]">💭</span>
              <span>{t.s1.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s1.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/85 font-['Montserrat'] font-medium leading-relaxed">
              {t.s1.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE A: Build Your Own Landing Page */}
          <div className="mb-14">
            <div className="mb-4">
              <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                {t.s1.builderTitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Controls Column (Left) */}
              <div className="w-full bg-white p-6 sm:p-8 rounded-[28px] border-2 border-slate-200/90 shadow-md space-y-4 font-['Montserrat'] flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#43A4AA] pb-2 mb-4 border-b border-slate-100 flex items-center justify-between">
                    <span>{t.s1.formHeader}</span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {t.s1.formHint}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.company}
                      </label>
                      <input
                        type="text"
                        value={builderCompany}
                        onChange={(e) => setBuilderCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.company}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.service}
                      </label>
                      <input
                        type="text"
                        value={builderService}
                        onChange={(e) => setBuilderService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.service}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.location}
                      </label>
                      <input
                        type="text"
                        value={builderLocation}
                        onChange={(e) => setBuilderLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.location}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.benefit}
                      </label>
                      <input
                        type="text"
                        value={builderBenefit}
                        onChange={(e) => setBuilderBenefit(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.benefit}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#122526] mb-1">
                        {t.s1.labels.cta}
                      </label>
                      <input
                        type="text"
                        value={builderCta}
                        onChange={(e) => setBuilderCta(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F8] border border-slate-300 text-xs font-medium text-[#122526] focus:border-[#57BBBD] outline-none transition-colors"
                        placeholder={t.s1.placeholders.cta}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-[#EEF8F8] rounded-xl text-[11px] text-[#1F6B6F] leading-relaxed border border-[#57BBBD]/30 mt-3">
                  💡 <strong>{t.s1.previewHintTitle}</strong>{' '}
                  {language === 'de' ? 'Sehen Sie ' : 'Poglejte '}
                  <span className="hidden lg:inline">{t.s1.previewHintDesktop}</span>
                  <span className="inline lg:hidden">{t.s1.previewHintMobile}</span>
                  {t.s1.previewHintRest}
                </div>
              </div>

              {/* Live Preview Display (Right) */}
              <div className="w-full relative flex flex-col justify-between">
                {/* Simulated Browser Frame */}
                <div className="rounded-[28px] overflow-hidden border-4 border-[#122526]/10 shadow-2xl bg-white flex flex-col h-full">
                  {/* Browser Bar */}
                  <div className="bg-[#122526] px-4 py-3 flex items-center justify-between border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#57BBBD]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF9F1C]" />
                      <span className="ml-3 text-[11px] text-slate-300 font-mono hidden sm:inline-block">
                        {t.s1.browserUrl}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#57BBBD] font-bold">
                      {t.s1.sslBadge}
                    </span>
                  </div>

                  {/* Dynamic Page Content */}
                  <div className="p-6 sm:p-8 bg-gradient-to-b from-[#EEF8F8] to-white space-y-5 flex-1 flex flex-col justify-between">
                    {/* Header bar inside page */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div className="font-['Lilita_One'] text-lg text-[#122526] truncate max-w-[220px] sm:max-w-none">
                        {builderCompany || t.s1.fallbackCompany}
                      </div>
                      <span className="text-[11px] font-bold text-[#1F6B6F] bg-white px-2.5 py-1 rounded-full border border-slate-200">
                        {builderLocation || t.s1.fallbackLocation}
                      </span>
                    </div>

                    {/* Hero section inside page */}
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#43A4AA] mb-1 font-['Montserrat']">
                        {t.s1.specialistPrefix}
                        {builderService || t.s1.fallbackService}
                      </div>
                      <h4 className="font-['Lilita_One'] text-2xl sm:text-3xl text-[#122526] leading-tight mb-2">
                        {t.s1.heroPrefix}
                        {builderService || t.s1.fallbackServiceTitle}.
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-['Montserrat'] max-w-lg leading-relaxed">
                        {t.s1.heroDescPrefix}
                        {builderLocation || t.s1.fallbackLocation}.
                      </p>
                    </div>

                    {/* Customer Benefit Card */}
                    <div className="p-4 rounded-xl bg-white border border-[#57BBBD]/30 shadow-xs flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#57BBBD] flex items-center justify-center text-[#122526] font-bold text-lg shrink-0">
                        ✓
                      </div>
                      <div className="font-['Montserrat']">
                        <div className="text-[11px] font-bold uppercase text-[#1F6B6F]">
                          {t.s1.benefitLabel}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#122526]">
                          {builderBenefit || t.s1.fallbackBenefit}
                        </div>
                      </div>
                    </div>

                    {/* Inquiry Form Card with Live Button */}
                    <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm space-y-3 font-['Montserrat']">
                      <div className="text-xs font-bold text-[#122526]">{t.s1.formBoxTitle}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 bg-[#F8F8F8] rounded-lg border border-slate-200 text-slate-500">
                          {t.s1.projectPrefix}
                          {builderService || t.s1.fallbackService}
                        </div>
                        <div className="p-2.5 bg-[#F8F8F8] rounded-lg border border-slate-200 text-slate-500">
                          {t.s1.locationPrefix}
                          {builderLocation || t.s1.fallbackOrt}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="w-full py-3 rounded-xl bg-[#FF9F1C] text-[#122526] font-['Lilita_One'] text-sm shadow-md flex items-center justify-center gap-2 hover:bg-[#122526] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{builderCta || t.s1.fallbackCta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-[10px] text-center text-slate-400 font-['Montserrat']">
                      {t.s1.previewFootnote}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section Footer: Closing & CTA */}
          <div className="pt-6 border-t border-slate-300/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center sm:text-left">
              {t.s1.footerLine}
            </p>
            <button
              type="button"
              onClick={onCtaClick}
              className="btn-swoop-primary !text-base !py-3 !px-7 shadow-md shrink-0"
            >
              <span>{t.ctaButton}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 2: GOOGLE ADS
          Background: BLUE (#57BBBD)
          Features: Interactive Journey Explorer (B)
          ========================================================================= */}
      <section
        id="service-google-ads"
        className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header with Speech Bubble */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-white items-center gap-2 text-xs font-bold font-['Montserrat'] -rotate-1">
              <span className="text-white">🔍</span>
              <span>{t.s2.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s2.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat'] font-medium leading-relaxed">
              {t.s2.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE B: Interactive Google Ads Journey Explorer */}
          <div className="mb-14 max-w-[1020px] mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-[#122526] mb-3 font-['Montserrat']">
              {t.s2.journeyIntro}
            </div>

            {/* 4 Interactive Step Tabs (Black & Gray letters, darker numerical title, lighter gray active background) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-['Montserrat']">
              {t.s2.steps.map((item, stepIdx) => (
                <button
                  type="button"
                  key={stepIdx}
                  onClick={() => setAdsJourneyStep(stepIdx)}
                  className={`p-3.5 sm:p-4 rounded-2xl text-left transition-all cursor-pointer border-2 ${
                    adsJourneyStep === stepIdx
                      ? 'bg-[#F1F3F5] text-gray-900 border-slate-400 shadow-md -translate-y-0.5'
                      : 'bg-white/95 text-gray-700 border-white/80 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`text-xs font-bold ${
                      adsJourneyStep === stepIdx ? 'text-gray-950 font-extrabold' : 'text-gray-800'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>

            {/* Interactive Step Content Box - Sized Wider & Stable Fixed Height Across Steps */}
            <div className="w-full rounded-[24px] sm:rounded-[32px] p-3.5 sm:p-7 bg-white border-2 sm:border-4 border-white shadow-2xl font-['Montserrat'] flex flex-col justify-between">
              {/* Google Search Browser Container */}
              <div className="rounded-2xl border border-slate-200 bg-[#FAFAFA] overflow-hidden shadow-xs mb-5">
                {/* Desktop & Tablet Google Search Bar Header */}
                <div className="hidden sm:block bg-white px-5 py-3 border-b border-slate-200">
                  <div className="flex sm:items-center justify-between gap-2.5 mb-2.5">
                    <div className="flex items-center gap-4 flex-1">
                      <span className="text-2xl font-bold font-sans tracking-tight text-gray-800 select-none">
                        Google
                      </span>

                      <div className="flex-1 max-w-lg flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-300 bg-white shadow-xs">
                        <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span className="text-xs text-gray-800 font-medium truncate">
                          {adsJourneyStep === 0 ? t.s2.desktopQueryStep0 : t.s2.desktopQueryOther}
                        </span>
                        <div className="ml-auto flex items-center gap-1.5 text-gray-400 shrink-0 text-xs">
                          <span className="cursor-pointer hover:text-gray-600">✕</span>
                          <span className="text-slate-300">|</span>
                          <span className="cursor-pointer hover:text-gray-600">🎙️</span>
                          <span className="cursor-pointer hover:text-gray-600">📷</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-gray-600 border border-slate-200 flex items-center justify-center font-bold text-[10px]">
                        G
                      </span>
                    </div>
                  </div>

                  {/* Google Filter Sub-Tabs */}
                  <div className="flex items-center gap-5 text-xs text-gray-500 pt-1 border-t border-slate-100 overflow-x-auto">
                    <span className="font-semibold text-gray-900 pb-1.5 border-b-2 border-gray-900 flex items-center gap-1.5 cursor-pointer">
                      <Search className="w-3 h-3 text-gray-800" />
                      {t.s2.tabs.all}
                    </span>
                    <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                      {t.s2.tabs.images}
                    </span>
                    <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                      {t.s2.tabs.maps}
                    </span>
                    <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                      {t.s2.tabs.shopping}
                    </span>
                    <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                      {t.s2.tabs.videos}
                    </span>
                    <span className="pb-1.5 text-gray-500 hover:text-gray-800 cursor-pointer">
                      {t.s2.tabs.news}
                    </span>
                  </div>
                </div>

                {/* Mobile Dedicated Google Search Bar Header (Authentic mobile Google screen) */}
                <div className="block sm:hidden bg-white px-3.5 pt-2.5 pb-2 border-b border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl font-bold font-sans tracking-tight text-gray-800 select-none">
                      Google
                    </span>
                    <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 text-gray-700 flex items-center justify-center font-bold text-[10px]">
                      G
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-slate-300 bg-white shadow-xs mb-2">
                    <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="text-xs text-gray-800 font-medium truncate flex-1">
                      {t.s2.mobileQuery}
                    </span>
                    <span className="text-gray-400 text-xs shrink-0">✕</span>
                    <span className="text-slate-300 text-xs shrink-0">|</span>
                    <span className="text-xs shrink-0">🎙️</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500 pt-1.5 border-t border-slate-100 overflow-x-auto no-scrollbar whitespace-nowrap">
                    <span className="font-semibold text-gray-900 pb-1 border-b-2 border-gray-900 flex items-center gap-1 shrink-0">
                      <Search className="w-3 h-3 text-gray-800" />
                      {t.s2.tabs.all}
                    </span>
                    <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.images}</span>
                    <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.maps}</span>
                    <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.shopping}</span>
                    <span className="pb-1 text-gray-500 shrink-0">{t.s2.tabs.videos}</span>
                  </div>
                </div>

                {/* Google Search Results Canvas - Same Stable Size Across All Steps */}
                <div className="p-3 sm:p-5">
                  <div className="text-[10px] text-gray-400 font-sans mb-3">
                    {t.s2.schematicLabel}
                  </div>

                  {/* Fixed-height Step Container so the window never shifts or jumps */}
                  <div className="min-h-[300px] sm:h-[300px] flex flex-col justify-between">
                    {adsJourneyStep === 0 && (
                      <div className="h-full flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step0.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#F1F3F5] text-gray-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200 self-start sm:self-auto shrink-0">
                              {t.s2.step0.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {t.s2.step0.desc}
                          </p>
                        </div>

                        <div className="bg-[#F8F9FA] p-3.5 sm:p-4 rounded-2xl border border-slate-200 space-y-2.5 flex-1 flex flex-col justify-center">
                          <div className="text-[11px] font-bold text-gray-500 uppercase">
                            {t.s2.step0.boxLabel}
                          </div>
                          <div className="bg-white rounded-full px-3.5 py-2.5 border border-slate-300 flex items-center gap-2.5 shadow-xs">
                            <Search className="w-4 h-4 text-gray-400 shrink-0" />
                            <span className="text-xs font-semibold text-gray-900 truncate">
                              {t.s2.step0.query}
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-500 pt-1 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                            <span>{t.s2.step0.note}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {adsJourneyStep === 1 && (
                      <div className="h-full flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step1.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#F1F3F5] text-gray-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200 self-start sm:self-auto shrink-0">
                              {t.s2.step1.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {t.s2.step1.desc}
                          </p>
                        </div>

                        {/* Authentic Google Sponsored Ad - Desktop & Tablet */}
                        <div className="hidden sm:flex p-4 rounded-2xl bg-[#F8F9FA] border border-slate-200 space-y-2 flex-1 flex-col justify-between">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2 text-gray-700 font-sans">
                              <span className="w-4 h-4 rounded-full bg-slate-200 text-gray-700 flex items-center justify-center font-bold text-[9px]">
                                B
                              </span>
                              <span className="font-medium text-gray-900 text-[11px]">
                                {t.s2.step1.adBrand}
                              </span>
                              <span className="text-gray-400">·</span>
                              <span className="text-gray-500 text-[11px]">
                                {t.s2.step1.adUrlDesktop}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wide">
                              {t.s2.step1.sponsored}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-sm sm:text-base font-medium text-gray-900 hover:underline cursor-pointer leading-snug">
                              {t.s2.step1.adTitleDesktop}
                            </h4>
                            <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed mt-0.5 line-clamp-2">
                              {t.s2.step1.adDescDesktop}
                            </p>
                          </div>

                          {/* Google Sitelinks Assets */}
                          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200 text-xs">
                            <div className="p-1.5 rounded-lg bg-white border border-slate-200 text-[11px] text-gray-800 font-medium">
                              {t.s2.step1.sitelinksDesktop[0]}
                            </div>
                            <div className="p-1.5 rounded-lg bg-white border border-slate-200 text-[11px] text-gray-800 font-medium">
                              {t.s2.step1.sitelinksDesktop[1]}
                            </div>
                          </div>

                          <div className="text-[11px] text-gray-700 flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-medium text-gray-800">
                              {t.s2.step1.callBadgeDesktop}
                            </span>
                            <span className="text-gray-500">{t.s2.step1.callHintDesktop}</span>
                          </div>
                        </div>

                        {/* Authentic Google Sponsored Ad - Mobile */}
                        <div className="flex sm:hidden p-3.5 rounded-2xl bg-[#F8F9FA] border border-slate-200 flex-col justify-between space-y-2 flex-1">
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <div className="flex items-center gap-1.5 text-gray-700 font-sans">
                                <span className="w-4 h-4 rounded-full bg-slate-200 text-gray-700 flex items-center justify-center font-bold text-[9px]">
                                  B
                                </span>
                                <span className="font-semibold text-gray-900 text-[11px]">
                                  {t.s2.step1.sponsored}
                                </span>
                                <span className="text-gray-400">·</span>
                                <span className="text-gray-500 text-[11px] truncate max-w-[150px]">
                                  {t.s2.step1.adUrlMobile}
                                </span>
                              </div>
                              <span className="text-gray-400 text-xs">⋮</span>
                            </div>

                            <h4 className="text-sm font-semibold text-gray-900 leading-snug">
                              {t.s2.step1.adTitleMobile}
                            </h4>
                            <p className="text-[11px] text-gray-600 leading-relaxed mt-1">
                              {t.s2.step1.adDescMobile}
                            </p>
                          </div>

                          <div className="space-y-1.5 pt-1 border-t border-slate-200">
                            <div className="flex flex-wrap gap-1.5 text-[11px]">
                              <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-gray-800 font-medium">
                                {t.s2.step1.sitelinksMobile[0]}
                              </span>
                              <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-gray-800 font-medium">
                                {t.s2.step1.sitelinksMobile[1]}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] text-gray-800 font-medium pt-0.5">
                              <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200">
                                {t.s2.step1.callBadgeMobile}
                              </span>
                              <span className="text-gray-500 text-[10px]">
                                {t.s2.step1.callHintMobile}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {adsJourneyStep === 2 && (
                      <div className="h-full flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step2.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#F1F3F5] text-gray-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200 self-start sm:self-auto shrink-0">
                              {t.s2.step2.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {t.s2.step2.desc}
                          </p>
                        </div>

                        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F9FA] border border-slate-200 space-y-2 flex-1 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-bold text-xs sm:text-sm text-gray-900">
                                {t.s2.step2.cardTitle}
                              </div>
                              <div className="text-[10px] sm:text-[11px] text-gray-500">
                                {t.s2.step2.cardSub}
                              </div>
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-white text-gray-800 font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg border border-slate-200 shrink-0">
                              {t.s2.step2.cardBadge}
                            </span>
                          </div>
                          <div className="p-2.5 sm:p-3 bg-white rounded-xl border border-slate-200 text-xs text-gray-700 space-y-1">
                            <div>
                              ✓ <strong>{t.s2.step2.bullet1Label}</strong> {t.s2.step2.bullet1Text}
                            </div>
                            <div>
                              ✓ <strong>{t.s2.step2.bullet2Label}</strong> {t.s2.step2.bullet2Text}
                            </div>
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-gray-500">
                            {t.s2.step2.bottomNote}
                          </div>
                        </div>
                      </div>
                    )}

                    {adsJourneyStep === 3 && (
                      <div className="h-full flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 pb-2 border-b border-slate-200 mb-2">
                            <div className="font-['Lilita_One'] text-base sm:text-lg text-gray-900">
                              {t.s2.step3.title}
                            </div>
                            <span className="text-[10px] sm:text-[11px] bg-[#F1F3F5] text-gray-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200 self-start sm:self-auto shrink-0">
                              {t.s2.step3.badge}
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            {t.s2.step3.desc}
                          </p>
                        </div>

                        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8F9FA] border border-slate-200 text-xs text-gray-800 space-y-2 flex-1 flex flex-col justify-between">
                          <div className="flex items-center gap-2 font-bold text-gray-900">
                            <CheckCircle2 className="w-4 h-4 text-gray-800 shrink-0" />
                            <span>{t.s2.step3.cardTitle}</span>
                          </div>
                          <div className="p-2.5 sm:p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1 text-gray-700">
                            <div>
                              <strong>{t.s2.step3.row1Label}</strong> {t.s2.step3.row1Value}
                            </div>
                            <div>
                              <strong>{t.s2.step3.row2Label}</strong> {t.s2.step3.row2Value}
                            </div>
                            <div>
                              <strong>{t.s2.step3.row3Label}</strong> {t.s2.step3.row3Value}
                            </div>
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-gray-500">
                            {t.s2.step3.bottomNote}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Step Navigation Controls (Pure Neutral / Gray Styling) */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setAdsJourneyStep((prev) => Math.max(0, prev - 1))}
                  disabled={adsJourneyStep === 0}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-700 disabled:opacity-30 cursor-pointer hover:bg-slate-50 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t.s2.back}
                </button>
                <div className="text-xs font-semibold text-gray-500">
                  {t.s2.stepCounterPrefix}
                  {adsJourneyStep + 1}
                  {t.s2.stepCounterMid}
                </div>
                <button
                  type="button"
                  onClick={() => setAdsJourneyStep((prev) => Math.min(3, prev + 1))}
                  disabled={adsJourneyStep === 3}
                  className="px-3.5 py-1.5 rounded-xl bg-gray-900 text-white text-xs font-bold disabled:opacity-30 cursor-pointer hover:bg-black transition-colors flex items-center gap-1.5"
                >
                  {t.s2.next}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-[#122526]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center sm:text-left">
              {t.s2.footerLine}
            </p>
            <button
              type="button"
              onClick={onCtaClick}
              className="btn-swoop-primary !text-base !py-3 !px-7 shadow-md shrink-0"
            >
              <span>{t.ctaButton}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 3: COMMUNICATION AUTOMATION
          Background: LIGHT (#FFFFFF)
          Features: Interactive Conversation Simulator (D)
          ========================================================================= */}
      <section
        id="service-communication"
        className="py-20 lg:py-28 bg-[#FFFFFF] text-[#122526] border-t-2 border-slate-200/80 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-[#57BBBD] items-center gap-2 text-xs font-bold font-['Montserrat'] rotate-1">
              <span className="text-[#FF9F1C]">⚡</span>
              <span>{t.s3.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s3.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/85 font-['Montserrat'] font-medium leading-relaxed">
              {t.s3.subtitleBeforeStrong1}
              <strong>ADVANCED</strong>
              {t.s3.subtitleAfterStrong1}
              <strong>PREMIUM</strong>
              {t.s3.subtitleAfterStrong2}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE D: Interactive Conversation Simulator */}
          <div className="mb-14">
            <div className="text-xs font-bold uppercase tracking-wider text-[#43A4AA] mb-4 font-['Montserrat']">
              {t.s3.simIntro}
            </div>

            {/* 5 Progress Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6 font-['Montserrat']">
              {t.s3.tabs.map((label, idx) => {
                const stepNum = idx + 1;
                return (
                  <button
                    type="button"
                    key={stepNum}
                    onClick={() => setCommSimStep(stepNum)}
                    className={`p-2.5 rounded-xl text-center text-xs font-bold transition-all cursor-pointer ${
                      commSimStep === stepNum
                        ? 'bg-[#122526] text-white shadow-md'
                        : 'bg-[#EEF8F8] text-[#1F6B6F] hover:bg-[#57BBBD]/20'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Simulated Live Viewport */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F8F8] p-6 sm:p-8 rounded-[32px] border-2 border-slate-200">
              {/* Left: Chat Window */}
              <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 font-['Montserrat']">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
                  <span className="font-bold text-[#122526]">{t.s3.chatHeader}</span>
                  <span className="text-[10px] bg-[#EEF8F8] text-[#1F6B6F] px-2.5 py-0.5 rounded-full font-bold border border-[#57BBBD]/30">
                    {t.s3.stepPrefix}
                    {commSimStep}
                    {t.s3.stepTotal}
                  </span>
                </div>

                {commSimStep >= 1 && (
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#122526] text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {t.s3.customerInitial}
                    </div>
                    <div className="p-3 rounded-2xl rounded-tl-none bg-slate-100 text-xs text-slate-800 shadow-xs max-w-sm">
                      {t.s3.msg1}
                    </div>
                  </div>
                )}

                {commSimStep >= 2 && (
                  <div className="flex items-start gap-2.5 flex-row-reverse">
                    <div className="w-7 h-7 rounded-full bg-[#57BBBD] text-[#122526] flex items-center justify-center text-xs font-bold shrink-0">
                      ⚡
                    </div>
                    <div className="p-3 rounded-2xl rounded-tr-none bg-[#122526] text-white text-xs shadow-xs max-w-sm">
                      {t.s3.msg2}
                    </div>
                  </div>
                )}

                {commSimStep >= 3 && (
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#122526] text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {t.s3.customerInitial}
                    </div>
                    <div className="p-3 rounded-2xl rounded-tl-none bg-slate-100 text-xs text-slate-800 shadow-xs max-w-sm">
                      {t.s3.msg3}
                    </div>
                  </div>
                )}

                {commSimStep >= 4 && (
                  <div className="flex items-start gap-2.5 flex-row-reverse">
                    <div className="w-7 h-7 rounded-full bg-[#57BBBD] text-[#122526] flex items-center justify-center text-xs font-bold shrink-0">
                      ⚡
                    </div>
                    <div className="p-3 rounded-2xl rounded-tr-none bg-[#122526] text-white text-xs shadow-xs max-w-sm">
                      {t.s3.msg4}
                    </div>
                  </div>
                )}

                {commSimStep < 4 && (
                  <div className="p-3 bg-slate-50 rounded-xl text-center text-xs text-slate-400 italic">
                    {t.s3.clickNextHint}
                  </div>
                )}
              </div>

              {/* Right: Handover State */}
              <div className="lg:col-span-6 bg-[#122526] text-white p-6 rounded-2xl shadow-xl border-2 border-[#57BBBD] font-['Montserrat'] space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 gap-2">
                  <span className="text-xs font-bold text-[#57BBBD] uppercase font-mono">
                    {t.s3.leadSheetTitle}
                  </span>
                  <span className="text-[10px] text-slate-400 shrink-0">{t.s3.leadSheetSub}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between gap-2">
                    <span className="text-slate-400">{t.s3.rows.customerLabel}</span>
                    <span className="font-bold text-right">
                      {commSimStep >= 1 ? t.s3.rows.customerActive : t.s3.rows.customerWaiting}
                    </span>
                  </div>
                  <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between gap-2">
                    <span className="text-slate-400">{t.s3.rows.projectLabel}</span>
                    <span className="font-bold text-[#FF9F1C] text-right">
                      {commSimStep >= 1 ? t.s3.rows.projectActive : t.s3.rows.projectWaiting}
                    </span>
                  </div>
                  <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between gap-2">
                    <span className="text-slate-400">{t.s3.rows.detailsLabel}</span>
                    <span className="font-bold text-right">
                      {commSimStep >= 3 ? t.s3.rows.detailsActive : t.s3.rows.detailsWaiting}
                    </span>
                  </div>
                  <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex justify-between gap-2">
                    <span className="text-slate-400">{t.s3.rows.statusLabel}</span>
                    <span className="font-bold text-[#57BBBD] text-right">
                      {commSimStep === 5
                        ? t.s3.rows.statusStep5
                        : commSimStep === 4
                        ? t.s3.rows.statusStep4
                        : `${t.s3.rows.statusOtherPrefix}${commSimStep}${t.s3.rows.statusOtherSuffix}`}
                    </span>
                  </div>
                </div>

                {commSimStep === 5 && (
                  <div className="p-2.5 bg-[#57BBBD]/20 rounded-xl text-xs text-[#EEF8F8] border border-[#57BBBD]/40">
                    {t.s3.step5Note}
                  </div>
                )}
              </div>
            </div>

            {/* Stepper Buttons */}
            <div className="pt-4 flex items-center justify-between font-['Montserrat']">
              <button
                type="button"
                onClick={() => setCommSimStep((prev) => Math.max(1, prev - 1))}
                disabled={commSimStep === 1}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#122526] disabled:opacity-40 cursor-pointer hover:bg-slate-50 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t.s3.prevStep}
              </button>
              <button
                type="button"
                onClick={() => setCommSimStep((prev) => Math.min(5, prev + 1))}
                disabled={commSimStep === 5}
                className="px-4 py-2 rounded-xl bg-[#57BBBD] text-[#122526] text-xs font-bold disabled:opacity-40 cursor-pointer hover:bg-[#122526] hover:text-white transition-colors flex items-center gap-1.5"
              >
                {t.s3.nextStep}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center sm:text-left">
              {t.s3.footerLine}
            </p>
            <button
              type="button"
              onClick={onCtaClick}
              className="btn-swoop-primary !text-base !py-3 !px-7 shadow-md shrink-0"
            >
              <span>{t.ctaButton}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 4: TRACKING & MEASUREMENT
          Background: BLUE (#57BBBD)
          Features: Interactive Analytics Dashboard (E)
          ========================================================================= */}
      <section
        id="service-tracking"
        className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 relative">
            {/* Cloud speech bubble placed cleanly above heading */}
            <div className="inline-flex mb-3.5 bg-[#122526] text-white px-3.5 py-1.5 rounded-2xl rounded-bl-none shadow-md border-2 border-white items-center gap-2 text-xs font-bold font-['Montserrat'] -rotate-1">
              <span className="text-[#FF9F1C]">📈</span>
              <span>{t.s4.bubble}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s4.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat'] font-medium leading-relaxed">
              {t.s4.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE E: Interactive Analytics Dashboard */}
          <div className="mb-14">
            <div className="rounded-[32px] p-6 sm:p-8 bg-[#122526] text-white shadow-2xl border-4 border-white font-['Montserrat']">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2 mb-6">
                <div>
                  <span className="text-[10px] text-[#57BBBD] font-bold uppercase tracking-wider font-mono">
                    {t.s4.eyebrow}
                  </span>
                  <h3 className="font-['Lilita_One'] text-2xl text-white">
                    {t.s4.cardTitle}
                  </h3>
                </div>
                <span className="text-xs bg-white/10 text-[#FF9F1C] px-3 py-1 rounded-full font-bold self-start sm:self-auto">
                  {t.s4.cardBadge}
                </span>
              </div>

              {/* 4 Switchable Metric Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {t.s4.metrics.map((item) => (
                  <button
                    type="button"
                    key={item.key}
                    onClick={() => setTrackingMetric(item.key)}
                    className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                      trackingMetric === item.key
                        ? 'bg-[#57BBBD] text-[#122526] border-white shadow-lg'
                        : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-xs font-bold opacity-80">{item.label}</div>
                    <div className="font-['Lilita_One'] text-2xl my-1">{item.val}</div>
                    <div className="text-[10px] opacity-75">{item.sub}</div>
                  </button>
                ))}
              </div>

              {/* Interactive SVG Chart for the Active Metric */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 mb-6">
                <div className="flex items-center justify-between text-xs text-slate-300 mb-3">
                  <span className="font-bold text-[#57BBBD]">
                    {t.s4.chartTitlePrefix} ({activeMetricObj?.label ?? trackingMetric.toUpperCase()}):
                  </span>
                  <span className="text-slate-400 font-mono">{t.s4.chartTimelineRange}</span>
                </div>

                <div className="h-28 w-full relative flex items-end justify-between border-b border-white/20 pb-2">
                  <svg
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="none"
                    viewBox="0 0 400 100"
                  >
                    <defs>
                      <linearGradient id="metricGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={
                        trackingMetric === 'klicks'
                          ? 'M 10 70 Q 130 50 260 30 T 390 15 L 390 100 L 10 100 Z'
                          : trackingMetric === 'besuche'
                          ? 'M 10 75 Q 130 55 260 35 T 390 20 L 390 100 L 10 100 Z'
                          : trackingMetric === 'anfragen'
                          ? 'M 10 85 Q 130 65 260 40 T 390 15 L 390 100 L 10 100 Z'
                          : 'M 10 65 Q 130 55 260 30 T 390 18 L 390 100 L 10 100 Z'
                      }
                      fill="url(#metricGrad)"
                    />
                    <path
                      d={
                        trackingMetric === 'klicks'
                          ? 'M 10 70 Q 130 50 260 30 T 390 15'
                          : trackingMetric === 'besuche'
                          ? 'M 10 75 Q 130 55 260 35 T 390 20'
                          : trackingMetric === 'anfragen'
                          ? 'M 10 85 Q 130 65 260 40 T 390 15'
                          : 'M 10 65 Q 130 55 260 30 T 390 18'
                      }
                      fill="none"
                      stroke="#FF9F1C"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="flex justify-between text-[11px] text-slate-400 pt-2 font-mono">
                  <span>{t.s4.chartWeeks[0]}</span>
                  <span>{t.s4.chartWeeks[1]}</span>
                  <span>{t.s4.chartWeeks[2]}</span>
                  <span className="text-[#FF9F1C] font-bold">{t.s4.chartWeeks[3]}</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-400">{t.s4.footnote}</div>
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-[#122526]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center sm:text-left">
              {t.s4.footerLine}
            </p>
            <button
              type="button"
              onClick={onCtaClick}
              className="btn-swoop-primary !text-base !py-3 !px-7 shadow-md shrink-0"
            >
              <span>{t.ctaButton}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICE 5: CONTINUOUS OPTIMIZATION
          Background: LIGHT (#F8F8F8)
          Features: Interactive Optimization Loop (F)
          ========================================================================= */}
      <section
        id="service-optimization"
        className="py-20 lg:py-28 bg-[#F8F8F8] text-[#122526] border-t-2 border-slate-200/80 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s5.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/85 font-['Montserrat'] font-medium leading-relaxed">
              {t.s5.subtitle}
            </p>
            <HandDrawnUnderline color="#FF9F1C" className="w-44 h-3 mt-1" />
          </div>

          {/* INTERACTIVE EXPERIENCE F: Selectable Optimization Loop */}
          <div className="mb-14">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-4 font-['Montserrat']">
              {t.s5.intro}
            </div>

            {/* 4 Stage Selector Buttons (Lighter gray active background matching Section 2) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-['Montserrat']">
              {t.s5.stages.map((stage) => (
                <button
                  type="button"
                  key={stage.id}
                  onClick={() => setOptStage(stage.id)}
                  className={`p-4 rounded-2xl text-left transition-all cursor-pointer border-2 ${
                    optStage === stage.id
                      ? 'bg-[#F1F3F5] text-gray-900 border-slate-400 shadow-sm -translate-y-0.5'
                      : 'bg-white/95 text-gray-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`text-xs font-bold ${
                      optStage === stage.id ? 'text-gray-950 font-extrabold' : 'text-gray-800'
                    } mb-0.5`}
                  >
                    {stage.num}
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-gray-900">{stage.title}</div>
                  <div className="text-[11px] text-gray-500">{stage.desc}</div>
                </button>
              ))}
            </div>

            {/* Dynamic Stage Display Card */}
            <div className="bg-white p-6 sm:p-8 rounded-[32px] border-2 border-slate-200/90 shadow-md font-['Montserrat']">
              {optStage === 'analysieren' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[0]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.analysieren.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.analysieren.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.analysieren.boxTitle}
                    </div>
                    <ul className="space-y-1 text-gray-600 list-disc pl-4">
                      {t.s5.details.analysieren.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {optStage === 'anpassen' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[1]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.anpassen.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.anpassen.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.anpassen.boxTitle}
                    </div>
                    <ul className="space-y-1 text-gray-600 list-disc pl-4">
                      {t.s5.details.anpassen.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {optStage === 'messen' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[2]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.messen.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.messen.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.messen.boxTitle}
                    </div>
                    <ul className="space-y-1 text-gray-600 list-disc pl-4">
                      {t.s5.details.messen.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {optStage === 'verfeinern' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {t.s5.phaseLabels[3]}
                    </span>
                    <h3 className="font-['Lilita_One'] text-2xl text-[#122526]">
                      {t.s5.details.verfeinern.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t.s5.details.verfeinern.desc}
                    </p>
                  </div>
                  <div className="md:col-span-5 bg-[#F8F9FA] p-5 rounded-2xl border border-slate-200 text-xs">
                    <div className="font-bold text-gray-900 mb-1">
                      {t.s5.details.verfeinern.boxTitle}
                    </div>
                    <p className="text-gray-600">{t.s5.details.verfeinern.text}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section Footer */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-['Lilita_One'] text-lg sm:text-xl text-[#122526] text-center sm:text-left">
              {t.s5.footerLine}
            </p>
            <button
              type="button"
              onClick={onCtaClick}
              className="btn-swoop-primary !text-base !py-3 !px-7 shadow-md shrink-0"
            >
              <span>{t.ctaButton}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: HOW THE SERVICES WORK TOGETHER
          Background: BLUE (#57BBBD)
          Features: Connected Visual Ecosystem with Feedback Loop
          ========================================================================= */}
      <section
        id="services-interplay"
        className="py-20 lg:py-28 bg-[#57BBBD] text-[#122526] border-t-2 border-[#122526]/10 relative"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Lilita_One'] text-[#122526] mb-3">
              {t.s6.heading}
            </h2>

            <p className="text-base sm:text-lg text-[#122526]/90 font-['Montserrat'] font-medium">
              {t.s6.subtitle}
            </p>
          </div>

          {/* Connected System Architecture with Feedback Loop */}
          <div className="rounded-[36px] p-6 sm:p-10 bg-white border-4 border-white shadow-2xl mb-12 relative overflow-hidden">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1F6B6F] mb-6 text-center font-['Montserrat']">
              {t.s6.eyebrow}
            </div>

            {/* Linear Steps 1 to 5 */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 font-['Montserrat'] mb-8">
              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#57BBBD] uppercase mb-1">
                    {t.s6.modules[0].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#57BBBD]/25 text-[#1F6B6F] flex items-center justify-center mx-auto mb-2 text-lg">
                    🔍
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[0].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[0].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#FF9F1C] uppercase mb-1">
                    {t.s6.modules[1].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#FF9F1C]/25 text-[#122526] flex items-center justify-center mx-auto mb-2 text-lg">
                    🖥️
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[1].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[1].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#43A4AA] uppercase mb-1">
                    {t.s6.modules[2].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#57BBBD]/25 text-[#1F6B6F] flex items-center justify-center mx-auto mb-2 text-lg">
                    📊
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[2].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[2].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#122526] uppercase mb-1">
                    {t.s6.modules[3].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#122526] text-white flex items-center justify-center mx-auto mb-2 text-lg">
                    💬
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[3].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[3].desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EEF8F8] border border-[#57BBBD]/30 text-center flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#FF9F1C] uppercase mb-1">
                    {t.s6.modules[4].step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#57BBBD]/25 text-[#1F6B6F] flex items-center justify-center mx-auto mb-2 text-lg">
                    ⚙️
                  </div>
                  <div className="font-['Lilita_One'] text-lg text-[#122526] mb-1">
                    {t.s6.modules[4].title}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t.s6.modules[4].desc}
                  </p>
                </div>
              </div>
            </div>

            {/* VISUAL FEEDBACK LOOP ARCHITECTURE */}
            <div className="p-5 rounded-2xl bg-[#EEF8F8] border-2 border-[#57BBBD] flex flex-col sm:flex-row items-center justify-between gap-4 font-['Montserrat']">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#57BBBD] flex items-center justify-center text-[#122526] shrink-0 shadow-sm">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1F6B6F] uppercase tracking-wider flex items-center gap-2">
                    <span>{t.s6.feedbackTitle}</span>
                    <span className="w-2 h-2 rounded-full bg-[#FF9F1C] animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{t.s6.feedbackDesc}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#122526] bg-white px-3.5 py-2 rounded-xl border border-slate-200 shrink-0 shadow-xs">
                {t.s6.feedbackBadge}
              </span>
            </div>
          </div>

          {/* Modular Flexibility Callout */}
          <div className="p-5 rounded-2xl bg-white/95 border-2 border-white text-center max-w-2xl mx-auto shadow-md">
            <p className="text-xs sm:text-sm text-[#122526] font-['Montserrat'] font-medium leading-relaxed">
              <strong>{t.s6.flexibilityStrong}</strong>
              {t.s6.flexibilityRest}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
