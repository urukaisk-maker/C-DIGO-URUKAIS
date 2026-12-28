# Test de Fuego #2 — Validación Cruzada de las 3 Grietas

**ID:** `URK_CAM_testfuego2_v1.0_20261228` · **Versión:** 1.0 · **Fecha:** 28 de diciembre de 2026 · **Fase 3**
**Aviso:** Prueba de validación sin nombres reales ni código. Honestidad obligatoria: si una grieta persiste, se declara.

---

## Escenario 1 — Taquigrafía (grieta #1)

**Entrada en vivo (1 línea):**
```
001 | ProvA | +4m | precio → V04/O01/S08+S09 | C3 | ⟨V~15s⟩ | ↑preg_desglose
```
**Volcado a Tarjeta (≤ 15 min):** se recuperan ID, sujeto, contexto (pre-anotado en fase Preparar), línea base, las 4 señales exactas (`V04`, `O01`, `S08`, `S09`), conteo `C3`, ventana `~15s` y acción `↑preg_desglose`.
- **¿Sobrevive la información?** **SÍ.** Lo único que no cabe en la línea es la descripción larga de la línea base y el contexto físico; ambos deben anotarse antes o en el volcado inmediato (≤ 15 min).

---

## Escenario 2 — Ventana que se cierra (grieta #2)

En una reunión de grupo (3 personas), el operador detecta `V-04` + `O-01` (`C2`, certeza Media) cuando un responsable explica un retraso. Antes de que el operador pueda formular la pregunta de contraste, **entra un cuarto participante**, saluda en voz alta y cambia de tema.
- **¿El protocolo permite reconocer que se perdió?** **SÍ.** La señal de cierre #3 (*entrada de tercero / interrupción externa*) dispara `⟨X⟩` de forma inequívoca.
- **¿Qué se hace después?** Se aplica la regla de **no-actuar**, se anota `⟨X⟩` en taquigrafía y se programa retomar el punto en bilateral (no forzar la pregunta delante del recién llegado).

---

## Escenario 3 — Emergencia sin línea base (grieta #3)

Encuentro imprevisto de **45 segundos** con un desconocido en un **grupo hostil**, sin calibración previa (`SB`).
- **0–30 s (base provisional):** respiración agitada, postura muy cerrada, habla rápida.
- **30–45 s:** al mencionar un desacuerdo, el sujeto baja el volumen (`O-03`) y se inclina hacia atrás (`S-02`). Solo ocurre **1 vez** (no hay patrón aún).
- **Certeza final:** **Baja** (`SB` + sin repetición). No cumple criterio de promoción a Media.
- **Acción permitida:** observar, registrar, hacer una pregunta neutra de aclaración o retirarse con calma. Prohibido confrontar o concluir intención.

---

## Veredicto honesto sobre las 3 grietas

| Grieta | Estado tras Test #2 | Nota honesta |
|--------|---------------------|--------------|
| **#1 Tiempo real vs. registro** | **Cerrada en lo operativo** | La taquigrafía funciona y la información sobrevive si se vuelca en ≤ 15 min. |
| **#2 Duración de ventana** | **Cerrada con salvedad** | Los disparadores y señales de cierre son claros; los rangos en segundos siguen siendo orientativos y dependen de experiencia real de campo (a refinar en Fase 4). |
| **#3 Emergencia sin base** | **Cerrada en doctrina** | La degradación a certeza Baja y el criterio de promoción protegen contra falsos positivos. Falta contraste con casos reales en Fase 4. |

**Conclusión:** Ninguna grieta bloquea el avance a Fase 4. Los **casos de estudio (5 reales, 5 hipotéticos)** serán el banco de pruebas para afinar los rangos de ventana y el criterio de emergencia.
