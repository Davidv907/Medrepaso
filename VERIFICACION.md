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

Las cuatro pruebas de comportamiento de `node --test storage.test.cjs` pasaron: compatibilidad con temas de la primera versión, aislamiento entre temas, eliminación de tarjetas al borrar su tema y conservación de datos cuando falla una escritura. Estas pruebas usan almacenamiento simulado y complementan las pruebas del navegador.

El diseño ahora usa azul y verde, menú lateral en pantalla amplia y navegación superior en ventana estrecha. Aún falta la revisión móvil completa.

## Práctica — completada

Se practicaron dos tarjetas de prueba en Edge. Cada una comenzó con pregunta visible y respuesta/referencia ocultas; estas aparecieron al pulsar Mostrar respuesta. Marcar Debo repasarlo avanzó a la segunda tarjeta con su respuesta oculta. Marcar Lo recordé terminó la sesión con un resumen real: 2 revisadas, 1 recordada y 1 para repasar. Al recargar, Inicio conservó 1 tema, 2 tarjetas y 1 pendiente.

Las seis pruebas de almacenamiento pasaron. Las nuevas verifican que repetir Debo repasarlo no duplica pendientes, que Lo recordé reemplaza la marca anterior, que editar la tarjeta conserva la última marca y que una escritura fallida no altera la marca guardada.

## Pendientes — recorrido principal completado

En Edge se abrió la tarjeta marcada para repasar; el menú y el listado mostraron 1 pendiente. Se seleccionó Morfología (1), se revelaron respuesta y referencia, y se pulsó Lo recordé. La lista quedó vacía con Morfología (0), el menú pasó a 0 y, tras recargar, Inicio mostró 1 tema, 2 tarjetas y 0 pendientes. Resolver el pendiente conservó las dos tarjetas. Queda por comprobar el filtro con dos asignaturas distintas.

## Contadores, dos asignaturas y pantalla pequeña

Se crearon dos temas de asignaturas diferentes y tres tarjetas de prueba. Tras marcar las tres para repasar, Todas mostró 3; Inmunología mostró solo su tarjeta (1); Morfología mostró sus dos tarjetas (2). Al eliminar el tema de Inmunología con su tarjeta pendiente, el menú pasó a 2. Al eliminar el otro tema volvió a 0, sin tarjetas ni pendientes restantes.

En la versión final se probó en Edge con emulación de ancho **360 px**: navegación en dos filas, formulario de tema, guardado con fecha, creación de tarjeta, práctica con revelación de respuesta, marca pendiente y resolución desde Pendientes. Los botones y formularios permanecieron dentro del ancho disponible. A **390 px** se revisaron navegación, filtro y estado vacío. Estas son pruebas de pantalla móvil simulada, no una prueba en un teléfono físico.

Los datos de prueba se retiraron al terminar. La app comienza sin temas ni contenido médico precargado. Los contadores del resumen, el menú y cada tema se calculan a partir de las tarjetas y sus últimas marcas.

## Correcciones adicionales de la revisión

- **Protección del guardado:** la revisión del código detectó que una lectura ilegible se convertía en una lista vacía que podía reemplazar el contenido anterior. Se bloquean las mutaciones cuando falla la lectura, se conserva el contenido original y se muestra un aviso. Las pruebas simuladas verifican JSON ilegible, estructura inválida, versión no admitida, fallo de lectura y fallo de escritura.
- **Navegación en pantalla pequeña:** al cambiar de vista después de desplazarse, el título podía quedar fuera de la zona visible. Se restablece el desplazamiento al abrir una vista.
- Se corrigió el texto de confirmación para un tema con una sola tarjeta y se verificó el mensaje «También se eliminará 1 tarjeta asociada».
- Se añadió el icono de la pestaña para evitar la solicitud fallida de `favicon.ico` detectada en la prueba local.

Las nueve pruebas de `node --test storage.test.cjs` pasan. La comprobación de los identificadores HTML no encontró referencias ausentes ni identificadores duplicados. Se comprobó la sintaxis de ambos archivos JavaScript.

## Publicación y límites

Falta registrar el despliegue y repetir un recorrido desde su dirección pública. La comprobación en un teléfono físico está pendiente. La aplicación no sincroniza datos entre dispositivos o navegadores.

Este registro describe fallas y pruebas de esta construcción individual. No afirma que correspondan a las tres fallas de la actividad de octubre ni supone una aprobación del profesor para el nuevo PRD.
