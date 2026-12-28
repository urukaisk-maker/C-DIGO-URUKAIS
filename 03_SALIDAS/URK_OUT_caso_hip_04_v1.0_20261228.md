# Caso de Estudio 04 — Alarma de Fallo Técnico (Crisis)

**ID:** `URK_OUT_caso_hip_04_v1.0_20261228` · **Tipo:** Hipotético (plantilla) · **Escenario:** Crisis

- **Escenario:** Sala operativa durante caída de servicio. Objetivo: distinguir información fiable de confusión por estrés.
- **Preparar (P-09):** Hipótesis previa: "el responsable conoce la causa". Señal refutadora: contradicción temporal.
- **Calibrar (P-04):** `SB` (sin línea base previa; entorno de crisis).
- **Observar (taquigrafía):** `004 | OpsD | +30s | estado → V10/O09 | C2 SB | ⟨V~3s⟩ | ↑verif_fisica`
- **Triangular:** `C2` (`V-10` contradicción temporal + `O-09` respiración agitada). Sin base previa, degradado a certeza **Baja**.
- **Hipótesis final + certeza:** Posible desorientación bajo carga extrema · Certeza: **Baja (`SB`)**.
- **Ventana:** `⟨V⟩` ~1–5 s (crisis).
- **Acción:** `↑` verificación inmediata del registro físico del sistema (prioridad factual).
- **Resultado:** Se detecta que la causa reportada era errónea y se evita un reinicio innecesario.
- **Lección operativa:** En crisis, la señal no acusa: obliga a contrastar con datos físicos de inmediato.
