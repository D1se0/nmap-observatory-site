# Verificación de actualidad (Fase 0) — 2026-12-22

## Entorno local (comprobado con comandos)
| Elemento | Resultado |
|---|---|
| Rust | rustc/cargo 1.98.1 (paquete Arch) |
| Nmap | 7.991 instalado (`nmap --version`); changelog oficial lista 7.99 (2026-03-26). La relación 7.99 / 7.991 no está confirmada (posible revisión de empaquetado). |
| Docker | 29.7.2, Compose 5.5.1; el usuario está en el grupo `docker`; `docker info` funciona sin root. Podman: no instalado. |
| Privilegios | `pkexec` 127 disponible; nmap sin capabilities (`getcap` vacío). Sesión X11. |
| Herramientas | `cargo-audit`, `cargo-deny`, `searchsploit`: NO instalados (instalar `cargo-audit`/`cargo-deny` en Fase 1; searchsploit es opcional). |
| Red Docker | Hay otras redes/contenedores del usuario (pwn3d, idor-lab, ...). El lab solo tocará recursos con la etiqueta `com.nmap-observatory.lab=true`. |

## Versiones de crates (`cargo search`, hoy)
tokio 1.55.0 · quick-xml 0.43.0 · eframe/egui 0.38.1 · slint 1.19.1 · iced 0.14.0 · wgpu 31.0.1 · rusqlite 0.44.0 · sqlx 0.9.1 · reqwest 0.13.5 · serde 1.0.230 · thiserror 2.0.21 · anyhow 1.0.105 · tracing 0.1.45.
Pendiente: confirmar con docs.rs la API concreta (p. ej. eframe 0.38 con wgpu 31) durante el spike de UI.

## Fuentes de vulnerabilidades (búsqueda web)
- **NVD CVE API 2.0**: 5 peticiones/30 s sin clave, 50/30 s con clave; clave en cabecera `apiKey`; HTTP 429 al excederse; NVD recomienda pausas de varios segundos. Fuentes: https://nvd.nist.gov/developers/start-here
- **CISA KEV**: JSON en `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json`, espejo con esquema en https://github.com/cisagov/kev-data. (La directiva vigente, BOD 22-01 o 26-04, no está aclarada; irrelevante para el parseo.)
- **EPSS (FIRST)**: `https://api.first.org/data/v1/epss?cve=...` (marcado BETA, público, sin clave). Esquema verificado en la Fase 3 con respuestas reales (campos `cve`, `epss`, `percentile`, `date` como cadenas; lotes de 50 CVE por petición sin problemas). El límite de peticiones oficial sigue sin constar en la documentación. Se atribuye a FIRST en README e informes.

## No verificado / pendiente
- *(Resuelto en la Fase 2/3)* Las imágenes de terceros se sustituyeron por imágenes propias con versiones fijadas por digest; los campos CPE/rangos de NVD se verificaron con respuestas reales (fixtures en `crates/vulndb/tests/fixtures`).

---
# Verificación final (Fase 5) — 2026-12-22

## Calidad (comandos ejecutados)
| Comprobación | Resultado |
|---|---|
| `cargo fmt --all --check` | OK |
| `cargo clippy --workspace --all-targets -- -D warnings` | OK |
| `cargo test --workspace` | 110 tests OK, 0 fallos, 1 ignorado = el e2e del lab (parser 9, scanner 22+4, vulndb 30, analyzer 17, report 14, UI 14 …) |
| `cargo audit` | 0 vulnerabilidades en 394 dependencias (1683 avisos RustSec) |
| `cargo deny check` | advisories, bans, licencias y fuentes OK (`deny.toml`) |

## E2E contra el laboratorio Docker (`cargo test -p cli --test e2e_lab -- --ignored --nocapture`, 735 s, sin clave NVD)
| Métrica | Resultado |
|---|---|
| Descubrimiento de puertos | exhaustividad 100 % (19/19), precisión 100 % |
| Clasificación exacta (normal/info/sospechoso/crítico) | 100 % (19/19) |
| Alertas sospechoso/crítico | exhaustividad 100 % (15/15), **0 falsos positivos** |
| CVE esperados con la confianza esperada | 5/5; 0 violaciones (backport ≤ posible; control limpio sin probable/confirmada) |
| Modo offline de la base de CVE | reproduce las 288 coincidencias online |
| Cancelación a mitad de escaneo | sin procesos nmap huérfanos |
| Diferencias (host tardío / servicio cambiado) | detectados |
| Informes | los 6 formatos generados y validados con datos reales |
| Limpieza | 0 contenedores, redes y volúmenes etiquetados al terminar |

**No evaluado:** UDP (SNMP/TFTP; verificado solo con sondas Python en la Fase 2), IPv6 (el lab es IPv4), elevación con `pkexec` (interactiva), 60 fps de la UI (sin GPU real).

## Hallazgos de la validación que cambiaron el diseño
Banner ≠ parche (OpenSSH 10.x); NVD con productos sin límites de versión; scripts de host (`smb-protocols`); servicios «no confirmados» por Nmap; `fixed_in` con versiones exactas por encima de la cota; Dropbear como control limpio. Detalle en `docs/LAB.md` y `docs/adr/0003-emparejamiento-cve.md`.

## Entorno de desarrollo (incidencias reales)
Máquina de 3,8 GB de RAM y disco en **btrfs** casi lleno: el espacio sin asignar llegó a 0 y los metadatos (≈90 %) impidieron construir imágenes Docker (`No space left on device` aunque `df` mostrase 2 GB libres). Se corrigieron además dos bugs del script del lab: una función llamada `dc` chocaba con el binario `dc` del sistema al invocarla con `nice`, y `up` reconstruía imágenes ya existentes.
