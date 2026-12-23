# Empaquetado — qué está verificado y qué no

Todos los scripts parten de los binarios release (`cargo build --release -p app-ui -p cli`).

| Artefacto | Script | Estado |
|---|---|---|
| `.desktop` + icono SVG | `packaging/nmap-observatory.desktop`, `.svg` | `desktop-file-validate` OK |
| `.deb` | `packaging/build-deb.sh` (ar + tar, sin `dpkg-deb`) | **Instalado y probado en Debian testing** (contenedor): `apt install` resuelve dependencias, `dpkg -s` correcto, CLI y escaneo real funcionan, la GUI arranca contra X, y se desinstala limpio. En Debian 12 `apt` lo **rechaza** (glibc insuficiente), no se instala roto. |
| AppImage (incluye Nmap) | `packaging/build-appimage.sh` | Construido (13 MB) y **arranca y se cierra** con `--appimage-extract-and-run` en este Arch. No probado en otras distribuciones ni con FUSE. Nmap no se incluye. |
| Flatpak | `packaging/flatpak/*.yml` | **Experimental, sin verificar** (no hay `flatpak-builder`; falta generar `cargo-sources.json` y fijar el sha256 de Nmap). Sin `CAP_NET_RAW` solo hay escaneos `-sT`. |
| CI | `.github/workflows/ci.yml` | Escrito, **sin ejecutar** (no hay repositorio remoto aquí). |

## Perfil de compilación
`[profile.release]` del workspace usa `lto = "fat"`, `codegen-units = 1`, `strip = true`. En el equipo de desarrollo (3,8 GB de RAM) se compiló con `LTO=off` y `codegen-units=8` para no agotar la memoria: **los binarios medidos aquí no son los de la configuración final**. El CI y cualquier máquina con más RAM usan el perfil completo.

## Dependencias en tiempo de ejecución
Nmap (obligatorio), libGL/EGL, libxkbcommon y X11/Wayland. Docker solo para el laboratorio.

## Binarios medidos (release sin LTO, render por software, VM sin GPU)
UI 22 MB, CLI 10 MB, `.deb` 13,6 MB. Con 7 hosts en el mapa: **~29 fps (efectos «medios»), ~65 % de un núcleo, 114 MB de RSS**. `ldd` solo muestra `libc`, `libm` y `libgcc_s`; GL/X11/Wayland se cargan dinámicamente (de ahí las dependencias declaradas en el `.deb`).
Los artefactos locales se dejan en `dist/` (ignorado por git).

## Qué encontró la prueba en una Debian real (y se corrigió)
1. Los binarios compilados en Arch exigen **glibc ≥ 2.43**, pero el paquete decía `libc6` sin versión: `apt` lo instalaba y luego no arrancaba. Ahora `build-deb.sh` calcula la glibc mínima de los binarios y la declara (`libc6 (>= 2.43)`).
2. La GUI carga con `dlopen` librerías que `ldd` no lista (`libXcursor`, `libXi`, `libXrandr`, `libxkbcommon-x11`, Wayland…): arrancaba con `libXcursor.so.1: cannot open shared object file`. Ahora están en `Depends`.
3. `dpkg -V` marca como «missing» `/usr/share/doc/…`: es normal en las imágenes Docker slim (excluyen esa carpeta), no un fallo del paquete.

**Consecuencia práctica:** un `.deb` compilado en una distro con glibc reciente solo se instala en distros igual de recientes. Para una compatibilidad amplia hay que compilar en la distro más antigua soportada (el CI usa `ubuntu-latest`; para cubrir Debian 12 / Ubuntu 22.04 conviene fijar `ubuntu-22.04`, comprobando que sus librerías satisfacen las dependencias del GUI). Esa compilación no se ha hecho aquí.
