# Cómo añadir reglas de análisis

Las reglas viven en `crates/analyzer/src/rules.toml` (declarativas, versionadas con `rules_version`).

```toml
[[rule]]
id = "exposed.db.cassandra"            # único; <categoría>.<nombre>
severity = "suspicious"                # normal | info | suspicious | critical
score = 65                             # 0-100
category = "exposed-data"
supersedes = []                        # ids de reglas más débiles que esta sustituye
title          = { es = "…", en = "…" }
why            = { es = "…por qué es sospechoso…", en = "…" }
recommendation = { es = "…", en = "…" }
when = { services = ["cassandra"], ports = [9042], proto = "tcp" }
```

## Semántica de `when`
- **Identidad:** `services` **o** `ports` (si no hay ninguno, no se restringe). `proto` filtra el conjunto.
- El resto se combina con **Y**: `product_contains` (subcadenas), `version_lt` (comparador de versiones no semver), `script_present`, `script_contains = [{ id, text }]` (busca en los scripts del puerto y, si no, en los de host), `exposure = "public"|"private"`.
- `detector = "…"` delega en lógica compilada (TLS caducado, protocolos débiles, SSH débil, servicio en puerto atípico, servicio no confirmado, baseline y CVE). Lista en `rules.rs::DETECTORS`.

## Checklist
1. Escribe la regla con **textos en español e inglés** (un test falla si falta alguno).
2. Añade un caso positivo y uno negativo a la tabla de `engine.rs::tests::table()`: el test `every_builtin_rule_has_a_test` falla si una regla no tiene prueba.
3. `cargo test -p analyzer` y, si afecta al laboratorio, actualiza `lab/expected.toml`.
4. Explica **por qué** es sospechoso, con una frase que entienda alguien no experto. Nada de datos inventados: si un hecho depende de la versión, cita el origen.
