// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Trockner (entwickelt für WQB246C40)
const P = 'laundry_care_dryer_program_';
const TARGET = 'laundry_care_dryer_enum_type_drying_target_';
// [Textschlüssel, Trockenziel]
const TARGETS = [['cupboard_plus', 'cupboard_dry_plus'], ['cupboard', 'cupboard_dry'], ['iron', 'iron_dry']];
// Tasten am Gerät, für die die Home-Connect-Integration nichts anbietet (Textschlüssel)
const SHIRTS = ['shirts5', 'business', 'shirt1'];
const DEVICE_ONLY = ['anticrease', 'speed', 'gentle', 'half_load'];

// Werte für standard_trockenziel -> [Textschlüssel, Trockenziel]
const TARGET_IDS = { schranktrocken_plus: TARGETS[0], schranktrocken: TARGETS[1], buegeltrocken: TARGETS[2] };

class DryerCard extends BoschCard {
  static prefix = 'dryer';
  // standard_programm ist der Programmname ohne Präfix, z. B. cotton; die Liste kommt vom Gerät
  static editorFields(t, { hass, config }) {
    const entity = Object.values(hass.entities || {}).find((e) => e.platform === 'home_connect' && e.translation_key === 'selected_program' &&
      (!config.device_id || e.device_id === config.device_id) && (hass.states[e.entity_id]?.attributes.options || []).some((o) => o.startsWith(P)));
    const programs = (hass.states?.[entity?.entity_id]?.attributes.options || []).map((o) => o.replace(P, ''));
    if (config.standard_programm && !programs.includes(config.standard_programm)) programs.push(config.standard_programm);
    const name = (id) => (I18N.de[`dryer.program.${id}`] ? t(`dryer.program.${id}`) : id.replace(/_/g, ' '));
    return [
      { name: 'standard_programm', selector: { select: { mode: 'dropdown',
        options: [{ value: '', label: t('option.none') }, ...programs.map((id) => ({ value: id, label: name(id) }))] } } },
      { name: 'standard_trockenziel', selector: { select: { mode: 'dropdown', options: [{ value: '', label: t('option.none') },
        ...Object.entries(TARGET_IDS).map(([value, [text]]) => ({ value, label: oneLine(t(`dryer.${text}`)) }))] } } },
    ];
  }
  _validate(config) {
    const target = config?.standard_trockenziel;
    if (target && !TARGET_IDS[target]) throw new Error(translate(config.sprache ?? 'de', 'error.standard_trockenziel'));
  }
  async _onPowerOn() {
    const { standard_programm: program, standard_trockenziel: id } = this._config;
    if (program && !await this._defaultProgram(P + program)) return;
    if (!id) return;
    const target = TARGET + TARGET_IDS[id][1];
    const offered = () => this._usable('drying_target') && this._s('drying_target').attributes.options?.includes(target);
    if (!await this._waitFor(offered, 5000)) { if (this._isOn() && !this._busy()) this._info = 'msg.default_unavailable'; return; }
    if (this._s('drying_target').state !== target) await this._select(this._map.drying_target, target);
  }
  static programmwahl = 'drehknopf';
  static css = `
    button.dim{opacity:.45}
    button[data-hold]{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}`;
  get events() { return [['program_aborted', 'warn', 'msg.program_aborted']]; }
  _findDevice(all) { return this._deviceByProgram(all, P); }

  _priorityMessages() {
    // "Trocknen beendet" nur ergänzen, wenn das Programmende nicht ohnehin gemeldet wird
    const covered = this._op() === 'finished' || on(this._s('program_finished'));
    return on(this._s('drying_process_finished')) && !covered ? [['ok', 'dryer.finished']] : [];
  }
  _hints() {
    return this._op() === 'finished' ? [['info', 'dryer.reminder']] : [];
  }

  _display(op, busy) {
    const left = busy && this._remaining();
    if (left) return left;
    if (op === 'finished') return '0h:00m';
    return this._delay ? `+${this._delay}h` : '– –';
  }

  _view(op, busy) {
    const current = (busy ? this._s('active_program') : this._s('selected_program'))?.state;
    const entries = this._options().map((value) => {
      // Namen wie am Programmwähler, sonst der Name aus Home Assistant
      const key = `dryer.program.${value.replace(P, '')}`;
      const name = I18N.de[key] ? this._t(key) : this._label(value, P);
      return { value, name, label: name };
    });
    const selector = this._selector(entries, current, busy);
    const target = this._s('drying_target')?.state;
    const targets = TARGETS.map(([text, key]) =>
      this._btn('target', TARGET + key, this._own(text), target === TARGET + key,
        busy || !this._usable('drying_target') || !this._s('drying_target').attributes.options?.includes(TARGET + key))).join('');
    // Gedimmt, aber antippbar: die Meldungszeile erklärt dann, warum nichts passiert
    const deviceOnly = (list) => list.map((text) => this._btn('device', text, this._own(text), false, false)
      .replace('class=""', `class="dim" title="${this._t('msg.not_offered')}"`)).join('');
    const smart = P + 'connected_dry';
    const favorite = this._btn('favorite', '', this._own('favorite'), false, busy)
      .replace('<button', '<button data-hold="save"');
    const pausable = (op === 'run' && this._usable('pause_program')) || (op === 'pause' && this._usable('resume_program'));
    const panel = `${selector}
      <div class="disp"><div class="time">${this._display(op, busy)}</div>
        ${this._programLine(P)}
        <div class="lamps">${this._lamp(this._t('common.door'), this._s('door')?.state === 'open')}${this._wlanLamp()}</div></div>
      <div class="group">${favorite}${this._btn('smartdry', '', this._own('smartdry'), current === smart, busy)}</div>
      <div class="group">${targets}</div>
      <div class="group">${deviceOnly(SHIRTS)}</div>
      <div class="group">${deviceOnly(DEVICE_ONLY)}</div>
      <div class="group">
        ${this._btn('delay', '', this._own('finish_in'), this._delay > 0, busy)}
        ${this._remoteButton()}
        ${pausable ? `<button data-a="pause" class="start"><i></i><span>${this._t(op === 'run' ? 'common.pause' : 'common.resume')}<br>${op === 'run' ? '❚❚' : '▶'}</span></button>` : ''}
        ${this._startButton(busy)}
      </div>`;
    return { panel, current, others: [], prefix: P };
  }

  // Favorit wird je Home-Assistant-Benutzer gespeichert und gilt auf allen seinen Geräten
  get _favoriteKey() { return `bosch_dryer_favorite_${this._device}`; }
  _select(entity, option) { return this._hass.callService('select', 'select_option', { entity_id: entity, option }); }

  async _deviceAction(action, value) {
    const h = this._hass, m = this._map;
    if (action === 'program') {
      await this._select(m.selected_program, value);
    } else if (action === 'target') {
      await this._select(m.drying_target, value);
    } else if (action === 'device') {
      this._info = `${oneLine(this._own(value))}: ${this._own('device_only')}`;
    } else if (action === 'smartdry') {
      const smart = P + 'connected_dry';
      if (this._options().includes(smart)) await this._select(m.selected_program, smart);
      else this._info = 'dryer.no_smartdry';
    } else if (action === 'save') {
      const favorite = { program: this._s('selected_program')?.state, target: this._s('drying_target')?.state };
      await h.callWS({ type: 'frontend/set_user_data', key: this._favoriteKey, value: favorite });
      this._info = 'dryer.favorite_saved';
    } else if (action === 'favorite') {
      const saved = (await h.callWS({ type: 'frontend/get_user_data', key: this._favoriteKey }))?.value;
      if (!saved || !this._options().includes(saved.program)) this._info = 'dryer.favorite_missing';
      else {
        await this._select(m.selected_program, saved.program);
        if (this._usable('drying_target') && this._s('drying_target').attributes.options?.includes(saved.target))
          await this._select(m.drying_target, saved.target);
      }
    } else if (action === 'start') {
      const data = { device_id: this._device };
      if (this._delay) data.b_s_h_common_option_finish_in_relative = this._delay * 3600;
      await h.callService('home_connect', 'start_selected_program', data);
      this._delay = 0;
    } else if (action === 'pause') {
      await h.callService('button', 'press', { entity_id: m[this._op() === 'run' ? 'pause_program' : 'resume_program'] });
    }
  }
}
registerCard('bosch-dryer-card', DryerCard);
