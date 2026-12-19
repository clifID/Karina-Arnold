# Invitación digital — INTRO + PARTES A, B y C

## Navegación
- INTRO: tocar el sobre para abrir.
- Parte A: Siguiente → Parte B; Anterior → INTRO.
- Parte B: Siguiente → Parte C; Anterior → Parte A.
- Parte C: Siguiente → Parte D (pantalla provisional); Anterior → Parte B.

## Parte C
- C1: guirnalda con movimiento suave.
- C2: texto principal con aparición gradual.
- C3 y C4: pingüinos con globos, aparecen progresivamente y flotan de forma independiente.
- C5: entra de derecha a izquierda y luego se mueve suavemente.
- C6 y C7: fecha/hora y título de cuenta regresiva.
- Contador: días, horas, minutos y segundos hasta el domingo 27 de diciembre de 2026 a las 2:00 p. m. (hora de Lima, UTC-5).
- C8 y C9: bloque de ubicación y dirección, con animación suave.
- C10: botón Google Maps que abre https://maps.app.goo.gl/s7swaWoqg1qCbfRj8.

La cuenta regresiva usa fecha local de Lima en el código `js/main.js`. Si cambia la fecha del evento, actualiza la constante `eventDate`.

## Publicar / actualizar en GitHub Pages
1. Descomprime el ZIP.
2. Reemplaza los archivos del repositorio con el contenido de esta carpeta.
3. Mantén `index.html` en la raíz y las carpetas `assets`, `css` y `js`.
4. En Settings → Pages, conserva `Deploy from a branch`, rama `main`, carpeta `/(root)`.
5. Espera el despliegue y recarga el enlace de GitHub Pages.

Para la Parte D, se ampliará esta misma estructura conservando las partes anteriores.


## Ajustes de maquetación — Parte C (actualización)
- C3 y C4 se redujeron y se desplazaron hacia los extremos para quedar fuera del bloque de texto C2, manteniendo proporción vertical y presencia visual.
- C2 se ajustó ligeramente en anchura para conservar un espacio limpio entre el texto y los pingüinos.
- C5 subió para separar su banner de C6.
- C8, C9 y C10 subieron; C10 queda inmediatamente debajo de C9 con una separación visual breve.
- Se conservan las animaciones, la navegación, el contador y el enlace a Google Maps.


## Ajustes de maquetación — Parte C (actualización de contador y pingüinos)
- C3 y C4 aumentaron de tamaño al 21% del ancho del lienzo y se ubicaron en los extremos laterales, dejando libre el bloque central de texto C2.
- El contador ahora utiliza cuatro pequeñas placas color crema con borde dorado, números verde olivo y etiquetas en marrón, siguiendo la estética de la invitación.
- El contador conserva su espacio entre C7 y C8, sin invadir el banner de ubicación.


## Ajustes de maquetación — Parte C (actualización 2)
- C3 y C4 aumentaron de tamaño y se mantuvieron a los lados de C2, sin invadir su área de texto.
- C5 se reubicó ligeramente hacia abajo para mantener una separación limpia respecto de los pingüinos ampliados.
- C6 subió ligeramente, conservando un espacio claro respecto de C5.
- El contador se rediseñó con cuatro módulos color crema, bordes dorados, cifras verde olivo y etiquetas pequeñas en tono ocre, en armonía con la invitación.
- Se ajustaron las posiciones en móvil para conservar la misma composición y evitar superposiciones.


## Ajuste puntual — pingüinos de la Parte C
- C3 y C4 se ampliaron al 25% del ancho de la tarjeta.
- Se desplazaron hacia los extremos y ligeramente hacia arriba para mantener despejada el área central de C2.
- Se mantuvo una separación vertical con el banner C5 y se sincronizaron las reglas responsivas.


## Ajustes de maquetación — Parte C (pingüinos)
- C3 y C4 ampliados al 26.5% del ancho de la tarjeta.
- Se acercaron al texto C2, conservando un pequeño margen lateral para no invadirlo.
- Se elevaron ligeramente para mantener separación respecto del banner C5.
- Se replicaron las proporciones en la vista móvil.


La URL de Google Apps Script proporcionada ya está configurada en `js/main.js`. Tras el envío, la ventana de confirmación tiene fondo cálido y se cierra automáticamente a los 4 segundos; también puede cerrarse con el botón «Continuar» o tocando fuera de la tarjeta.
