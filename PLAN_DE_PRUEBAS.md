# MedRepaso: plan de construcción y comprobación

## Alcance de la primera versión

Aplicación web individual para organizar el estudio de Medicina, sin cuentas ni sincronización. El estudiante escribe y verifica el contenido. El navegador conserva los temas, las tarjetas y su última autoevaluación.

La carpeta principal indicada por David es `C:\Users\estud\Desktop\carpeta ia 2027`. La aplicación está en la subcarpeta `MedRepaso`; el documento Word original se conserva junto a ella.

## Secuencia

1. Comprobar el PRD y el repositorio existente `Davidv907/Medrepaso`.
2. Revisar el plan en Antigravity antes de implementar.
3. Construir y probar temas, tarjetas, práctica, pendientes y progreso, en ese orden.
4. Registrar errores observados y comprobar cada corrección.
5. Subir los archivos a `main` y activar GitHub Pages.
6. Repetir las pruebas desde la dirección pública en computador y en el celular. La vista móvil simulada se registra por separado de una prueba en un dispositivo real.

## Pruebas de aceptación

| Función | Recorrido | Resultado esperado |
|---|---|---|
| Temas | Crear un tema con nombre, asignatura y fecha; editarlo; recargar; eliminar un tema temporal | Campos correctos, persistencia y eliminación efectiva |
| Tarjetas | Crear pregunta, respuesta y referencia dentro de un tema; editar; recargar; eliminar una tarjeta temporal | Relación con el tema correcta y datos persistentes |
| Práctica | Abrir tarjeta; revelar respuesta; marcar Debo repasarlo; después Lo recordé | Respuesta oculta al inicio y última marca persistente |
| Pendientes | Marcar tarjetas de dos asignaturas; filtrar cada asignatura; cambiar una marca a Lo recordé | Solo aparecen las tarjetas pendientes de la asignatura elegida |
| Progreso | Crear y eliminar registros; repetir una marca; cambiar de marca; recargar | Conteos reales, sin duplicados y sin valores negativos |
| Integridad | Eliminar un tema temporal que tiene tarjetas | No quedan tarjetas sin tema ni pendientes de tarjetas eliminadas |
| Validación | Enviar formularios vacíos o con espacios | Mensajes comprensibles; no se crean registros incompletos |
| Seguridad de texto | Guardar una pregunta con etiquetas HTML escritas como texto | Se muestra texto literal; no se ejecuta código |
| Navegación | Abrir diálogos con teclado, guardar, cancelar y cerrar | Controles con etiquetas y foco accesible |
| Publicación | Abrir la dirección pública, recargar y recorrer las cinco funciones | Funciona bajo /Medrepaso/ con sus estilos y archivos |
| Móvil | Probar a 390 px y a 360 px de ancho; repetir en un celular real cuando esté disponible | Sin controles fuera de pantalla; formularios y navegación utilizables |

## Registro de resultados

Este archivo es un plan, no afirma que las pruebas hayan pasado. Los resultados se anotarán después de realizarlas, con fecha, entorno, pasos, resultado observado y corrección cuando corresponda.

Los datos de prueba serán ficticios y estarán identificados como tales. No se usarán historias clínicas ni datos de pacientes.
