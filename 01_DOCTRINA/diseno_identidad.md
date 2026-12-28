# Diseño e Identidad — Código-Urukais

**Versión:** 1.0 · **Fecha:** 28 de diciembre de 2026 · **Fase 1 · Riel B**

---

## 1. PALETA (3 colores máximo)

| Rol | Nombre | Hex | Uso |
|-----|--------|-----|-----|
| Dominante | Ónix | `#101216` | Fondo, texto sobre claro, estructura. |
| Alerta | Ámbar táctico | `#F5A623` | Desviaciones, señales críticas, acentos de alerta. |
| Neutro | Hueso | `#EDEAE3` | Fondo claro, texto sobre oscuro, separadores. |

Regla: el Ónix manda en superficie; el Ámbar solo señala lo que exige atención; el Hueso da aire.

## 2. TIPOGRAFÍA (2 fuentes máximo)

- **Títulos:** `Space Grotesk` — fuente geométrica y técnica que refuerza el tono de manual operativo y planos.
- **Cuerpo:** `Inter` — máxima legibilidad en pantalla y en largas sesiones de lectura de campo.

Justificación: una display técnica para el armazón + una neutra y legible para el contenido.

## 3. CONVENCIÓN DE NOMBRES DE ARCHIVOS

`URK_[TIPO]_[tema]_v[X.Y]_[fecha].ext`

- `[TIPO]`: `DOC` doctrina · `PRN` principios · `GLO` glosario · `RUL` regla de oro · `ID` identidad · `CVR` portada · `CAM` campo · `OUT` salida.
- `[fecha]` en formato `AAAAMMDD`.

Ejemplos:
- `URK_PRN_principios_v1.0_20261228.md`
- `URK_GLO_glosario_v1.0_20261228.md`
- `URK_RUL_reglaoro_v1.0_20261228.md`

Nota: los archivos de Fase 0/1 creados hasta ahora mantienen su nombre legible; la convención rige a partir de la siguiente entrega.

## 4. TARJETA DE CAMPO (plantilla — solo definición, no se ejecuta aún)

La ficha de observación lleva 8 campos:

1. **ID de observación** — código único (ej. `OBS-0007`).
2. **Sujeto / Grupo** — quién es observado.
3. **Fecha-hora y contexto** — escenario y momento.
4. **Línea base registrada** — su normal calibrado.
5. **Señal observada** — canal verbal / vocal / visual.
6. **Desviación vs. línea base** — qué cambió y cuánto.
7. **Interpretación (hipótesis)** — nunca conclusión; grado de certeza.
8. **Ventana de decisión y acción** — qué se hizo y cuándo.

Esta plantilla alimenta la Fase 2 (matriz de observación); aquí solo se define.

## 5. SISTEMA DE VERSIONES

- **Versión MENOR (X.Y → X.(Y+1)):** añadir, corregir o refinar dentro de la misma fase (ej. un término nuevo en glosario, un principio ajustado). No cambia alcance ni estructura. Se aplica en cada entrega.
- **Versión MAYOR (X.Y → (X+1).0):** cambio de estructura, alcance, dominio ancla o doctrina base, o cierre de fase. **Requiere orden del director.**
- El `URUKAIS_MASTER.md` siempre refleja la versión vigente; si un derivado diverge del Markdown, manda el Markdown.
