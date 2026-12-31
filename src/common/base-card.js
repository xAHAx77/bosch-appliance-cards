// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Grundgerüst aller Gerätekarten. Ein Gerät überschreibt nur, was bei ihm anders ist.
class BoschCard extends HTMLElement {
  // ----- Angaben und Haken der Geräte -----
  static prefix = '';                   // Namensraum der Texte in src/i18n/
  static css = '';                      // zusätzliches CSS
  static programmwahl = 'tasten';        // Standard: 'tasten' oder 'drehknopf'
  get events() { return []; }           // [translation_key, Stufe, Textschlüssel]
  get busyStates() { return ['run', 'pause', 'delayedstart']; }
  _findDevice(all) { return undefined; }
  _validate(config) {}
  _reset() { this._delay = 0; this._error = null; this._info = null; this._wasOn = undefined; }
  // Standard: beim Einschalten die eingestellten Vorgaben an das Gerät senden
  _beforeRender() {
    const on_ = this._isOn();
    if (on_ === undefined) return;
    // Gerade eingeschaltet: Wechsel beobachtet, oder Karte höchstens 2 Minuten danach geöffnet
    const changed = Date.parse((this._s('power') || this._s('operation_state'))?.last_changed);
    const fresh = this._wasOn === false || (this._wasOn === undefined && Date.now() - changed < 120000);
    this._wasOn = on_;
    if (on_ && fresh && !this._busy()) this._runDefaults();
  }
  async _onPowerOn() {}
  async _runDefaults() {
    if (this._applying) return;
    this._applying = true;
    try { await this._onPowerOn(); }
    catch (e) { this._error = e.message || 'msg.action_failed'; }
    this._applying = false; this._sig = null; this._render();
  }
  // true/false, undefined solange unbekannt
  _isOn() {
    const power = this._s('power')?.state, op = this._op();
    if (power === 'off' || op === 'inactive') return false;
    if (power === 'on') return true;
    return op && op !== 'unavailable' && op !== 'unknown' ? true : undefined;
  }
  // Wartet, bis das Gerät etwas meldet; bricht ab, wenn es aus ist oder läuft
  async _waitFor(ready, ms = 15000) {
    for (let waited = 0; ; waited += 500) {
      if (this._isOn() === false || this._busy()) return false;
      if (ready()) return true;
      if (waited >= ms) return false;
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  // Programm wählen und warten, bis das Gerät es übernommen hat
  async _defaultProgram(value) {
    if (!await this._waitFor(() => this._options().length)) return false;
    if (!this._options().includes(value)) { this._info = 'msg.default_unavailable'; return false; }
    if (this._s('selected_program')?.state !== value)
      await this._hass.callService('select', 'select_option', { entity_id: this._map.selected_program, option: value });
    return this._waitFor(() => this._s('selected_program')?.state === value);
  }
  _sigExtra() { return []; }
  _priorityMessages() { return []; }    // stehen vor den Ereignissen
  _hints() { return []; }               // stehen ganz am Ende
  _view(op, busy) { return { panel: '', current: undefined, others: [] }; }
  async _deviceAction(action, value) {}

  // ----- Gemeinsames Verhalten -----
  static getConfigElement() { return document.createElement(this.editorTag); }
  static getStubConfig() { return { ...DEFAULTS, programmwahl: this.programmwahl }; }
  setConfig(config) {
    const mode = config?.meldungen ?? 'mehrzeilig', dir = config?.laufrichtung ?? 'rechts_nach_links';
    const lang = config?.sprache ?? 'de', fail = (key) => { throw new Error(translate(lang, key)); };
    if (!I18N[lang]) throw new Error('sprache / language / langue: ' + Object.keys(I18N).join(', '));
    if (!['einzeilig', 'mehrzeilig'].includes(mode)) fail('error.meldungen');
    if (!['rechts_nach_links', 'links_nach_rechts'].includes(dir)) fail('error.laufrichtung');
    if (!['tasten', 'drehknopf'].includes(config?.programmwahl ?? this.constructor.programmwahl)) fail('error.programmwahl');
    this._validate(config);
    this._config = config || {}; this._reset(); this._sig = null;
  }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 'full' }; }
  connectedCallback() {
    this._timer = setInterval(() => { this._sig = null; this._render(); }, 30000);
    this._resize = new ResizeObserver(() => { if (this.shadowRoot) startTicker(this.shadowRoot, this._config); });
    this._resize.observe(this);
  }
  disconnectedCallback() { clearInterval(this._timer); this._resize.disconnect(); }
  set hass(hass) { this._hass = hass; this._render(); }

  _t(key) { return translate(this._config.sprache, key); }
  _own(key) { return this._t(`${this.constructor.prefix}.${key}`); } // Text dieses Geräts

  // Entitäten des Geräts über translation_key finden, unabhängig vom Entitätsnamen
  _discover() {
    const h = this._hass, all = Object.values(h.entities).filter((e) => e.platform === 'home_connect');
    const device = this._config.device_id || this._findDevice(all);
    const map = {};
    for (const e of all.filter((x) => x.device_id === device)) {
      const domain = e.entity_id.split('.')[0];
      if (domain === 'binary_sensor' && h.states[e.entity_id]?.attributes.device_class === 'connectivity') map.connectivity = e.entity_id;
      if (e.translation_key) map[e.translation_key] = e.entity_id;
    }
    Object.assign(map, this._config.entities || {}); // manuelle Überschreibung
    return { device, map };
  }
  // Gerät, dessen Programmwahl ein Programm mit diesem Anfang anbietet
  _deviceByProgram(all, prefix) {
    return all.find((e) => e.translation_key === 'selected_program' &&
      (this._hass.states[e.entity_id]?.attributes.options || []).some((o) => o.startsWith(prefix)))?.device_id;
  }
  _s(key) { const id = this._map[key]; return id ? this._hass.states[id] : undefined; }
  _usable(key) { const s = this._s(key); return s && s.state !== 'unavailable'; }
  _op() { return this._s('operation_state')?.state; }
  _busy() { return this.busyStates.includes(this._op()); }
  _options() { return this._s('selected_program')?.attributes.options || []; }

  _messages(op) {
    const m = [];
    if (this._s('connectivity')?.state === 'off') m.push(['error', `${this.constructor.prefix}.offline`]);
    if (op === 'error') m.push(['error', 'msg.error']);
    if (op === 'actionrequired') m.push(['error', 'msg.action_required']);
    m.push(...this._priorityMessages());
    for (const [key, level, text] of this.events)
      if (on(this._s(key)) && !m.some((x) => x[1] === text)) m.push([level, text]);
    if (this._s('door')?.state === 'open') m.push(['info', 'msg.door_open']);
    if (op === 'finished' || on(this._s('program_finished'))) m.push(['ok', `${this.constructor.prefix}.finished`]);
    if (this._s('remote_start')?.state === 'off' && (op === 'ready' || op === 'inactive'))
      m.push(['info', 'msg.remote_off']);
    if (this._error) m.push(['error', this._error]);
    if (this._info) m.push(['info', this._info]);
    m.push(...this._hints());
    if (!m.length) m.push(['ok', 'msg.none']);
    const rank = { error: 0, warn: 1, ok: 2, info: 3 };
    return m.sort((a, b) => rank[a[0]] - rank[b[0]]).map(([level, text]) => [level, this._t(text)]);
  }

  // ----- Bausteine der Bedienleiste -----
  // label: übersetzter Text, ein Zeilenumbruch trennt die beiden Zeilen der Taste
  _btn(action, value, label, active, disabled) {
    if (this._off) active = false; // ausgeschaltet leuchtet nichts
    return `<button data-a="${action}" data-v="${esc(value)}" class="${active ? 'act' : ''}" ${disabled ? 'disabled' : ''}
      aria-pressed="${!!active}"><i></i><span>${label.split('\n').join('<br>')}</span></button>`;
  }
  get _knob() { return (this._config.programmwahl ?? this.constructor.programmwahl) === 'drehknopf'; }
  // Programmwahl als Tastenreihe oder runder Drehknopf; entries: [{ value, label, name? }]
  _selector(entries, current, busy) {
    this._entries = entries.filter((e) => e.value);
    this._selection = current;
    if (!this._knob)
      return `<div class="group">${entries.map((e) =>
        this._btn('program', e.value || '', e.label, e.value && e.value === current, !e.value || busy)).join('')}</div>`;
    const n = this._entries.length, i = this._entries.findIndex((e) => e.value === current);
    const angle = this._off || i < 0 || n < 2 ? 0 : Math.round(-135 + (270 * i) / (n - 1));
    const locked = busy || !n ? 'disabled' : '';
    const button = (cls, step, label, content) =>
      `<button class="${cls}" data-a="step" data-v="${step}" aria-label="${this._t('common.program')} ${label}" ${locked}>${content}</button>`;
    return `<div class="group">${button('arrow', -1, '−', '‹')}
      ${button('knob', 1, '', `<i style="transform:rotate(${angle}deg)"></i>`)}
      ${button('arrow', 1, '+', '›')}</div>`;
  }
  // Programmname im Display (nur beim Drehknopf nötig)
  _programLine(prefix) {
    if (!this._knob) return '';
    const value = this._off ? undefined : this._selection;
    const e = this._entries.find((x) => x.value === value);
    let name = '–';
    if (e) name = e.name ?? oneLine(e.label);
    else if (value && value !== 'unknown' && value !== 'unavailable') name = this._label(value, prefix);
    return `<div class="prog">${esc(name)}</div>`;
  }
  _lamp(label, lit) { return `<span class="lamp ${lit ? 'lit' : ''}">${label}</span>`; }
  _wlanLamp() { return this._lamp(this._t('common.wlan'), this._s('connectivity')?.state !== 'off'); }
  _remoteButton() {
    return `<button data-a="none" class="${this._s('remote_start')?.state === 'on' ? 'act' : ''}" disabled
      title="${this._t('common.only_at_appliance')}"><i></i><span>${this._t('common.remote_start').replace('\n', '<br>')}</span></button>`;
  }
  _startButton(busy) {
    return `<button data-a="${busy ? 'stop' : 'start'}" class="start ${busy ? 'act' : ''}"><i></i><span>${this._t(busy ? 'common.stop' : 'common.start')}<br>${busy ? '■' : '▶'}</span></button>`;
  }
  _clock(minutes) { return `${Math.floor(minutes / 60)}h:${String(minutes % 60).padStart(2, '0')}m`; }
  _remaining() {
    const end = new Date(this._s('program_finish_time')?.state).getTime();
    return isNaN(end) ? null : this._clock(Math.max(0, Math.round((end - Date.now()) / 60000)));
  }
  // Name eines Programms: HA-Übersetzung nur, wenn HA dieselbe Sprache nutzt
  _label(value, prefix) {
    const id = this._map.selected_program;
    const same = this._hass.language?.startsWith(this._config.sprache ?? 'de');
    return (same && this._hass.formatEntityState?.(this._hass.states[id], value)) || value.replace(prefix, '').replace(/_/g, ' ');
  }

  _render() {
    if (!this._hass || !this._config) return;
    const { device, map } = this._discover();
    this._device = device; this._map = map;
    if (device) this._beforeRender();
    const sig = JSON.stringify([device, this._delay, this._error, this._info, this._sigExtra(),
      Object.values(map).map((id) => { const s = this._hass.states[id]; return s && [s.state, s.attributes.options]; })]);
    if (sig === this._sig) return;
    this._sig = sig;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      const root = this.shadowRoot, stop = () => clearTimeout(this._holdTimer);
      root.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return;
        if (b.dataset.hold && this._held) { this._held = false; return; }
        this._action(b.dataset.a, b.dataset.v);
      });
      // Tasten mit data-hold: 3 Sekunden halten löst die zweite Funktion aus
      root.addEventListener('pointerdown', (ev) => {
        const b = ev.target.closest('button[data-hold]'); stop(); this._held = false;
        if (b) this._holdTimer = setTimeout(() => { this._held = true; this._action(b.dataset.hold); }, 3000);
      });
      root.addEventListener('pointerup', stop);
      root.addEventListener('pointercancel', stop);
      root.addEventListener('contextmenu', (ev) => { if (ev.target.closest('button[data-hold]')) ev.preventDefault(); });
    }
    if (!device) {
      this.shadowRoot.innerHTML = '<ha-card style="padding:16px">' + this._own('not_found') + '</ha-card>';
      return;
    }
    const op = this._op(), busy = this._busy();
    this._off = this._isOn() === false;
    const { panel, current, others, prefix } = this._view(op, busy);
    const power = this._s('power')?.state === 'on';
    const progress = busy ? num(this._s('program_progress')) || 0 : op === 'finished' ? 100 : 0;
    const more = others.length && !busy && !this._knob ? `<div class="more">${others.map((o) =>
      `<button data-a="program" data-v="${esc(o)}" class="${o === current && !this._off ? 'act' : ''}"><i></i>${esc(this._label(o, prefix))}</button>`).join('')}</div>` : '';

    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${this.constructor.css}</style>
    <ha-card>
      <div class="head"><span>${esc(this._config.title || this._own('name'))}</span><span>${I18N.de[`state.${op}`] ? this._t(`state.${op}`) : '–'}</span></div>
      <div class="panel">
        <button class="round ${power ? 'act' : ''}" data-a="power" aria-label="${this._t('common.power')}" ${this._usable('power') ? '' : 'disabled'}>⏻</button>
        ${panel}
      </div>
      <div class="bar"><div style="width:${progress}%"></div></div>
      ${messageHtml(this._messages(op), this._config)}
      ${more}
    </ha-card>`;
    startTicker(this.shadowRoot, this._config);
  }

  async _action(action, value) {
    const h = this._hass, m = this._map;
    this._error = null; this._info = null;
    try {
      if (action === 'step') {
        const list = this._entries, i = list.findIndex((e) => e.value === this._selection);
        const next = list[i < 0 ? 0 : (i + Number(value) + list.length) % list.length];
        await this._deviceAction('program', next.value);
      } else if (action === 'delay') this._delay = (this._delay + 1) % 25;
      else if (action === 'power') {
        if (!this._busy() || confirm(this._t('confirm.power_off')))
          await h.callService('switch', 'toggle', { entity_id: m.power });
      } else if (action === 'stop') {
        if (!m.stop_program) this._error = 'msg.not_offered';
        else if (confirm(this._t('confirm.abort')))
          await h.callService('button', 'press', { entity_id: m.stop_program });
      } else await this._deviceAction(action, value);
    } catch (e) { this._error = e.message || 'msg.action_failed'; }
    this._sig = null; this._render();
  }
}

// Karte samt Editor anmelden; alias = früherer Kartentyp, der weiter funktionieren soll
function registerCard(type, Card, { alias } = {}) {
  Card.editorTag = `${type}-editor`;
  customElements.define(Card.editorTag, class extends BoschCardEditor { get card() { return Card; } });
  customElements.define(type, Card);
  if (alias) customElements.define(alias, class extends Card {});
  window.customCards = window.customCards || [];
  window.customCards.push({ type, name: 'xAHAx · ' + translate(UI_LANG, `${Card.prefix}.picker`), description: translate(UI_LANG, 'picker.description') });
}
