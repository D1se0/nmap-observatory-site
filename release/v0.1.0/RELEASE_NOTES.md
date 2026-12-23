# NMAP OBSERVATORY v0.1.0 — «Brasa»

**Tu red como un cielo nocturno.** Primera release pública: una herramienta de escritorio para Linux, escrita en Rust con interfaz nativa, que automatiza Nmap, clasifica cada hallazgo explicando el porqué y empareja CVE con su nivel de confianza.

> ⚠ **Solo para redes propias o con autorización explícita.** No incluye ni genera exploits ni payloads.

## Descargas

| Fichero | Para qué |
|---|---|
| `NMAP_OBSERVATORY-0.1.0-x86_64.AppImage` | **Portátil, sin instalar nada.** Incluye interfaz, CLI y **Nmap completo** (binario, scripts NSE y librerías) |
| `nmap-observatory_0.1.0_amd64.deb` | Instalador para Debian y derivadas (`sudo apt install ./nmap-observatory_0.1.0_amd64.deb`) |
| `nmap-observatory-0.1.0-linux-x86_64.tar.gz` | Binarios sueltos: `nmap-observatory-ui` (GUI) y `nmap-observatory` (CLI). Requiere Nmap instalado |
| `SHA256SUMS` | Sumas de verificación (`sha256sum -c SHA256SUMS`) |

### Arranque rápido
```bash
chmod +x NMAP_OBSERVATORY-0.1.0-x86_64.AppImage
touch portable.flag            # opcional: guarda todos los datos junto al AppImage
./NMAP_OBSERVATORY-0.1.0-x86_64.AppImage     # si falla por FUSE: añade --appimage-extract-and-run
```

## Novedades

### Escaneo
- 9 perfiles (`rapido`, `estandar`, `profundo`, `sigiloso`, `udp`, `vuln`, `descubrimiento`, `lab`, `auditoria`) con vista previa del comando exacto y `--dry-run`.
- Validación estricta de objetivos y *scope guard* que exige confirmar la autorización para rangos públicos o grandes.
- Nmap siempre con lista de argumentos (nunca por shell). Progreso real con ETA, cancelación limpia y cola.
- La interfaz nunca corre como root; sin privilegios degrada a `-sT` y lo avisa.

### Análisis
- 52 reglas declarativas (TOML, español e inglés), cada una con porqué, evidencia, recomendación y técnica MITRE ATT&CK.
- Severidades *normal / informativo / sospechoso / crítico*, diferencias frente a un baseline y «marcar como esperado».
- **CVE** con NVD + CISA KEV + EPSS y confianza *confirmada / probable / posible*; orden por qué arreglar primero. Caché SQLite y modo offline.
- **Rol del host** deducido y explicable (servidor web, base de datos, caché, archivos, escritorio remoto, correo, directorio, contenedores, dispositivo de red, heredado, Linux/Unix).

### Auditoría y red team
- **Encargo** con alcance aplicado por código (`--exclude`), mapa de calor de superficie, cadena ATT&CK, notas A–E, triaje, ficha de reconocimiento y comandos de verificación de solo lectura.

### Interfaz
- Diseño «Brasa» (oscuro) y «pergamino» (claro), español/inglés, «Reducir movimiento».
- Iconos vectoriales Phosphor, mapa de órbes con el rol de cada host, detalle con pestañas, tarjetas plegables en tres niveles y CVE en filas compactas.
- Paleta de comandos `Ctrl+K`, `Ctrl+N` nuevo escaneo.

### Informes
HTML autocontenido (sin JavaScript ni recursos externos), JSON (esquema v1), Markdown, CSV y SARIF 2.1.0, con encargo, ATT&CK, notas y triaje. Entrada de red tratada como no confiable (escapes y neutralización de fórmulas).

### Portátil
`portable.flag` junto al ejecutable (o `NMAP_OBSERVATORY_HOME`) guarda ajustes, escaneos, caché de CVE, triaje e informes en `nmap-observatory-data/`, sin tocar `~/.config` ni `~/.local`.

### Laboratorio
8 hosts vulnerables en una red Docker aislada (172.28.0.0/24, sin internet ni puertos publicados). Último e2e: 19/19 puertos, 19/19 clasificaciones, 15/15 alertas con **0 falsos positivos** y 5/5 CVE esperados.

## Calidad verificada
134 tests, `cargo fmt`, `cargo clippy -D warnings`, `cargo audit` y `cargo deny` en verde.

## Límites conocidos
- **glibc:** los binarios se compilaron con una glibc 2.43 (Arch). El AppImage, el `.deb` y el tarball solo funcionan en sistemas con una glibc igual o superior. Si tu distribución es más antigua, compila desde el código.
- **Banner ≠ parche:** un CVE por rango de versión puede salir «probable» aunque el paquete esté parcheado por *backports*; verifica el changelog.
- **Privilegios:** el Nmap del AppImage no puede llevar `setcap`; sin root los escaneos son `-sT`. Usa un Nmap del sistema con capacidades o `--pkexec`.
- **Rendimiento:** medido en una VM sin GPU (~30 fps, ~125 MB). Los 60 fps no se han verificado con GPU real.
- **No cubierto por el e2e:** UDP, IPv6 y `pkexec`. El e2e se midió antes del rediseño visual (la lógica de análisis no cambió salvo el módulo de roles).
- **Probado solo en:** Arch (AppImage, ejecución) y Debian testing (`.deb`). Flatpak es experimental y no está verificado.
- Compilado **sin LTO** por falta de RAM en la máquina de construcción.

## Licencias y avisos
Código MIT OR Apache-2.0. Iconos Phosphor (MIT); fuentes Inter, Newsreader y JetBrains Mono (SIL OFL 1.1). Datos: NVD (NIST), CISA KEV y EPSS (FIRST.org). El AppImage redistribuye **Nmap**, que tiene su propia licencia ([NPSL](https://nmap.org/npsl/)): revísala antes de redistribuirlo.

## Sumas SHA-256
```
30b284123e1346be72062c35419f10e9e68d20a868a7b94d0a53a8e47db3bae4  nmap-observatory_0.1.0_amd64.deb
e270da0114f77f0a5a3d4890ce9ea4f692a8b91ad83a2e5c92869a8f8b6746ea  nmap-observatory-0.1.0-linux-x86_64.tar.gz
6d5d3b1d2d4da34f9fd98c68da45043099c4cada21d664b6668a3c3b3e6c4adc  NMAP_OBSERVATORY-0.1.0-x86_64.AppImage
```
