import { putItem } from './storage.js';
export const PRESETS = [
  { id: 'negociacion', label: 'Negociación 1:1', defaultS: 20, rango: '10–30s' },
  { id: 'grupo', label: 'Reunión de grupo', defaultS: 10, rango: '5–15s' },
  { id: 'informal', label: 'Informal', defaultS: 6, rango: '3–10s' },
  { id: 'crisis', label: 'Crisis', defaultS: 3, rango: '1–5s' }
];
const appendTaq = (tok) => { const el = document.getElementById('taq-input'); if (!el) return; el.value = el.value.trim() ? `${el.value.trim()} ${tok}` : tok; el.dispatchEvent(new Event('input', { bubbles: true })); };
const vib = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch {} };
export function initVentana(container) {
  let sel = PRESETS[0], iv = null, wl = null, rec = null, half = false, t0 = 0;
  container.innerHTML = `<div class="preset-grid">${PRESETS.map((p,i)=>`<button type="button" class="preset-btn ${i===0?'active':''}" data-id="${p.id}"><strong>${p.label}</strong><small>${p.defaultS}s (${p.rango})</small></button>`).join('')}</div>
    <div class="ventana-display"><div id="ventana-time" class="ventana-time">${sel.defaultS.toFixed(1)}s</div><div class="progress-track"><div id="ventana-bar" class="progress-bar"></div></div><div id="ventana-state" class="field-hint">Lista · preset ${sel.label}</div></div>
    <div class="historial-actions"><button type="button" id="btn-win-open" class="btn-primary" style="margin-top:0;">Abrir ventana</button><button type="button" id="btn-win-close" class="btn-small btn-danger" disabled>Cerrar ⟨X⟩</button></div>`;
  const timeEl = document.getElementById('ventana-time'), barEl = document.getElementById('ventana-bar'), stEl = document.getElementById('ventana-state'), bOpen = document.getElementById('btn-win-open'), bClose = document.getElementById('btn-win-close');
  const finish = async (type) => {
    if (iv) { clearInterval(iv); iv = null; }
    try { if (wl) { await wl.release(); wl = null; } } catch {}
    bOpen.disabled = false; bClose.disabled = true;
    const tok = type === 'expired' ? '⟨X-vencida⟩' : '⟨X⟩'; appendTaq(tok);
    if (rec) { rec.closedAt = Date.now(); rec.closeType = type; rec.estado = type === 'expired' ? 'vencida' : 'cerrada'; await putItem('ventanas', rec); rec = null; }
    stEl.textContent = type === 'expired' ? `Vencida · ${tok}` : `Cerrada · ${tok}`;
  };
  container.querySelectorAll('.preset-btn').forEach(b => b.addEventListener('click', () => {
    if (iv) return; sel = PRESETS.find(p => p.id === b.dataset.id) || PRESETS[0];
    container.querySelectorAll('.preset-btn').forEach(x => x.classList.toggle('active', x === b));
    timeEl.textContent = `${sel.defaultS.toFixed(1)}s`; barEl.style.transform = 'scaleX(1)'; stEl.textContent = `Lista · preset ${sel.label}`;
  }));
  bOpen.addEventListener('click', async () => {
    const dur = sel.defaultS * 1000; half = false; t0 = performance.now(); bOpen.disabled = true; bClose.disabled = false;
    stEl.textContent = `Ventana abierta · ${sel.label}`; appendTaq(`⟨V~${sel.defaultS}s⟩`);
    try { if (navigator.wakeLock) wl = await navigator.wakeLock.request('screen'); } catch {}
    rec = { id: `WIN-${Date.now()}`, escenario: sel.id, duracionMs: dur, openedAt: Date.now(), closedAt: null, closeType: null, estado: 'abierta' };
    await putItem('ventanas', rec);
    iv = setInterval(() => {
      const el = performance.now() - t0, rem = Math.max(0, dur - el);
      timeEl.textContent = `${(rem/1000).toFixed(1)}s`; barEl.style.transform = `scaleX(${Math.max(0, rem/dur)})`;
      if (!half && el >= dur/2) { half = true; vib(150); }
      if (rem <= 0) { vib([150,100,150]); finish('expired'); }
    }, 100);
  });
  bClose.addEventListener('click', () => finish('manual'));
}
