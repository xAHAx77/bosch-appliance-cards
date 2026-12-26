// Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert.
const BASE_CSS = `
  ha-card{display:block;padding:12px;container-type:inline-size;border-radius:var(--ha-card-border-radius,12px)}
  .head{display:flex;justify-content:space-between;margin:0 2px 8px;font-weight:600;color:var(--primary-text-color)}
  .panel{display:flex;align-items:stretch;gap:6px;flex-wrap:wrap;justify-content:center;padding:12px 10px;border-radius:8px;
    background:linear-gradient(#2b2d30,#121314);color:#e8e8e8;box-shadow:inset 0 1px 0 #555}
  button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:58px;min-height:52px;
    padding:4px;background:none;border:0;border-radius:6px;color:#e8e8e8;font:11px/1.25 var(--primary-font-family,sans-serif);cursor:pointer}
  button:hover:not(:disabled){background:#ffffff14}
  button:focus-visible{outline:2px solid #6cc4ff}
  button:disabled{opacity:.32;cursor:default}button.act:disabled{opacity:1}
  button i{width:18px;height:3px;border-radius:2px;background:#55585c}
  button.act i{background:#fff;box-shadow:0 0 8px 2px #8fd3ff}
  .round{width:44px;min-width:44px;height:44px;min-height:44px;align-self:center;border-radius:50%;border:1px solid #888;font-size:20px}
  .round.act{border-color:#8fd3ff;box-shadow:0 0 8px #8fd3ff}
  .group{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;border-left:1px solid #ffffff22;padding-left:6px}
  .disp{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:130px;padding:4px 10px;
    background:#000;border-radius:6px;border:1px solid #333}
  .time{font:600 24px/1.2 monospace;color:#bfe8ff}
  .lamps{display:flex;gap:8px;font-size:10px}
  .lamp{color:#555}.lamp.lit{color:#ffb02e;text-shadow:0 0 6px #ffb02e}
  .start{border:1px solid #888;min-width:64px}
  .knob{width:56px;min-width:56px;height:56px;min-height:56px;align-self:center;border-radius:50%;border:2px solid #999;background:radial-gradient(#55585c,#222);padding:0}
  .knob:hover:not(:disabled){background:radial-gradient(#666,#2a2a2a)}
  .knob i,.knob:disabled i{width:4px;height:48px;background:linear-gradient(#8fd3ff 0 16px,transparent 16px)}
  .arrow{min-width:30px;font-size:22px}
  .prog{font:12px monospace;color:#8fb6c9;max-width:170px;text-align:center}
  .bar{height:4px;margin-top:6px;border-radius:2px;background:var(--divider-color,#ddd)}
  .bar div{height:100%;border-radius:2px;background:#2196f3}
  .msgs{margin-top:8px;border-radius:8px;overflow:hidden;font:14px/1.3 var(--primary-font-family,sans-serif)}
  .msg{text-align:center;padding:8px 12px;border-left:5px solid;border-right:5px solid;background:var(--secondary-background-color,#f2f2f2);color:var(--primary-text-color,#111)}
  .ticker{display:flex;overflow:hidden;white-space:nowrap;padding:8px 0;border-left:0;border-right:0}
  .ticker.error,.ticker.warn,.ticker.ok,.ticker.info{border-bottom-width:4px;border-bottom-style:solid}
  .copy{flex:0 0 auto;min-width:100%;box-sizing:border-box;display:flex;justify-content:center;gap:.6em;padding:0 .3em}
  .copy+.copy{display:none}
  .run .copy+.copy{display:flex}
  .run .copy{animation:lauf var(--dauer) linear infinite;animation-delay:var(--start)}
  .run.rechts .copy{animation-direction:reverse}
  .run:hover .copy,.run:active .copy{animation-play-state:paused}
  @keyframes lauf{from{transform:translateX(0)}to{transform:translateX(-100%)}}
  .t-error{color:var(--error-color,#c62828);font-weight:600}.sep{opacity:.5}
  @media (prefers-reduced-motion:reduce){.ticker{white-space:normal}.run .copy{animation:none;flex-wrap:wrap;min-width:100%}.run .copy+.copy{display:none}}
  .error{border-color:#e53935}.warn{border-color:#ffa000}.ok{border-color:#43a047}.info{border-color:#1e88e5}
  .more{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .more button{min-height:32px;background:#2b2d30;padding:4px 10px}
  @container (max-width:600px){.group{border:0;padding:0;width:100%}.disp{flex:1}}
`;
