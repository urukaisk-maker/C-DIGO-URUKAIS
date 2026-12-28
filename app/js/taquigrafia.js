import { TAXONOMIA, normalizarCodigo } from './taxonomia.js';
import { calcularCerteza, estadoSemaforo } from './certeza.js';
import { putItem } from './storage.js';
const QUICK = ['→','⟨V⟩','⟨X⟩','C1','C2','C3','SB','↑','↓'];
export function parseTaquigrafia(linea) {
  const raw = String(linea || ''), hayBase = !/\bSB\b/i.test(raw);
  const rx = /\b([VOS]-?\d{2})\b/gi, encontrados = [], invalidos = [];
  let m; while ((m = rx.exec(raw)) !== null) { const n = normalizarCodigo(m[1]); if (n) { if (!encontrados.includes(n)) encontrados.push(n); } else invalidos.push(m[1].toUpperCase()); }
  return { raw, hayBase, senales: encontrados, invalidos, certeza: calcularCerteza({ senales: encontrados, hayBase }) };
}
export function initTaquigrafia(container, { onConvert, onSaved } = {}) {
  container.innerHTML = `<div class="taq-box"><div class="quick-bar">${QUICK.map(t=>`<button type="button" class="q-btn" data-tok="${t}">${t}</button>`).join('')}</div>
    <div class="field" style="position:relative;"><label>Captura en 1 línea <small>V## / O## / S##</small></label><input id="taq-input" placeholder="001 | ProvA | +4m | precio → V04/O01/S08+S09 | C3 | ⟨V~15s⟩ | ↑preg" autocomplete="off" /><div id="taq-suggest" class="suggest-box" hidden></div></div>
    <div id="taq-status" class="semaforo bone"><strong>Sin señales</strong> · Esperando captura…</div>
    <div id="taq-invalid" class="field-hint field-no"></div>
    <div class="historial-actions"><button type="button" id="btn-taq-save" class="btn-small btn-ghost">Guardar captura</button><button type="button" id="btn-taq-convert" class="btn-small">Convertir a tarjeta →</button></div></div>
    <div id="volcado-panel" style="margin-top:16px;"></div>`;
  const input = document.getElementById('taq-input'), suggest = document.getElementById('taq-suggest'), statusEl = document.getElementById('taq-status'), invalidEl = document.getElementById('taq-invalid');
  const updateLive = () => {
    const res = parseTaquigrafia(input.value), sem = estadoSemaforo(res.certeza.certeza);
    statusEl.className = `semaforo ${sem}`;
    statusEl.innerHTML = res.certeza.canales === 0 ? `<strong>Sin señales</strong> · ${res.certeza.accion}` : `<strong>C${res.certeza.canales} · ${res.certeza.certeza.toUpperCase()} · ${res.certeza.clasificacion}</strong><br/><span>${res.certeza.accion}</span>`;
    invalidEl.textContent = res.invalidos.length ? `Códigos no válidos: ${res.invalidos.join(', ')}` : '';
    const tail = input.value.match(/([VOS]-?\d?)$/i);
    if (tail) {
      const pfx = tail[1].toUpperCase().replace('-',''), ms = Object.keys(TAXONOMIA).filter(c => c.replace('-','').startsWith(pfx)).slice(0,6);
      if (ms.length) { suggest.hidden = false; suggest.innerHTML = ms.map(c=>`<button type="button" class="sug-item" data-code="${c}"><strong>${c}</strong> ${TAXONOMIA[c].nombre}</button>`).join(''); suggest.querySelectorAll('.sug-item').forEach(b=>b.addEventListener('click',()=>{input.value=input.value.replace(/([VOS]-?\d?)$/i,b.dataset.code);suggest.hidden=true;input.focus();updateLive();})); } else suggest.hidden = true;
    } else suggest.hidden = true;
    return res;
  };
  container.querySelectorAll('.q-btn').forEach(b => b.addEventListener('click', () => { input.value += (input.value && !input.value.endsWith(' ') ? ' ' : '') + b.dataset.tok + ' '; input.focus(); updateLive(); }));
  input.addEventListener('input', updateLive);
  const save = async (cb) => { const r = updateLive(); if (!r.raw.trim() || r.invalidos.length) return; const it = { id:`TAQ-${Date.now()}`, linea:r.raw.trim(), senales:r.senales, hayBase:r.hayBase, certeza:r.certeza, capturedAt:Date.now(), tarjetaId:null }; await putItem('taquigrafias', it); if (cb) cb(it); };
  document.getElementById('btn-taq-save').addEventListener('click', () => save((it) => { input.value=''; updateLive(); if (onSaved) onSaved(it); }));
  document.getElementById('btn-taq-convert').addEventListener('click', () => save((it) => { if (onConvert) onConvert(it); }));
  updateLive();
}
