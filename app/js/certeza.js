export function calcularCerteza({ senales = [], hayBase = true, excepcionSeguridad = false } = {}) {
  const canalesSet = new Set();
  for (const s of senales) {
    const ch = String(s).trim().toUpperCase().charAt(0);
    if (ch === 'V' || ch === 'O' || ch === 'S') canalesSet.add(ch);
  }
  const canales = canalesSet.size;
  if (excepcionSeguridad) return { canales, certeza: 'alta', clasificacion: 'seguridad', accion: 'Excepción de seguridad: actuar de inmediato sobre la señal más fuerte.' };
  if (canales === 0) return { canales: 0, certeza: 'baja', clasificacion: 'sin_accion', accion: 'Sin señales válidas; continuar observando.' };
  if (!hayBase) return { canales, certeza: 'baja', clasificacion: canales === 1 ? 'hipotesis' : canales === 2 ? 'senal' : 'lectura', accion: 'Degradada a Baja (sin línea base): observar y registrar; no decidir.' };
  if (canales === 1) return { canales: 1, certeza: 'baja', clasificacion: 'hipotesis', accion: 'Observar y registrar; no decidir.' };
  if (canales === 2) return { canales: 2, certeza: 'media', clasificacion: 'senal', accion: 'Preparar pregunta de verificación.' };
  return { canales: 3, certeza: 'alta', clasificacion: 'lectura', accion: 'Habilitada acción dentro de la ventana (P-10).' };
}
export function degradarCerteza(certeza) { return certeza === 'alta' ? 'media' : 'baja'; }
export function estadoSemaforo(certeza) { return certeza === 'alta' ? 'amber-solid' : certeza === 'media' ? 'amber' : 'bone'; }
