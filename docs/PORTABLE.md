# Uso portátil (sin instalar nada)

## Qué es «portátil» aquí
1. **Sin dependencias:** el AppImage lleva dentro la interfaz, la CLI y un **Nmap completo** (binario, scripts NSE y librerías). Si el sistema ya tiene `nmap`, usa ese (por si ya le diste `setcap`); si no, usa el incluido. Fuerza el incluido con `OBS_USE_BUNDLED_NMAP=1`.
2. **Sin dejar rastro / llevarlo en un pendrive:** crea un fichero vacío `portable.flag` **junto al AppImage** (o junto a `nmap-observatory-ui`). Los ajustes, escaneos, base de CVE, triaje, encargo e informes se guardan en `nmap-observatory-data/` al lado, y no se toca `~/.config` ni `~/.local`. También sirve `NMAP_OBSERVATORY_HOME=/ruta`.

```bash
chmod +x NMAP_OBSERVATORY-x86_64.AppImage
touch portable.flag                       # opcional: modo portátil
./NMAP_OBSERVATORY-x86_64.AppImage        # si falla por FUSE: --appimage-extract-and-run
```

## Límites reales
- **Privilegios:** el Nmap incluido no puede tener `setcap` (está dentro de una imagen de solo lectura). Sin root, los escaneos son `-sT` (la app lo avisa). Para SYN/UDP/SO usa un `nmap` del sistema con capacidades o ejecuta con `pkexec`.
- **glibc:** el AppImage de esta distribución se construyó en una máquina con glibc muy reciente; solo funciona en sistemas con una glibc igual o superior. Para compatibilidad amplia hay que construirlo en la distribución más antigua que se quiera soportar (el script `packaging/build-appimage.sh` es el mismo).
- **Red:** el análisis de CVE necesita internet la primera vez (NVD, KEV, EPSS); después funciona offline con la caché (que en modo portátil viaja con el fichero).
- Tamaño: ~40 MB por incluir Nmap (`BUNDLE_NMAP=0` lo omite).
