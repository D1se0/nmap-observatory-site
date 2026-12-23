# Arquitectura

```
UI (app-ui) ──canales tokio──> orquestador ──> core-scanner ──> nmap (proceso hijo, -oX - + --stats-every)
     │                              │                │
     │                              ├─> nmap-parser (XML -> modelo Host/Port/Service/Script)
     │                              ├─> vulndb (CPE -> CVE; NVD+KEV+EPSS; caché SQLite; offline)
     │                              └─> analyzer (reglas TOML -> Findings, baseline/diff, riesgo)
     └─ report (HTML autocontenido, JSON versionado, MD, CSV, SARIF)
```
- **Modelo de datos** (serde): `Scan{id,perfil,comando,inicio,fin,hosts}` → `Host{ip,mac,vendor,os,puertos,traceroute}` → `Port{n,proto,estado,servicio{producto,version,extrainfo,cpe},scripts}`. `Finding{severidad,score 0-100,categoría,explicación,evidencia,recomendación,estado(aceptado+nota)}`. `CveMatch{cve,cvss,epss,kev,confianza,fix,refs,prioridad}`.
- **Concurrencia**: escaneo y parseo en tareas tokio; la UI solo recibe eventos (`Progress`, `HostDiscovered`, `Finding`) por `mpsc` y repinta. Nunca bloquea el hilo de UI.
- **Persistencia**: SQLite (`rusqlite`, síncrono, dentro de `spawn_blocking`): escaneos, caché CVE, baselines, hallazgos aceptados.
- **Cancelación**: proceso hijo en su propio grupo de procesos; se mata el grupo entero.
- **Red saliente**: solo NVD, KEV, EPSS; visible en Ajustes. Sin telemetría.
- **Privilegios**: (a) `setcap` documentado, (b) `pkexec` puntual solo para nmap, (c) fallback `-sT`.

## app-ui (Fase 4)
`main.rs` (ventana, icono) · `app.rs` (estado, mensajes del backend, atajos, tests de lógica) · `backend.rs` (runtime tokio de 2 hilos; `UiMsg` por `mpsc` + `request_repaint`) · `map.rs` (mapa, fuerzas, cámara, `Fx` de calidad adaptativa) · `panels.rs` (barra, escaneo/scope guard, hallazgos, paleta, aviso legal, toasts) · `views.rs` (tabla, detalle, diff, informes, ajustes) · `theme.rs` (paleta, fuentes, formas, easings) · `i18n.rs` + `i18n_en.rs` (clave = texto en español).
La UI **nunca bloquea**: el escaneo (`core-scanner`) y el análisis (`cli::enrich` → NVD/KEV/EPSS, en `spawn_blocking`) corren fuera del hilo de UI. Estado persistente: `~/.config/nmap-observatory/ui.json`, `~/.local/share/nmap-observatory/{scans/,vulndb.sqlite,accepted.json,reports/}` (0600).
Automatización: `--scan FILE --view V --select HOST[:PORT] --lang es|en --light --palette --scan-panel --baseline-oldest --autostart --exit-after S` permiten abrir la app con un escaneo real guardado y capturar la ventana sin interacción.
