# Laboratorio Docker

Red `nmap-observatory-lab_lab`: bridge `obslab0`, **`internal: true`**, subred fija `172.28.0.0/24`. Sin puertos publicados, sin `privileged`, sin `network_mode: host`, sin `docker.sock`, `cap_drop: ALL` + mínimos, `no-new-privileges`, límites de CPU/RAM/PIDs. Todo con `com.nmap-observatory.lab=true`. Desde el host se llega a las IP del lab (comprobado); los contenedores no salen a internet (comprobado: `nc 1.1.1.1:53` bloqueado).

Uso: `lab/lab.sh up | status | down | reset | purge | late up|swap|down`. `down` elimina contenedores, red y volúmenes etiquetados (incluidos intermedios de build huérfanos). `purge` borra además las imágenes del lab.

| Host | IP | Contenido (versiones medidas con nmap -sV) | Origen |
|---|---|---|---|
| legacy | .10 | vsftpd 3.0.2 anónimo, telnetd, Samba (SMBv1, guest), snmpd `public` (UDP 161), tftpd (UDP 69), Xtightvnc :5901 (+X11 :6001) | Debian jessie (archive.debian.org, base fijada por digest) |
| web | .11 | Apache httpd 2.4.49 (80, CGI con XSS reflejado) y 8443 TLS1.0 con cert autofirmado caducado (2015-01-31) | imagen oficial `httpd:2.4.49` por digest |
| datos | .12 | PostgreSQL 12 (trust), Redis 5.0.14, Memcached 1.6 — un solo IP vía `network_mode: service:datos` (no es host network) | imágenes oficiales por digest |
| ssh-obsoleto | .13 | OpenSSH 6.6p1 upstream compilado (sha256 fijado), KEX/cifrados/MAC débiles | cdn.openbsd.org |
| camuflado | .14 | Dropbear en 8080, HTTP (busybox) en 22, servicio "NOBS-PROPRIETARY" en 47123 | Alpine 3.22 (base de `limpio`) |
| backport | .15 | OpenSSH 8.4p1 Debian 5+deb11u7 (antiguo pero parcheado) | Debian bullseye (archive) |
| limpio | .16 | Dropbear 2025.88 solo claves + nginx sin versión (control de falsos positivos) | Alpine 3.22 |
| tardio | .17 | solo con `late`: HTTP :8000 (`up`) → servicio desconocido :8000 (`swap`) | imagen camuflado |

## Limitaciones honestas
- **MySQL, MongoDB y Elasticsearch no están incluidos**: el disco tenía ~2,2 GB libres y 3,9 GB de RAM. Se pueden añadir en un perfil `heavy` cuando haya espacio.
- La **aplicación web vulnerable** es un CGI mínimo propio (XSS reflejado), no DVWA, por tamaño.
- VNC corre como root dentro del contenedor (Xtightvnc directo) porque `su` falla sin capacidades extra.
- Jessie usa `[trusted=yes]` en apt porque las claves de archive.debian.org caducaron; solo afecta a la construcción del lab.
- `nmap -sV --version-light` ve HTTP:22 de `camuflado` como `ssh?`; el analizador debe tratar esa discrepancia.
- UDP (SNMP/TFTP) verificado con sondas Python sin root; el escaneo UDP de Nmap requiere privilegios y no se ejecutó aquí.
- `lab/expected.toml` solo exige CVE verificados con certeza; el resto se completa contra NVD en la Fase 3.

## Lecciones del propio laboratorio (decisiones de diseño que nacieron de él)
- **Banner ≠ parche.** OpenSSH 10.x emite `SSH-2.0-OpenSSH_10.6` aunque el binario sea 10.6p2 (corregido): en el cable es indistinguible de la 10.6 vulnerable. Con Alpine 3.22 (paquete 10.0 parcheado) pasaba igual. La herramienta responde «probable» porque eso es lo que dice el banner; por eso el grupo de control usa Dropbear 2025.88 (sin CVE en NVD), no OpenSSH.
- NVD asocia algunos CVE a un producto **sin límites de versión** (p. ej. CVE-2007-2768 con OpenSSH `*`): no son evidencia y se descartan (se cuentan y se muestran como nota).
- `smb-protocols` es un script de **host**, no de puerto: el analizador mira ambos.
- Nmap marca `method="table"` cuando solo supone el servicio por el puerto (p. ej. HTTP en el 22 → `ssh`): se trata como «no confirmado» (regla `mismatch.unconfirmed`) y nunca como «normal».
- `dropbear -R` genera claves RSA en cada conexión y atasca a Nmap: las claves se generan al construir la imagen.
- El e2e (`cargo test -p cli --test e2e_lab -- --ignored --nocapture`) tarda ~12 min sin clave de NVD (5 peticiones/30 s). Con `NVD_API_KEY` baja a pocos minutos.
