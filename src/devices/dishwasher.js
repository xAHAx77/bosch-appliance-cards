// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Geschirrspüler (entwickelt für SBD6TCX00E)
const P = 'dishcare_dishwasher_program_';
// [Textschlüssel, Programmschlüssel]
const PROGRAMS = [
  ['intensive', ['intensiv_70']],
  ['auto', ['auto_2']],
  ['eco', ['eco_50']],
  ['silent', ['night_wash']],
  ['express', ['kurz_60', 'quick_65', 'quick_45']],
  ['care', ['machine_care']],
];
// [Textschlüssel, Schalter]
const OPTIONS = [['extra_dry', 'extra_dry'], ['half_load', 'half_load'], ['speed', 'vario_speed_plus']];
const EVENTS = [
  ['machine_care_reminder', 'warn', 'dishwasher.care_due'],
  ['machine_care_and_filter_cleaning_reminder', 'warn', 'dishwasher.care_filter_due'],
  ['machine_care_and_low_maintenance_filter_cleaning_reminder', 'warn', 'dishwasher.care_filter_due'],
  ['smart_filter_cleaning_reminder', 'warn', 'dishwasher.filter'],
  ['program_aborted', 'warn', 'msg.program_aborted'],
];

// Werte für standard_zusatz_1/2: Name in der Konfiguration -> [Textschlüssel, Schalter]
const EXTRAS = { extra_trocknen: OPTIONS[0], halbe_beladung: OPTIONS[1], speed_perfect: OPTIONS[2] };
// Werte für standard_programm, Reihenfolge wie in PROGRAMS
const IDS = ['intensiv', 'auto', 'eco', 'leise', 'express', 'maschinenpflege'];
const extrasOf = (config) => [config.standard_zusatz_1, config.standard_zusatz_2].filter(Boolean);

class DishwasherCard extends BoschCard {
  static prefix = 'dishwasher';
  static editorFields(t) {
    const name = (key) => () => oneLine(t(`dishwasher.${key}`));
    const field = (field_, none, options) => selectField(field_, (key) => (typeof key === 'function' ? key() : t(key)), [['', none], ...options]);
    const extras = Object.entries(EXTRAS).map(([id, [text]]) => [id, name(text)]);
    return [
      field('standard_programm', 'option.none', PROGRAMS.map(([text], i) => [IDS[i], name(text)])),
      field('standard_zusatz_1', 'option.no_extra', extras),
      field('standard_zusatz_2', 'option.no_extra', extras),
    ];
  }
  _validate(config) {
    const fail = () => { throw new Error(translate(config.sprache ?? 'de', 'error.standard_dishwasher')); };
    if (config?.standard_programm && !IDS.includes(config.standard_programm)) fail();
    if (extrasOf(config || {}).some((x) => !EXTRAS[x])) fail();
  }
  async _onPowerOn() {
    const i = IDS.indexOf(this._config.standard_programm), wanted = extrasOf(this._config).map((x) => EXTRAS[x][1]);
    if (i < 0 && !wanted.length) return;
    if (i >= 0) {
      if (!await this._waitFor(() => this._options().length)) return;
      const value = PROGRAMS[i][1].map((k) => P + k).find((v) => this._options().includes(v));
      if (!await this._defaultProgram(value || P + PROGRAMS[i][1][0])) return;
    }
    await this._waitFor(() => wanted.every((key) => this._usable(key)), 5000);
    // Mit Standardprogramm werden auch die nicht gewählten Zusätze ausgeschaltet
    for (const [, key] of OPTIONS) {
      const want = wanted.includes(key);
      if (!want && i < 0) continue;
      if (!this._usable(key)) { if (want) this._info = 'msg.default_unavailable'; continue; }
      if ((this._s(key).state === 'on') !== want)
        await this._hass.callService('switch', want ? 'turn_on' : 'turn_off', { entity_id: this._map[key] });
    }
  }
  get events() { return EVENTS; }
  _findDevice(all) { return this._deviceByProgram(all, P); }

  _priorityMessages() {
    const m = [];
    if (on(this._s('program_blocked_salt_lack'))) m.push(['error', 'dishwasher.salt_blocked']);
    else if (on(this._s('salt_lack'))) m.push(['error', 'dishwasher.salt_empty']);
    else if (on(this._s('salt_nearly_empty'))) m.push(['warn', 'dishwasher.salt_low']);
    if (on(this._s('rinse_aid_lack'))) m.push(['error', 'dishwasher.rinse_empty']);
    if (on(this._s('rinse_aid_nearly_empty'))) m.push(['warn', 'dishwasher.rinse_low']);
    return m;
  }
  _hints() {
    const any = ['salt_lack', 'salt_nearly_empty', 'rinse_aid_lack', 'rinse_aid_nearly_empty'].some((k) => this._map[k]);
    return any ? [] : [['info', 'dishwasher.sensors_disabled']];
  }

  _display(op, busy) {
    const left = busy && this._remaining();
    if (left) return left;
    if (op === 'finished') return '0h:00m';
    return this._delay ? `+${this._delay}h` : '– –';
  }

  _view(op, busy) {
    const options = this._options();
    const current = (busy ? this._s('active_program') : this._s('selected_program'))?.state;
    const known = [];
    const entries = PROGRAMS.map(([text, keys]) => {
      const value = keys.map((k) => P + k).find((v) => options.includes(v));
      if (value) known.push(value);
      return { value, label: this._own(text) };
    });
    const others = options.filter((o) => !known.includes(o));
    // Der Drehknopf erreicht auch die zusätzlichen Programme
    if (this._knob) entries.push(...others.map((value) => ({ value, name: this._label(value, P) })));
    const programs = this._selector(entries, current, busy);
    const opts = OPTIONS.map(([text, key]) =>
      this._btn('option', key, this._own(text), this._s(key)?.state === 'on', !this._usable(key) || busy)).join('');
    const lamp = (label, keys) => this._lamp(label, keys.some((k) => on(this._s(k))));
    const panel = `${programs}
      <div class="disp"><div class="time">${this._display(op, busy)}</div>${this._programLine(P)}<div class="lamps">
        ${lamp(this._own('salt'), ['salt_lack', 'salt_nearly_empty', 'program_blocked_salt_lack'])}
        ${lamp(this._own('rinse'), ['rinse_aid_lack', 'rinse_aid_nearly_empty'])}
        ${this._wlanLamp()}</div></div>
      <div class="group">${opts}</div>
      <div class="group">
        ${this._btn('delay', '', this._t('common.delay'), this._delay > 0, busy)}
        ${this._remoteButton()}
        ${this._startButton(busy)}
      </div>`;
    return { panel, current, others, prefix: P };
  }

  async _deviceAction(action, value) {
    const h = this._hass, m = this._map;
    if (action === 'program') await h.callService('select', 'select_option', { entity_id: m.selected_program, option: value });
    else if (action === 'option') await h.callService('switch', 'toggle', { entity_id: m[value] });
    else if (action === 'start') {
      const data = { device_id: this._device };
      if (this._delay) data.b_s_h_common_option_start_in_relative = this._delay * 3600;
      await h.callService('home_connect', 'start_selected_program', data);
      this._delay = 0;
    }
  }
}
registerCard('bosch-dishwasher-card', DishwasherCard);
