# Diseño v2 – Reporte de turno (aprobado 2026-12-13)

## Intención
Un guardia llena UN reporte durante todo el turno, desde un solo celular, rápido y sin conexión si hace falta.

## Metas
- Reporte abierto: folio único generado una vez, autoguardado continuo, no se cierra ni se borra solo.
- Dashboard lee la base (local + nube) y se actualiza con lo que se captura.
- Control de gafetes (ACCESO, LOBBY, MTS × VISITOR, EMPLOYEE, EOM) con plantilla y aviso de faltantes.
- Radios de comunicación (clave, estado, foto). Quitar puertas IDF.
- Fotos en incidentes y radios, comprimidas, funcionan sin conexión.
- "Jefe de servicio" → "Responsable de turno" (compatible con reportes viejos).
- Pestaña "Generar informe": PDF + PNG vertical legible en celular.

## No metas
- Edición simultánea desde varios celulares (se descartó: un solo celular).
- Cerrar/bloquear reportes.

## Decisiones
- Gafetes: plantilla {puesto:{tipo:debe}} editable y sincronizada; por reporte {puesto:{tipo:{hay, faltantes:[nums]}}}. Faltan = debe - hay; mensaje + captura de números.
- Sección nueva 03; incidentes 04, personal 05, tecnología 06, recomendaciones 07.
- Fotos: se reducen a ~800px JPEG (~70 KB), se guardan en IndexedDB, cola de subida a Drive vía Apps Script; en la hoja solo queda el enlace/ID. Offline: se suben al volver la conexión.
- Reporte abierto: id en localStorage; "Nuevo reporte" y borrar piden confirmación.
- Equipos con falla = solo "Con falla" (radios) y "Falla" (torniquetes y lectoras). "Sin batería" y "Mantenimiento" van como "otro estado" (ajuste hecho al construir: son estados distintos).
- Plantilla de gafetes: se guarda en el equipo y viaja dentro de cada reporte (un equipo nuevo la toma del último reporte); no hay edición simultánea, así que no se sincroniza por separado.
- Folio: 4 caracteres al azar + identificador interno (rid) del reporte; si el servidor ve el mismo folio con otro rid, el equipo que envía renombra el suyo.
