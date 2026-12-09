export type Language = 'de' | 'si';

export const APP_META: Record<Language, { htmlLang: string; title: string }> = {
  de: {
    htmlLang: 'de',
    title: 'Bell´s Revenue | Mehr Anfragen für Heizungs- & Wärmepumpenbetriebe',
  },
  si: {
    htmlLang: 'sl',
    title: 'Bell´s Revenue | Več povpraševanj za podjetja za ogrevanje in toplotne črpalke',
  },
};

export function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('bells_language');
    if (saved === 'de' || saved === 'si') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  return 'de';
}
