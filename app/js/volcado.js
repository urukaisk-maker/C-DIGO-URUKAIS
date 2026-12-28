import { getAll, putItem } from './storage.js';
import { TAXONOMIA } from './taxonomia.js';
import { degradarCerteza } from './certeza.js';
const LIMITE_MS = 15 * 60 * 1000;
export function buildPrefillFromTaq(taq, now = Date.now()) {
  const elapsed = Math.max(0, now - (taq.capturedAt || now)), esTardio = elapsed > LIMITE_MS;
  const desc = (taq.senales || []).map(c => `${c} ${TAXONOMIA[c]?.nombre || ''}`.trim()).join(' + ');
  const cf = esTardio ? degradarCerteza(taq.certeza?.certeza || 'baja') : (taq.certeza?.certeza || 'baja');
  return { senales: esTardio ? `[MEM] ${desc || taq.linea}` : (desc || taq.linea), canales: `${taq.certeza?.canales || 0}/3 canales${taq.hayBase ? '' : ' (SB)'}`, interpretacion: `Hipótesis · Certeza: ${cf.toUpperCase()}${esTardio ? ' (degradada por [MEM])' : ''}`, esTardio, lateness: esTardio ? elapsed - LIMITE_MS : 0, taqId: taq.id };
}
const fmt = (ms) => ms <= 0 ? 'VENCIDO ([MEM])' : `${Math.floor(ms/60000)}:${String(Math.floor((ms%60000)/1000)).padStart(2,'0')} restantes`;
let tmr = null;
export async function renderVolcados(container, onSelect) {
  if (!container) return;
  const pend = (await getAll('taquigrafias')).filter(t => !t.tarjetaId).sort((a,b)=>(b.capturedAt||0)-(a.capturedAt||0));
  if (!pend.length) { container.innerHTML = '<div class="field-hint">Sin volcados pendientes.</div>'; if (tmr) clearInterval(tmr); return; }
  container.innerHTML = `<h3 style="font-family:var(--font-display);font-size:0.95rem;margin-bottom:8px;">Volcados pendientes (${pend.length})</h3>` + pend.map(t => {
    const rem = LIMITE_MS - (Date.now() - (t.capturedAt || Date.now()));
    return `<div class="hist-card"><div class="hist-top"><strong class="amber">C${t.certeza?.canales||0}</strong><span class="cd-badge ${rem<120000?'cd-danger':'cd-ok'}" data-cap="${t.capturedAt}">${fmt(rem)}</span></div><div class="hist-sub">${t.linea}</div><button type="button" class="btn-small btn-ghost btn-volcar" data-id="${t.id}">Volcar a tarjeta</button></div>`;
  }).join('');
  container.querySelectorAll('.btn-volcar').forEach(b => b.addEventListener('click', () => { const t = pend.find(x => x.id === b.dataset.id); if (t && onSelect) onSelect(t); }));
  if (tmr) clearInterval(tmr);
  tmr = setInterval(() => container.querySelectorAll('.cd-badge').forEach(el => { const rem = LIMITE_MS - (Date.now() - Number(el.dataset.cap)); el.textContent = fmt(rem); el.className = 'cd-badge ' + (rem < 120000 ? 'cd-danger' : 'cd-ok'); }), 1000);
}
export async function marcarTaqVolcada(taqId, tarjetaId) {
  const item = (await getAll('taquigrafias')).find(x => x.id === taqId);
  if (item) { item.tarjetaId = tarjetaId; await putItem('taquigrafias', item); }
}
