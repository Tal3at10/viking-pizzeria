(function () {
  const cfg = window.SITE_CONFIG || {};
  const prefix = (cfg.slug || 'demo').replace(/[^a-z0-9_-]/gi, '_');
  const SESSION_KEY = `${prefix}_staff_unlocked_v1`;

  function getExpectedPin() {
    if (typeof SiteStore !== 'undefined') {
      const s = SiteStore.getSettings();
      if (s && s.staffPin && /^\d{4}$/.test(String(s.staffPin))) {
        return String(s.staffPin);
      }
    }
    return '1234';
  }

  function isUnlocked() {
    try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) { return false; }
  }

  function setUnlocked() {
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}
  }

  function lock() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    window.location.reload();
  }

  window.SiteAuth = { lock, isUnlocked };
  if (isUnlocked()) return;

  const style = document.createElement('style');
  style.textContent = `
    #staffPinGate {
      position: fixed; inset: 0; z-index: 99999;
      background: #101216; color: #f4f6f9;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 24px; font-family: 'Inter', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .pin-box { width: 100%; max-width: 320px; text-align: center; }
    .pin-logo {
      max-width: 112px; max-height: 60px; object-fit: contain; margin: 0 auto 14px; display: block; border-radius: 6px;
    }
    .pin-logo.logo-light-pill { background: #fff; padding: 4px 10px; }
    .pin-title {
      font-family: 'Barlow Condensed', system-ui, sans-serif; font-weight: 900; font-size: 26px;
      text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px;
    }
    .pin-sub { font-size: 13px; color: #9aa2b0; margin-bottom: 24px; }
    .pin-dots { display: flex; justify-content: center; gap: 14px; margin-bottom: 10px; }
    .pin-dot {
      width: 14px; height: 14px; border-radius: 50%;
      border: 2px solid #303742; background: transparent; transition: all 0.12s ease;
    }
    .pin-dot.filled { background: #f0b429; border-color: #f0b429; }
    .pin-dot.error { background: #e57373; border-color: #e57373; }
    .pin-err-msg { min-height: 20px; font-size: 12px; color: #e57373; margin-bottom: 14px; font-weight: 600; }
    .pin-pad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .pin-key {
      height: 56px; border-radius: 8px; background: #191c22; border: 1px solid #303742;
      color: #f4f6f9; font-family: 'Barlow Condensed', system-ui, sans-serif; font-weight: 800; font-size: 24px;
      display: flex; align-items: center; justify-content: center; cursor: pointer;
      user-select: none; -webkit-tap-highlight-color: transparent; transition: background 0.1s, border-color 0.1s;
    }
    .pin-key:hover { background: #22272f; border-color: #f0b429; }
    .pin-key:active { background: #f0b429; color: #101216; border-color: #f0b429; }
    .pin-key.fn { font-family: 'Inter', system-ui, sans-serif; font-size: 12px; font-weight: 600; color: #9aa2b0; text-transform: uppercase; }
    .pin-demo-hint { margin-top: 22px; font-size: 11.5px; color: #9aa2b0; }
    .pin-back-link { display: inline-block; margin-top: 12px; font-size: 12px; color: #9aa2b0; text-decoration: none; }
    .pin-back-link:hover { color: #f4f6f9; }
    @media print { #staffPinGate { display: none !important; } }
  `;
  document.head.appendChild(style);

  function mountGate() {
    if (isUnlocked() || document.getElementById('staffPinGate')) return;
    const gate = document.createElement('div');
    gate.id = 'staffPinGate';
    gate.innerHTML = `
      <div class="pin-box">
        <img src="../assets/images/logo.png" alt="Viking Pizzeria & Kebab" class="pin-logo " />
        <div class="pin-title">Personalåtkomst</div>
        <div class="pin-sub">Ange 4-siffrig personalkod för att öppna terminalen</div>
        <div class="pin-dots" id="pinDots">
          <span class="pin-dot"></span><span class="pin-dot"></span><span class="pin-dot"></span><span class="pin-dot"></span>
        </div>
        <div class="pin-err-msg" id="pinErrMsg"></div>
        <div class="pin-pad" id="pinPad">
          <button type="button" class="pin-key" data-k="1">1</button>
          <button type="button" class="pin-key" data-k="2">2</button>
          <button type="button" class="pin-key" data-k="3">3</button>
          <button type="button" class="pin-key" data-k="4">4</button>
          <button type="button" class="pin-key" data-k="5">5</button>
          <button type="button" class="pin-key" data-k="6">6</button>
          <button type="button" class="pin-key" data-k="7">7</button>
          <button type="button" class="pin-key" data-k="8">8</button>
          <button type="button" class="pin-key" data-k="9">9</button>
          <button type="button" class="pin-key fn" data-k="clear">Rensa</button>
          <button type="button" class="pin-key" data-k="0">0</button>
          <button type="button" class="pin-key fn" data-k="back">⌫</button>
        </div>
        <div class="pin-demo-hint">Endast behörig personal · Viking Pizzeria & Kebab</div>
        <a href="../index.html" class="pin-back-link">← Tillbaka till hemsidan</a>
      </div>
    `;
    document.body.appendChild(gate);

    let buf = '';
    const dots = Array.from(gate.querySelectorAll('.pin-dot'));
    const errEl = document.getElementById('pinErrMsg');

    function renderDots(isError) {
      dots.forEach((d, idx) => {
        d.className = 'pin-dot' + (isError ? ' error' : idx < buf.length ? ' filled' : '');
      });
    }

    function handleInput(k) {
      if (errEl) errEl.textContent = '';
      if (k === 'clear') { buf = ''; renderDots(false); return; }
      if (k === 'back') { buf = buf.slice(0, -1); renderDots(false); return; }
      if (!/^\d$/.test(k) || buf.length >= 4) return;
      buf += k;
      renderDots(false);
      if (buf.length === 4) {
        if (buf === getExpectedPin()) {
          setUnlocked();
          window.removeEventListener('keydown', onKey);
          gate.remove();
        } else {
          renderDots(true);
          if (errEl) errEl.textContent = 'Fel personalkod';
          setTimeout(() => { buf = ''; renderDots(false); }, 450);
        }
      }
    }

    gate.querySelector('#pinPad').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-k]');
      if (btn) handleInput(btn.dataset.k);
    });

    function onKey(e) {
      if (!document.getElementById('staffPinGate')) return;
      if (e.key >= '0' && e.key <= '9') handleInput(e.key);
      else if (e.key === 'Backspace') handleInput('back');
      else if (e.key === 'Escape') handleInput('clear');
    }
    window.addEventListener('keydown', onKey);
  }

  if (document.body) mountGate();
  else document.addEventListener('DOMContentLoaded', mountGate);
})();
