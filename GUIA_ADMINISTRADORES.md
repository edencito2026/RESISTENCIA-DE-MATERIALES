# Guía de administración

Instrucciones y novedades para las cuentas administradoras de MC361. Para escribir fórmulas, problemas, tablas y otros bloques, consulta la [guía de formato de contenidos](/guia-colaboradores). Esta guía no cambia los permisos de ninguna cuenta.

<a id="novedades"></a>

## Novedades de administración

### 4 de diciembre de 2026 · Aprobación por lote y publicación sin recarga

Desde Solicitudes puedes seleccionar todas las pendientes o elegir algunas y publicar el lote en una sola confirmación. La comparación individual también se abre en Solicitudes. Al publicar desde el editor, permaneces en el subtema. [Aprobar solicitudes](#guia-aprobacion-lote).

### 1 de diciembre de 2026 · Paneles al volver a Lectura

Al volver a Lectura reaparecen el árbol del curso y las observaciones que tenías abiertos. Si cerraste un panel desde Lectura, seguirá cerrado. [Preferencias de paneles](#guia-workspace-refinamiento).

### 1 de diciembre de 2026 · Acciones de capítulo

En [Contenido](/workspace-mc361/content/chapters), pulsa el lápiz junto al título para renombrar el capítulo. El menú de tres puntos queda al extremo derecho.

### 1 de diciembre de 2026 · Workspace más compacto

- **Refinamiento:** una franja global y una barra del documento sustituyen las barras de navegación repetidas. Pulsa la ruta del tema (número y título con flecha) para buscar o cambiar de capítulo y subtema. Los paneles usan un solo encabezado, se contraen con iconos y admiten arrastre o flechas de teclado para ajustar su ancho en escritorio. [Usar la interfaz compacta](#guia-workspace-refinamiento).
- **Observaciones:** pendientes en el encabezado, filtros discretos, avatar y nombre de perfil cuando está disponible. «+ Nota» crea una observación general; resolver, reabrir y eliminar están en los tres puntos. Pulsa «Responder» para abrir la escritura de una respuesta dentro del hilo. [Revisión académica](#guia-workspace-refinamiento).
- **Comentarios contextuales:** seleccionar texto muestra la acción junto al fragmento. Al pasar el cursor o enfocar una ecuación, figura, tabla o sección aparece su acción; también puedes usar Ctrl + Alt + M o el icono de comentarios en la esquina de Lectura. La referencia se resalta temporalmente y se informa si ya no coincide.
- **Comparación:** las vistas y las salidas se reúnen en una barra; sincronización, ajuste de líneas y actualización pasan a «Opciones de comparación» (tres puntos). Renombrar el subtema pasa a «Más acciones» del documento, sin repetir su título sobre el editor.
- **Estado:** entrega local, sin publicación de la aplicación ni cambios de reglas de Firebase en esta iteración. Se conservan los permisos y el flujo de aprobación existentes.

### 30 de noviembre de 2026 · Permisos de revisión y confirmación de borrado corregidos

- **Permisos ajustados:** solo los administradores crean observaciones generales o contextuales, las resuelven y las reabren. Los colaboradores consultan y responden dentro de sus capítulos asignados, y pueden eliminar sus respuestas propias. La restricción se aplica también en la API y Firestore. [Revisión académica](#guia-workspace-academico).
- **Corrección de uso:** la papelera abre una confirmación centrada y visible, incluso con un historial largo. Antes la confirmación aparecía debajo de todas las respuestas y podía quedar fuera de la vista. Si falla el borrado, el error aparece dentro de esa ventana, con opción de reintentar o cancelar.
- **Corrección visual:** «Eliminar observación» muestra el icono y el texto alineados en una fila. [Eliminar mensajes](#guia-workspace-academico).
- **Estado:** restricción publicada y verificada en Firebase. Compilación, pruebas de API y emulador, clics reales del navegador en historial largo y reintento tras fallo aprobados. La interfaz y la API están actualizadas localmente; no se desplegó la aplicación web.

### 30 de noviembre de 2026 · Revisión enfocada y eliminación de mensajes

- **Mejora de uso:** el administrador inicia en Lectura con árbol y notas en pantallas amplias. El árbol tiene un botón identificado como **Capítulos**; el selector superior muestra **Capítulos y temas**. Los colaboradores inician sin árbol, con edición dividida y notas opcionales. [Experiencias por rol](#guia-workspace-academico).
- **Corrección:** se quitó la lectura de propuesta aislada dentro de la comparación. Ahora se comparan páginas o cambios resaltados; **Editar contenido** lleva directamente a escribir y **Lectura y notas** regresa a revisar el subtema. El foco de campos se dibuja sobre su borde, sin un recuadro adicional dentro del buscador.
- **Función nueva:** el autor puede eliminar sus observaciones y respuestas; un administrador también puede moderar mensajes ajenos. Eliminar una observación borra toda su conversación, previa confirmación; eliminar una respuesta quita su texto y registra quién la eliminó. [Eliminar mensajes](#guia-workspace-academico).
- **Mejora de identificación:** los correos `uni.pe` y `uni.edu.pe` con el patrón institucional se muestran como **Nombre Apellido L.**. No se inventan apellidos completos ni tildes; el correo sigue siendo la identidad de la cuenta.
- **Estado:** reglas de eliminación publicadas en Firebase y verificadas contra el archivo local; compilación, pruebas de permisos en emulador y comprobación visual aislada de ambos roles aprobadas. La aplicación no se desplegó; queda pendiente el recorrido con cuentas reales.

### 30 de noviembre de 2026 · Habilitadas las observaciones en Firebase

- **Corrección de configuración:** se publicaron las reglas privadas de Firestore que faltaban para guardar y consultar observaciones. Se comprobó que la versión activa coincide con el archivo del proyecto y se conservó un respaldo de la anterior.
- Si una nota quedó sin guardar, pulsa **Guardar nota** otra vez; **Reintentar carga** únicamente vuelve a consultar la lista. No recargues la página antes de guardar o copiar el texto pendiente. [Usar observaciones](#guia-workspace-academico).
- **Estado:** reglas publicadas y verificadas; pendiente confirmar el guardado desde una sesión real. Esta operación no desplegó la aplicación web ni publicó contenido académico.

### 30 de noviembre de 2026 · Navegación común y revisión académica

- **Funciones nuevas:** navegación permanente entre los módulos privados; árbol del curso y panel de observaciones contraíbles, con preferencias por cuenta y navegador. [Usar el workspace](#guia-workspace-academico).
- **Funciones nuevas:** notas generales o vinculadas a texto, ecuaciones, figuras, tablas y secciones; respuestas, autor, fecha, historial, filtros y resolución/reapertura. Son privadas y no se publican con el subtema. [Comentar y revisar](#guia-workspace-academico).
- **Reorganización:** las operaciones de orden y archivo de capítulos, y las de orden y eliminación de subtemas, pasan a «Más acciones». Renombrar y abrir siguen accesibles. Se reutilizan la comparación publicada, el guardado, el respaldo local y la aprobación.
- **Publicación pendiente:** se debe desplegar también `firestore.rules`. Con las reglas anteriores aparece un error; las notas nunca se guardan en documentos públicos. Esta entrega no está desplegada.

### 30 de noviembre de 2026 · Recursos compactos y actualización de Tiempo real

- **Corrección visual:** las tarjetas de Recursos tienen alturas independientes. Se muestran las métricas principales y el resto se consulta en **Más métricas y detalles**. Analytics muestra inicialmente las cuotas diarias de Core y Realtime; se conserva el engranaje individual de cada proveedor. CPU activa se expresa en CPU-h y memoria provisionada en GB-h. [Interpretar Recursos](#guia-recursos-compactos).
- **Corrección:** Tiempo real muestra una cuenta regresiva que termina, señala la carga solo durante una petición y permite reintentar tras errores. La última lectura exitosa pertenece al propio informe en tiempo real. [Actualizar Tiempo real](#guia-recursos-compactos).
- **Diagnóstico nuevo, pendiente de publicación:** consulta administrativa de solo lectura para comprobar OIDC de producción, acceso directo a Monitoring y existencia, permiso de ejecución, versión y consulta del binario Vercel dentro de la función. Los errores conservan códigos seguros en los logs, sin tokens ni sesiones personales. La asignación IAM mínima ya se comprobó; aún falta verificar las consultas autenticadas dentro de producción. [Comprobación publicada](#guia-diagnostico-publicado).
- **Estado:** cambios desarrollados y comprobados localmente, con capturas de escritorio y móvil. No se ha realizado push ni despliegue de esta corrección.

### 30 de noviembre de 2026 · Preparación del consumo autónomo en producción

- **Ampliación:** la consulta reciente de Vercel se puede ejecutar dentro de la función publicada con el token API del servidor, sin la computadora del administrador ni archivos de sesión personales de CLI. El binario oficial se incluye al compilar; los recursos conservan sus intervalos y no representan cuota mensual. [Preparar producción](#guia-consumo-produccion).
- **Acceso mínimo pendiente:** Firestore prepara la lectura directa OIDC → Google STS para el subject de producción. Se necesita únicamente `monitoring.timeSeries.list` sobre el proyecto, mediante un rol personalizado. No se requieren Owner, Editor, Firebase Admin, claves JSON ni tokens personales de Google. La lectura real debe comprobarse después de asignar el permiso. [Permiso y comprobación](#guia-consumo-produccion).
- **Estado:** ejecución del lector Vercel sin sesión personal y empaquetado comprobados localmente; no se aplicó IAM ni se desplegaron estos cambios. Se mantienen las funciones y fuentes locales anteriores.

### 30 de noviembre de 2026 · Consumo gratuito automático y corrección de cuotas GA4

- **Función nueva, en desarrollo local:** Firebase consulta el consumo real de cuota de lecturas y escrituras y el almacenamiento con la sesión Firebase CLI existente, sin activar facturación. Se prioriza el contador de cuota: las operaciones de documentos pueden contar menos lecturas. Una serie ausente permanece desconocida. [Consultar consumo gratuito](#guia-consumo-gratuito).
- **Función nueva, en desarrollo local:** Vercel Hobby permite obtener solicitudes CDN, invocaciones, CPU y transferencia al origen en una ventana reciente mediante su CLI oficial. Se indica el intervalo y no se confunde con la cuota mensual del equipo. Fast Data Transfer y el consumo mensual completo siguen pendientes. [Interpretar cobertura](#guia-consumo-gratuito).
- **Corrección:** los tokens cobrados por una solicitud de Analytics ya no se presentan como consumo acumulado. Core y Realtime tienen saldos separados. Cuando no se puede verificar el nivel Estándar/360 de la propiedad, se muestra el saldo real y se omiten el porcentaje y acumulado desconocidos. [Cuotas de Analytics](#guia-cuotas-analytics).
- **Alcance:** se conserva el diseño del dashboard. Las sesiones locales no se trasladan a producción; esta etapa no publica la web ni cambia planes o facturación.

### 30 de noviembre de 2026 · Tiempo real en Tráfico, medición sin cookies y selectores personalizados

- **Vista en tiempo real integrada:** dentro de la pestaña **Tráfico** ahora hay dos sub-vistas: **Panorámico** (histórico) y **Tiempo real** (actividad de los últimos 30 minutos mediante `runRealtimeReport` de GA4, con usuarios activos, actividad por minuto, páginas, eventos y países). Solo consulta automáticamente cada 60 segundos mientras la vista está abierta y visible. [Consultar actividad](#guia-tiempo-real).
- **Aviso de medición discreto y único:** se eliminó el botón flotante permanente y se sustituyó la ventana emergente por una barra inferior compacta de una sola línea que aparece únicamente la primera vez. Al aceptar o rechazar, la preferencia se guarda en el navegador para toda la plataforma y no vuelve a mostrarse. Al aceptar se activa `analytics_storage: 'granted'` (manteniendo `ad_storage`, `ad_user_data` y `ad_personalization` en `'denied'`).
- **Registro de capítulos en navegación interna:** se corrigió el envío de `page_view` en `lib/analytics/consent.ts` para no reinicializar `gtag('config')` en cada transición SPA de Astro y enviar siempre `page_location`, `page_title` y `workspace_audience` actualizados.
- **Selectores y calendario personalizados:** se reemplazaron los controles nativos `<select>` y `<input type="date">` del dashboard por los componentes reutilizables `DateRangePicker` (con presets Hoy, Ayer, 7/30/90 días, Personalizado, navegación por meses/años y zona horaria de Lima) y `Select` accesible con teclado.
- **Guía de consistencia visual:** se documentaron los tokens, tipografía y reglas de componentes en `docs/design-system.md`.

### 30 de noviembre de 2026 · Rediseño de Analítica y recursos

- **Mejora visual y de tráfico:** se renovó la composición de **Analítica y recursos** en tres pestañas (**Tráfico**, **Recursos** y **Proyecciones**), incorporando selector de evolución **diaria, semanal y mensual** y una distinción más clara entre cero visitas registradas, ausencia de medición y errores de conexión. [Usar Analítica y recursos](#guia-analitica).
- **Diagnóstico bajo demanda:** la actividad en tiempo real se retiró de la vista principal de Tráfico y se conserva como herramienta de diagnóstico manual dentro del panel de **Configuración**, sin consultas automáticas permanentes. [Consultar actividad](#guia-tiempo-real).
- **Recursos y métricas reales:** Firebase muestra sus cuotas documentadas sin barras vacías cuando no hay medición automática; Vercel incorpora tiempo acumulado de build y estado del último despliegue de producción; las barras de progreso se muestran únicamente cuando existen datos suficientes. [Interpretar los datos](#guia-analitica).
- **Corrección técnica:** se resolvió el error de tipos en el adaptador de proveedores y se limpió la compilación de Astro sin advertencias en el módulo.

### 30 de noviembre de 2026 · Caché privada activada y comprobada

- **Corrección:** se publicó únicamente la regla que faltaba para los agregados de analítica, manteniendo las demás reglas de producción. Se comprobó el acceso desde una petición autenticada del navegador con rol administrador, la persistencia real y la reutilización de la caché. Los accesos anónimos siguen bloqueados. [Usar Analítica y recursos](#guia-analitica).
- **Verificación:** la API general y la de tiempo real respondieron correctamente con la misma sesión válida. No se necesita proporcionar otra credencial para esta reparación. La web no se desplegó en Vercel. [Consultar actividad](#guia-tiempo-real).
### 30 de noviembre de 2026 · Corrección de OIDC en el servidor local

- **Corrección:** Astro carga las variables privadas de forma distinta al comprobador de consola. Ahora el servidor local configura al iniciar la ubicación del token temporal para que la biblioteca oficial pueda leerlo. Si el archivo vence o falta, se renueva con Vercel CLI usando el acceso existente, sin claves JSON ni cambios de producción. [Consultar actividad](#guia-tiempo-real).
- **Diagnóstico de caché:** un rechazo de Firestore registra únicamente su código HTTP en el servidor. Para revisar o publicar las reglas se necesita una sesión Firebase CLI autorizada; la cuenta Google de analítica conserva sus permisos de lectura. [Revisar fuentes](#guia-analitica).
### 30 de noviembre de 2026 · Actividad en tiempo real

- **Función nueva:** Vista general incorpora usuarios activos, vistas y eventos registrados por GA4 en los últimos treinta minutos. Las páginas se identifican por título; la API no admite sus rutas ni la separación público/colaboradores de ámbito evento. [Usar actividad en tiempo real](#guia-tiempo-real).
- **Precisión:** las consultas fallidas permanecen desconocidas y las lecturas anteriores se identifican como conservadas. Los metadatos de Firebase muestran elegibilidad gratuita, facturación y región sin confundirlos con consumo. [Revisar las fuentes](#guia-analitica).

### 30 de noviembre de 2026 · Conexión Google sin claves permanentes

- **Función nueva:** lectura de GA4 y metadatos de Firebase mediante identidad temporal de Vercel. No se necesitan claves JSON. [Revisar la conexión y los avisos](#guia-analitica).
- **Diagnóstico comprobado:** GA4 responde sin vistas registradas; el sitio publicado aún no contiene el nuevo etiquetado. Firestore confirma elegibilidad gratuita y facturación deshabilitada; Monitoring rechaza sus consultas porque exige habilitarla. El sistema muestra esa limitación y conserva el consumo como desconocido. No se habilita facturación. [Interpretar las fuentes](#guia-analitica).
- **Corrección visual:** un límite confirmado sin lectura de consumo indica «Sin consumo medido»; una serie completamente en cero se explica sin una gráfica vacía. El motivo del bloqueo de Monitoring queda visible junto al estado. [Revisar servicios](#guia-analitica).

### 30 de noviembre de 2026 · Activación con acceso limitado en Vercel

- **Corrección:** el descubrimiento puede obtener el equipo desde el proyecto autorizado, aunque el token no permita listar equipos. Se conservan el despliegue y los datos disponibles cuando falta permiso para consultar el plan; consumos y costos sin acceso siguen identificados como desconocidos. No se modifica el alcance del token ni se contratan servicios. [Revisar las fuentes](#guia-analitica).
- **Diagnóstico de cargos:** «FOCUS no encontró cargos» significa que la API no tiene cargos para ese intervalo; no confirma que el consumo sea cero. Se distingue de un fallo de permisos. [Interpretar los datos](#guia-analitica).
- **Corrección móvil:** los dos campos de fecha reservan espacio suficiente para mostrar su valor completo y el botón de aplicar pasa a otra fila cuando hace falta. [Usar los filtros](#guia-analitica).

### 29 de noviembre de 2026 · Analítica y recursos

- **Activación y validación:** se puede comprobar la configuración sin mostrar credenciales y consultar las APIs en modo de lectura. Se reutilizan identificadores existentes; los nuevos permisos se guardan en el entorno privado. Se corrigieron fechas en móvil, unidades de almacenamiento y fechas de proveedor sin hora. La caché se renueva al cambiar credenciales. [Uso de la sección](#guia-analitica).

- **Función nueva:** sección privada para revisar tráfico, consumo, costos registrados, proyecciones y alertas. Los datos desconocidos permanecen pendientes y los registros manuales se distinguen de las API. [Cómo utilizarla](#guia-analitica).

### 22 de noviembre de 2026 · Revisión y documentación por rol

- **Novedades de contenido para todo el equipo:** subida de imágenes para obtener solo su enlace, imágenes sin borde y títulos de tablas que conservan las mayúsculas y minúsculas escritas. Sus instrucciones están en [Novedades para colaboradores](/guia-colaboradores#novedades).
- **Revisión antes de aprobar:** compara la publicación con la propuesta en una vista de ancho completo, con cambios resaltados y vista de la página. [Cómo revisar](#guia-revision-cambios).
- **Desplazamiento y líneas:** los dos paneles pueden desplazarse juntos o por separado; «Ajustar líneas» se aplica a ambos. Los controles se pueden utilizar con teclado.
- **Publicación independiente:** puedes publicar desde la comparación o directamente desde el editor. Abrir la revisión no guarda ni publica. Si alguien modifica el documento, actualiza la comparación antes de aprobar.
- **Guías separadas:** la guía de colaboradores reúne las instrucciones de redacción y envío a revisión. Las novedades de aprobación, gestión y exámenes están aquí, con acceso de administrador.

### 18 de noviembre de 2026 · Capítulos administrables

- Puedes crear, renombrar, ordenar, archivar y restaurar capítulos sin limitarte a los 13 iniciales. Las asignaciones y las direcciones existentes se conservan. [Gestionar capítulos](#guia-gestion-capitulos).
- Las operaciones de estructura se aplican sobre el catálogo actual para conservar cambios de otras personas; si fallan, se conserva el estado anterior.

### 15 de noviembre de 2026 · Editor de exámenes

- Las evaluaciones se redactan como páginas web, con importación de Markdown, componentes, vista previa, respaldo local y descarga de una copia. [Publicar evaluaciones](#guia-examenes).

<a id="guia-analitica"></a>

## Analítica y recursos

Entra en **Analítica y recursos** desde la navegación de administración. El selector de fechas filtra el tráfico; las cuotas siguen el periodo de cada proveedor. **Actualizar vista** consulta la caché: tráfico cada 15 minutos y recursos cada hora, al abrir la sección. Revisa la fecha de cada lectura y los avisos de datos conservados.

Una respuesta exitosa de GA4 con cero vistas significa que no hay vistas registradas en ese intervalo, no que se hayan contado todos los visitantes. La recopilación necesita el etiquetado publicado y consentimiento. Un rechazo de Monitoring con la cuenta de servicio no demuestra que todas las identidades estén bloqueadas: en desarrollo local se comprobó la lectura con la sesión existente de Firebase CLI. En producción se conserva desconocido lo que esa identidad no permite consultar. No habilites facturación para eliminar el aviso. Sin una base real comparable, las proyecciones permanecen pendientes.

<a id="guia-consumo-gratuito"></a>

### Consumo gratuito y cobertura de las lecturas

En el dashboard local, abre **Servicios externos** y actualiza los recursos. Firebase utiliza automáticamente la sesión Firebase CLI que ya existe en el equipo. No necesitas copiar credenciales al formulario. Los contadores diarios se agregan desde medianoche del Pacífico hasta la hora de corte; los minutos todavía en procesamiento quedan fuera. El almacenamiento conserva la hora de su muestra. Si no hay una serie de eliminaciones, se muestra pendiente, no cero.

Cuando está disponible, se usa el contador de **cuota diaria consumida** de Firestore. Si solo se obtiene el conteo operativo de documentos, se advierte que puede subestimar la cuota y no se calcula un saldo exacto ni una proyección de agotamiento. Las métricas de Authentication, otras bases y transferencia no se deducen de las lecturas de Firestore.

En Vercel, las cifras con **intervalo reciente** son telemetría del proyecto, incluyendo sus entornos. Mira las fechas de inicio y final que aparecen junto a la lectura: no equivalen al consumo mensual de todo el equipo ni permiten calcular cuánto resta del límite Hobby. La actualización horaria puede dejar huecos entre estas ventanas; no representa vigilancia continua. Si la CLI deja de permitir una métrica, se mantiene desconocida y no se intenta contratar otro plan. Para las cuotas mensuales que aún no tienen una lectura automática completa, consulta **Vercel Usage** y, si necesitas conservarlas en el dashboard, registra una observación con fecha y fuente.

Las fuentes locales anteriores siguen disponibles. La preparación de producción descrita a continuación utiliza identidad temporal directa para Google y el token API ya configurado para la CLI oficial de Vercel; no traslada sesiones personales. No se han configurado tareas periódicas: los recursos se consultan al abrir o actualizar el dashboard y respetan su caché.

<a id="guia-consumo-produccion"></a>

### Preparar y comprobar el consumo en producción

El propietario del proyecto Google debe crear el rol personalizado **MC361 analytics series reader**, con el único permiso `monitoring.timeSeries.list`, y asignarlo exclusivamente al subject OIDC de este proyecto Vercel en el entorno **production**. No se asigna al equipo completo, a todos los entornos ni a una cuenta personal. La persona que configure IAM necesita permisos para crear el rol y modificar la política del proyecto; esos permisos de configuración no se conceden a la aplicación.

El desarrollo prepara un archivo de configuración para Cloud Shell con los identificadores del proyecto. Revísalo y ejecútalo como propietario del proyecto; no contiene credenciales ni comandos de facturación. Después, publica el código mediante el build Linux normal de Vercel, abre **Servicios externos** como administrador y pulsa **Actualizar recursos** tras el intervalo de enfriamiento.

En Firebase debe aparecer una lectura de Monitoring mediante identidad temporal de producción. Si se conservan cifras antiguas, su existencia no demuestra que el nuevo acceso funcione: revisa estado, hora de corte y avisos. El permiso aún no se ha aplicado ni se ha probado una lectura con el subject real de producción. Si aparece otro rechazo, conserva el dato pendiente y consulta el diagnóstico; no actives facturación ni concedas roles generales para ocultarlo.

Vercel utiliza el token API que ya está configurado como variable sensible del servidor. La identidad OIDC de la función no sustituye ese token para la API de Vercel. El token conserva las capacidades de su cuenta y ámbito; ejecutar solo comandos de lectura no lo convierte en un token de solo lectura. No se han creado tokens ni ampliado permisos en esta etapa. Si vence o se revoca, las lecturas quedarán pendientes hasta sustituirlo en las variables privadas.

No se deben copiar `auth.json`, refresh tokens, `VERCEL_OIDC_TOKEN_FILE` ni carpetas de sesiones al despliegue. La CLI recibe el token API para la ejecución concreta y usa una carpeta temporal vacía que se elimina al finalizar. El paquete local contiene un ejecutable para Windows: deja que Vercel compile desde el repositorio en Linux; no publiques como producción la salida de build generada en Windows.

<a id="guia-cuotas-analytics"></a>

### Cuotas de Google Analytics Data API

**Core** corresponde a los informes históricos y **Realtime** a los informes de tiempo real: no comparten su contador. Dentro de cada categoría existen cuotas por día, por hora y por proyecto/hora. El cargo de una solicitud se descuenta de esos tres límites a la vez; no sumes los cargos entre límites ni los confundas con visitas.

**Cargo de esta solicitud** es lo que costó esa consulta. **Disponibles** es el saldo informado por Google después de consultar. El consumo acumulado y su porcentaje se calculan únicamente cuando se verificó el nivel de la propiedad: límite documentado menos saldo disponible. Sin esa confirmación, el saldo sigue siendo útil y el acumulado se mantiene pendiente. Las instantáneas tienen fecha de lectura y pueden quedar desactualizadas hasta la próxima sincronización.

Si aparece el aviso de nivel sin verificar, el propietario del proyecto Google debe habilitar **Google Analytics Admin API** en la biblioteca de APIs del proyecto configurado y volver a actualizar los recursos. Esta API se usa solo para leer el nivel Estándar/360; no requiere contratar Analytics 360 ni cambiar Spark. Si el proceso solicita vincular facturación, detente y conserva los saldos disponibles.

<a id="guia-tiempo-real"></a>

### Actividad en tiempo real

En **Vista general**, revisa **Actividad en tiempo real**. Su ventana móvil de treinta minutos es independiente del selector de fechas. **Actualizar actividad** reutiliza una caché de sesenta segundos; durante ese intervalo el botón permanece deshabilitado. Puedes activar **Actualizar cada minuto mientras esté visible**: se detiene al ocultar la pestaña o salir de Vista general. Está desactivado inicialmente para reducir consultas.

Los usuarios activos son únicos de la ventana, no personas conectadas en ese instante. Las páginas se agrupan por título y los eventos por nombre; dos páginas con el mismo título se agrupan juntas. No sumes usuarios de filas para obtener el total. La dimensión de evento público/colaboradores solo se consulta en los informes históricos. Las consultas pueden tener retraso de procesamiento y no incluyen visitas sin consentimiento.

**Sin lectura confirmada** y **Medición no disponible** significan que falta una consulta válida, no actividad cero. Si se conserva una lectura anterior tras un error, revisa su hora. El apartado no escribe en Firestore; puede consultarse también cuando falla la caché del resto del dashboard. Para historial, configuración y caché general sí deben estar publicadas las reglas privadas de analítica.

La fuente **franquicia documentada · elegibilidad API** indica que Firestore confirmó que la base puede usar la cuota gratuita. Ese umbral sirve para anticipar gastos, no garantiza que el servicio se detenga al superarlo. Si un proveedor solo devuelve una fecha, la tabla indica que no se informó una hora. Los tamaños pueden mostrarse en KiB, MiB o GiB; los formularios de cuotas conservan la unidad original de la API.

1. **Vista general:** únicos, visitas (sesiones), usuarios activos de GA4, vistas, duración media y comparación con un periodo anterior de igual duración. El costo mensual requiere confirmar los tres proveedores.
2. **Contenido:** rutas, secciones, capítulos, dispositivos, navegador, país, fuentes y actividad por día y hora. Los capítulos se agrupan a partir de las 100 rutas más vistas y pueden ser parciales. La segmentación público/colaborador necesita una dimensión configurada y no identifica personas.
3. **Servicios externos:** cuota, disponible, origen, periodo, renovación y última sincronización. Una API conectada no demuestra disponibilidad continua. Vercel consulta consumos y cargos de las filas atribuidas al proyecto; si la API no los ofrece, registra cifras desde Usage. Las cuotas y otras familias de Firebase pueden requerir registro.
4. **Proyecciones:** modifica visitantes diarios y crecimiento mensual para comparar 7, 30, 90, 180 y 365 días. El consumo por visitante exige mediciones del mismo intervalo y zona horaria. La capacidad y cuello de botella consideran solo cuotas modelables. El almacenamiento no se extrapola por visitante y las cuotas mensuales necesitan un calendario adicional para predecir su agotamiento.
5. **Alertas:** umbrales de 50, 75, 90 y 100 % e incrementos inusuales. Se evalúan al consultar, sin correos ni vigilancia continua.

En **Conexiones, planes y registros**, confirma plan, costo en USD, fecha y fuente. Cero solo significa gratuito si está confirmado; deja vacío lo desconocido. Para una cuota usa su identificador y la misma unidad de la API. **Registrar consumo observado** incorpora cifras oficiales con procedencia manual. Indica inicio y renovación en periodos diarios y mensuales; el almacenamiento no se reinicia y una ventana móvil libera continuamente el uso antiguo.

El consumo de la **base de proyección** es opcional: copia el total del intervalo exacto mostrado debajo del formulario, en su unidad y zona horaria. Déjalo vacío si no puedes verificarlo. El registro avanzado conserva fechas antiguas y tarifas de referencia para planes de pago. No pegues claves, correos ni datos de visitantes. Si alguien cambia la configuración, recarga antes de guardar.

La recopilación nueva requiere consentimiento en páginas públicas. Rechazarla desde **Medición de visitas** reduce la cobertura de las estadísticas. La agrupación público/colaborador usa un contexto reciente de acceso, sin identidad; no equivale al total de personas que usaron la plataforma.

Las conexiones y reglas deben configurarse antes de obtener datos reales. Variables, formatos, tarifas y límites: `docs/analitica-recursos.md` en el repositorio. Ninguna acción contrata un plan ni modifica una suscripción.

<a id="guia-revision-cambios"></a>

## Revisar cambios antes de publicar

1. Pulsa **Revisar cambios** en una solicitud o en el editor del subtema. La comparación ocupa el ancho del panel actual. Si revisas desde el editor y hay una copia local pendiente, primero decide si recuperarla o descartarla.
2. En **Cambios resaltados**, compara **Publicado · antes** con **Propuesta · después**. Rojo indica texto eliminado y verde texto añadido. **Ajustar líneas** actúa sobre ambos lados: activado, ambos adaptan las líneas a su columna; desactivado, ambos permiten desplazamiento horizontal. En dos columnas, **Sincronizar desplazamiento** está activado por defecto; desactívalo para mover cada panel por separado conservando los resaltados. Al activarlo de nuevo, se retoma la zona del último panel desplazado. En pantallas estrechas se utiliza una vista unificada, sin este control de sincronización.
3. Usa **Comparar páginas**, la vista inicial, para comprobar cómo se presentan las fórmulas, figuras y bloques en cada versión. Si antes no había publicación, el lado anterior lo indica y toda la propuesta es nueva.
4. Usa el lápiz de la solicitud para entrar al editor. Desde la comparación del editor, **Editar contenido** y **Lectura y notas** permiten regresar a esas vistas. Entrar o salir de la comparación no guarda ni publica. El editor conserva su historial de Deshacer.
5. Cuando estés conforme, pulsa **Aprobar y publicar** dentro de la revisión. Se publica el texto de la propuesta revisada, incluidos los cambios aún no guardados que tuviera el editor al abrirla.
6. Si aparece un aviso de otra edición, pulsa **Actualizar comparación**. Cuando corresponda, utiliza **Cargar borrador actual** y vuelve a revisarlo. Esta acción reemplaza el texto abierto por el actual del servidor; el anterior se puede recuperar con **Deshacer**. Un documento eliminado debe comprobarse desde el panel.

Esta función compara cada sección con su publicación actual. No es un historial de versiones anteriores ni una aprobación de todo el capítulo a la vez. Los cambios de archivos de imagen que mantienen la misma dirección no tienen comparación visual histórica.

Si no necesitas comparar, el administrador puede pulsar **Publicar** directamente en el editor. Publica el texto abierto sin entrar a la revisión, conservando la comprobación de permisos y de la versión actual antes de la escritura.

<a id="guia-aprobacion-lote"></a>

### Aprobar varias solicitudes

1. En **Solicitudes**, marca las filas que quieres aprobar o pulsa **Seleccionar todas**.
2. Pulsa **Aprobar seleccionadas**, verifica los títulos y confirma con **Aprobar y publicar**. Los temas que se publican desaparecen de la lista sin recargar la página.
3. Si una solicitud cambió después de cargar la lista, aparecerá un aviso. Usa **Actualizar solicitudes** y revisa la versión nueva antes de incluirla en otro lote. Cada publicación se guarda por separado. La lista informa los fallos de respaldo en GitHub después de publicar.

<a id="guia-gestion-capitulos"></a>

## Gestionar los capítulos del curso

Los administradores encuentran **Nuevo capítulo** en el panel de contenido. Al crear uno, escribe su título; el identificador se asigna automáticamente. Junto a cada encabezado puedes renombrar y ordenar los capítulos. Los identificadores, las asignaciones de los colaboradores y las direcciones existentes se conservan.

**Archivar** retira el capítulo de la navegación pública y conserva sus secciones, borradores y publicaciones. Usa **Ver archivados → Restaurar** para recuperarlo. Los editores gestionan las secciones de sus capítulos asignados; eliminar una sección publicada requiere un administrador.

La estructura se guarda en Firestore. No necesitas editar el catálogo inicial ni volver a desplegar la web cada vez que cambias los capítulos. Los menús y las opciones de asignación consultan esa misma lista.

**Configuración inicial:** publica el archivo `firestore.rules` actualizado para habilitar la validación de estructuras de tamaño variable. El despliegue del código web no publica las reglas automáticamente.

Ctrl + Z revierte texto en el editor. Las publicaciones y los cambios guardados en la estructura son operaciones independientes. El historial se conserva mientras la instancia del editor permanezca abierta.

<a id="guia-colaboradores-acceso"></a>

## Gestionar colaboradores y accesos

En la pestaña **Colaboradores** puedes registrar cuentas autorizadas, cambiar su rol y asignarles capítulos. El rol **editor** permite trabajar en los capítulos asignados y solicitar revisión; el rol **admin** permite además aprobar y publicar, gestionar la estructura, las evaluaciones y las cuentas autorizadas.

Comprueba el correo y las asignaciones antes de guardar. Las cuentas editoras no necesitan acceso al repositorio ni permisos de administración de Firebase para redactar. Los cambios de permisos se verifican con la sesión vigente; no basta con modificar la interfaz o conocer la dirección de una pantalla.

<a id="guia-examenes"></a>

## Publicar exámenes como páginas web

El editor está en `/workspace-mc361/management/exams`, en la pestaña **Exámenes** del panel administrativo. Si tienes una sesión de administrador activa, también aparece **Editor de exámenes** en `/examenes`. La gestión y publicación están reservadas a administradores.

1. Pulsa **Nueva evaluación** y completa el periodo (`2026-1`, `2026-2`, etc.), tipo y título.
2. Escribe el contenido o usa **Importar Markdown** para cargar un archivo `.md`, `.mdx` o `.markdown`. La importación reemplaza únicamente el contenido, pide confirmación y se puede deshacer con Ctrl + Z. No publica el archivo automáticamente.
3. Usa **Insertar** para añadir problemas con soluciones, fórmulas, imágenes o tablas. Son los mismos componentes de los capítulos. Las imágenes necesitan una URL o una ruta de `public/`, por ejemplo `/imagenes/figura.png`.
4. Revisa **Vista previa** y pulsa **Publicar evaluación**. Aparecerá en el archivo público bajo su periodo y tipo. Para modificarla, selecciónala en la lista de evaluaciones publicadas.

**Descargar copia** guarda el contenido como Markdown en un archivo independiente, incluso antes de publicarlo. El respaldo automático solo permanece en el mismo navegador; descargarlo permite conservarlo aunque borres sus datos. El límite es de 200 000 caracteres por evaluación.

<a id="guia-examenes-permisos"></a>

### Si Firestore rechaza el acceso a los exámenes

El código `permission-denied` indica un rechazo de permisos. Tener `firestore.rules` en el proyecto no publica sus reglas en Firebase. Un administrador del proyecto Firebase debe revisar la colección `exams` en **Firestore Database → Reglas**.

Para publicar las reglas del proyecto desde la terminal, usa una cuenta con permisos en Firebase:

```powershell
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules --project resistencia-materiales
```

Este despliegue reemplaza las reglas publicadas por el archivo local: revisa sus diferencias si también se editaron desde la consola. No habilites escrituras públicas. El archivo del proyecto permite consultar los exámenes y reserva su publicación y eliminación a administradores registrados. Vuelve al editor y pulsa **Reintentar carga** tras aplicar las reglas.

<a id="guia-mantenimiento"></a>

## Mantenimiento y presentación del proyecto

La página pública es `/acerca-de`. Sus textos y el equipo se configuran en `lib/project-info.ts`. Los créditos distinguen la **Autoría del material académico**, el **Desarrollo de la plataforma** y la **Adaptación de contenidos a la web**. Las presentaciones originales son del **Ing. Eden Angel Molina Capcha**; el equipo adapta ese material al formato web. Esta presentación no concede acceso al editor: los permisos se administran en el panel privado. El proyecto no se presenta como código abierto ni se enlaza su repositorio desde la página pública. Añade un objeto a `projectMembers` por persona:

```ts
{
  name: 'Nombre completo',
  role: 'Desarrollo frontend',
  area: 'development',
  description: 'Contribuciones de esta persona.',
}
```

`area` acepta `development` (desarrollo), `content` (adaptación a la web) o `academic` (autoría del material académico). `description` y `url` son opcionales. Para vincular contribuciones a capítulos, usa `chapterIds: ['01']`: el título se obtiene del catálogo actual y refleja sus cambios de nombre. Una persona puede aparecer en más de un área si tiene varias contribuciones. Añade solo nombres y enlaces que deban mostrarse públicamente; no se exponen las cuentas ni los correos del panel de colaboradores.

<a id="guia-recursos-compactos"></a>

### Leer Recursos y actualizar Tiempo real

En **Recursos**, cada proveedor ocupa su propia altura. Abre **Más métricas y detalles** para consultar las cuotas secundarias, los despliegues y las aclaraciones de las fuentes. El engranaje de cada proveedor conserva sus contratos, cuotas, tarifas e importaciones. Analytics muestra primero los tokens diarios de Core y Realtime; las cuotas por hora, proyecto, errores, concurrencia y consultas con umbral están en los detalles.

El valor utilizado, el límite y el saldo disponible son conceptos diferentes. **Consumo desconocido** nunca significa cero. Un saldo de Analytics puede conocerse aunque su límite y su consumo acumulado no estén verificados. CPU activa usa **CPU-h** y memoria provisionada **GB-h**; no son GB de almacenamiento. Las lecturas recientes de Vercel conservan su intervalo y no se comparan con límites mensuales del equipo.

En **Tráfico → Tiempo real**, el botón indica los segundos pendientes hasta poder consultar de nuevo. La carga aparece solo durante la petición; al terminar, la espera se cuenta con un reloj. Tras una consulta exitosa, la actualización automática se programa como mínimo a los 65 segundos, dejando cinco segundos después de la caché para poder actualizar manualmente. En pestañas ocultas no se consulta. Una petición fallida conserva la última lectura y permite reintentar tras una espera breve; la actualización automática mantiene su intervalo para evitar insistir continuamente. La hora **Última lectura exitosa** corresponde a este informe y no al panorámico. El diagnóstico manual de Configuración usa el mismo control y no se inicia automáticamente.

<a id="guia-diagnostico-publicado"></a>

### Comprobar las integraciones dentro de producción

Esta herramienta requiere publicar primero esta corrección y tener una sesión administradora válida en el mismo navegador. Abre `/api/analytics-diagnostics` en el dominio publicado. Es una lectura sin cambios de reglas, documentos, IAM, planes ni facturación. No solicita ni devuelve claves, cookies o tokens. Tiene deduplicación de peticiones y caché en memoria de un minuto por instancia.

La respuesta comprueba el entorno y las coincidencias de issuer, audience, equipo, proyecto y subject de producción, intercambia la identidad por acceso directo WIF y consulta los contadores de cuota, operaciones y almacenamiento de Monitoring. Separadamente comprueba el sistema operativo, arquitectura, archivo ejecutable, versión real del binario y la consulta de métricas recientes de Vercel. Revisa los resultados internos: una identidad válida no implica que Monitoring haya aceptado sus consultas, ni un binario existente implica que sus consultas tengan permiso.

Para diagnosticar un fallo, comparte únicamente el JSON de esta herramienta, nunca tokens ni archivos de sesión. Consulta los logs de Vercel inmediatamente después, buscando `analytics.provider_error`, `analytics.cli_error`, `analytics.oidc_rejected` o `analytics.production_diagnostics`. El script local `node scripts/diagnose-analytics-deployment.mjs --live` inspecciona el despliegue activo, los eventos recientes y el IAM existente con las credenciales locales, sin modificarlos. No reemplaza la prueba dentro de la función. Si los logs no contienen eventos, eso no demuestra éxito. Hobby rechazó la consulta de 24 horas por retención; usa los últimos 30 minutos.

### Diferencia entre administrar contenidos y mantener la plataforma

Las funciones del panel actúan sobre contenidos, estructura y accesos. Modificar el diseño, añadir una herramienta o cambiar la configuración técnica requiere trabajar en el código del proyecto. El rol de administrador de la web no concede por sí mismo permisos en GitHub o Firebase. Los cambios de reglas deben publicarse desde una cuenta autorizada en Firebase; guardar este documento o desplegar la web no los publica automáticamente.

La autoría del material académico original corresponde al **Ing. Eden Angel Molina Capcha**. La adaptación de los contenidos a la web y el desarrollo de la plataforma son contribuciones diferentes.

<a id="guia-workspace-academico"></a>

## Espacio de trabajo y observaciones académicas

**Experiencias por rol.** El administrador abre el subtema en Lectura y, en escritorio amplio, ve árbol y notas. Puede contraer ambos paneles; se recuerdan sus preferencias por cuenta y rol en este navegador. El colaborador abre en Vista dividida en escritorio y Editar en pantallas estrechas, sin árbol lateral. Usa **Capítulos y temas** para navegar y abre **Notas** solo cuando lo necesita; se muestran sobre la vista previa sin estrechar el área de escritura. Las notas del colaborador empiezan cerradas al entrar. El cierre devuelve el foco al botón Notas y también se puede usar Escape.

**Comparación y regreso.** «Revisar cambios» abre la comparación publicada/propuesta en páginas. «Cambios resaltados» muestra diferencias del código. Ya no hay una tercera vista que repita la lectura de la propuesta. «Editar contenido» sale directamente al modo Editar, con paneles contraídos; «Lectura y notas» y «Salir de comparación» regresan a la lectura del subtema. No se descarta el contenido ni su historial de deshacer.

**Eliminar mensajes.** En el menú de tres puntos de una observación, «Eliminar observación» pide confirmar el borrado de toda la conversación, incluidas sus respuestas. En una respuesta, el icono de papelera pide confirmar la eliminación de ese mensaje: el texto se borra y queda un evento de eliminación en el historial; las demás intervenciones se conservan. El autor puede borrar sus mensajes; un administrador puede borrar cualquiera de los capítulos a los que tiene acceso. Los permisos se comprueban en el servidor y en Firestore. No hay deshacer después de confirmar.

La barra superior permite cambiar entre módulos sin regresar a capítulos. La sección actual queda resaltada; la guía, el sitio público y la cuenta siguen disponibles. Los módulos exclusivos de administración solo se muestran a administradores.

En un subtema, «Contenido del curso» abre el árbol de capítulos. Selecciona otro tema para navegar; si hay cambios de texto, conserva el diálogo para guardar y continuar, seguir editando o salir sin guardar en la nube. «Notas» abre las observaciones y muestra las pendientes cargadas. Ambos paneles se contraen con su botón de cierre y recuerdan su estado por cuenta y navegador. En pantallas estrechas se abren sobre el documento; al localizar una referencia se cierra Notas para mostrarla. Vista dividida contrae ambos paneles para aprovechar el espacio.

Para una nota general, abre Observaciones y pulsa «+ Nota». Para una nota contextual, selecciona texto en Lectura y pulsa «Comentar selección», o abre «Comentar elemento» y elige una ecuación, figura, tabla o sección. Escribe y guarda la nota. Pulsar su referencia abre Lectura y resalta el elemento. Si el contenido cambió y ya no coincide, se conserva el fragmento y aparece un aviso; las referencias no se actualizan automáticamente.

El hilo permite consultar intervenciones e historial; pulsa «Responder» para escribir una respuesta. «Resolver observación» y «Reabrir observación» añaden eventos sin borrar mensajes anteriores. Actualiza la lista para consultar aportes de otras personas; no hay escucha permanente. Se cargan hasta 100 notas por página, con «Cargar más observaciones»; mientras quedan páginas, los contadores se identifican como parciales. Cada nota admite 5000 caracteres, una referencia de hasta 1000 y 200 eventos; al alcanzar este límite continúa en otra observación.

Solo los administradores crean observaciones, las resuelven y las reabren. Los editores con acceso al capítulo pueden consultarlas y responder. La eliminación conserva los permisos de autor o administrador descritos arriba, también para observaciones propias anteriores a este ajuste. La confirmación de eliminación siempre se abre centrada en la pantalla; puedes cancelar o confirmar, y los errores se muestran en esa misma ventana. Una nota resuelta no aprueba el contenido. Usa «Revisar cambios» para comparar con lo publicado y «Aprobar y publicar» para aprobar, o la publicación directa existente. El flujo de solicitudes y las comprobaciones de concurrencia se conservan. Las notas no bloquean la publicación: revisarlas antes de aprobar es una decisión docente.

Las conversaciones se almacenan separadas de los borradores públicos. No forman parte del Markdown, su exportación ni la página del curso. Publicar una ampliación de permisos requiere desplegar también sus reglas privadas de Firestore. El historial está protegido frente a reescrituras; la eliminación autorizada de mensajes se realiza como se explica arriba. Si falla un guardado, el texto de la nota o respuesta se conserva para reintentar mientras permanezca abierta la página; el respaldo local del documento no incluye notas sin guardar.

<a id="guia-workspace-refinamiento"></a>

## Usar la interfaz compacta del workspace

La franja superior mantiene los módulos permitidos, la guía, el sitio público y la cuenta. En pantallas estrechas las secciones se desplazan horizontalmente dentro de esa franja; el documento no se desplaza horizontalmente por esa navegación.

La barra siguiente contiene una sola ruta del tema, las vistas y las acciones del documento. Pulsa el número y título con la flecha para abrir «Capítulos y temas»: conserva el filtro de capítulo, la búsqueda, la navegación entre temas y «Ver capítulos». Si hay texto pendiente, continúa apareciendo la protección antes de navegar. El icono de guardado distingue guardando, pendiente y sin cambios; su etiqueta describe el estado. Guardar no equivale a publicar.

El icono de panel izquierdo abre o contrae el árbol, cuyo encabezado único es «Contenido del curso». Los números ordenan la jerarquía. Arrastra la separación entre panel y documento, o enfoca esa separación con Tab y usa las flechas: cada pulsación ajusta 16 píxeles. Inicio y Fin eligen los extremos permitidos. El panel de observaciones admite el mismo ajuste por su borde izquierdo. El navegador recuerda los anchos y qué paneles dejaste abiertos en Lectura. Al regresar desde Editar, Vista dividida o la comparación, se recupera ese estado. En pantallas estrechas son paneles superpuestos y no hay tirador de ajuste. El colaborador mantiene su escritura sin árbol y sus observaciones opcionales, sin quitar anchura al código.

En «Observaciones», el contador del encabezado corresponde a las pendientes cargadas. «+ Nota» es la entrada general. Las pestañas filtran la lista; el botón de actualizar consulta aportes recientes. El menú de cada observación contiene Resolver/Reabrir y Eliminar; el menú de cada respuesta contiene su eliminación cuando corresponde. «Responder» abre el campo dentro del hilo. No se cuentan los cambios de estado como respuestas; el historial sigue disponible. La confirmación centrada y la conservación del texto tras errores se mantienen.

Selecciona texto en Lectura para ver «Comentar selección». Para un elemento estructurado, pasa el cursor o enfócalo y usa la acción contextual, o pulsa Ctrl + Alt + M. En móvil y con teclado, el icono de comentarios situado en la esquina superior derecha de Lectura ofrece la lista de ecuaciones, figuras, tablas y secciones. Estas herramientas siguen siendo exclusivas de administración. Al pulsar una referencia, se abre Lectura, se localiza y se resalta durante unos segundos; los fragmentos ausentes o ambiguos muestran un aviso.

«Revisar cambios» conserva la comparación y la aprobación. En «Opciones de comparación» están Actualizar comparación, Sincronizar desplazamiento y, cuando se muestra el código, Ajustar líneas. «Editar contenido» vuelve a escribir; «Lectura y notas» vuelve a revisar. En pantallas estrechas las vistas se eligen con el selector de icono y algunas acciones secundarias pasan a Más acciones.

Se prioriza el nombre de perfil disponible. Si no existe o no es accesible, se conserva la presentación institucional o el identificador anterior. El nombre mostrado nunca sustituye al correo verificado para los permisos. El respaldo local muestra una indicación breve; al pasar el cursor se conserva la explicación completa, y sus fallos permanecen visibles.
