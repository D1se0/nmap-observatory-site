# Sistema de diseño — "Observatorio"
**Concepto**: la red es un cielo nocturno. Host = astro (tamaño/halo = riesgo, color = severidad); puertos = satélites; escaneo = barrido de radar; progreso = anillo de luz.

## Color (oscuro, contraste AA)
Fondo `#060814` · superficie `#0E1230` · superficie elevada `#171C45` · texto `#E8ECFF` · texto atenuado `#9AA3D6` · acento `#7C9CFF`.
Severidad (+ forma/icono, nunca solo color): normal `#6FD6C2` ● círculo · informativo `#7CB8FF` ◆ rombo · sospechoso `#FFC266` ▲ triángulo · crítico `#FF6B8A` ✦ estrella pulsante. Tema claro opcional con las mismas formas.
## Tipografía
Inter (UI) y JetBrains Mono (datos/comandos), embebidas (licencia OFL). Escala: 12/14/16/20/28/40.
## Espaciado
Escala 4·8·12·16·24·32·48.
## Movimiento
Easings: `out_cubic` (entradas), `in_out_cubic` (cámara), `out_back` (ignición de descubrimientos). Duraciones: micro 120 ms · transición 240 ms · cámara 450 ms · contadores 600 ms. "Reducir movimiento": sin órbitas ni pulsos, transiciones instantáneas.
## Animaciones
Radar (barrido), ignición de host (fade+escala), órbita de satélites, pulso crítico, anillo de progreso, contadores, entrada escalonada de listas, zoom de cámara al host. Presupuesto: si fotograma >20 ms sostenido, se reducen halos/partículas.
## Componentes
Mapa · Tabla (virtualizada) · Detalle host/puerto · Tarjeta de hallazgo (sospechoso vs normal) · Chip de confianza CVE · Paleta Ctrl+K · Toasts · Skeletons · Estados vacíos.
## Vistas
Mapa, Tabla, Detalle de host, Detalle de puerto, Diff/Línea temporal, Informes, Ajustes.

---
# Estado de implementación (Fase 4)
Implementado en `crates/app-ui` y verificado con capturas reales (`docs/img/`) y tests de lógica:

| Elemento del diseño | Estado |
|---|---|
| Paleta oscura/clara, contraste AA texto/fondo (test automático) | ✔ |
| Forma por severidad: círculo, rombo, triángulo, estrella (test: formas distintas) | ✔ en mapa, tablas, tarjetas, chips y toasts |
| Inter + JetBrains Mono embebidas | ✔ |
| Easings `out_cubic`, `in_out_cubic` (cámara 450 ms), `out_back` (ignición) | ✔ |
| Mapa: layout de fuerzas, zoom/pan, constelaciones, satélites, filtrados titilantes, pulso crítico | ✔ |
| Radar + anillo de progreso real durante el escaneo | ✔ |
| Ignición de hosts al descubrirse (fade + escala + onda) | ✔ |
| Vistas: Mapa, Tabla (ordenable/filtrable/virtualizada), Detalle de host y puerto, Diferencias con línea temporal, Informes, Ajustes | ✔ |
| Panel de hallazgos + resumen ejecutivo animado (contadores y medidor) | ✔ |
| Paleta Ctrl+K, atajos y navegación por teclado (probada con eventos inyectados) | ✔ |
| Aviso legal en el primer arranque; scope guard con confirmación | ✔ |
| Reducir movimiento; calidad automática o forzada | ✔ |
| Español/inglés (test: toda cadena de la UI tiene traducción) | ✔ |
| Toasts con entrada/salida; estados vacíos con personalidad | ✔ |
| Skeletons mientras carga | ✔ (panel de hallazgos) |
| Informes HTML/MD/CSV/SARIF/JSON | ✔ (crate `report`, `docs/INFORMES.md`) |
| Diseño responsivo | Parcial: el panel de hallazgos se oculta en ventanas estrechas |

Decisiones de implementación: los halos son una textura radial 64×64 tintada (no capas de círculos); las estrellas del fondo tienen paralaje; el layout se detiene al estabilizarse para no gastar CPU; el repintado es continuo solo en el mapa con movimiento, durante escaneos y con toasts.

## Rendimiento medido (Fase 5)
Binario release (sin LTO) con **render por software** en una VM sin GPU: ~29 fps con calidad automática (efectos medios) y 7 hosts, ~65 % de un núcleo, 114 MB. Los 60 fps **no se han podido verificar** sin aceleración gráfica real; el diseño (halos como textura, topes de partículas, degradación automática, repintado solo si hay animación) está pensado para que la CPU no sea el cuello de botella.

---
# Rediseño «Brasa» (Fase 6)
Paleta cálida inspirada en tonos de carbón, marfil, ceniza y terracota, en lugar del azul noche original. Sustituye a la paleta de la primera sección (las formas por severidad, easings y demás se mantienen).

| Token | Oscuro | Claro («pergamino») |
|---|---|---|
| fondo / superficie / elevado | `#1B1A18` / `#242320` / `#2F2D29` | `#F4F1EA` / `#FBFAF6` / `#EAE6DC` |
| texto / atenuado | `#F3F0E8` / `#ABA597` | `#2A2824` / `#69645A` |
| acento (terracota) / acento claro | `#D97757` / `#F09A74` | `#BF5B3D` / `#A44A2F` |
| normal / informativo / sospechoso / crítico | `#8DBF9A` / `#8EA8C3` / `#E8B04C` / `#F0616D` | `#2F7D55` / `#3C6591` / `#956300` / `#B8323F` |

- **Tipografía:** Newsreader (serif editorial, OFL) para titulares y cifras grandes; Inter para la interfaz; JetBrains Mono para datos. Los titulares en serif son lo que más aleja la herramienta del «dashboard de seguridad» típico.
- **Mapa:** nebulosas cálidas (terracota y ceniza), brasas que ascienden, retícula de selección con marcas giratorias y esquinas, nota A–E sobre cada astro y ficha emergente tipo dossier. Mismo presupuesto de efectos por calidad.
- **Bienvenida:** saludo en serif con cuatro acciones rápidas (nuevo escaneo, último escaneo, encargo, laboratorio).
- **Movimiento:** fundido de 220 ms al cambiar de vista, entrada escalonada de los hallazgos, celdas del mapa de calor que «aparecen» con `out_back`, barras de la cadena de ataque que crecen, registro de descubrimientos con efecto máquina de escribir. Todo respeta «Reducir movimiento».
- **Contraste:** tests automáticos de contraste AA (texto/fondo y atenuado/fondo ≥ 4,5; severidades ≥ 3) en ambos temas.

## Funciones para auditoría
| Vista / función | Qué aporta |
|---|---|
| **Superficie** | Mapa de calor host × categoría, cadena de ataque por tácticas de MITRE ATT&CK, «Primero esto» (los hallazgos más urgentes) y nota A–E de la red. |
| **Encargo** | Cliente, referencia, autorizante, ventana y alcance. El alcance **se aplica por código** (objetivos fuera se rechazan, las exclusiones van con `--exclude`) y aparece en los informes. |
| **Triaje** | Nuevo / verificado / reintestar / remediado / falso positivo con nota, persistente. Lo cerrado deja de contar en la superficie y se refleja en los informes. |
| **Ficha de reconocimiento** | Por host: SO, MAC, nombres, certificado TLS (SAN, caducidad, autofirmado), huellas SSH, títulos y cabeceras web, banners. |
| **ATT&CK + verificación** | Cada hallazgo muestra las técnicas implicadas y un comando `nmap` de **solo lectura** para reproducirlo y adjuntarlo como evidencia (lista cerrada de scripts de inspección). |
| **Perfil «Auditoría completa»** | Todos los puertos, versiones, SO y scripts de inspección (TLS, SSH, SMB, SNMP, web, bases de datos). |

---
# Rediseño de legibilidad e iconos (Fase 7)
Ver `docs/INVESTIGACION_UX.md` (fuentes y razones).
- **Iconos:** Phosphor (MIT) como fuente (`assets/fonts/Phosphor*.ttf`, recortada con *fonttools* a los iconos usados) + tabla generada de puntos de código (`src/glyphs.rs`) y mapas servicio/categoría/rol → icono (`src/icons.rs`, con tests de que cada rol y categoría tiene icono propio y de que los glifos existen en la fuente).
- **Mapa:** órbes con icono de rol e insignia de severidad; satélites como puntos; etiqueta con rol.
- **Detalle de host:** cabecera (rol, nota, cifras, «Empieza por esto») + pestañas + tarjetas plegables en tres niveles + CVE en filas compactas (llama KEV, píldora CVSS por color, barra EPSS, confianza, versión corregida; se despliegan al pulsar).
- **Panel de hallazgos:** acordeón por host con rol, nota y los 4 hallazgos principales (+N más).
- **Tabla y mapa de calor:** iconos de servicio y de categoría.
- **Informes HTML:** los mismos iconos como SVG incrustados (trazados Phosphor) y columna de rol.
- **Textos:** singular/plural correctos, frases cortas, «por qué» y «qué hacer» siempre presentes.
