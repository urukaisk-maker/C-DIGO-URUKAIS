import { initStorage, getAllTarjetas, exportAllJSON, importJSON, resetAll } from './storage.js';
import { initTarjeta } from './tarjeta.js';
import { initTaquigrafia } from './taquigrafia.js';
import { buildPrefillFromTaq, renderVolcados, marcarTaqVolcada } from './volcado.js';
import { initVentana } from './ventana.js';
const switchView = (n) => { document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===n)); document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${n}`)); };
async function renderHistorial() {
  const list = document.getElementById('historial-list'), items = await getAllTarjetas();
  list.innerHTML = items.length ? items.map(t=>`<article class="hist-card"><div class="hist-top"><strong class="amber">${t.id}</strong><span>${t.canales||'—'}</span></div><div class="hist-sub">${t.sujeto||''} · ${t.contexto||''}</div><div class="hist-hyp">${t.interpretacion||''}</div></article>`).join('') : '<div class="placeholder-card"><p>Sin tarjetas guardadas aún.</p></div>';
}
async function boot() {
  const net = document.getElementById('net-status');
  const updNet = () => { const on = navigator.onLine; net.textContent = on ? 'ONLINE' : 'OFFLINE'; net.className = 'net-badge ' + (on ? 'online' : 'offline'); };
  addEventListener('online', updNet); addEventListener('offline', updNet); updNet();
  await initStorage();
  const tc = document.getElementById('tarjeta-container'), qc = document.getElementById('taquigrafia-container');
  const abrirConTaq = async (taq) => {
    const prefill = buildPrefillFromTaq(taq); switchView('tarjeta');
    await initTarjeta(tc, { prefill, onClosed: async (r) => { if (prefill.taqId) await marcarTaqVolcada(prefill.taqId, r.id); renderHistorial(); renderVolcados(document.getElementById('volcado-panel'), abrirConTaq); } });
  };
  await initTarjeta(tc, { onClosed: () => renderHistorial() });
  initTaquigrafia(qc, { onConvert: abrirConTaq, onSaved: () => renderVolcados(document.getElementById('volcado-panel'), abrirConTaq) });
  renderVolcados(document.getElementById('volcado-panel'), abrirConTaq);
  initVentana(document.getElementById('ventana-container'));
  try { if ('serviceWorker' in navigator) navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' }); } catch {}
  const visits = Number(localStorage.getItem('urukais_visits') || 0) + 1; localStorage.setItem('urukais_visits', String(visits));
  let dp = null; addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); dp = e; if (visits >= 2 && !localStorage.getItem('urukais_installed')) document.getElementById('a2hs-banner').hidden = false; });
  document.getElementById('btn-a2hs-install')?.addEventListener('click', async () => { if (!dp) return; dp.prompt(); if ((await dp.userChoice).outcome === 'accepted') localStorage.setItem('urukais_installed','1'); document.getElementById('a2hs-banner').hidden = true; dp = null; });
  document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => { const t = b.dataset.view; switchView(t); if (t==='historial') renderHistorial(); if (t==='taquigrafia') renderVolcados(document.getElementById('volcado-panel'), abrirConTaq); }));
  document.getElementById('btn-export-all').addEventListener('click', async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(await exportAllJSON(),null,2)],{type:'application/json'})); a.download = `urukais_backup_${new Date().toISOString().slice(0,10)}.json`; a.click(); });
  document.getElementById('input-import').addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; await importJSON(JSON.parse(await f.text())); renderHistorial(); });
  document.getElementById('btn-reset-all').addEventListener('click', async () => { if (!confirm('¿Borrar TODAS las tarjetas?') || !confirm('Última confirmación: irreversible.')) return; await resetAll(); location.reload(); });
}
boot();
