// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
// Meldungsleiste: mehrzeilig oder als Laufschrift
function messageHtml(msgs, config) {
  if (config.meldungen !== 'einzeilig')
    return `<div class="msgs" role="status">${msgs.map(([l, t]) => `<div class="msg ${l}">${esc(t)}</div>`).join('')}</div>`;
  const sep = `<span class="sep">${esc(config.trennzeichen ?? '***')}</span>`;
  const line = sep + msgs.map(([l, t]) => `<span class="t-${l}">${esc(t)}</span>${sep}`).join('');
  // msgs ist nach Dringlichkeit sortiert: die erste bestimmt die Balkenfarbe
  return `<div class="msgs" role="status" data-n="${msgs.length}"><div class="msg ticker ${msgs[0][0]}">
    <div class="copy">${line}</div><div class="copy" aria-hidden="true">${line}</div></div></div>`;
}

// Läuft bei mehreren Meldungen oder wenn der Text nicht in die Zeile passt
function startTicker(root, config) {
  const box = root.querySelector('.ticker');
  if (!box) return;
  box.classList.remove('run', 'rechts');
  const copy = box.querySelector('.copy');
  const many = box.parentElement.dataset.n > 1;
  if (!many && copy.scrollWidth <= box.clientWidth) return;
  box.classList.add('run');
  if (config.laufrichtung === 'links_nach_rechts') box.classList.add('rechts');
  const seconds = copy.getBoundingClientRect().width / 60; // 60 Pixel pro Sekunde
  box.style.setProperty('--dauer', `${seconds}s`);
  // Position bleibt erhalten, wenn die Karte neu gezeichnet wird
  box.style.setProperty('--start', `-${(Date.now() / 1000) % seconds}s`);
}
