// HOJA DE RUTA y BITÁCORA. Edita este fichero para reflejar el avance; la web se actualiza sola.
// Estados: 'hecho' | 'curso' | 'planificado' | 'idea'
// Las filas 'planificado' e 'idea' son propuestas del autor, no compromisos con fecha.

export const STATUS = {
  hecho: { label: 'Hecho', color: 'var(--normal)' },
  curso: { label: 'En curso', color: 'var(--accent-hi)' },
  planificado: { label: 'Planificado', color: 'var(--info)' },
  idea: { label: 'Idea', color: 'var(--suspicious)' },
};

export const ROADMAP = [
  // ---- verificación y fiabilidad
  { id: 'e2e-rediseno', area: 'Calidad', status: 'planificado', title: 'Repetir el e2e completo tras el rediseño', detail: 'El último e2e (100 %, 19/19, 0 falsos positivos) se ejecutó antes del rediseño visual. La lógica de análisis no cambió, salvo el módulo de roles, pero conviene repetirlo (12 min, requiere el laboratorio).', x: 12, y: 22 },
  { id: 'e2e-udp', area: 'Calidad', status: 'planificado', title: 'Cobertura e2e de UDP, IPv6 y pkexec', detail: 'Hoy se verificó UDP solo con sondas Python y no hay prueba automática de IPv6 ni de la elevación con pkexec (es interactiva).', x: 30, y: 12 },
  { id: 'gpu', area: 'Rendimiento', status: 'planificado', title: 'Medir los 60 fps con GPU real', detail: 'Las mediciones se hicieron en una VM con render por software (~30 fps, 125 MB). Falta validar en hardware con GPU y, si hace falta, ajustar los efectos.', x: 48, y: 26 },
  { id: 'usuarios', area: 'Diseño', status: 'idea', title: 'Probar la legibilidad con usuarios reales', detail: 'Las decisiones de diseño se apoyan en prácticas de la industria y revisión de capturas. Una prueba con auditores confirmaría qué funciona.', x: 66, y: 14 },

  // ---- distribución
  { id: 'glibc', area: 'Distribución', status: 'planificado', title: 'AppImage construido sobre una glibc antigua', detail: 'Ampliaría la compatibilidad: el actual solo corre con una glibc igual o superior a la de la máquina de construcción.', x: 84, y: 28 },
  { id: 'deb-stable', area: 'Distribución', status: 'planificado', title: 'Probar el .deb en Ubuntu LTS y Debian estable', detail: 'Solo está verificado en Debian testing.', x: 20, y: 52 },
  { id: 'pkgbuild', area: 'Distribución', status: 'idea', title: 'PKGBUILD para Arch', detail: 'Instalación limpia en Arch con el gestor de paquetes.', x: 40, y: 62 },
  { id: 'flatpak', area: 'Distribución', status: 'idea', title: 'Flatpak verificado', detail: 'Hay un manifiesto experimental sin verificar.', x: 58, y: 48 },

  // ---- producto
  { id: 'tabla-grupos', area: 'Producto', status: 'idea', title: 'Tabla agrupada por host y control de densidad', detail: 'Un modo compacto/cómodo y agrupación por host para quien prefiere la tabla al detalle.', x: 76, y: 60 },
  { id: 'modo-simple', area: 'Producto', status: 'idea', title: 'Modo «simple / técnico» global en la barra superior', detail: 'Hoy es un ajuste; pasaría a un interruptor visible para alternar al vuelo.', x: 90, y: 50 },
  { id: 'reglas', area: 'Análisis', status: 'curso', title: 'Más reglas y mapeo ATT&CK', detail: 'Hay 52 reglas con tests obligatorios (cada regla necesita un caso positivo y uno negativo, y textos en español e inglés). Se amplía a medida que aparecen casos reales.', x: 14, y: 80 },
  { id: 'ejecutivo', area: 'Informes', status: 'idea', title: 'Informe ejecutivo comparativo entre auditorías', detail: 'Una vista de evolución entre dos escaneos pensada para dirección, además del baseline técnico que ya existe.', x: 36, y: 86 },
  { id: 'web', area: 'Proyecto', status: 'hecho', title: 'Esta web de documentación y seguimiento', detail: 'Desplegada con GitHub Actions. Se actualiza editando src/data/roadmap.js.', x: 62, y: 82 },
  { id: 'portatil', area: 'Distribución', status: 'hecho', title: 'Modo portátil con Nmap incluido', detail: 'AppImage con Nmap, scripts y librerías; portable.flag guarda los datos junto al ejecutable.', x: 82, y: 84 },
];

// Los enlaces de la constelación (ids)
export const LINKS = [
  ['e2e-rediseno', 'e2e-udp'], ['e2e-udp', 'gpu'], ['gpu', 'usuarios'], ['usuarios', 'glibc'],
  ['e2e-rediseno', 'deb-stable'], ['deb-stable', 'pkgbuild'], ['pkgbuild', 'flatpak'], ['flatpak', 'tabla-grupos'],
  ['tabla-grupos', 'modo-simple'], ['reglas', 'ejecutivo'], ['ejecutivo', 'web'], ['web', 'portatil'],
  ['deb-stable', 'reglas'], ['gpu', 'flatpak'],
];

export const LOG = [
  { fase: 'Fase 0', fecha: '2026-12-22', titulo: 'Verificación de actualidad', texto: 'Comprobación del entorno (Rust, Nmap 7.991, Docker), versiones de crates y documentación de NVD, KEV y EPSS.' },
  { fase: 'Fase 1', fecha: '2026-12-22', titulo: 'Fundamentos', texto: 'Workspace, licencias, decisiones de arquitectura (ADR) y laboratorio Docker con imágenes propias fijadas por digest.' },
  { fase: 'Fase 2', fecha: '2026-12-22', titulo: 'Escáner y parser', texto: 'Ejecución de Nmap sin shell, scope guard, cola, cancelación y parser XML.' },
  { fase: 'Fase 3', fecha: '2026-12-22', titulo: 'Análisis y CVE', texto: 'Reglas, baseline, emparejamiento con NVD/KEV/EPSS y e2e contra el laboratorio: 19/19 y cero falsos positivos.' },
  { fase: 'Fase 4', fecha: '2026-12-22', titulo: 'Interfaz nativa', texto: 'egui/eframe con backend glow, mapa animado, paleta de comandos y atajos.' },
  { fase: 'Fase 5', fecha: '2026-12-22', titulo: 'Informes y empaquetado', texto: 'HTML, JSON, Markdown, CSV y SARIF; .deb y AppImage; CI; auditoría de dependencias.' },
  { fase: 'Fase 6', fecha: '2026-12-23', titulo: 'Rediseño «Brasa» y funciones de auditoría', texto: 'Paleta cálida, tipografía serif, nota A–E, encargo con alcance aplicado, ATT&CK, triaje y ficha de reconocimiento.' },
  { fase: 'Fase 7', fecha: '2026-12-23', titulo: 'Iconos, legibilidad y modo portátil', texto: 'Iconos Phosphor, rol de host, órbes en el mapa, detalle con pestañas y tarjetas plegables, AppImage con Nmap incluido. 134 tests.' },
  { fase: 'Web', fecha: '2026-12-23', titulo: 'Documentación y seguimiento', texto: 'Esta web, desplegada con GitHub Actions en GitHub Pages.' },
];
