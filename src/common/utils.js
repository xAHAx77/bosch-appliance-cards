// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Kleine Helfer und gemeinsame Konstanten
const on = (s) => s && (s.state === 'present' || s.state === 'confirmed');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (s) => (s && s.state !== '' && !isNaN(Number(s.state)) ? Number(s.state) : null);
const DEFAULTS = { sprache: 'de', meldungen: 'mehrzeilig', laufrichtung: 'rechts_nach_links', trennzeichen: '***' };
// Sprachen kommen aus src/i18n/. Fehlt ein Text, gilt Deutsch; Unbekanntes bleibt unverändert.
const translate = (lang, key) => I18N[lang]?.[key] ?? I18N.de[key] ?? key;
// Zweizeilige Tastentexte zu einem Namen verbinden
const oneLine = (text) => text.replace('-\n', '').replace('\n', ' ');
// Sprache der Kartenauswahl richtet sich nach dem Browser
const UI_LANG = I18N[navigator.language?.slice(0, 2)] ? navigator.language.slice(0, 2) : 'de';
