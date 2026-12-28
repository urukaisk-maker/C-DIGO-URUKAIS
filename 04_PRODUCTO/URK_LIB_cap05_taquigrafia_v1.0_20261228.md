# Capítulo 5 — Taquigrafía y la Regla de los 15 Minutos

**ID:** `URK_LIB_cap05_taquigrafia_v1.0_20261228` · **Versión:** 1.0 · **Fecha:** 28 de diciembre de 2026 · **Parte III (Edición Completa)**

---

## 1. El problema: registrar sin perder la interacción

El método entero se cae si no puedes registrar lo que observas en el instante exacto en que ocurre. Si esperas a salir de la reunión para anotar, ya estás reconstruyendo desde la memoria. Y la memoria no es una cámara — es un novelista con agenda propia.

El problema es que la Tarjeta de Campo completa tiene ocho campos. Nadie puede rellenar ocho campos mientras mantiene contacto visual con un proveedor que le está ocultando un margen. El observador que intenta hacerlo pierde dos cosas: la interacción y la señal.

La solución del Código-Urukais es un sistema de **notación abreviada de una línea**, diseñada para caber en el margen de un cuaderno o en una sola línea de móvil. Es tan compacta que puedes anotarla sin bajar la mirada.

## 2. Los símbolos del sistema

La notación usa códigos cortos que se combinan en una línea. Los esenciales:

- **V## / O## / S##** — código de la taxonomía (verbal, vocal, visual). Ej: `V-04`, `O-01`, `S-08`.
- **+Xs / +Xm** — marca de tiempo relativa desde el inicio o desde el último hito.
- **→** — separador de desviación o consecuencia (estímulo → señal).
- **⟨V⟩** — marca de ventana de decisión abierta.
- **⟨X⟩** — ventana cerrada sin acción, o perdida.
- **C1 / C2 / C3** — conteo de canales coincidentes.
- **SB** — sin línea base (degrada certeza a Baja).
- **↑ / ↓** — acción tomada / abstención consciente.

La línea completa tiene este aspecto:


Eso es todo. Una línea. El operador sigue en la conversación sin haber roto el hilo. La línea contiene:
- el número de observación (`001`),
- el sujeto (`ProvA`),
- el momento (`+4m` respecto al inicio),
- el estímulo (`precio`),
- las cuatro señales detectadas por canal (`V04`, `O01`, `S08`, `S09`),
- el conteo de canales (`C3`),
- la ventana detectada (`⟨V~15s⟩`),
- y la acción ejecutada (`↑preg_desglose`).

Todo lo demás —el contexto largo, la línea base completa, la hipótesis final, la certeza— **no se anota en vivo**. Se anota después, en el volcado.

## 4. La regla de los quince minutos

Aquí está la parte que casi todos ignoran y que es la que determina si la observación sobrevive o se contamina. La regla es una:

**Después de terminar la interacción, tienes un máximo de quince minutos para volcar la taquigrafía a la Tarjeta de Campo completa.**

¿Por qué quince minutos? Porque la memoria humana no es pasiva. Empieza a rellenar huecos con la narrativa propia en cuanto la señal real empieza a desvanecerse. A medida que reescribes mentalmente lo ocurrido —"se puso nervioso porque sabía que le iba a preguntar eso"— la línea base se contamina, la señal se vuelve interpretación, la certeza se infla sola.

Dentro de los quince minutos, puedes volcar la línea completa con precisión. Después de quince minutos, empiezas a reconstruir. Y la reconstrucción lleva el sello del observador.

### El marcador [MEM]

El método protege contra esto con un marcador explícito. Si al volcar detectas que han pasado más de quince minutos —o si no puedes recordar con certeza algún campo de la tarjeta— anotas el volcado con el marcador `[MEM]` al inicio del campo de señales.

Y `[MEM]` no es cosmético. Tiene consecuencias:

- **Degrada la certeza un nivel.** Si la lectura era Alta, pasa a Media. Si era Media, pasa a Baja.
- **Avisa al operador futuro** (tú mismo dentro de un mes, leyendo tus propias notas) de que lo que estás leyendo es memoria reconstruida, no observación directa.
- **Cuenta para el registro de auditoría** — si tomas una decisión a partir de una tarjeta marcada `[MEM]`, esa decisión arrastra un factor de fiabilidad menor.

### El horizonte de dos horas

Hay un horizonte más allá del cual la observación **deja de ser válida**. El método lo fija en dos horas. Pasadas dos horas sin volcar, la observación se archiva como anecdótica — no cuenta para triangulación, no cuenta para estadística de patrón, no cuenta para nada operativo.

Es duro, pero es honesto. Una observación recordada dos horas después ya no es una observación, es una anécdota.

## 5. El volcado: cómo se pasa de la línea a la Tarjeta

El volcado es el momento en que la línea taquigráfica se convierte en los ocho campos de la Tarjeta de Campo. Es mecánico, no interpretativo. El orden:

1. **ID de observación** — número correlativo (`OBS-0012`, por ejemplo).
2. **Sujeto / Grupo** — alias o rol funcional. Sin juicios.
3. **Fecha-hora y contexto** — el contexto se había anotado en la fase de Preparar, se copia.
4. **Línea base registrada** — la descripción de la base del sujeto, tomada en calibración. Si no la hay, escribir "SIN BASE".
5. **Señal observada (V / O / S)** — se expanden los códigos cortos a texto descriptivo: `V-04` → "vaguedad repentina en costes". Sin interpretar, solo describir.
6. **Desviación vs. línea base** — conteo de canales coincidentes, con el número en formato `X/3`.
7. **Interpretación (hipótesis + certeza)** — la hipótesis en condicional + nivel de certeza (Baja, Media, Alta). **Nunca** en afirmativo categórico.
8. **Ventana de decisión y acción** — qué se hizo o se decidió no hacer, en qué momento, con qué efecto buscado.

La disciplina del volcado es que **no se interpreta de más**. El campo 5 es descripción pura. El campo 7 es la primera interpretación. Separar los dos es lo que hace que la tarjeta sea útil dentro de tres meses.

## 6. El ejemplo del volcado

Recogiendo la línea `001 | ProvA | +4m | precio → V04/O01/S08+S09 | C3 | ⟨V~15s⟩ | ↑preg_desglose`, el volcado dentro de los quince minutos produce:

**ID:** OBS-0001
**Sujeto:** Proveedor externo A (1 individuo)
**Contexto:** Cierre presupuesto, sala silenciosa, templada, bilateral
**Línea base:** 4 min calibrados. Fluido, tono medio, manos abiertas, mirada sostenida
**Señal observada:** V-04 vaguedad en costes de terceros; O-01 pausa larga antes de responder; S-08 labios comprimidos; S-09 manos ocultas bajo la mesa
**Desviación:** 3/3 canales al mencionar el precio final
**Interpretación:** Hipótesis de incertidumbre sobre coste real o margen oculto. Certeza: Alta (C3)
**Ventana y acción:** ⟨V~15s⟩. Pregunta neutra de desglose. El proveedor admite estimación provisional

Eso es lo que se archiva. La línea en vivo se destruye o se marca como volcada. La Tarjeta queda como registro permanente.

## 7. Cuándo la taquigrafía se rompe

Tres formas frecuentes de arruinar la taquigrafía, conviene nombrarlas:

**Notación inventada.** Si cada observador usa sus propios símbolos, la taquigrafía deja de ser comparable. Los códigos de la taxonomía están fijados para eso: `O-01` significa lo mismo para todos los que aplican el método. Inventar abreviaturas personales ("v4r" para "vaguedad repentina") parece una optimización, pero es una fragmentación.

**Anotación con interpretación.** `S-08` es señal. "Parece incómodo" no lo es. La línea taquigráfica solo contiene códigos de la taxonomía, no etiquetas. Si escribes "nervioso" en la línea, contaminas el volcado.

**Excederse en los códigos.** La línea puede contener tantos códigos como quieras, pero la **regla de escalada** exige contar por canal, no por número total. Tres códigos del mismo canal (por ejemplo, `V-03`, `V-04`, `V-05`) son **C1**, no C3. Es un error de conteo frecuente.

## 8. Ejercicio operativo

Toma cualquier conversación de tu semana. Antes de que empiece, escribe en un papel la plantilla `OBS# | Sujeto | T | estímulo → V/O/S | C# | ⟨V/X⟩ | ↑/↓acción` en blanco. Al terminar, intenta rellenarla en menos de treinta segundos. Después, con calma, vuelca a la Tarjeta completa antes de quince minutos.

Hazlo tres días seguidos con conversaciones distintas. La cuarta vez que lo intentes, la línea saldrá sola. La primera vez, te costará horrores. Eso es normal — es un músculo que se entrena.

## 9. Lo que viene después

La taquigrafía resuelve el problema de registrar en vivo. Pero registrar no es decidir. El método entero sirve para algo más profundo: **decidir dentro de una ventana que se cierra**. Esa ventana —cuándo se abre, cuánto dura, cuándo se cierra, cuándo conviene no actuar— es la materia del próximo capítulo.

**Y con eso se cierra la Parte III.**
