// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Dampfgarer (entwickelt für CDG714XB1)
const P = 'cooking_oven_program_';
// [Textschlüssel, Programmschlüssel, min °C, max °C, Vorgabe °C]
const PROGRAMS = [
  ['steam', ['steam_modes_steam'], 30, 100, 100],
  ['reheat', ['steam_modes_reheat'], 80, 100, 100],
  ['proving', ['steam_modes_dough_proving', 'heating_mode_dough_proving', 'heating_mode_proof'], 30, 50, 38],
  ['defrost', ['heating_mode_defrost'], 30, 60, 45],
];
// Namen für standard_programm, Reihenfolge wie in PROGRAMS
const IDS = ['daempfen', 'regenerieren', 'gaeren', 'auftauen'];
// [translation_key, Stufe, Text]
const EVENTS = [
  ['water_tank_empty', 'error', 'steam.water_empty'],
  ['device_descaling_blockage', 'error', 'steam.descale_blocked'],
  ['device_descaling_overdue', 'error', 'steam.descale_overdue'],
  ['device_should_be_descaled', 'warn', 'steam.descale_due'],
  ['program_aborted', 'warn', 'msg.program_aborted'],
  ['preheat_finished', 'ok', 'steam.preheated'],
  ['regular_preheat_finished', 'ok', 'steam.preheated'],
  ['alarm_clock_elapsed', 'ok', 'steam.alarm_elapsed'],
];
class SteamOvenCard extends BoschCard {
  static prefix = 'steam';
  static css = `
    .step{display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px}
    .step div{display:flex;align-items:center}.step b{min-width:52px;text-align:center;font:600 15px monospace}
    .step button{min-width:32px;min-height:40px;font-size:22px}
    .sub{font:12px monospace;color:#8fb6c9}`;
  static editorFields(t) {
    return [
      selectField('standard_programm', t, [['', 'option.none'], ['daempfen', 'steam.steam_name'], ['regenerieren', 'steam.reheat_name'],
        ['gaeren', 'steam.proving_name'], ['auftauen', 'steam.defrost_name']]),
      numberField('standard_temperatur', 30, 100), numberField('standard_dauer', 1, 180),
    ];
  }
  get events() { return EVENTS; }
  get busyStates() { return ['run', 'pause', 'delayedstart', 'actionrequired']; }
  _findDevice(all) {
    const model = Object.values(this._hass.devices || {}).find((d) => /CDG714/i.test(`${d.model} ${d.model_id} ${d.name}`));
    return model?.id || this._deviceByProgram(all, P + 'steam_modes_');
  }
  _validate(config) {
    const std = config?.standard_programm;
    if (std && !IDS.includes(std)) throw new Error(translate(config.sprache ?? 'de', 'error.standard_programm'));
  }
  _reset() { super._reset(); this._program = null; this._temp = null; this._minutes = this._defaultMinutes();
    this._wasOn = undefined; this._since = 0; this._selected = undefined; }
  _beforeRender() { this._applyDefaults(); }
  _sigExtra() { return [this._program, this._temp, this._minutes]; }
  _defaultMinutes() { return Math.min(180, Math.max(1, Number(this._config.standard_dauer) || 20)); }

  // Standardwerte beim ersten Anzeigen und bei jedem Einschalten setzen
  _applyDefaults() {
    const power = this._s('power')?.state, op = this._op();
    let isOn;
    if (power === 'on' || power === 'off') isOn = power === 'on';
    else if (op && op !== 'unavailable' && op !== 'unknown') isOn = op !== 'inactive';
    const selected = this._s('selected_program')?.state;
    const known = selected && selected !== 'unknown' && selected !== 'unavailable';
    if (isOn !== undefined) {
      if (isOn && !this._wasOn && !this._busy()) {
        this._since = Date.now();
        this._program = null; this._temp = null; this._delay = 0; this._minutes = this._defaultMinutes();
        const i = IDS.indexOf(this._config.standard_programm);
        const options = this._options();
        const keys = i < 0 ? [] : PROGRAMS[i][1].map((k) => P + k);
        this._program = keys.find((k) => options.includes(k)) || keys[0] || null;
      }
      this._wasOn = isOn;
    }
    // Spätere Wahl am Gerät hat Vorrang (die ersten 10 s meldet das Gerät noch seine eigene Vorgabe)
    if (known && this._selected && selected !== this._selected && Date.now() - this._since > 10000) {
      this._program = null; this._temp = null;
    }
    if (known) this._selected = selected;
  }

  // Eigene Temperatur, sonst Standardtemperatur (nur beim Standardprogramm), sonst Programmvorgabe
  _temperature(prog) {
    const std = Number(this._config.standard_temperatur);
    const i = IDS.indexOf(this._config.standard_programm);
    const own = std && (i < 0 || prog.keys[0] === P + PROGRAMS[i][1][0]) ? std : prog.def;
    return Math.min(prog.max, Math.max(prog.min, this._temp ?? own));
  }
  // Gewähltes bzw. laufendes Programm samt Temperaturgrenzen
  _current() {
    const options = this._options();
    const list = PROGRAMS.map(([text, keys, min, max, def]) => {
      const full = keys.map((k) => P + k);
      const value = full.find((v) => options.includes(v)) || (options.length ? null : full[0]);
      return { text, keys: full, value, min, max, def };
    });
    const state = this._busy() ? this._s('active_program')?.state : this._program || this._s('selected_program')?.state;
    const found = list.find((p) => p.keys.includes(state));
    return { list, options, value: found?.value || state, prog: found || list[0] };
  }

  _display(op, busy) {
    if (this._off) return '– –';
    if (busy) return this._remaining() || '– –';
    return op === 'finished' ? '0h:00m' : this._clock(this._minutes);
  }

  _view(op, busy) {
    const { list, options, value: current, prog } = this._current();
    const known = list.flatMap((p) => p.keys);
    const others = options.filter((o) => !known.includes(o));
    const entries = list.map((p) => ({ value: p.value, label: this._own(p.text) }));
    if (this._knob) entries.push(...others.map((value) => ({ value, name: this._label(value, P) })));
    const programs = this._selector(entries, current, busy);
    const stepper = (name, key, text) => { const label = this._own(name); return `<div class="step"><span>${label}</span><div>
      <button data-a="${key}" data-v="-1" aria-label="${label} −" ${busy ? 'disabled' : ''}>−</button><b>${text}</b>
      <button data-a="${key}" data-v="1" aria-label="${label} +" ${busy ? 'disabled' : ''}>+</button></div></div>`; };
    const temp = this._off ? null : busy ? num(this._s('setpoint_temperature')) ?? this._temp : this._temperature(prog);
    const actual = num(this._s('oven_current_cavity_temperature'));
    const alarm = num(this._s('alarm_clock')) > 0;
    const pausable = (op === 'run' && this._usable('pause_program')) || (op === 'pause' && this._usable('resume_program'));
    const panel = `${programs}
      <div class="disp"><div class="time">${this._display(op, busy)}</div>
        <div class="sub">${temp != null ? temp + ' °C' : ''}${actual != null ? ` · ${this._own('actual')} ${Math.round(actual)} °C` : ''}</div>
        ${this._programLine(P)}<div class="lamps">${this._lamp(this._t('common.door'), this._s('door')?.state === 'open')}${this._lamp(this._own('alarm'), alarm)}
        ${this._wlanLamp()}</div></div>
      <div class="group">${stepper('temperature', 'temp', temp != null ? temp + '°' : '–')}${stepper('duration', 'minutes', this._off ? '–' : this._minutes + "'")}</div>
      <div class="group">
        ${this._btn('delay', '', this._delay ? this._t('common.delay').split('\n')[0] + '\n+' + this._delay + 'h' : this._t('common.delay'), this._delay > 0, busy)}
        ${this._btn('alarm', '', this._own('alarm') + '\n' + this._minutes + ' min', alarm, !this._usable('alarm_clock'))}
        ${this._remoteButton()}
        ${pausable ? `<button data-a="pause" class="start"><i></i><span>${this._t(op === 'run' ? 'common.pause' : 'common.resume')}<br>${op === 'run' ? '❚❚' : '▶'}</span></button>` : ''}
        ${this._startButton(busy)}
      </div>`;
    return { panel, current, others, prefix: P };
  }

  async _deviceAction(action, value) {
    const h = this._hass, m = this._map;
    const { options, value: current, prog } = this._current();
    if (action === 'program') {
      this._program = value; this._temp = null;
      if (options.includes(value)) await h.callService('select', 'select_option', { entity_id: m.selected_program, option: value });
    } else if (action === 'temp') {
      this._temp = Math.min(prog.max, Math.max(prog.min, this._temperature(prog) + 5 * value));
    } else if (action === 'minutes') {
      const step = this._minutes + Number(value) > 10 ? 5 : 1;
      this._minutes = Math.min(180, Math.max(1, this._minutes + step * value));
    } else if (action === 'alarm') {
      const seconds = num(this._s('alarm_clock')) > 0 ? 0 : this._minutes * 60;
      await h.callService('number', 'set_value', { entity_id: m.alarm_clock, value: seconds });
    } else if (action === 'start') {
      if (this._s('door')?.state === 'open') this._error = 'steam.close_door';
      else {
        const data = { device_id: this._device, affects_to: 'active_program', program: current || prog.value,
          cooking_oven_option_setpoint_temperature: this._temperature(prog), b_s_h_common_option_duration: this._minutes * 60 };
        // Zusatzprogramme haben eigene Vorgaben des Geräts
        if (!prog.keys.includes(data.program)) delete data.cooking_oven_option_setpoint_temperature;
        if (this._delay) data.b_s_h_common_option_start_in_relative = this._delay * 3600;
        await h.callService('home_connect', 'set_program_and_options', data);
        this._delay = 0;
      }
    } else if (action === 'pause') {
      const key = this._op() === 'run' ? 'pause_program' : 'resume_program';
      await h.callService('button', 'press', { entity_id: m[key] });
    }
  }
}
registerCard('bosch-steam-oven-card', SteamOvenCard, { alias: 'dampfgarer-card' });
