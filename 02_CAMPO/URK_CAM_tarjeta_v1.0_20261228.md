# Tarjeta de Campo Ejecutable — Código-Urukais

**ID:** `URK_CAM_tarjeta_v1.0_20261228` · **Versión:** 1.0 · **Fecha:** 28 de diciembre de 2026 · **Fase 2**
**Uso:** Plantilla operativa para registrar una observación sin sesgo (P-09). Los 8 campos definidos en `diseno_identidad.md` ahora en formato ejecutable.

---

## Guía de llenado (8 campos)

| # | Campo | Instrucción de llenado (1–2 líneas) | Ejemplo neutro | Qué NO escribir |
|---|-------|-------------------------------------|----------------|-----------------|
| 1 | **ID de observación** | Código único secuencial `OBS-XXXX` para trazabilidad en campo. | `OBS-0014` | `"reunión martes"` (no único ni indexable). |
| 2 | **Sujeto / Grupo** | Alias, rol o descripción funcional del observado. Sin juicios. | `Responsable de compras (1 individuo)` | `"el tipo nervioso"` (etiqueta subjetiva). |
| 3 | **Fecha-hora y contexto** | Día, hora, lugar, terceros presentes y condición ambiental relevante. | `2026-12-28 11:20 · Sala cerrada · 3 personas · sin frío ni ruido` | `"en la oficina, normal"` (omite variables P-06). |
| 4 | **Línea base registrada** | Resumen en 1 línea de su verbal, vocal y visual en reposo (o indicar "SIN BASE"). | `Habla fluido, tono medio, postura abierta, sin tics de manos.` | `"parece tranquilo"` (juicio, no descripción). |
| 5 | **Señal observada** | Conducta exacta por canal (`V`/`O`/`S` de la taxonomía) sin interpretar. | `V-04 vaguedad en plazo + O-01 latencia larga + S-08 labios comprimidos.` | `"se puso raro cuando pregunté"` (no verificable). |
| 6 | **Desviación vs. línea base** | Qué cambió respecto al campo 4 y en cuántos canales coincide (1/2/3). | `3/3 canales cambian al mencionar la fecha de entrega.` | `"cambió mucho"` (sin referencia ni conteo). |
| 7 | **Interpretación (hipótesis)** | Hipótesis formulada en condicional + nivel de certeza (bajo/medio/alto). | `Posible incertidumbre sobre el plazo real · Certeza: Alta (3 canales).` | `"está mintiendo"` (conclusión sin derecho). |
| 8 | **Ventana de decisión y acción** | Qué se hizo (o decidió no hacer), en qué momento y qué efecto buscó. | `En los 15 s siguientes se hizo pregunta neutra de desglose por etapas.` | `"no hice nada porque no me gustó"` (sin vínculo a P-10). |

---

## Plantilla en blanco (copiar y rellenar)

```markdown
### OBS-____
- **1. ID de observación:** OBS-
- **2. Sujeto / Grupo:**
- **3. Fecha-hora y contexto:**
- **4. Línea base registrada:**
- **5. Señal observada (V / O / S):**
- **6. Desviación vs. línea base (canales: _/3):**
- **7. Interpretación (hipótesis + certeza):**
- **8. Ventana de decisión y acción:**
```
