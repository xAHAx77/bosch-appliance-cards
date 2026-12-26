// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Visueller Editor. Geräte ergänzen Felder über die statischen Angaben ihrer Kartenklasse.
// options: [[Wert, Textschlüssel], ...]
const selectField = (name, t, options) => ({ name, selector: { select: { mode: 'dropdown',
  options: options.map(([value, key]) => ({ value, label: t(key) })) } } });
const numberField = (name, min, max) => ({ name, selector: { number: { min, max, mode: 'box' } } });

class BoschCardEditor extends HTMLElement {
  setConfig(config) { this._config = config; this._render(); }
  set hass(hass) { this._hass = hass; this._render(); }

  _schema(data, t) {
    const schema = [
      { name: 'title', selector: { text: {} } },
      { name: 'device_id', selector: { device: { filter: { integration: 'home_connect' } } } },
      selectField('sprache', t, Object.keys(I18N).map((lang) => [lang, I18N[lang]['language.name']])),
      selectField('programmwahl', t, [['tasten', 'option.buttons'], ['drehknopf', 'option.knob']]),
      selectField('meldungen', t, [['mehrzeilig', 'option.multiline'], ['einzeilig', 'option.singleline']]),
    ];
    if (data.meldungen === 'einzeilig') schema.push(
      selectField('laufrichtung', t, [['rechts_nach_links', 'option.rtl'], ['links_nach_rechts', 'option.ltr']]),
      { name: 'trennzeichen', selector: { text: {} } });
    return schema.concat(this.card.editorFields?.(t, { hass: this._hass, config: data }) || []);
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.addEventListener('value-changed', (ev) => {
        ev.stopPropagation();
        const config = { ...ev.detail.value };
        if (config.meldungen === 'einzeilig' && config.trennzeichen === undefined) config.trennzeichen = '';
        if (!config.title) delete config.title;
        if (!config.device_id) delete config.device_id;
        for (const { name } of this.card.editorFields?.((key) => key, { hass: this._hass, config }) || [])
          if (config[name] === '' || config[name] === undefined || config[name] === null) delete config[name];
        this._config = config;
        this._render();
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
      });
      this.append(this._form);
    }
    const data = { ...DEFAULTS, programmwahl: this.card.programmwahl, ...this._config };
    const t = (key) => translate(data.sprache, key);
    this._form.hass = this._hass;
    this._form.data = data;
    this._form.schema = this._schema(data, t);
    this._form.computeLabel = (f) => t(`editor.${f.name}`);
  }
}
