# Taquigrafía de Campo — Código-Urukais

**ID:** `URK_CAM_taquigrafia_v1.0_20261228` · **Versión:** 1.0 · **Fecha:** 28 de diciembre de 2026 · **Fase 3**
**Cierra grieta #1:** llenar los 8 campos de la Tarjeta en tiempo real es inviable. Esta notación permite capturar lo esencial en segundos y volcar después sin sesgo.

---

## 1. Sistema de notación abreviada

| Símbolo | Significado | Ejemplo |
|---------|-------------|---------|
| `V##` / `O##` / `S##` | Código de señal de la taxonomía (`V` verbal, `O` vocal, `S` visual) | `V04/O01/S08` |
| `+Xs` / `+Xm` | Marca de tiempo relativa desde inicio o desde último hito | `+15s` · `+4m` |
| `→` | Separador de desviación o consecuencia (estímulo → señal) | `precio → V04/O01/S08` |
| `⟨V⟩` | Marca de ventana de decisión abierta | `⟨V~15s⟩` |
| `⟨X⟩` | Ventana cerrada sin acción o perdida | `⟨X⟩` |
| `C1` / `C2` / `C3` | Conteo de canales coincidentes (1=Baja, 2=Media, 3=Alta) | `C3` |
| `SB` | Sin línea base (degrada certeza a Baja) | `SB` |
| `↑` / `↓` | Acción tomada / abstención consciente | `↑preg_neutra` · `↓espera` |

---

## 2. Plantilla de una línea (margen de cuaderno o móvil)

```
OBS# | Suj | T | Estímulo → V/O/S | C# | ⟨V/X⟩ | ↑/↓acción
```

Cabe en ~55 caracteres. Se puede anotar sin perder contacto visual.

---

## 3. Regla del volcado posterior

- **Plazo máximo (X):** **15 minutos** tras finalizar la interacción.
- **Si se excede de 15 min:** la memoria empieza a rellenar huecos con la narrativa propia (sesgo retrospectivo, P-09). Toda señal reconstruida sin nota previa se marca como `[MEM]` y degrada un nivel de certeza.
- **Si se excede de 2 horas:** la observación se archiva como **anecdótica** (no válida para triangulación ni estadística de patrón).

---

## 4. Ejemplo trabajado (escena del Test de Fuego #1)

**Captura en vivo (1 línea):**
```
001 | ProvA | +4m | precio → V04/O01/S08+S09 | C3 | ⟨V~15s⟩ | ↑preg_desglose
```

**Volcado posterior (≤ 15 min) a Tarjeta de Campo:**
- **ID:** `OBS-0001`
- **Sujeto:** Proveedor externo A (1 individuo).
- **Contexto:** Cierre presupuesto, sala silenciosa, templada, bilateral.
- **Línea base:** 4 min calibrados · fluido, tono medio, manos abiertas, mirada sostenida.
- **Señal:** `V-04` vaguedad en costes + `O-01` pausa larga + `S-08/S-09` labios comprimidos y manos ocultas.
- **Desviación:** `3/3` canales al mencionar el precio final.
- **Interpretación:** Hipótesis de incertidumbre o margen oculto · Certeza: **Alta (C3)**.
- **Ventana y acción:** `⟨V~15s⟩` · pregunta neutra de desglose → proveedor admite estimación provisional.
