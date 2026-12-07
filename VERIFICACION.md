# Verificación de MedRepaso

## Gestión de temas — completada

Pruebas realizadas en Microsoft Edge sobre la ruta local `/Medrepaso/`:

- Crear un tema de prueba con asignatura y fecha: aparece en la lista y el contador cambia a 1.
- Editar el nombre y recargar: se conserva el cambio y la fecha elegida.
- Abrir la confirmación de eliminación y pulsar Escape: el tema permanece.
- Confirmar la eliminación: desaparece el tema y el contador vuelve a 0.
- Intentar guardar campos vacíos o solo con espacios: se muestran errores y no se crea el tema.

Se utilizaron datos de prueba creados para esta revisión. No se cargó información de pacientes.

### Falla encontrada y corregida

**Al abrir Nuevo tema aparecía Cancelar edición**, aunque el botón debía mostrarse solo durante una edición. Una regla de estilo de los botones anulaba el atributo `hidden`.

Se agregó la regla global `[hidden] { display: none !important; }`. Tras recargar y abrir Nuevo tema, el botón dejó de aparecer. El formulario de creación seguía disponible.

## Tarjetas por tema — completadas

En Edge se creó una tarjeta con pregunta, respuesta y referencia; se editó la respuesta, se recargó la app y se volvió a abrir el tema. La respuesta editada seguía guardada y el resumen mostraba 1 tema y 1 tarjeta. Una pregunta con `<b>Texto literal</b>` se mostró como texto, sin interpretar las etiquetas. El formulario vacío marcó los tres campos obligatorios. Escape canceló la eliminación y la tarjeta permaneció; al confirmar su eliminación el total volvió a 0.

Las cuatro pruebas de comportamiento de `node --test qa/storage.test.cjs` pasaron: compatibilidad con temas de la primera versión, aislamiento entre temas, eliminación de tarjetas al borrar su tema y conservación de datos cuando falla una escritura. Estas pruebas usan almacenamiento simulado y complementan las pruebas del navegador.

El diseño ahora usa azul y verde, menú lateral en pantalla amplia y navegación superior en ventana estrecha. Aún falta la revisión móvil completa.

## Práctica — completada

Se practicaron dos tarjetas de prueba en Edge. Cada una comenzó con pregunta visible y respuesta/referencia ocultas; estas aparecieron al pulsar Mostrar respuesta. Marcar Debo repasarlo avanzó a la segunda tarjeta con su respuesta oculta. Marcar Lo recordé terminó la sesión con un resumen real: 2 revisadas, 1 recordada y 1 para repasar. Al recargar, Inicio conservó 1 tema, 2 tarjetas y 1 pendiente.

Las seis pruebas de almacenamiento pasaron. Las nuevas verifican que repetir Debo repasarlo no duplica pendientes, que Lo recordé reemplaza la marca anterior, que editar la tarjeta conserva la última marca y que una escritura fallida no altera la marca guardada.

## Revisiones pendientes

Los pendientes y la revisión completa de contadores todavía requieren implementación o verificación. La publicación y las pruebas sobre una dirección pública en computador y celular no se han realizado. Esta página registra resultados observados; no certifica pasos pendientes.
