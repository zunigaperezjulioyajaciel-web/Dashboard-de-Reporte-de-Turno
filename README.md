# Dashboard de Reporte de Turno

Reporte directivo de turno con captura rápida, dashboard en vivo (turno actual, semana, quincena y mes), sincronización gratuita en la nube y versión móvil instalable.

## Versión 4 · Uso sin conexión

- Chart.js, jsPDF y SheetJS ya vienen **dentro de la carpeta `libs/`**: la app no necesita internet para abrir ni para generar gráficas, PDF, PNG o Excel.
- El service worker (`sw.js`, caché `reporte-turno-v4`) guarda toda la app en el equipo. Cuando termina aparece la etiqueta **"✈️ Disponible sin conexión"** y un aviso "Lista para usarse sin internet".
- **La primera vez** hay que abrir la app con internet (desde la dirección https de GitHub Pages). Después funciona en modo avión.
- Sin conexión se puede capturar, guardar, tomar fotos, ver el dashboard y generar PNG/PDF. Lo pendiente se envía solo a Google al volver la señal.
- Al subir una versión nueva a GitHub, cambia el número en `CACHE` de `sw.js`; la app se actualiza al abrirla de nuevo.
- iPhone: Safari borra los datos de sitios web que no se usan en ~7 días. Instalada en la pantalla de inicio no tiene ese límite; instálala.
- Al subir a GitHub incluye la carpeta `libs/`.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la aplicación (captura, dashboard, búsqueda, PDF) |
| `apps-script/Code.gs` | Código que se pega en Google Apps Script: guarda los reportes en Google Sheets y las fotos en Google Drive |
| `manifest.webmanifest`, `sw.js`, `icons/` | Permiten instalarla como app en el celular y abrirla sin conexión |

## 1. Crear la base en Google Sheets (una sola vez)

1. Crea una hoja de cálculo nueva en Google Sheets (por ejemplo, "Base Reportes de Turno").
2. Menú **Extensiones > Apps Script**. Borra lo que aparezca y pega el contenido de `apps-script/Code.gs`.
3. Cambia el valor de `TOKEN` por una clave larga y propia (mínimo 24 caracteres, sin espacios). Guárdala; la pedirá la aplicación.
4. **Implementar > Nueva implementación > Tipo: Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
5. Autoriza los permisos que pida Google (**Hojas de cálculo** y **Drive**, este último para guardar las fotos) y copia la **URL de la aplicación web** (termina en `/exec`).

**Si ya tenías la versión anterior instalada:** pega el nuevo `Code.gs` encima (conserva tu `TOKEN`) y usa **Implementar > Administrar implementaciones > Editar (lápiz) > Versión: Nueva versión > Implementar**. La URL no cambia. Google pedirá el permiso nuevo de Drive: autorízalo. La hoja se actualiza sola (cambia `jefe` por `responsable` y agrega 3 columnas al final); tus reportes anteriores se conservan.

Las fotos se guardan en una carpeta privada de tu Drive llamada **Reporte de Turno - Fotos**. En la hoja solo queda el enlace. Para verlas fuera de la aplicación hay que entrar con tu cuenta de Google.

## 2. Publicar en GitHub Pages (gratis)

1. Crea un repositorio en GitHub y sube estos archivos (`index.html`, `manifest.webmanifest`, `sw.js`, la carpeta `icons/` y la carpeta `apps-script/`).
2. En el repositorio: **Settings > Pages > Source: Deploy from a branch > main / (root)**.
3. En unos minutos tendrás una dirección tipo `https://TU-USUARIO.github.io/TU-REPO/`.

GitHub Pages solo aloja el código de la aplicación. Los reportes viven en tu Google Sheets, no en GitHub.

## 3. Conectar la aplicación a la nube

1. Abre la dirección de GitHub Pages y toca el botón de la esquina superior derecha (**Solo en este equipo**).
2. Pega la **URL `/exec`** y el **token**, toca **Probar conexión** y luego **Guardar y sincronizar**.
3. Para configurar otros equipos o celulares sin escribir nada, usa **Copiar enlace para otro equipo** y ábrelo en ellos. Ese enlace contiene el token: envíalo solo por un canal privado.

Desde ese momento cada reporte guardado se envía a la hoja, y todos los equipos conectados se actualizan solos (cada 30 segundos por defecto, ajustable). Sin internet, los reportes quedan guardados en el equipo y se envían al volver la conexión.

## 4. Instalar en el celular

- **Android (Chrome):** menú de los tres puntos > **Instalar aplicación**.
- **iPhone (Safari):** botón Compartir > **Agregar a pantalla de inicio**.

## 5. Pasar los datos que ya tenías

En tu archivo anterior: **Buscar Informes > Exportar todo a Excel**. En la nueva aplicación: **Buscar Informes > Importar Excel**. Los reportes importados se envían a la nube automáticamente.

Los datos de la versión anterior viven en el navegador del equipo donde la usabas. Si cambias de dirección (por ejemplo, de un archivo local a GitHub Pages), el navegador los trata como sitios distintos, por eso conviene hacer este paso de exportar e importar.

## Versión 3

- **Guardar y nuevo reporte.** El botón de guardar ahora guarda el reporte, lo envía a la nube, **limpia el formulario y asigna el siguiente folio**. Pide instalación y responsable de turno antes de guardar. Se conserva el autoguardado mientras se captura, para no perder nada si se cierra la página o se va el internet. La instalación y el responsable quedan precargados en el reporte siguiente.
- **Dashboard después de guardar.** Mientras el reporte nuevo no tiene captura, "Turno actual" muestra el último reporte guardado en lugar de ceros.
- **Instalar como app.** Botón **📲 Instalar app** en el encabezado: en Android abre el instalador de Chrome y en iPhone muestra los pasos (Compartir > Agregar a pantalla de inicio). Se oculta solo cuando la app ya está instalada. Se agregaron iconos para Android que no se recortan y el manifest ahora tiene identificador propio.
- **Para que se pueda instalar:** hay que abrirla desde la dirección `https://...github.io/...` (GitHub Pages), no desde el archivo en el disco. Después de subir los archivos nuevos, cierra y vuelve a abrir la app dos veces para que se actualice la versión guardada en el celular.

## Versión 2 (cambios de diciembre)

- **El reporte se llena durante todo el turno.** Se guarda solo mientras se captura y conserva el mismo folio. Si se cierra la aplicación, al abrirla sigue el mismo reporte. Al terminar se toca **💾 Guardar y nuevo reporte** (ver Versión 3). Un reporte guardado se puede abrir de nuevo con **📂 Abrir** en *Buscar Informes* para seguir editándolo.
- **Sin conexión.** Se puede capturar y guardar sin internet; todo queda en el equipo y se envía solo al volver la conexión (el indicador de arriba muestra cuántos reportes y fotos faltan por enviar). Para que la aplicación abra sin internet debe haberse abierto una vez con conexión y estar instalada.
- **03. Control de gafetes** (entre accesos e incidentes): puestos ACCESO, LOBBY y MTS, con los tipos VISITOR, EMPLOYEE y EOM (cierre de mes).
  - **Plantilla:** con **⚙️ Editar plantilla** se define una vez cuántos gafetes debe haber por puesto y tipo. Se usa en cada reporte nuevo.
  - **Captura:** se anota cuántos hay (o **✔ Completo** para todo el puesto). Si faltan, aparece *"Gafete faltante: faltan N gafetes VISITOR en LOBBY"* y un campo para escribir el número de cada gafete faltante.
  - Los faltantes aparecen en el dashboard (tarjeta y gráfica por puesto), en el resumen, en el Excel y en el informe.
- **Dashboard sin cargar informes.** Lee directamente la base de datos: el turno actual es el reporte abierto y semana/quincena/mes suman todo lo guardado (incluido lo que llega por sincronización). Se actualiza solo.
- **Fotografías.** Los incidentes (hasta 3) y los radios (hasta 3, como evidencia de falla) permiten adjuntar fotos. Se reducen en el celular (unos 90 KB cada una), se guardan en el equipo y suben a Drive cuando hay internet.
- **Radios de Comunicación:** clave del radio, estado (Cargado, Sin batería, Con falla, Mantenimiento) y foto. Se elimina *Puertas de IDF's*.
- **Folio único:** se genera solo, se verifica contra todos los reportes del equipo y, si dos equipos llegaran a crear el mismo, el segundo recibe un folio nuevo en lugar de sobrescribir al primero.
- **Responsable de turno** reemplaza a *Jefe de servicio* en todo el sistema. Los reportes anteriores se convierten solos.
- **Generar Informe:** además del PDF (ahora con gafetes y fotos), hay un formato **Imagen PNG** vertical con letra grande para leerse en el celular. Desde el celular se puede compartir directo (WhatsApp, correo) con el botón **📤 Compartir**.

Notas de compatibilidad: los reportes anteriores conservan sus datos, pero ya no cuentan las puertas de IDF en los equipos monitoreados. *Sin batería* y *Mantenimiento* cuentan como "otro estado" en la gráfica tecnológica; solo *Con falla* cuenta en la tarjeta **Equipos con falla**.

## Cambios de la versión 1

- **Dashboard por periodo:** Turno actual, Semana (lunes a domingo), Quincena (1 al 15 y 16 a fin de mes) y Mes calendario, con flechas para ver periodos anteriores y filtros por instalación y turno. Se actualiza solo cuando se guarda, importa o sincroniza un reporte.
- **Captura más corta:** fecha, hora, turno (según la hora), instalación, responsable y plantilla se precargan; los equipos aparecen como operativos desde una plantilla guardada; los accesos se capturan con botones + y −; el resumen se puede autogenerar; el borrador se guarda solo.
- **Folio:** formato `RT-AAAAMMDD-HHMM-XXXX` (la parte final son 4 caracteres al azar) para que no se repita entre dos equipos que trabajan a la vez. Los folios antiguos se conservan.
- **Correcciones:** la fecha ya no salta al día siguiente después de las 18:00 (usaba hora UTC); los textos capturados se escapan antes de mostrarse; la importación de Excel conserva incidentes y equipos.
- **Móvil:** navegación inferior, botón de guardar fijo, listas apiladas y campos de tamaño táctil.

## Seguridad

La URL y el token dan acceso de lectura y escritura a todos los reportes. Mantén la hoja de Google Sheets privada (no la compartas), cambia el token si sospechas que se filtró, y confirma que la política de tu empresa permite guardar estos datos en una cuenta de Google.
