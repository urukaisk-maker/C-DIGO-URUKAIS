export const TAXONOMIA = {
  'V-01': { nombre: 'Evasión por pregunta', canal: 'V', hipotesis: 'Posible incomodidad o intento de ganar tiempo.' },
  'V-02': { nombre: 'Cambio brusco de tema', canal: 'V', hipotesis: 'Rechazo del tema previo o desvío deliberado.' },
  'V-03': { nombre: 'Exceso de detalle innecesario', canal: 'V', hipotesis: 'Posible relleno defensivo o alta carga cognitiva.' },
  'V-04': { nombre: 'Vaguedad repentina', canal: 'V', hipotesis: 'Falta de certeza o deseo de no comprometerse.' },
  'V-05': { nombre: 'Omisión sistemática (hueco)', canal: 'V', hipotesis: 'Posible punto sensible evitado a propósito.' },
  'V-06': { nombre: 'Uso súbito de absolutos', canal: 'V', hipotesis: 'Intento de cerrar discusión o posición defensiva.' },
  'V-07': { nombre: 'Distanciamiento pronominal', canal: 'V', hipotesis: 'Desapego emocional o reducir responsabilidad.' },
  'V-08': { nombre: 'Repetición literal de pregunta', canal: 'V', hipotesis: 'Ganar tiempo bajo carga cognitiva.' },
  'V-09': { nombre: 'Calificativos de cierre', canal: 'V', hipotesis: 'Énfasis defensivo o necesidad de convencer.' },
  'V-10': { nombre: 'Contradicción interna temporal', canal: 'V', hipotesis: 'Memoria inestable o narrativa improvisada.' },
  'O-01': { nombre: 'Latencia larga antes de responder', canal: 'O', hipotesis: 'Carga cognitiva o duda sobre qué revelar.' },
  'O-02': { nombre: 'Aceleración súbita del ritmo', canal: 'O', hipotesis: 'Deseo de pasar rápido por un punto incómodo.' },
  'O-03': { nombre: 'Descenso repentino de volumen', canal: 'O', hipotesis: 'Inseguridad, reserva o tema sensible.' },
  'O-04': { nombre: 'Subida aguda de tono', canal: 'O', hipotesis: 'Tensión emocional o activación bajo presión.' },
  'O-05': { nombre: 'Aplanamiento monótono', canal: 'O', hipotesis: 'Desconexión emocional o control forzado.' },
  'O-06': { nombre: 'Micro-titubeos / cortes de frase', canal: 'O', hipotesis: 'Autocorrección en tiempo real.' },
  'O-07': { nombre: 'Suspiro profundo previo a hablar', canal: 'O', hipotesis: 'Liberación de tensión o resignación.' },
  'O-08': { nombre: 'Risa nerviosa fuera de contexto', canal: 'O', hipotesis: 'Regulación de incomodidad o tensión.' },
  'O-09': { nombre: 'Respiración agitada audible', canal: 'O', hipotesis: 'Activación fisiológica o estrés súbito.' },
  'O-10': { nombre: 'Cambio de cadencia en clave', canal: 'O', hipotesis: 'Foco o alerta en ese punto exacto.' },
  'S-01': { nombre: 'Cierre postural repentino', canal: 'S', hipotesis: 'Posible incomodidad o barrera defensiva.' },
  'S-02': { nombre: 'Retirada del tronco hacia atrás', canal: 'S', hipotesis: 'Distancia psicológica o desacuerdo contenido.' },
  'S-03': { nombre: 'Orientación de pies a la salida', canal: 'S', hipotesis: 'Deseo de terminar la interacción.' },
  'S-04': { nombre: 'Microexpresión de desprecio', canal: 'S', hipotesis: 'Rechazo o superioridad fugaz.' },
  'S-05': { nombre: 'Rigidez súbita (inmovilización)', canal: 'S', hipotesis: 'Control consciente alto o alerta.' },
  'S-06': { nombre: 'Mirada que esquiva puntual', canal: 'S', hipotesis: 'Incomodidad o búsqueda de control interno.' },
  'S-07': { nombre: 'Parpadeo acelerado bajo carga', canal: 'S', hipotesis: 'Aumento de estrés o procesamiento cognitivo.' },
  'S-08': { nombre: 'Tensión mandibular / labios', canal: 'S', hipotesis: 'Contención de desacuerdo o molestia.' },
  'S-09': { nombre: 'Ocultamiento de manos repentino', canal: 'S', hipotesis: 'Posible reserva o reducir exposición.' },
  'S-10': { nombre: 'Gestos pacificadores (cuello/rostro)', canal: 'S', hipotesis: 'Autorregulación ante estrés o duda.' }
};
export function normalizarCodigo(raw) {
  const m = String(raw).toUpperCase().match(/^([VOS])-?(\d{2})$/);
  if (!m) return null;
  const code = `${m[1]}-${m[2]}`;
  return TAXONOMIA[code] ? code : null;
}
