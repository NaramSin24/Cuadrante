# Mi cuadrante

Calendario de turnos de noche (7 trabajadas / 7 libres) para el iPhone. Una sola página web, sin servidor: los datos, PDF y fotos se guardan solo en el propio móvil.

## Instalar en el iPhone
1. Abre https://naramsin24.github.io/cuadrante/ en **Safari**.
2. Pulsa **Compartir → Añadir a pantalla de inicio**.
3. Ábrela siempre desde ese icono. Funciona también sin cobertura después de abrirla una vez.

## Qué hace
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
