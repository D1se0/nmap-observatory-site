# NMAP OBSERVATORY — web de documentación y seguimiento

Web (React + Vite) que explica con detalle la herramienta **NMAP OBSERVATORY**: qué hace, cómo usarla, todas sus opciones, la hoja de ruta y la bitácora de desarrollo. Se despliega sola en **GitHub Pages** con GitHub Actions.

Diseño propio: un cielo nocturno con estrellas que se unen alrededor del puntero (como la topología de una red que se escanea), retícula de telescopio con coordenadas, un **radar interactivo con datos reales** de un escaneo del laboratorio, hoja de ruta en forma de **constelación**, paleta `Ctrl+K`, tema oscuro «Brasa» y claro «pergamino», y respeto a «reducir movimiento».

## Desarrollo
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # pruebas técnicas (datos, enlaces, iconos, recursos, sin terceros)
npm run build      # genera dist/
```
Añade `?still` a la URL para ver la web sin animaciones (estado final): útil para capturas.

## Cómo actualizar el contenido
Todo vive en datos, no en componentes:
- `src/data/content.js` — textos, perfiles, opciones de la CLI, informes, límites…
- `src/data/roadmap.js` — **hoja de ruta** (estado de cada mejora: `hecho`, `curso`, `planificado`, `idea`) y **bitácora**.
- `src/data/radar.js` — hosts del radar (generados desde un análisis real; ver cabecera del fichero).

Haz push a `main` y el workflow publica la web.

## Despliegue (GitHub Pages)
1. Crea el repositorio y sube este código.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/pages.yml` (instala, `npm test`, `npm run build`, publica).

La web usa rutas relativas (`base: './'`), así que funciona en `https://<usuario>.github.io/<repo>/` sin configurar nada más.

## Licencias
Código de la web: MIT. Iconos [Phosphor](https://phosphoricons.com) (MIT). Fuentes Inter, Newsreader y JetBrains Mono (SIL OFL 1.1, ver `public/fonts/OFL-*.txt`). Las capturas son de la aplicación real.
