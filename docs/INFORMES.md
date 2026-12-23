# Informes y esquema JSON

`nmap-observatory report ESCANEO.json -f <formato> -o SALIDA [--baseline OTRO.json] [--offline] [--lang es|en]`
o, desde la GUI, la vista **Informes** (se guardan en `~/.local/share/nmap-observatory/reports/`).

| Formato | `-f` | Contenido |
|---|---|---|
| HTML | `html` | Un solo archivo (CSS inline, **sin JavaScript ni recursos externos**), resumen ejecutivo con medidor de riesgo, hosts, hallazgos con «por qué»/evidencia/recomendación, CVE con confianza, cambios frente al baseline y la fecha de las bases de datos. Formas distintas por severidad (no solo color), modo claro/oscuro y de impresión. |
| JSON | `json` | Esquema versionado (abajo). |
| Markdown | `md` | Lo mismo en texto, con tablas escapadas. |
| CSV | `csv`, `csv-cves` | Un registro por hallazgo / por CVE. Las celdas que empiezan por `= + - @` se neutralizan (inyección de fórmulas). |
| SARIF | `sarif` | SARIF 2.1.0: hallazgos y CVE como resultados (`error`/`warning`/`note`); los «esperados» van como `suppressions` con su nota; los normales no se incluyen. |

## Contenido de auditoría (desde la Fase 6)
Todos los formatos incluyen, cuando existen: **encargo** (cliente, referencia, autorizante, ventana, alcance y exclusiones), **nota A–E** de la red y de cada host, **tabla MITRE ATT&CK** (técnica, táctica, hosts, hallazgos), por hallazgo sus **técnicas**, el **comando de verificación** de solo lectura y el **estado de triaje con la nota del auditor**. En JSON: `engagement`, `surface{network_risk, grade, attack[]}` y `triage[]`. En CSV de hallazgos: `triage_status, triage_note, attack, verify_command`. En SARIF: `properties.attack`, `properties.triage`, `properties.verifyCommand`.

## Seguridad de los informes
Los banners, versiones y títulos que devuelve la red son entrada **no confiable**: el HTML escapa todo, los enlaces solo admiten `http(s)`, el CSV neutraliza fórmulas y el Markdown escapa tablas. Hay tests con un banner hostil (`<script>`, `=HYPERLINK(…)`, `<img onerror>`).

## Esquema JSON v1 (`schema_version: 1`)
```
{
  "schema_version": 1,
  "tool": { "name": "nmap-observatory", "version": "0.1.0" },
  "generated_unix": 1766400000,
  "data_freshness": { "kev_age_days": 0|null, "kev_entries": n, "kev_catalog_version": "2026.12.22", "cached_nvd_queries": n },
  "notes": ["…lo que no se pudo emparejar y por qué…"],
  "scan":     { scanner, version, args, start, end, hosts_up, hosts: [ { state, addr, hostnames, ports: [ { number, proto, state, service{name,product,version,extrainfo,method,conf,cpes}, scripts[] } ], os_matches, … } ] },
  "analysis": { rules_version, hosts: [ { addr, risk(0-100), summary{es,en}, host_findings[], ports: [ { number, proto, class, findings[], cves[] } ] } ], diff|null }
}
```
- `Finding`: `rule_id, severity (normal|info|suspicious|critical), score, effective_score, category, title/why/recommendation{es,en}, evidence, key, accepted{note,at}|null`.
- `CveMatch`: `cve_id, summary, published, cvss{score,vector,severity}, epss, in_kev, fixed_in, confidence (confirmed|probable|possible), reason, references[], priority(0-100)`.
- Los campos nuevos se añadirán sin cambiar `schema_version`; un cambio incompatible lo incrementa.
