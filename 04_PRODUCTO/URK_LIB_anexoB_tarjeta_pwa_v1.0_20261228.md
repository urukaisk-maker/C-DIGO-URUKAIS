# Anexo B — Tarjeta de Campo y Guía Rápida de la PWA

**ID:** `URK_LIB_anexoB_tarjeta_pwa_v1.0_20261228` · **Versión:** 1.0 · **Fecha:** 28 de diciembre de 2026 · **Parte VI (Anexos)**

---

## 1. Tarjeta de Campo (Plantilla Imprimible — 8 campos)

| # | Campo | Qué escribir | Qué NO escribir |
|---|-------|--------------|-----------------|
| 1 | **ID** | `OBS-XXXX` secuencial | `"reunión martes"` |
| 2 | **Sujeto / Grupo** | Alias o rol funcional | `"el tipo nervioso"` |
| 3 | **Fecha-hora y contexto** | Día, hora, sala, terceros, frío/ruido | `"en la oficina, normal"` |
| 4 | **Línea base** | Normal en reposo (o `SIN BASE`) | `"parece tranquilo"` |
| 5 | **Señal observada** | Códigos `V/O/S` sin interpretar | `"se puso raro"` |
| 6 | **Desviación** | Qué cambió y cuántos canales (`_/3`) | `"cambió mucho"` |
| 7 | **Hipótesis + certeza** | Condicional + `Baja / Media / Alta` | `"está mintiendo"` |
| 8 | **Ventana y acción** | `⟨V/X⟩` + acción `↑/↓` tomada | `"no hice nada"` |

---

## 2. Guía Rápida de la PWA (`https://codigo.urukais.com/app/`)

La herramienta de campo es una **PWA offline-first** sin registro, sin cookies y sin backend. Todo se guarda localmente en tu dispositivo (IndexedDB).

1. **Instalar en el móvil:** abre `https://codigo.urukais.com/app/` en Chrome/Safari → *"Añadir a pantalla de inicio"* (o pulsa el banner **Instalar Urukais Campo** que aparece en la 2ª visita).
2. **Pestaña `Tarjeta`:** formulario de los 8 campos con auto-guardado cada 5 s y export individual a `.md` (`URK_CAM_OBS-XXXX.md`).
3. **Pestaña `Taquigrafía`:** captura rápida en 1 línea con autocompletado de los 30 códigos (`V/O/S`), semáforo de certeza en vivo y conversión a tarjeta en 1 toque.
4. **Pestaña `Ventana`:** temporizador `P-10` con 4 presets (`1:1` 20 s · `Grupo` 10 s · `Informal` 6 s · `Crisis` 3 s), barra decreciente, vibración al 50%/100% e inyección automática de `⟨V~Xs⟩` / `⟨X⟩` / `⟨X-vencida⟩`.
5. **Pestaña `Historial`:** consulta todas tus tarjetas, exporta copia de seguridad en JSON, importa un backup previo o reinicia datos con doble confirmación.
