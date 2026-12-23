<p align="center"><img src="docs/img/banner.svg" alt="NMAP OBSERVATORY — Tu red como un cielo nocturno" width="100%"></p>

<p align="center">
  <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-D97757?logo=rust&logoColor=white&labelColor=1B1A18">
  <img alt="Plataforma" src="https://img.shields.io/badge/Linux-X11%20%7C%20Wayland-8EA8C3?logo=linux&logoColor=white&labelColor=1B1A18">
  <img alt="Tests" src="https://img.shields.io/badge/tests-134%20OK-8DBF9A?labelColor=1B1A18">
  <img alt="Licencia" src="https://img.shields.io/badge/licencia-MIT%20%7C%20Apache--2.0-E8B04C?labelColor=1B1A18">
  <img alt="Portátil" src="https://img.shields.io/badge/AppImage-portátil%20con%20Nmap-F09A74?labelColor=1B1A18">
</p>

<p align="center">
  <b>Escanea con Nmap sin recordar flags, entiende qué es normal y qué es sospechoso (con el <i>porqué</i>) y descubre qué CVE afectan a cada servicio, con su nivel de confianza.</b><br>
  Interfaz nativa en Rust, sin webviews. Para auditorías, red team y administradores.
</p>

> ⚠ **Solo para redes propias o con autorización explícita.** Escanear sin permiso puede ser delito. La herramienta no incluye ni genera exploits ni payloads.

<p align="center">
  <a href="#-qué-hace">Qué hace</a> ·
  <a href="#-capturas">Capturas</a> ·
  <a href="#-instalación">Instalación</a> ·
  <a href="#-uso">Uso</a> ·
  <a href="#-referencia-de-la-cli">CLI</a> ·
  <a href="#-informes">Informes</a> ·
  <a href="#-laboratorio-de-pruebas">Laboratorio</a> ·
  <a href="#-límites-conocidos-honestidad-ante-todo">Límites</a>
</p>

<p align="center">
  <a href="https://github.com/D1se0/nmap-observatory-site/releases/latest"><b>⬇ Descargar la última release</b></a> ·
  <a href="https://d1se0.github.io/nmap-observatory-site/"><b>🌐 Web con la guía completa</b></a>
</p>

---

## ✨ Qué hace

| | |
|---|---|
| 🔭 **Escanea** | 9 perfiles predefinidos con **vista previa del comando exacto**, validación estricta de objetivos y *scope guard*. Progreso real (porcentaje y ETA), cancelación limpia y cola de escaneos. |
| 🧭 **Clasifica** | Cada hallazgo es *normal / informativo / sospechoso / crítico*, con su porqué, evidencia y recomendación. 52 reglas declarativas (TOML, español e inglés), cada una mapeada a MITRE ATT&CK. |
| 🐞 **Empareja CVE** | NVD (CPE y rangos de versión) + **CISA KEV** + **EPSS**, con confianza *confirmada / probable / posible*. Ordena por **qué arreglar primero**. Caché SQLite y modo offline. |
| 🛡 **Audita** | Encargo con alcance **aplicado por código**, mapa de calor de superficie, cadena ATT&CK, nota A–E, triaje, ficha de reconocimiento y comandos de verificación de solo lectura. |
| 👁 **Se lee de un vistazo** | Mapa de órbes con el rol de cada host, pestañas, tarjetas plegables en tres niveles y CVE en filas compactas. Iconos vectoriales [Phosphor](https://phosphoricons.com). |
| 📦 **Portátil** | El AppImage lleva **Nmap incluido**; con un fichero `portable.flag` todos los datos viajan junto al ejecutable. |
| 📄 **Exporta** | HTML autocontenido, JSON (esquema v1), Markdown, CSV y SARIF 2.1.0. |

### Detalle de las funciones

**Escaneo**
- Perfiles: `rapido`, `estandar`, `profundo`, `sigiloso`, `udp`, `vuln`, `descubrimiento`, `lab` y `auditoria` (ver [tabla](#perfiles-de-escaneo)).
- Nmap se lanza **siempre** con una lista de argumentos (nunca por shell ni concatenando texto). Los scripts NSE de categorías `intrusive`, `brute`, `dos` y `exploit` están fuera de los perfiles por defecto.
- La interfaz **nunca corre como root**. Sin privilegios degrada a `-sT` y lo avisa; elevación puntual opcional con `pkexec` solo para el proceso de Nmap.

**Análisis**
- Servicios heredados (Telnet, FTP anónimo, SMBv1, VNC sin cifrar), datos expuestos (bases de datos, Redis, Memcached), TLS caducado o débil, SSH con algoritmos obsoletos, servicios camuflados en puertos atípicos, versiones sin soporte y **diferencias frente a un baseline**.
- «Marcar como esperado» atenúa una alerta sin ocultarla y deja una nota.
- **Rol del host** deducido y explicable: servidor web, base de datos, caché, archivos, escritorio remoto, correo, directorio, contenedores, dispositivo de red, equipo heredado o Linux/Unix.

**CVE y prioridad**
- *Confirmada*: la verifica un script NSE. *Probable*: la versión exacta cae en el rango afectado. *Posible*: paquetes de distribución con *backports*.
- Prioridad compuesta: **KEV → EPSS → CVSS → confianza**.

**Auditoría y red team**
- **Encargo**: cliente, referencia, auditor, autorizante, ventana, alcance y exclusiones. Un objetivo fuera de alcance se rechaza y las exclusiones se pasan con `--exclude`.
- **Superficie**: mapa de calor host × categoría, cadena por tácticas ATT&CK, bloque «Primero esto», notas A–E (A < 20, B < 40, C < 60, D < 80, E ≥ 80 de riesgo).
- **Triaje** por hallazgo: verificado, reintestar, remediado o falso positivo, con notas (guardado local, permisos 0600).
- **Ficha de reconocimiento** por host (TLS, huellas SSH, datos web, banners) y **comando de verificación** de solo lectura por hallazgo (lista cerrada de scripts NSE).

**Interfaz**
- Vistas: Mapa, Tabla, Detalle, Superficie, Cambios, Encargo, Informes y Ajustes.
- Paleta de comandos `Ctrl+K`, `Ctrl+N` (nuevo escaneo), `Enter` (detalle). Tema oscuro «Brasa» y claro «pergamino», español/inglés, **Reducir movimiento**. Las severidades se distinguen por forma e icono, no solo por color.

## 📸 Capturas

*Capturas reales de escaneos contra el laboratorio Docker incluido, no maquetas.*

<table>
<tr>
<td width="50%"><img src="docs/img/bienvenida.png" alt="Pantalla de bienvenida"><br><sub><b>Bienvenida</b> — empieza un escaneo, retoma el último o define el encargo.</sub></td>
<td width="50%"><img src="docs/img/mapa-orbes.png" alt="Mapa de órbes"><br><sub><b>Mapa</b> — cada host es una órbe: icono de rol, severidad y nota A–E.</sub></td>
</tr>
<tr>
<td><img src="docs/img/detalle-host.png" alt="Detalle de host"><br><sub><b>Detalle de host</b> — rol, nota, «Empieza por esto» y pestañas.</sub></td>
<td><img src="docs/img/detalle-cve.png" alt="CVE de un host"><br><sub><b>CVE</b> — KEV, CVSS, EPSS y confianza en filas compactas.</sub></td>
</tr>
<tr>
<td><img src="docs/img/superficie-de-ataque.png" alt="Superficie de ataque"><br><sub><b>Superficie de ataque</b> — mapa de calor, ATT&amp;CK y «Primero esto».</sub></td>
<td><img src="docs/img/tabla.png" alt="Tabla de puertos"><br><sub><b>Tabla</b> — todos los puertos con icono de servicio y filtros.</sub></td>
</tr>
<tr>
<td><img src="docs/img/encargo.png" alt="Encargo"><br><sub><b>Encargo</b> — alcance y exclusiones aplicados por código.</sub></td>
<td><img src="docs/img/informe-html.png" alt="Informe HTML"><br><sub><b>Informe HTML</b> — un solo fichero, sin JavaScript ni recursos externos.</sub></td>
</tr>
<tr>
<td><img src="docs/img/tema-claro-ingles.png" alt="Tema claro en inglés"><br><sub><b>Tema claro</b> y versión en inglés.</sub></td>
<td><img src="docs/img/aviso-legal.png" alt="Aviso legal"><br><sub><b>Aviso legal</b> — se acepta al primer arranque.</sub></td>
</tr>
</table>

## 📦 Instalación

### Requisitos
Linux (X11 o Wayland) y **Nmap** (salvo con el AppImage, que lo incluye). Rust estable ≥ 1.91 solo para compilar. Docker solo para el laboratorio. Red saliente únicamente a NVD, CISA KEV y EPSS (listadas en Ajustes; **sin telemetría**).

### Opción 1 · AppImage portátil (recomendada)
Descárgalo desde [**Releases**](https://github.com/D1se0/nmap-observatory-site/releases/latest) y verifica la suma con `sha256sum -c SHA256SUMS`.

```bash
chmod +x NMAP_OBSERVATORY-x86_64.AppImage
./NMAP_OBSERVATORY-x86_64.AppImage
# si falla por FUSE:
./NMAP_OBSERVATORY-x86_64.AppImage --appimage-extract-and-run
```
Incluye la interfaz, la CLI y un **Nmap completo** (binario, scripts NSE y librerías). Usa el `nmap` del sistema si existe (por si le diste `setcap`); si no, el incluido. Fuerza el incluido con `OBS_USE_BUNDLED_NMAP=1`.

**Modo portátil (pendrive):** crea un fichero vacío `portable.flag` junto al AppImage. Ajustes, escaneos, caché de CVE, triaje, encargo e informes se guardan en `nmap-observatory-data/` al lado, y no se toca `~/.config` ni `~/.local`. También sirve `NMAP_OBSERVATORY_HOME=/ruta`. Detalles y límites en [`docs/PORTABLE.md`](docs/PORTABLE.md).

### Opción 2 · Paquete `.deb`
```bash
sudo apt install ./nmap-observatory_0.1.0_amd64.deb
nmap-observatory-ui
```
Declara la glibc mínima y las dependencias de la interfaz. Verificado en Debian testing.

### Opción 3 · Binarios sueltos
El `tar.gz` de la release contiene `nmap-observatory-ui` (GUI) y `nmap-observatory` (CLI). Necesitas Nmap instalado.

### Opción 4 · Desde el código
> El código fuente del programa no está en este repositorio (aquí viven la web y las releases). Con el código en tu máquina:

```bash
cd nmapApp
cargo build --release -p app-ui -p cli     # binarios: nmap-observatory-ui y nmap-observatory
packaging/build-deb.sh                     # .deb
packaging/build-appimage.sh                # AppImage (con Nmap incluido)
```
Equipos con poca RAM: `nice -n 19 cargo build --release -j2`. Más en [`docs/PAQUETES.md`](docs/PAQUETES.md).

## 🚀 Uso

### Interfaz gráfica
`nmap-observatory-ui` → acepta el aviso legal → `Ctrl+N` (nuevo escaneo) → mira cómo aparecen los astros → clic en un host y `Enter` para el detalle → `Ctrl+K` para todo lo demás.

| Atajo | Acción |
|---|---|
| `Ctrl` + `K` | Paleta de comandos |
| `Ctrl` + `N` | Nuevo escaneo |
| `Enter` | Detalle del host seleccionado |

Argumentos de la interfaz (útiles para automatizar capturas y pruebas):

| Argumento | Descripción |
|---|---|
| `--scan FICHERO` | Abre un escaneo guardado (JSON) |
| `--view VISTA` | Vista inicial (`detail`, `table`, `surface`…) |
| `--select HOST[:PUERTO]` | Selecciona un host (y puerto) |
| `--tab TAB` | Pestaña del detalle: `ports`, `findings`, `cves`, `dossier` |
| `--lang es\|en` · `--light` | Idioma y tema claro |
| `--palette` · `--scan-panel` | Abre la paleta o el panel de escaneo |
| `--baseline-oldest` · `--autostart` | Baseline más antiguo / inicia el escaneo |
| `--exit-after S` | Cierra tras S segundos |

### Línea de comandos
```bash
nmap-observatory profiles                                       # lista los perfiles
nmap-observatory scan -t 192.168.1.0/24 -p estandar -o scan.json
nmap-observatory scan -t 192.168.1.10 -p profundo -o x.json --dry-run   # solo muestra el comando
nmap-observatory vulns sync                                     # descarga el catálogo KEV
nmap-observatory analyze scan.json --baseline anterior.json
nmap-observatory report scan.json -f html -o informe.html
```

## 🔎 Perfiles de escaneo

| Perfil | Qué hace |
|---|---|
| `rapido` | Top 100 puertos TCP, sin detección de versión |
| `estandar` *(por defecto)* | Top 1000 puertos con detección de servicios y versiones |
| `profundo` | Todos los puertos TCP, versiones, SO y scripts por defecto |
| `sigiloso` | Temporización baja y fragmentación opcional (no garantiza evadir detección) |
| `udp` | Top 50 puertos UDP (requiere privilegios) |
| `vuln` | Scripts NSE de vulnerabilidades (pide confirmación) |
| `descubrimiento` | Solo busca hosts activos (`-sn`) |
| `lab` | Connect, todos los puertos, versiones y scripts seguros. Pensado para el laboratorio |
| `auditoria` | Todos los puertos, versiones, SO y scripts de inspección (TLS, SSH, SMB, SNMP, web, bases de datos). Solo lectura |

## 🧰 Referencia de la CLI

`nmap-observatory <COMANDO>`: `profiles` · `scan` · `parse` (XML de Nmap → JSON) · `vulns` (`sync`, `status`) · `analyze` · `report` · `lab` (`up|status|down|reset|purge`).

**`scan`**

| Opción | Descripción |
|---|---|
| `-t, --target` | Objetivo (obligatorio) |
| `-p, --profile` | Perfil (por defecto `estandar`) |
| `-o, --out` | Fichero JSON de salida (obligatorio) |
| `--lab` | Limita los objetivos a la subred del laboratorio (172.28.0.0/24) |
| `--confirm-scope` | Confirmas autorización para rangos públicos, hostnames o rangos grandes |
| `--confirm-vuln` · `--confirm-risky` | Confirmaciones para el perfil `vuln` y para scripts de riesgo |
| `--pkexec` | Elevación puntual con `pkexec`, solo para Nmap |
| `--dry-run` | Muestra el comando exacto sin ejecutar nada |

**`analyze`** `<ESCANEO>` · `--baseline` · `--offline` · `--json FICHERO` · `--lang es|en` · `--accepted FICHERO`
**`report`** `<ESCANEO>` · `-f html|json|md|csv|csv-cves|sarif` · `-o` · `--baseline` · `--offline` · `--lang`

## 📄 Informes

| Formato | `-f` | Contenido |
|---|---|---|
| HTML | `html` | Un solo archivo, CSS inline, **sin JavaScript ni recursos externos**. Resumen ejecutivo, encargo, ATT&CK, hosts con rol y nota, hallazgos, CVE y cambios. Modo claro/oscuro e impresión |
| JSON | `json` | Esquema versionado (`schema_version: 1`) |
| Markdown | `md` | Lo mismo en texto, con tablas escapadas |
| CSV | `csv`, `csv-cves` | Un registro por hallazgo / por CVE (celdas con `= + - @` neutralizadas) |
| SARIF | `sarif` | SARIF 2.1.0; los «esperados» van como `suppressions` |

Los banners y títulos que devuelve la red son **entrada no confiable**: el HTML escapa todo, el CSV neutraliza fórmulas y el Markdown escapa tablas (hay tests con un banner hostil). Esquema completo en [`docs/INFORMES.md`](docs/INFORMES.md).

## 🔐 Privilegios de Nmap y clave de NVD

Sin privilegios, SYN/UDP/detección de SO no están disponibles y se degrada a `-sT`, avisándolo. Para tenerlos: `sudo setcap cap_net_raw,cap_net_admin+eip $(which nmap)`, o elevación puntual con `--pkexec`.

NVD permite 5 peticiones/30 s sin clave y 50 con clave. Define `NVD_API_KEY` o guarda la clave en `~/.config/nmap-observatory/nvd_api_key` con permisos `600` (si son más abiertos se ignora). Nunca se escribe en logs.

## 🧪 Laboratorio de pruebas

`lab/lab.sh up | status | down | reset | purge` levanta **8 hosts deliberadamente vulnerables** en una red Docker **aislada** (172.28.0.0/24, sin internet, sin puertos publicados, sin `--privileged`); `down` lo destruye sin dejar nada. Solo se toca lo etiquetado `com.nmap-observatory.lab=true`.

El e2e (`cargo test -p cli --test e2e_lab -- --ignored --nocapture`, ~12 min) mide precisión y falsos positivos contra `lab/expected.toml`. Último resultado:

| Métrica | Resultado |
|---|---|
| Descubrimiento de puertos | 100 % (19/19) |
| Clasificación exacta | 100 % (19/19) |
| Alertas sospechoso/crítico | 15/15, **0 falsos positivos** |
| CVE esperados con su confianza | 5/5, 0 violaciones |
| Modo offline | reproduce las 288 coincidencias online |

*(Medido antes del rediseño visual; la lógica de análisis no cambió, salvo el módulo de roles.)* Detalle en [`docs/LAB.md`](docs/LAB.md) y [`docs/VERIFICACION.md`](docs/VERIFICACION.md).

## 🏗 Arquitectura

```
UI (app-ui) ──canales tokio──> orquestador ──> core-scanner ──> nmap (proceso hijo)
     │                              ├─> nmap-parser  (XML → modelo)
     │                              ├─> vulndb       (NVD + KEV + EPSS, SQLite, offline)
     │                              └─> analyzer     (reglas TOML → hallazgos, baseline, riesgo)
     └─ report (HTML · JSON · MD · CSV · SARIF)
```

| Crate | Responsabilidad |
|---|---|
| `core-scanner` | Ejecución de Nmap, scope guard, cola, encargo con alcance |
| `nmap-parser` | XML de Nmap (sin entidades externas) |
| `vulndb` | NVD/KEV/EPSS, emparejamiento CPE, caché SQLite |
| `analyzer` | Reglas, baseline, riesgo, ATT&CK, roles, triaje, superficie, ficha |
| `report` | Los cinco formatos de informe |
| `app-ui` | egui/eframe (backend glow), sin webviews |
| `cli` | Binario sin interfaz (automatización y laboratorio) |

La interfaz nunca se bloquea: escaneo y análisis corren en tareas tokio y la UI solo recibe eventos. Más en [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) y [`docs/REGLAS.md`](docs/REGLAS.md) (cómo añadir reglas).

## ✅ Calidad

`cargo fmt`, `cargo clippy -D warnings`, `cargo test` (**134 tests**), `cargo audit` y `cargo deny` pasan. Máquinas con poca RAM: compila con `nice -n 19 cargo … -j2` y no levantes el laboratorio a la vez.

## ⚠ Límites conocidos (honestidad ante todo)

- **Banner ≠ parche.** Si el banner no delata un paquete de distribución, o no cambia con el parche (OpenSSH 10.x anuncia `10.6` aunque sea la 10.6p2 corregida), un CVE por rango saldrá «probable» aunque esté parcheado. La herramienta lo dice así; verifica el changelog.
- **Rendimiento:** en una VM **sin GPU** el mapa va a ~30 fps con efectos medios (~65 % de un núcleo y ~125 MB). Los 60 fps no se han podido verificar con GPU real. La calidad se degrada sola y existe «Reducir movimiento».
- UDP, IPv6 y la elevación con `pkexec` no están cubiertos por el e2e del laboratorio.
- El Nmap incluido en el AppImage no puede llevar `setcap`. El AppImage solo corre con una glibc igual o más reciente que la de la máquina de construcción.
- `.deb` verificado solo en Debian testing. Flatpak: manifiesto experimental sin verificar.

## 🗺 Documentación

[`DISENO.md`](docs/DISENO.md) · [`INVESTIGACION_UX.md`](docs/INVESTIGACION_UX.md) · [`PORTABLE.md`](docs/PORTABLE.md) · [`PAQUETES.md`](docs/PAQUETES.md) · [`INFORMES.md`](docs/INFORMES.md) · [`LAB.md`](docs/LAB.md) · [`REGLAS.md`](docs/REGLAS.md) · [`ARQUITECTURA.md`](docs/ARQUITECTURA.md) · [`VERIFICACION.md`](docs/VERIFICACION.md). La guía completa y la hoja de ruta están en la [web del proyecto](https://d1se0.github.io/nmap-observatory-site/). Cómo publicar releases sin `gh`: [`RELEASES.md`](RELEASES.md).

## 📜 Licencia y créditos

Programa: MIT OR Apache-2.0 (`LICENSE-MIT`, `LICENSE-APACHE`). Web: MIT (`LICENSE`). Iconos [Phosphor](https://phosphoricons.com) (MIT). Fuentes Inter, Newsreader y JetBrains Mono bajo SIL OFL 1.1. Datos: NVD (NIST), CISA KEV y EPSS (FIRST.org, atribución requerida). Nmap es marca de Insecure.Com LLC y se distribuye bajo su propia licencia ([nmap.org/npsl](https://nmap.org/npsl/)).

---

## 🌐 Código de la web

La web (React + Vite, desplegada con GitHub Actions en GitHub Pages) vive en este repo. Diseño propio: cielo con estrellas que se unen alrededor del puntero, radar interactivo con datos reales del laboratorio, hoja de ruta en forma de constelación y paleta `Ctrl+K`.

### Desarrollo
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # pruebas técnicas (datos, enlaces, iconos, recursos, sin terceros)
npm run build      # genera dist/
```
Añade `?still` a la URL para ver la web sin animaciones (estado final): útil para capturas.

### Cómo actualizar el contenido
Todo vive en datos, no en componentes:
- `src/data/content.js` — textos, perfiles, opciones de la CLI, informes, límites…
- `src/data/roadmap.js` — **hoja de ruta** (estado de cada mejora: `hecho`, `curso`, `planificado`, `idea`) y **bitácora**.
- `src/data/radar.js` — hosts del radar (generados desde un análisis real; ver cabecera del fichero).

Haz push a `main` y el workflow publica la web.

### Despliegue (GitHub Pages)
1. Crea el repositorio y sube este código.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/pages.yml` (instala, `npm test`, `npm run build`, publica).

La web usa rutas relativas (`base: './'`), así que funciona en `https://<usuario>.github.io/<repo>/` sin configurar nada más.

### Licencias de la web
Código: MIT. Iconos [Phosphor](https://phosphoricons.com) (MIT). Fuentes Inter, Newsreader y JetBrains Mono (SIL OFL 1.1, ver `public/fonts/OFL-*.txt`). Las capturas son de la aplicación real.
