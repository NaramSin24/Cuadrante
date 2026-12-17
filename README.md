# Mi cuadrante

Calendario de turnos para el móvil: mañana (05:45–14:15) y tarde (13:45–22:15), con ciclo de 8 días trabajados y 6 libres, y noche (7×7). Una sola página web, sin servidor: los datos, PDF y fotos se guardan solo en el propio móvil.

## Instalar en el iPhone
1. Abre https://naramsin24.github.io/cuadrante/ en **Safari**.
2. Pulsa **Compartir → Añadir a pantalla de inicio**.
3. Ábrela siempre desde ese icono. Funciona también sin cobertura después de abrirla una vez.

## Qué hace
- Eliges tu turno (mañana, tarde o noche) la primera vez que abres la app; se cambia en Ajustes → Turno. Cada turno trae su horario, su ciclo y sus reglas:
  - **Prolongación:** noche 2 h por hora (2 h 15 min en domingo o festivo); mañana y tarde 1 h 45 min (2 h en domingo o festivo).
  - **FCL** (mañana y tarde): cada festivo trabajado, sábados incluidos y domingos no, suma una FCL. No caduca y se canjea como una LD.
  - **LJN:** solo en el turno de noche.
  - **Juicio fuera de horario:** suma a la bolsa 6 h (noche) o 5 h 30 min (mañana y tarde).
- Ciclo 7×7 automático y asistente para el cambio de cadencia anual (Ajustes).
- Vista mensual por colores y vista anual.
- LAR y LD con contador anual. Las LD pendientes valen hasta el 15 de enero y las LAR hasta el 15 de febrero del año siguiente; las LAR que quedan por una baja no caducan. Se gasta primero lo que antes caduca.
- LEF, LJN, LEX, FH y Baja.
- Juicios con juzgado, sala, hora, agentes, nº de diligencias y PDF adjuntos; botón para librar la noche anterior con LJN.
- Prolongación calculada desde la hora real de salida, con foto de la hoja.
- Bolsa de horas: saldo manual + prolongaciones − 8,5 h por cada FH.
- Festivos de Valencia, resumen mensual y anual, exportación al calendario del iPhone (.ics), envío del mes por WhatsApp e impresión/PDF.
- Copia de seguridad en un archivo .json (incluye PDF y fotos).

## Archivos
- `index.html`: toda la app.
- `manifest.json` e `icon-*.png`: nombre e icono en la pantalla de inicio.
- `sw.js`: guarda la app para usarla sin conexión.
- `pdfjs/`: visor de PDF ([PDF.js](https://mozilla.github.io/pdf.js/) de Mozilla, licencia Apache 2.0) para abrir las diligencias dentro de la app.
