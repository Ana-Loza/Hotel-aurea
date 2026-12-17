# Hotel Paraíso

Proyecto académico de React y Vite. La interfaz está en español y usa soles (PEN). Las habitaciones, tarifas y servicios son datos de ejemplo. El IGV del ejercicio es 18 % y se aplica al subtotal de alojamiento más servicios. El desayuno cuesta S/ 25 por noche y el estacionamiento S/ 15 por noche.

## Ejecutar en tu computadora

Con Node.js 22.12 o superior, abre esta carpeta en VS Code y ejecuta en la terminal:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre la dirección que muestra Vite (normalmente http://localhost:5173). En macOS o Linux, escribe npm en lugar de npm.cmd.

Para compilar: `npm.cmd run build`. Para servir esa compilación: `npm.cmd run preview`.

## Probar el flujo

1. Elige la habitación simple (101). Escribe un nombre, selecciona hoy como llegada y pasado mañana como salida. Agrega desayuno.
2. Comprueba que el alojamiento sea S/ 240, los servicios S/ 50, el IGV S/ 52,20 y el total S/ 342,20.
3. Solicita la reserva. Debe aparecer un código y la habitación debe quedar reservada. Si otra persona solicita esa habitación con fechas superpuestas, la aplicación debe rechazar la solicitud.
4. Confirma la reserva en Administración. Haz check-in y comprueba que la habitación figure como ocupada. Haz check-out y comprueba que pase a Limpieza. Pulsa Marcar como limpia para habilitarla de nuevo.
5. Recarga. La reserva finalizada debe seguir visible en Administración.

El panel administrativo es de demostración y está accesible desde el menú. Los datos se guardan en el almacenamiento del navegador para el mismo sitio, sin servidor ni cuentas de usuario.

## Carrusel de la cabecera

Las fotos cambian cada cinco segundos. Usa Pausar o Reanudar para controlar el avance automático. Usa Anterior, Siguiente o los botones numerados para cambiar de foto. El componente Carrusel recibe las fotos mediante props, guarda la posición con useState y crea los indicadores con map y eventos onClick. Las fotos ilustrativas de Unsplash están incluidas en src/images.
