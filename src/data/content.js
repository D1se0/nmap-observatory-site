// Todo el contenido de la web vive aquí: se actualiza sin tocar los componentes.
// Los datos proceden del código y de la documentación reales del proyecto (README, docs/, `--help`).

export const SECTIONS = [
  { id: 'inicio', label: 'Inicio', icon: 'planet' },
  { id: 'que-es', label: 'Qué es', icon: 'compass' },
  { id: 'radar', label: 'Radar de prueba', icon: 'crosshair' },
  { id: 'escanear', label: 'Escanear', icon: 'magnifying-glass' },
  { id: 'entender', label: 'Entender', icon: 'binoculars' },
  { id: 'auditar', label: 'Auditar', icon: 'handshake' },
  { id: 'interfaz', label: 'Interfaz', icon: 'map-trifold' },
  { id: 'cli', label: 'CLI y opciones', icon: 'terminal-window' },
  { id: 'informes', label: 'Informes', icon: 'file-text' },
  { id: 'instalar', label: 'Instalar y portátil', icon: 'download-simple' },
  { id: 'seguridad', label: 'Seguridad y límites', icon: 'shield-check' },
  { id: 'laboratorio', label: 'Laboratorio', icon: 'flask' },
  { id: 'arquitectura', label: 'Arquitectura', icon: 'stack' },
  { id: 'hoja-de-ruta', label: 'Hoja de ruta', icon: 'path' },
  { id: 'bitacora', label: 'Bitácora', icon: 'calendar-check' },
];

export const STATS = [
  { value: 134, label: 'tests pasando', note: 'cargo test --workspace' },
  { value: 52, label: 'reglas de análisis', note: 'TOML, es + en, con ATT&CK' },
  { value: 9, label: 'perfiles de escaneo', note: 'del rápido a la auditoría' },
  { value: 6, label: 'formatos de informe', note: 'HTML, JSON, MD, CSV, SARIF…' },
];

export const PILLARS = [
  {
    icon: 'magnifying-glass', title: 'Escanea sin recordar flags',
    text: 'Perfiles predefinidos con vista previa del comando exacto, validación estricta de objetivos y un guardián de alcance que pide confirmación antes de tocar rangos públicos. Progreso real (porcentaje y ETA), cancelación limpia y cola de escaneos.',
  },
  {
    icon: 'binoculars', title: 'Entiende qué es sospechoso — y por qué',
    text: 'Cada hallazgo se clasifica como normal, informativo, sospechoso o crítico con una explicación en lenguaje llano, evidencia y recomendación. «Marcar como esperado» atenúa la alerta sin ocultarla.',
  },
  {
    icon: 'bug', title: 'CVE con nivel de confianza',
    text: 'Empareja con NVD (CPE y rangos de versión), CISA KEV y EPSS. Distingue confirmada, probable y posible, y ordena por qué arreglar primero. Caché SQLite y modo offline.',
  },
  {
    icon: 'handshake', title: 'Hecha para auditar',
    text: 'Encargo con alcance aplicado por código, mapa de calor de superficie, cadena de ataque MITRE ATT&CK, triaje por hallazgo, ficha de reconocimiento y comandos de verificación de solo lectura.',
  },
  {
    icon: 'map-trifold', title: 'Fácil de leer',
    text: 'Mapa de órbes con el rol de cada host, notas A–E, pestañas, tarjetas plegables en tres niveles y CVE en filas compactas. Menos caos, más «empieza por esto».',
  },
  {
    icon: 'usb', title: 'Portátil de verdad',
    text: 'El AppImage lleva Nmap incluido (binario, scripts y librerías). Con un fichero portable.flag al lado, todos los datos viajan junto al ejecutable.',
  },
];

export const SEV = {
  normal: { label: 'Normal', icon: 'check-circle', text: 'Lo esperado en su puerto y versión. No requiere acción.' },
  info: { label: 'Informativo', icon: 'info', text: 'Dato útil o riesgo bajo: conviene saberlo, no urge.' },
  suspicious: { label: 'Sospechoso', icon: 'warning', text: 'Algo no encaja o está expuesto sin necesidad. Revisa pronto.' },
  critical: { label: 'Crítico', icon: 'flame', text: 'Explotación activa conocida, sin autenticación o cifrado. Primero esto.' },
};

export const PROFILES = [
  ['rapido', 'Rápido', 'Top 100 puertos TCP, sin detección de versión.', 'search'],
  ['estandar', 'Estándar', 'Top 1000 puertos con detección de servicios y versiones. Es el perfil por defecto.', 'default'],
  ['profundo', 'Profundo', 'Todos los puertos TCP, versiones, sistema operativo y scripts por defecto.', 'deep'],
  ['sigiloso', 'Sigiloso', 'Temporización baja y fragmentación opcional. No garantiza evadir la detección.', 'quiet'],
  ['udp', 'UDP selectivo', 'Top 50 puertos UDP. Requiere privilegios.', 'priv'],
  ['vuln', 'Vuln check', 'Scripts NSE de vulnerabilidades. Pide confirmación explícita.', 'confirm'],
  ['descubrimiento', 'Descubrimiento de red', 'Solo busca hosts activos (-sn).', 'discover'],
  ['lab', 'Laboratorio', 'Connect, todos los puertos, versiones y scripts seguros de inspección. Pensado para el laboratorio.', 'lab'],
  ['auditoria', 'Auditoría completa', 'Todos los puertos, versiones, SO y scripts de inspección (TLS, SSH, SMB, SNMP, web, bases de datos). Solo lectura.', 'audit'],
];

export const SCOPE_RULES = [
  ['Validación estricta', 'Los objetivos se validan antes de construir ningún comando.'],
  ['Scope guard', 'Rangos públicos, nombres de host o rangos grandes exigen confirmar la autorización (--confirm-scope en la CLI).'],
  ['Sin shell', 'Nmap se lanza siempre con una lista de argumentos mediante procesos, nunca concatenando texto ni usando un intérprete de comandos.'],
  ['Categorías peligrosas fuera', 'Los scripts NSE de categorías intrusive, brute, dos y exploit no están en los perfiles por defecto.'],
  ['Sin privilegios, sin drama', 'La interfaz nunca corre como root. Sin permisos se degrada a -sT y te lo dice.'],
  ['Cancelación limpia', 'El proceso de Nmap vive en su propio grupo de procesos y se mata entero: no quedan huérfanos.'],
];

export const CONFIDENCE = [
  { key: 'confirmed', icon: 'check-circle', title: 'Confirmada', text: 'La verifica un script NSE contra el servicio real: no es una deducción por versión.' },
  { key: 'probable', icon: 'warning', title: 'Probable', text: 'La versión exacta cae dentro del rango afectado según NVD (CPE con límites de versión).' },
  { key: 'possible', icon: 'question', title: 'Posible', text: 'Paquetes de distribución (Debian, Alpine…) que suelen aplicar backports: el CVE podría estar ya corregido.' },
];

export const PRIORITY = [
  ['KEV', 'CISA documenta explotación activa: siempre primero.'],
  ['EPSS', 'Probabilidad de explotación en los próximos 30 días (FIRST.org).'],
  ['CVSS', 'Gravedad técnica.'],
  ['Confianza', 'Cuánto se fía la herramienta de que el CVE aplique de verdad.'],
];

export const RULE_CATEGORIES = [
  ['Servicios heredados', 'Telnet, FTP anónimo, SMBv1, VNC sin cifrar…', 'clock-counter-clockwise'],
  ['Datos expuestos', 'Bases de datos, Redis o Memcached accesibles por red o sin autenticación.', 'database'],
  ['TLS', 'Certificados caducados, protocolos y cifrados débiles.', 'lock-open'],
  ['SSH', 'Algoritmos obsoletos y versiones muy antiguas.', 'terminal-window'],
  ['Servicio camuflado', 'Un servicio en un puerto atípico o no confirmado por Nmap.', 'question'],
  ['Versiones obsoletas', 'Software sin soporte según su versión.', 'hourglass-medium'],
  ['CVE', 'Coincidencias con NVD, KEV y EPSS, con su confianza.', 'bug'],
  ['Cambios', 'Diferencias frente a un baseline: hosts nuevos, servicios que cambian.', 'git-diff'],
];

export const AUDIT = [
  { icon: 'handshake', title: 'Encargo con alcance aplicado por código',
    text: 'Cliente, referencia, auditor, quién autoriza, ventana de tiempo, objetivos en alcance y exclusiones. No es decorativo: un objetivo fuera de alcance se rechaza y las exclusiones se pasan a Nmap con --exclude.' },
  { icon: 'chart-bar', title: 'Superficie de ataque',
    text: 'Mapa de calor host × categoría, nota A–E de la red y de cada host, una cadena por tácticas MITRE ATT&CK y el bloque «Primero esto».' },
  { icon: 'list-checks', title: 'Triaje por hallazgo',
    text: 'Estados verificado, reintestar, remediado o falso positivo, con notas del auditor. Se guarda localmente (permisos 0600) y viaja a los informes.' },
  { icon: 'fingerprint', title: 'Ficha de reconocimiento',
    text: 'Un dossier por host con lo que se observó: información de certificados TLS, huellas de las claves SSH, datos web y los banners crudos de cada puerto, junto al rol deducido y las técnicas ATT&CK que facilita.' },
  { icon: 'terminal', title: 'Comandos de verificación de solo lectura',
    text: 'Para cada hallazgo, un comando de Nmap con scripts NSE de una lista cerrada, listo para copiar y adjuntar como evidencia. No hay exploits ni payloads.' },
  { icon: 'eye', title: 'Rol del host explicado',
    text: 'Deduce si un host es servidor web, base de datos, caché, archivos, escritorio remoto, correo, directorio, contenedores, dispositivo de red, equipo heredado o Linux/Unix, y dice por qué.' },
];

export const GRADES = [
  ['A', '< 20', 'Sin hallazgos relevantes'], ['B', '20–39', 'Riesgo bajo'], ['C', '40–59', 'Riesgo moderado'],
  ['D', '60–79', 'Riesgo alto'], ['E', '≥ 80', 'Riesgo muy alto'],
];

export const VIEWS = [
  { id: 'mapa', icon: 'map-trifold', title: 'Mapa', img: 'mapa-orbes.png',
    text: 'Cada host es una órbe: el icono interior es su rol, el anillo y la insignia indican la peor severidad y la letra es su nota. Los puertos son satélites. Durante el escaneo, un radar barre el cielo y los hosts van apareciendo.' },
  { id: 'detalle', icon: 'magnifying-glass', title: 'Detalle', img: 'detalle-host.png',
    text: 'Cabecera con rol, nota y cifras, recuadro «Empieza por esto» y pestañas Resumen · Puertos · Hallazgos · CVE · Ficha. Los hallazgos son tarjetas plegables: título y una frase; luego el porqué y la recomendación; y por último el detalle técnico.' },
  { id: 'cve', icon: 'bug', title: 'CVE', img: 'detalle-cve.png',
    text: 'Filas compactas ordenadas por prioridad: llama si está en KEV, píldora CVSS por color, barra EPSS, confianza y versión corregida. Se despliegan al pulsar.' },
  { id: 'superficie', icon: 'binoculars', title: 'Superficie', img: 'superficie-de-ataque.png',
    text: 'Mapa de calor por categoría, cadena de ataque ATT&CK y «Primero esto». Pensada para el informe ejecutivo y para decidir por dónde empezar.' },
  { id: 'tabla', icon: 'table', title: 'Tabla', img: 'tabla.png',
    text: 'Todos los puertos con icono de servicio, filtros por severidad y orden. Para cuando quieres ver mucho de golpe.' },
  { id: 'encargo', icon: 'handshake', title: 'Encargo', img: 'encargo.png',
    text: 'Define cliente, autorización, ventana y alcance. Lo que quede fuera nunca se escanea.' },
  { id: 'informe', icon: 'file-text', title: 'Informe HTML', img: 'informe-html.png',
    text: 'Un solo fichero autocontenido, sin JavaScript ni recursos externos, con resumen ejecutivo, encargo, ATT&CK y hallazgos.' },
  { id: 'claro', icon: 'sun', title: 'Tema claro', img: 'tema-claro-ingles.png',
    text: 'Variante «pergamino» y español/inglés. Respeta «Reducir movimiento»; las severidades se distinguen por icono y no solo por color.' },
];

export const SHORTCUTS = [
  ['Ctrl + K', 'Paleta de comandos: todo lo demás desde el teclado'],
  ['Ctrl + N', 'Nuevo escaneo'],
  ['Enter', 'Abrir el detalle del host seleccionado'],
];

export const GUI_FLAGS = [
  ['--scan FICHERO', 'Abre la app con un escaneo guardado (JSON).'],
  ['--view VISTA', 'Vista inicial (por ejemplo detail, table, surface).'],
  ['--select HOST[:PUERTO]', 'Selecciona un host (y puerto) al abrir.'],
  ['--tab TAB', 'Pestaña del detalle: ports, findings, cves, dossier.'],
  ['--lang es|en', 'Idioma de la interfaz.'],
  ['--light', 'Tema claro.'],
  ['--palette', 'Abre la paleta de comandos.'],
  ['--scan-panel', 'Abre el panel de nuevo escaneo.'],
  ['--baseline-oldest', 'Usa el escaneo más antiguo como baseline.'],
  ['--autostart', 'Inicia el escaneo al abrir.'],
  ['--exit-after S', 'Cierra la app tras S segundos (útil para capturas y pruebas).'],
];

export const CLI = {
  commands: [
    ['profiles', 'Lista los perfiles de escaneo.'],
    ['scan', 'Lanza un escaneo y guarda el resultado (JSON).'],
    ['parse', 'Convierte XML de Nmap en JSON.'],
    ['vulns', 'Base de datos de vulnerabilidades: sync (descarga KEV) y status.'],
    ['analyze', 'Analiza un escaneo: hallazgos, CVE, riesgo.'],
    ['report', 'Genera un informe a partir de un escaneo.'],
    ['lab', 'Laboratorio Docker: up | status | down | reset | purge.'],
  ],
  scan: [
    ['-t, --target <OBJETIVO>', 'Objetivo (obligatorio): IP, rango o CIDR.'],
    ['-p, --profile <PERFIL>', 'Perfil de escaneo. Por defecto: estandar.'],
    ['-o, --out <FICHERO>', 'Dónde guardar el resultado JSON (obligatorio).'],
    ['--lab', 'Limita los objetivos a la subred del laboratorio (172.28.0.0/24).'],
    ['--confirm-scope', 'Confirmas que tienes autorización para rangos públicos, hostnames o rangos grandes.'],
    ['--confirm-vuln', 'Confirmación para el perfil vuln.'],
    ['--confirm-risky', 'Confirma el uso de scripts de riesgo.'],
    ['--pkexec', 'Elevación puntual con pkexec, solo para Nmap.'],
    ['--dry-run', 'Solo muestra el comando exacto, sin ejecutar nada.'],
  ],
  analyze: [
    ['<ESCANEO>', 'Fichero JSON del escaneo.'],
    ['--baseline <FICHERO>', 'Escaneo anterior con el que comparar.'],
    ['--offline', 'No consulta la red: usa solo la caché.'],
    ['--json <FICHERO>', 'Guarda el análisis completo en JSON.'],
    ['--lang es|en', 'Idioma de los textos. Por defecto: es.'],
    ['--accepted <FICHERO>', 'JSON con hallazgos aceptados como esperados.'],
  ],
  report: [
    ['<ESCANEO>', 'Fichero JSON del escaneo.'],
    ['-f, --format <FORMATO>', 'html (por defecto), json, md, csv, csv-cves o sarif.'],
    ['-o, --out <FICHERO>', 'Salida (obligatorio).'],
    ['--baseline <FICHERO>', 'Incluye los cambios frente a otro escaneo.'],
    ['--offline', 'No consulta la red.'],
    ['--lang es|en', 'Idioma del informe. Por defecto: es.'],
  ],
};

export const TERMINAL_TABS = [
  { id: 'flujo', title: 'Flujo básico', lines: [
    ['$', 'nmap-observatory profiles'],
    ['$', 'nmap-observatory scan -t 192.168.1.0/24 -p estandar -o scan.json'],
    ['$', 'nmap-observatory vulns sync'],
    ['$', 'nmap-observatory analyze scan.json --baseline anterior.json'],
    ['$', 'nmap-observatory report scan.json -f html -o informe.html'],
  ] },
  { id: 'seco', title: 'Ver antes de lanzar', lines: [
    ['#', 'El comando exacto, sin ejecutar nada:'],
    ['$', 'nmap-observatory scan -t 192.168.1.10 -p profundo -o x.json --dry-run'],
  ] },
  { id: 'lab', title: 'Laboratorio', lines: [
    ['$', 'lab/lab.sh up'],
    ['$', 'nmap-observatory scan --lab -t 172.28.0.0/24 -p lab -o lab.json'],
    ['$', 'nmap-observatory report lab.json -f sarif -o lab.sarif'],
    ['$', 'lab/lab.sh down'],
  ] },
  { id: 'ci', title: 'Integración continua', lines: [
    ['#', 'SARIF 2.1.0 para subir a tu plataforma de seguridad:'],
    ['$', 'nmap-observatory report scan.json -f sarif -o resultados.sarif'],
    ['#', 'CSV por hallazgo o por CVE:'],
    ['$', 'nmap-observatory report scan.json -f csv-cves -o cves.csv'],
  ] },
];

export const REPORTS = [
  ['HTML', 'html', 'Un solo archivo, CSS inline, sin JavaScript ni recursos externos. Resumen ejecutivo con medidor de riesgo, encargo, ATT&CK, hosts con rol y nota, hallazgos con porqué/evidencia/recomendación, CVE con confianza y cambios frente al baseline. Modo claro/oscuro y de impresión.'],
  ['JSON', 'json', 'Esquema versionado (schema_version: 1). Los campos nuevos se añaden sin romper; un cambio incompatible incrementa la versión.'],
  ['Markdown', 'md', 'Lo mismo en texto, con tablas escapadas.'],
  ['CSV', 'csv, csv-cves', 'Un registro por hallazgo o por CVE. Las celdas que empiezan por = + - @ se neutralizan (inyección de fórmulas).'],
  ['SARIF', 'sarif', 'SARIF 2.1.0: hallazgos y CVE como resultados; los «esperados» van como suppressions con su nota; los normales no se incluyen.'],
];

export const INSTALL = [
  { id: 'appimage', icon: 'usb', title: 'AppImage portátil', tag: 'Sin instalar nada',
    code: ['chmod +x NMAP_OBSERVATORY-x86_64.AppImage', 'touch portable.flag          # opcional: modo portátil', './NMAP_OBSERVATORY-x86_64.AppImage', '# si falla por FUSE:', './NMAP_OBSERVATORY-x86_64.AppImage --appimage-extract-and-run'],
    text: 'Incluye la interfaz, la CLI y un Nmap completo (binario, scripts NSE y librerías). Si el sistema ya tiene nmap, usa ese (por si le diste setcap); si no, el incluido. Fuerza el incluido con OBS_USE_BUNDLED_NMAP=1.' },
  { id: 'deb', icon: 'package', title: 'Paquete .deb', tag: 'Debian y derivadas',
    code: ['packaging/build-deb.sh', 'sudo apt install ./nmap-observatory_0.1.0_amd64.deb'],
    text: 'Calcula la glibc mínima y declara las dependencias de la interfaz. Verificado en Debian testing.' },
  { id: 'source', icon: 'code', title: 'Desde el código', tag: 'Rust ≥ 1.91',
    code: ['git clone <repo> && cd nmapApp', 'cargo build --release -p app-ui -p cli', '# binarios: nmap-observatory-ui y nmap-observatory', '# equipos con poca RAM:', 'nice -n 19 cargo build --release -j2'],
    text: 'Linux (X11 o Wayland), Nmap instalado y Rust estable. Docker solo para el laboratorio.' },
];

export const PORTABLE = [
  ['portable.flag', 'Un fichero vacío junto al AppImage (o junto a nmap-observatory-ui) activa el modo portátil.'],
  ['nmap-observatory-data/', 'Ajustes, escaneos, base de CVE, triaje, encargo e informes se guardan aquí, al lado. No se toca ~/.config ni ~/.local.'],
  ['NMAP_OBSERVATORY_HOME', 'Variable de entorno equivalente: elige la carpeta de datos.'],
];

export const LIMITS = [
  ['Banner ≠ parche', 'Si el banner no delata un paquete de distribución, o no cambia con el parche (OpenSSH 10.x anuncia 10.6 aunque sea la 10.6p2 corregida), un CVE por rango saldrá «probable» aunque esté parcheado. La herramienta lo dice así; verifica el changelog.'],
  ['Rendimiento sin GPU', 'En una VM sin GPU el mapa va a unos 30 fps con efectos medios. Los 60 fps no se han podido verificar con GPU real. La calidad se degrada sola y existe «Reducir movimiento».'],
  ['Privilegios', 'Sin root, SYN, UDP y detección de SO no están disponibles: se degrada a -sT y se avisa. El Nmap incluido en el AppImage no puede llevar setcap.'],
  ['glibc del AppImage', 'Solo corre en sistemas con una glibc igual o más reciente que la de la máquina donde se construyó.'],
  ['Cobertura de pruebas', 'UDP, IPv6 y la elevación con pkexec no están cubiertos por el e2e del laboratorio. El manifiesto de Flatpak es experimental y está sin verificar.'],
  ['Datos externos', 'El análisis de CVE necesita internet la primera vez (NVD, KEV, EPSS). Sin clave NVD son 5 peticiones cada 30 s; con clave, 50.'],
];

export const ETHICS = [
  ['Solo redes propias o autorizadas', 'Es una herramienta de auditoría defensiva. Escanear sin permiso puede ser delito.'],
  ['Sin exploits ni payloads', 'No los incluye ni los genera. Los comandos de verificación son de solo lectura.'],
  ['Sin telemetría', 'La única salida a internet es NVD, CISA KEV y EPSS, y está listada en Ajustes.'],
  ['Entrada no confiable', 'Banners y títulos que devuelve la red se tratan como hostiles: el HTML escapa todo, el CSV neutraliza fórmulas y el Markdown escapa tablas. Hay tests con un banner hostil.'],
  ['Secretos fuera de los logs', 'La clave de NVD (NVD_API_KEY o ~/.config/nmap-observatory/nvd_api_key con permisos 600) nunca se escribe en logs.'],
];

export const LAB_FACTS = [
  ['8', 'hosts deliberadamente vulnerables'],
  ['172.28.0.0/24', 'red Docker aislada, sin internet'],
  ['0', 'puertos publicados; sin --privileged'],
  ['100 %', 'detección y clasificación en el último e2e (19/19)'],
];

export const E2E = [
  ['Descubrimiento de puertos', 'exhaustividad 100 % (19/19), precisión 100 %'],
  ['Clasificación exacta', '100 % (19/19)'],
  ['Alertas sospechoso/crítico', 'exhaustividad 100 % (15/15), 0 falsos positivos'],
  ['CVE esperados con su confianza', '5/5; 0 violaciones'],
  ['Modo offline', 'reproduce las 288 coincidencias online'],
  ['Cancelación a mitad de escaneo', 'sin procesos Nmap huérfanos'],
  ['Limpieza', '0 contenedores, redes y volúmenes etiquetados al terminar'],
];

export const CRATES = [
  ['core-scanner', 'Ejecución de Nmap, scope guard, cola, encargo con alcance.'],
  ['nmap-parser', 'XML de Nmap → modelo Host / Port / Service / Script (sin entidades externas).'],
  ['vulndb', 'NVD, KEV y EPSS; emparejamiento CPE; caché SQLite; modo offline.'],
  ['analyzer', 'Reglas TOML, baseline, riesgo, ATT&CK, roles, triaje, superficie, ficha.'],
  ['report', 'HTML, JSON, Markdown, CSV y SARIF.'],
  ['app-ui', 'Interfaz nativa con egui/eframe (backend glow), sin webviews.'],
  ['cli', 'Binario sin interfaz para automatizar y para el laboratorio.'],
];

export const ARCH_NOTES = [
  ['La UI nunca se bloquea', 'Escaneo y análisis corren en tareas tokio; la interfaz solo recibe eventos por canales y repinta.'],
  ['Cancelación', 'Nmap en su propio grupo de procesos; se mata el grupo entero.'],
  ['Persistencia', 'SQLite síncrono dentro de spawn_blocking: escaneos, caché CVE, baselines y hallazgos aceptados.'],
  ['Calidad del código', 'Rust edición 2024; cargo fmt, clippy con -D warnings, test, audit y deny pasan.'],
];
