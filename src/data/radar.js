// Datos REALES de un escaneo del laboratorio Docker (perfil «lab», 172.28.0.0/24), generados desde el análisis de la herramienta.
export const RADAR_HOSTS = [
 {
  "ip": "172.28.0.10",
  "role": "Equipo heredado",
  "roleIcon": "clock-counter-clockwise",
  "risk": 100,
  "grade": "E",
  "angle": 20,
  "dist": 0.62,
  "summary": "4 críticos y 4 sospechosos en 7 puertos abiertos. Lo más urgente: SMBv1 habilitado.",
  "ports": [
   "21 ftp · vsftpd 3.0.2",
   "23 telnet · Linux telnetd",
   "139 netbios-ssn · Samba smbd 3.X - 4.X",
   "199 smux · Linux SNMP multiplexer",
   "445 netbios-ssn · Samba smbd 3.X - 4.X",
   "5901 vnc · VNC",
   "6001 X11"
  ],
  "findings": [
   [
    "critical",
    90,
    "Telnet expuesto",
    "Telnet envía usuario, contraseña y sesión sin cifrar; cualquiera en la ruta de red puede leerlos.",
    "Desactiva telnetd y usa SSH."
   ],
   [
    "critical",
    90,
    "SMBv1 habilitado",
    "SMBv1 es un protocolo de 1980s con fallos graves (base de EternalBlue/WannaCry). Microsoft recomienda eliminarlo.",
    "Desactiva SMBv1 (en Samba: server min protocol = SMB2)."
   ],
   [
    "critical",
    85,
    "FTP con acceso anónimo",
    "El servidor permite iniciar sesión sin credenciales (verificado por el script ftp-anon). Cualquiera puede listar y quizá subir ficheros.",
    "Desactiva anonymous_enable o limita el contenido a lo estrictamente público."
   ],
   [
    "critical",
    85,
    "VNC sin cifrar",
    "El protocolo VNC (RFB) clásico no cifra la sesión y su autenticación es débil; la pantalla y la contraseña pueden interceptarse.",
    "Túnel SSH/VPN o un servidor con TLS; no lo expongas directamente."
   ],
   [
    "suspicious",
    70,
    "CVE de gravedad alta probable",
    "La versión exacta cae dentro del rango afectado por CVE con CVSS ≥ 7. Es probable pero no está verificado.",
    "Verifica la versión y actualiza."
   ]
  ],
  "total": 8,
  "first": "Desactiva telnetd y usa SSH."
 },
 {
  "ip": "172.28.0.11",
  "role": "Servidor web",
  "roleIcon": "globe-hemisphere-west",
  "risk": 100,
  "grade": "E",
  "angle": 85,
  "dist": 0.8,
  "summary": "2 críticos y 4 sospechosos en 2 puertos abiertos. Lo más urgente: CVE con explotación activa conocida (CISA KEV).",
  "ports": [
   "80 http · Apache httpd 2.4.49",
   "8443 http · Apache httpd 2.4.49"
  ],
  "findings": [
   [
    "critical",
    95,
    "CVE con explotación activa conocida (CISA KEV)",
    "La versión detectada está afectada por una vulnerabilidad que CISA documenta como explotada en ataques reales.",
    "Actualiza o aplica la mitigación del fabricante con la máxima prioridad."
   ],
   [
    "suspicious",
    75,
    "Certificado TLS caducado",
    "El certificado ya no es válido; los clientes mostrarán errores o se acostumbrarán a ignorarlos, lo que facilita ataques de intermediario.",
    "Renueva el certificado (p. ej. con ACME/Let's Encrypt)."
   ],
   [
    "suspicious",
    70,
    "CVE de gravedad alta probable",
    "La versión exacta cae dentro del rango afectado por CVE con CVSS ≥ 7. Es probable pero no está verificado.",
    "Verifica la versión y actualiza."
   ],
   [
    "suspicious",
    65,
    "Protocolos TLS/SSL obsoletos habilitados",
    "SSLv3, TLS 1.0 y TLS 1.1 están desaconsejados (RFC 8996) y tienen ataques conocidos (POODLE, BEAST).",
    "Permite solo TLS 1.2 y 1.3."
   ],
   [
    "info",
    20,
    "Certificado autofirmado (red interna)",
    "En una red interna es habitual, pero no se puede validar la identidad del servidor.",
    "Considera una CA interna para evitar avisos."
   ]
  ],
  "total": 5,
  "first": "Actualiza o aplica la mitigación del fabricante con la máxima prioridad."
 },
 {
  "ip": "172.28.0.12",
  "role": "Base de datos",
  "roleIcon": "database",
  "risk": 100,
  "grade": "E",
  "angle": 150,
  "dist": 0.5,
  "summary": "2 críticos y 4 sospechosos en 3 puertos abiertos. Lo más urgente: Redis sin autenticación.",
  "ports": [
   "5432 postgresql · PostgreSQL DB 12.14 - 12.22",
   "6379 redis · Redis key-value store 5.0.14",
   "11211 memcached · Memcached 1.6.47"
  ],
  "findings": [
   [
    "critical",
    90,
    "Redis sin autenticación",
    "redis-info obtuvo la información del servidor sin credenciales: cualquiera puede leer, borrar o modificar datos.",
    "Activa requirepass/ACL y enlaza solo a la interfaz necesaria."
   ],
   [
    "critical",
    85,
    "Memcached sin autenticación",
    "memcached-info respondió sin credenciales: la caché es legible y modificable por cualquiera.",
    "Enlaza a localhost o activa SASL."
   ],
   [
    "suspicious",
    70,
    "CVE de gravedad alta probable",
    "La versión exacta cae dentro del rango afectado por CVE con CVSS ≥ 7. Es probable pero no está verificado.",
    "Verifica la versión y actualiza."
   ],
   [
    "suspicious",
    65,
    "PostgreSQL accesible por red",
    "Una base de datos no debería ser accesible más que desde los servidores de aplicación.",
    "Restringe listen_addresses y pg_hba.conf; usa autenticación scram."
   ],
   [
    "suspicious",
    65,
    "PostgreSQL anterior a 14 (fuera de soporte)",
    "PostgreSQL 13 y anteriores ya no reciben parches (13: noviembre de 2025; 12: noviembre de 2024).",
    "Planifica la actualización mayor a una versión soportada."
   ]
  ],
  "total": 6,
  "first": "Activa requirepass/ACL y enlaza solo a la interfaz necesaria."
 },
 {
  "ip": "172.28.0.13",
  "role": "Equipo Linux/Unix",
  "roleIcon": "terminal-window",
  "risk": 98,
  "grade": "E",
  "angle": 215,
  "dist": 0.74,
  "summary": "1 crítico y 3 sospechosos en 1 puerto abierto. Lo más urgente: CVE con explotación activa conocida (CISA KEV).",
  "ports": [
   "22 ssh · OpenSSH 6.6"
  ],
  "findings": [
   [
    "critical",
    95,
    "CVE con explotación activa conocida (CISA KEV)",
    "La versión detectada está afectada por una vulnerabilidad que CISA documenta como explotada en ataques reales.",
    "Actualiza o aplica la mitigación del fabricante con la máxima prioridad."
   ],
   [
    "suspicious",
    70,
    "CVE de gravedad alta probable",
    "La versión exacta cae dentro del rango afectado por CVE con CVSS ≥ 7. Es probable pero no está verificado.",
    "Verifica la versión y actualiza."
   ],
   [
    "suspicious",
    65,
    "SSH con algoritmos débiles",
    "El servidor ofrece cifrados/MAC/intercambios de claves obsoletos (arcfour, 3DES, CBC, MD5, DH grupo 1, ssh-dss).",
    "Restringe Ciphers, MACs y KexAlgorithms a los modernos."
   ],
   [
    "suspicious",
    60,
    "OpenSSH muy antiguo (<7.0)",
    "OpenSSH anterior a 7.0 (2015) no recibe correcciones upstream y habilita algoritmos hoy considerados débiles.",
    "Actualiza OpenSSH a una versión actual."
   ]
  ],
  "total": 4,
  "first": "Actualiza o aplica la mitigación del fabricante con la máxima prioridad."
 },
 {
  "ip": "172.28.0.14",
  "role": "Servidor web",
  "roleIcon": "globe-hemisphere-west",
  "risk": 88,
  "grade": "E",
  "angle": 280,
  "dist": 0.88,
  "summary": "0 críticos y 3 sospechosos en 3 puertos abiertos. Lo más urgente: Servicio en un puerto atípico.",
  "ports": [
   "22 ssh",
   "8080 ssh · Dropbear sshd 2025.88",
   "47123 unknown"
  ],
  "findings": [
   [
    "suspicious",
    65,
    "Servicio en un puerto atípico",
    "Nmap identificó el servicio sondeándolo (no por el número de puerto) y no corresponde al que se espera en ese puerto. Puede ser un intento de pasar desapercibido o una mala configuración.",
    "Confirma con el responsable del equipo que es intencionado."
   ],
   [
    "suspicious",
    60,
    "Servicio no confirmado por Nmap",
    "El puerto está abierto pero el servicio no respondió a los sondeos como el esperado: Nmap solo lo supone por el número de puerto. Un servicio que no habla su protocolo puede ser algo distinto camuflado.",
    "Conéctate manualmente (nc/curl) y comprueba qué responde realmente."
   ],
   [
    "suspicious",
    55,
    "Servicio desconocido en puerto alto",
    "Hay un puerto abierto en el rango alto cuyo servicio Nmap no reconoce. Los servicios legítimos suelen ser identificables; los desconocidos merecen revisión.",
    "Averigua qué proceso lo abre (ss -ltnp) y si debe existir."
   ]
  ],
  "total": 3,
  "first": "Confirma con el responsable del equipo que es intencionado."
 },
 {
  "ip": "172.28.0.15",
  "role": "Equipo Linux/Unix",
  "roleIcon": "terminal-window",
  "risk": 26,
  "grade": "B",
  "angle": 325,
  "dist": 0.42,
  "summary": "Sin hallazgos relevantes: 1 puerto abierto con servicios esperados.",
  "ports": [
   "22 ssh · OpenSSH 8.4p1 Debian 5+deb11u7"
  ],
  "findings": [
   [
    "info",
    30,
    "CVE posibles (paquete de distribución)",
    "Los paquetes de Debian/Ubuntu/RHEL retroportan parches sin cambiar el número de versión, así que el banner no demuestra que sea vulnerable.",
    "Comprueba el changelog del paquete (apt changelog / rpm -q --changelog)."
   ]
  ],
  "total": 1,
  "first": "Comprueba el changelog del paquete (apt changelog / rpm -q --changelog)."
 },
 {
  "ip": "172.28.0.16",
  "role": "Servidor web",
  "roleIcon": "globe-hemisphere-west",
  "risk": 0,
  "grade": "A",
  "angle": 120,
  "dist": 0.9,
  "summary": "Sin hallazgos relevantes: 2 puertos abiertos con servicios esperados.",
  "ports": [
   "22 ssh · Dropbear sshd 2025.88",
   "80 http · nginx"
  ],
  "findings": [
   [
    "normal",
    0,
    "Servicio esperado en su puerto habitual",
    "El servicio identificado es el que se espera en este puerto y ninguna regla lo considera arriesgado.",
    "Mantenlo actualizado."
   ]
  ],
  "total": 1,
  "first": "Mantenlo actualizado."
 }
];
