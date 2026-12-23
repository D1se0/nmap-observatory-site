# Investigación de UX y decisiones (rediseño de legibilidad)

Problema planteado: «cuando intento ver todo lo descubierto por un host me es difícil de leer: hay demasiada información». Antes de rediseñar se buscaron prácticas de herramientas comparables. Resumen honesto: las fuentes son documentación de producto y blogs de fabricantes (no estudios de usabilidad formales), así que se usan como **orientación**, no como prueba.

## Qué se encontró (y qué se hizo con ello)
| Idea (fuente) | Decisión en la herramienta |
|---|---|
| **Empezar por un resumen** de lo observado y no por la lista cruda ([Microsoft Defender EASM](https://learn.microsoft.com/da-dk/azure/external-attack-surface-management/understanding-dashboards), [HivePro](https://hivepro.com/blog/vulnerability-management-dashboard-guide/)) | Cabecera de host con rol, nota A–E, cifras clave y un recuadro **«Empieza por esto»** con el hallazgo más urgente y su recomendación. La pestaña **Resumen** muestra solo los 3 hallazgos principales. |
| **Un dashboard por usuario, no un widget por métrica**: demasiados paneles saturan ([Vectra](https://www.vectra.ai/blog/how-to-design-better-security-dashboards)) | Vistas separadas por intención (Mapa, Superficie, Detalle, Encargo, Informes) y, dentro del host, **pestañas** (Resumen · Puertos · Hallazgos · CVE · Ficha) en vez de una página única interminable. |
| **Agrupar los hallazgos** por activo/severidad y mostrar el detalle bajo demanda; la agrupación evita listas planas enormes ([Tenable](https://docs.tenable.com/vulnerability-management/Content/Explore/group-by-findings.htm), [Rapid7](https://docs.rapid7.com/insightappsec/vulnerability-groupings/), [Fortify WebInspect](https://www.microfocus.com/documentation/fortify-webinspect/2540/dast-ugd-html-25.4.0/Content/SummaryPaneFilters.html)) | Panel lateral **agrupado por host** como acordeón (los dos más arriesgados abiertos); en Hallazgos, agrupación por severidad; en la tabla, filtros por severidad. |
| **Divulgación progresiva**: ocultar lo secundario hasta que se pide (patrón de Tenable al agrupar/expandir) | Cada hallazgo es una tarjeta **plegable** con tres niveles: título + una frase → por qué, recomendación y triaje → **detalle técnico** (evidencia, ATT&CK, comando de verificación). Ajuste «Mostrar siempre el detalle técnico» para quien lo prefiera. |
| **Etiquetas, textos de ayuda y estados vacíos forman parte del diseño**: enseñan a leer la pantalla ([Vectra](https://www.vectra.ai/blog/how-to-design-better-security-dashboards)) | Subtítulos explicativos en cada vista, estados vacíos con acciones, y los textos de los hallazgos siempre responden «por qué» y «qué hacer». |
| **Priorizar** en lugar de listar ([NetSPI](https://www.netspi.com/blog/executive/attack-surface-management/how-to-select-best-asm-platform/), Cortex Xpanse, Fortinet) | «Primero esto» en Superficie, KEV y explotación activa siempre arriba, CVE ordenados por prioridad compuesta (KEV + EPSS + CVSS + confianza). |
| **Valor «Mixed» con tooltip** cuando una fila agrupa severidades distintas (Tenable) | Las cabeceras de host muestran la peor severidad (color/icono) y el recuento por severidad como chips. |

## Iconografía
Las formas geométricas simples se sustituyeron por **[Phosphor Icons](https://phosphoricons.com)** (licencia MIT): ~150 glifos coherentes, en peso regular y relleno, incrustados como fuente (44 y 37 KB tras recortarla a los iconos usados). Cada elemento tiene su icono con significado propio:
- **Severidad:** comprobación (normal), información, triángulo de aviso y llama (crítico). Siguen siendo distintos en forma, no solo en color (accesibilidad para daltonismo).
- **Servicios:** terminal para SSH/Telnet, globo y candado para HTTP/HTTPS, base de datos, rayo para cachés, carpeta para SMB, sobre para correo…
- **Categorías:** reloj hacia atrás (heredado), candado abierto (gestión), base de datos (datos), reloj de arena (obsoleto), máscara (desajuste), certificado (TLS), bicho (CVE), diferencias (cambios).
- **Rol del host** (deducido y explicable, `analyzer::role`): servidor web, base de datos, caché, archivos, escritorio remoto, correo, directorio, contenedores, dispositivo de red, equipo heredado, Linux/Unix.

## Mapa
Los astros pasan a ser **órbes**: disco con el icono del *rol* del host en su interior, anillo del color de la severidad, insignia de severidad en la esquina y nota A–E; los satélites son puntos limpios (los puertos). Así se lee de un vistazo *qué es* cada máquina y *cómo está*, sin interpretar formas abstractas.

## Lo que no se hizo
- No se probaron las pantallas con usuarios reales: las decisiones se apoyan en prácticas de la industria y en la revisión visual de capturas con datos auténticos del laboratorio.
- No hay gráfico de rutas de ataque tipo grafo (BloodHound): sería inventar relaciones que Nmap no observa.
