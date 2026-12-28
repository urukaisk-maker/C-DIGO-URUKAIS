import { getItem, putItem, getAllTarjetas } from './storage.js';
const DRAFT_ID = 'draft_actual';
function nextObsId(existing) {
  const max = existing.reduce((acc, t) => {
    const m = String(t.id || '').match(/OBS-(\d+)/);
    return m ? Math.max(acc, Number(m[1])) : acc;
  }, 0);
  return `OBS-${String(max + 1).padStart(4, '0')}`;
}
const nowISO = () => new Date().toISOString().slice(0, 16).replace('T', ' ');
const toMarkdown = (t) => `### ${t.id}\n- **1. ID:** ${t.id}\n- **2. Sujeto:** ${t.sujeto}\n- **3. Contexto:** ${t.contexto}\n- **4. Línea base:** ${t.lineaBase}\n- **5. Señal:** ${t.senales}\n- **6. Desviación:** ${t.canales}\n- **7. Hipótesis:** ${t.interpretacion}\n- **8. Ventana/Acción:** ${t.accion}\n`;
export async function initTarjeta(container, opts = {}) {
  const onClosed = typeof opts === 'function' ? opts : opts.onClosed;
  const prefill = typeof opts === 'object' ? (opts.prefill || null) : null;
  const existing = await getAllTarjetas();
  const draft = (await getItem('borradores', DRAFT_ID)) || {};
  const draftStatus = document.getElementById('draft-status');
  const idVal = draft.id_obs || nextObsId(existing);
  const ctxVal = draft.contexto || nowISO();
  const memBanner = prefill?.esTardio ? `<div class="mem-banner">Volcado tardío (&gt;15 min): memoria reconstruida. Certeza degradada un nivel.</div>` : '';
  container.innerHTML = `${memBanner}<form id="tarjeta-form" autocomplete="off">
    <div class="field"><label>1. ID de observación <small>Auto</small></label><input name="id_obs" value="${idVal}" required pattern="OBS-\\d{4}" /><div class="field-hint"><span class="field-no">NO:</span> "reunión martes"</div></div>
    <div class="field"><label>2. Sujeto / Grupo</label><input name="sujeto" value="${draft.sujeto || ''}" placeholder="Responsable de compras (1 individuo)" required /><div class="field-hint"><span class="field-no">NO:</span> "el tipo nervioso"</div></div>
    <div class="field"><label>3. Fecha-hora y contexto</label><input name="contexto" value="${ctxVal}" placeholder="Sala cerrada · 3 personas" required /><div class="field-hint"><span class="field-no">NO:</span> "en la oficina, normal"</div></div>
    <div class="field"><label>4. Línea base registrada</label><textarea name="lineaBase" placeholder="Fluido, tono medio, postura abierta (o SIN BASE)" required>${draft.lineaBase || ''}</textarea><div class="field-hint"><span class="field-no">NO:</span> "parece tranquilo"</div></div>
    <div class="field"><label>5. Señal observada (V / O / S)</label><textarea name="senales" placeholder="V-04 vaguedad + O-01 pausa + S-08 labios" required>${prefill?.senales ?? (draft.senales || '')}</textarea><div class="field-hint"><span class="field-no">NO:</span> "se puso raro"</div></div>
    <div class="field"><label>6. Desviación vs. línea base</label><input name="canales" value="${prefill?.canales ?? (draft.canales || '')}" placeholder="3/3 canales al mencionar precio" required /><div class="field-hint"><span class="field-no">NO:</span> "cambió mucho"</div></div>
    <div class="field"><label>7. Interpretación (hipótesis + certeza)</label><textarea name="interpretacion" placeholder="Posible incertidumbre · Certeza: Alta (C3)" required>${prefill?.interpretacion ?? (draft.interpretacion || '')}</textarea><div class="field-hint"><span class="field-no">NO:</span> "está mintiendo"</div></div>
    <div class="field"><label>8. Ventana de decisión y acción</label><textarea name="accion" placeholder="En 15s pregunta neutra de desglose" required>${draft.accion || ''}</textarea><div class="field-hint"><span class="field-no">NO:</span> "no hice nada porque no me gustó"</div></div>
    <button type="submit" class="btn-primary">Cerrar tarjeta</button></form>`;
  const form = document.getElementById('tarjeta-form');
  const readData = () => Object.fromEntries(new FormData(form).entries());
  const timer = setInterval(async () => { await putItem('borradores', { id: DRAFT_ID, ...readData(), updatedAt: Date.now() }); if (draftStatus) draftStatus.textContent = 'Borrador guardado'; }, 5000);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) return;
    const d = readData();
    const record = { id: d.id_obs, sujeto: d.sujeto, contexto: d.contexto, lineaBase: d.lineaBase, senales: d.senales, canales: d.canales, interpretacion: d.interpretacion, accion: d.accion, lateness: prefill?.lateness || 0, closedAt: new Date().toISOString() };
    await putItem('tarjetas', record);
    await putItem('borradores', { id: DRAFT_ID });
    clearInterval(timer);
    if (draftStatus) draftStatus.textContent = 'Cerrada';
    const md = toMarkdown(record);
    container.innerHTML = `<div class="hist-card"><div class="hist-top"><strong class="amber">${record.id}</strong><span>CERRADA</span></div><pre class="card-md">${md}</pre><div class="historial-actions"><button id="btn-export-md" class="btn-small">Exportar .md</button><button id="btn-new-card" class="btn-small btn-ghost">Nueva tarjeta</button></div></div>`;
    document.getElementById('btn-export-md').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown' })); a.download = `URK_CAM_${record.id}.md`; a.click(); });
    document.getElementById('btn-new-card').addEventListener('click', () => initTarjeta(container, { onClosed }));
    if (onClosed) onClosed(record);
  });
}
