# MedRepaso

Aplicación web individual de David Orlando Vargas Moreno para organizar el estudio de Medicina. El estudiante escribe sus preguntas, respuestas y referencias del material de clase.

## Funciones del PRD

1. Crear, editar y eliminar temas con asignatura y fecha del parcial.
2. Gestionar tarjetas con pregunta, respuesta y referencia dentro de cada tema.
3. Practicar con respuesta oculta, revelarla y marcar «Lo recordé» o «Debo repasarlo».
4. Consultar pendientes, filtrarlos por asignatura y resolverlos conservando la tarjeta.
5. Consultar cantidades reales de temas, tarjetas y pendientes.

## Cómo usarla

Empieza en **Mis temas**, guarda un tema y entra en **Tarjetas**. Añade una pregunta con respuesta y referencia. En **Practicar**, elige una asignatura o tema y comienza. Intenta responder antes de pulsar **Mostrar respuesta**; después registra tu autoevaluación. **Pendientes** contiene solo tarjetas cuya última marca es **Debo repasarlo**.

Los datos se conservan en el navegador usado. No hay cuenta ni sincronización entre computador y celular. Borrar los datos del navegador puede borrar lo guardado. La aplicación comienza vacía y no genera contenido médico.

**Prototipo académico de estudio:** no diagnostica ni recomienda tratamientos. No introduzcas información de pacientes. Contrasta tus tarjetas con el material de clase.

## Desarrollo y comprobación

HTML, CSS y JavaScript sin dependencias externas. Estilos en `css/styles.css`; interfaz y almacenamiento en `js/app.js` y `js/storage.js`.

Para servirla con Python, desde la carpeta del proyecto:

```sh
python -m http.server 8765
```

Abre `http://localhost:8765/`. Pruebas de almacenamiento con Node.js:

```sh
node --test storage.test.cjs
```

El alcance está en [PRD_MedRepaso.md](PRD_MedRepaso.md), los recorridos en [PLAN_DE_PRUEBAS.md](PLAN_DE_PRUEBAS.md) y los resultados observados en [VERIFICACION.md](VERIFICACION.md).

## Publicación

Preparada para GitHub Pages desde `main`, carpeta raíz. Los recursos usan rutas relativas para funcionar bajo `/Medrepaso/`. La dirección pública debe comprobarse cuando termine el despliegue.
