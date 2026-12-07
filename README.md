# MedRepaso

**Abrir la aplicación: https://davidv907.github.io/Medrepaso/**

Aplicación web individual de David Orlando Vargas Moreno para organizar el estudio de Medicina. Incluye un banco inicial de 4 temas y 14 tarjetas con referencias consultables. El estudiante también puede escribir sus preguntas, respuestas y referencias del material de clase.

## Funciones del PRD

1. Crear, editar y eliminar temas con asignatura y fecha del parcial.
2. Gestionar tarjetas con pregunta, respuesta y referencia dentro de cada tema.
3. Practicar con respuesta oculta, revelarla y marcar «Lo recordé» o «Debo repasarlo».
4. Consultar pendientes, filtrarlos por asignatura y resolverlos conservando la tarjeta.
5. Consultar cantidades reales de temas, tarjetas y pendientes.

## Cómo usarla

Para empezar de inmediato, pulsa **Comenzar repaso rápido**, intenta responder antes de pulsar **Mostrar respuesta** y registra tu autoevaluación. La referencia de cada tarjeta permite abrir su fuente. **Pendientes** contiene solo tarjetas cuya última marca es **Debo repasarlo**.

En **Mis temas** encontrarás tejido epitelial (4 tarjetas), tejido conectivo y cartílago (3), desarrollo embrionario temprano (3) e inmunidad innata y adaptativa (4). Sus fechas están **Por definir**: usa **Editar** para introducir las fechas reales de tus parciales. Puedes modificar o eliminar estas tarjetas y añadir tus propios temas y materiales.

Los datos se conservan en el navegador usado. No hay cuenta ni sincronización entre computador y celular. Borrar los datos del navegador puede borrar lo guardado. El banco se incorpora una sola vez por navegador: se conservan los datos previos y no reaparecen las tarjetas que elimines. No se generan respuestas médicas durante el uso de la app.

## Fuentes del contenido inicial

Resúmenes breves redactados para repasar, con referencias consultadas el 6 de diciembre de 2026. No constituyen el temario completo ni una revisión docente. Las fuentes originales están en inglés:

- [OpenStax, Anatomy and Physiology 2e, §4.2: Epithelial Tissue](https://openstax.org/books/anatomy-and-physiology-2e/pages/4-2-epithelial-tissue).
- [OpenStax, §4.3: Connective Tissue Supports and Protects](https://openstax.org/books/anatomy-and-physiology-2e/pages/4-3-connective-tissue-supports-and-protects).
- [OpenStax, §28.2: Embryonic Development](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development).
- [NIH / NIGMS, Kimberly Smith (2023): What Is the Immune System?](https://www.nigms.nih.gov/biobeat/2023/12/what-is-the-immune-system).

**Prototipo académico de estudio:** no diagnostica ni recomienda tratamientos. No introduzcas información de pacientes. Contrasta tus tarjetas con el material de clase.

## Desarrollo y comprobación

HTML, CSS y JavaScript sin dependencias externas. Estilos en `css/styles.css`; interfaz y almacenamiento en `js/app.js` y `js/storage.js`; banco en `js/starter-data.js`; enlaces de referencias en `js/references.js`.

Para servirla con Python, desde la carpeta del proyecto:

```sh
python -m http.server 8765
```

Abre `http://localhost:8765/`. Pruebas de almacenamiento con Node.js:

```sh
node --test storage.test.cjs references.test.cjs
```

El alcance está en [PRD_MedRepaso.md](PRD_MedRepaso.md), los recorridos en [PLAN_DE_PRUEBAS.md](PLAN_DE_PRUEBAS.md) y los resultados observados en [VERIFICACION.md](VERIFICACION.md).

## Publicación

Publicada en GitHub Pages desde `main`, carpeta raíz. Los recursos usan rutas relativas bajo `/Medrepaso/`. Se comprobó un recorrido completo en la dirección pública desde una ventana privada de Edge. La prueba en un teléfono físico se registra por separado de la emulación móvil.
