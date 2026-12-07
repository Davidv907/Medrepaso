(function () {
  "use strict";

  var storage = window.MedRepasoStorage;
  var errorBancoInicial = "";

  var navButtons = Array.prototype.slice.call(document.querySelectorAll(".nav-btn[data-nav]"));
  var goButtons = Array.prototype.slice.call(document.querySelectorAll("[data-go]"));
  var viewSections = Array.prototype.slice.call(document.querySelectorAll(".view-section[data-view]"));

  var btnRepasoRapido = document.getElementById("btn-repaso-rapido");
  var inicioTotalTemas = document.getElementById("inicio-total-temas");
  var inicioTotalTarjetas = document.getElementById("inicio-total-tarjetas");
  var inicioTotalPendientes = document.getElementById("inicio-total-pendientes");
  var inicioListaTemas = document.getElementById("inicio-lista-temas");
  var alertaAlmacenamiento = document.getElementById("alerta-almacenamiento");

  var temaForm = document.getElementById("tema-form");
  var temaFormTitulo = document.getElementById("tema-form-titulo");
  var inputTemaId = document.getElementById("tema-id");
  var inputTemaNombre = document.getElementById("tema-nombre");
  var inputTemaAsignatura = document.getElementById("tema-asignatura");
  var inputTemaFecha = document.getElementById("tema-fecha");
  var errorNombre = document.getElementById("error-tema-nombre");
  var errorAsignatura = document.getElementById("error-tema-asignatura");
  var errorFecha = document.getElementById("error-tema-fecha");
  var temaFormFeedback = document.getElementById("tema-form-feedback");
  var btnGuardarTema = document.getElementById("btn-guardar-tema");
  var btnCancelarEdicion = document.getElementById("btn-cancelar-edicion");
  var listaTemas = document.getElementById("lista-temas");
  var contadorListaTemas = document.getElementById("temas-contador-lista");

  var btnVolverTemas = document.getElementById("btn-volver-temas");
  var tarjetasTemaTitulo = document.getElementById("tarjetas-tema-titulo");
  var tarjetasTemaAsignatura = document.getElementById("tarjetas-tema-asignatura");
  var tarjetasTemaEstadoFecha = document.getElementById("tarjetas-tema-estado-fecha");
  var tarjetasTemaFecha = document.getElementById("tarjetas-tema-fecha");
  var tarjetasContadorLista = document.getElementById("tarjetas-contador-lista");
  var tarjetasPendientesLista = document.getElementById("tarjetas-pendientes-lista");

  var tarjetaForm = document.getElementById("tarjeta-form");
  var tarjetaFormTitulo = document.getElementById("tarjeta-form-titulo");
  var inputTarjetaId = document.getElementById("tarjeta-id");
  var inputTarjetaPregunta = document.getElementById("tarjeta-pregunta");
  var inputTarjetaRespuesta = document.getElementById("tarjeta-respuesta");
  var inputTarjetaReferencia = document.getElementById("tarjeta-referencia");
  var errorTarjetaPregunta = document.getElementById("error-tarjeta-pregunta");
  var errorTarjetaRespuesta = document.getElementById("error-tarjeta-respuesta");
  var errorTarjetaReferencia = document.getElementById("error-tarjeta-referencia");
  var tarjetaFormFeedback = document.getElementById("tarjeta-form-feedback");
  var btnGuardarTarjeta = document.getElementById("btn-guardar-tarjeta");
  var btnCancelarEdicionTarjeta = document.getElementById("btn-cancelar-edicion-tarjeta");
  var listaTarjetas = document.getElementById("lista-tarjetas");

  var practicaConfig = document.getElementById("practica-config");
  var practicaFiltroAsignatura = document.getElementById("practica-filtro-asignatura");
  var practicaFiltroTema = document.getElementById("practica-filtro-tema");
  var practicaDisponiblesTexto = document.getElementById("practica-disponibles-texto");
  var btnEmpezarPractica = document.getElementById("btn-empezar-practica");
  var practicaEstadoVacio = document.getElementById("practica-estado-vacio");
  var practicaVacioTitulo = document.getElementById("practica-vacio-titulo");
  var practicaVacioTexto = document.getElementById("practica-vacio-texto");
  var btnPracticaLimpiarFiltros = document.getElementById("btn-practica-limpiar-filtros");

  var practicaSesion = document.getElementById("practica-sesion");
  var practicaTarjetaAsignatura = document.getElementById("practica-tarjeta-asignatura");
  var practicaTarjetaTema = document.getElementById("practica-tarjeta-tema");
  var practicaUltimaMarca = document.getElementById("practica-ultima-marca");
  var practicaProgreso = document.getElementById("practica-progreso");
  var btnSalirPractica = document.getElementById("btn-salir-practica");
  var practicaPregunta = document.getElementById("practica-pregunta");
  var practicaBloqueRevelar = document.getElementById("practica-bloque-revelar");
  var btnMostrarRespuesta = document.getElementById("btn-mostrar-respuesta");
  var practicaBloqueRespuesta = document.getElementById("practica-bloque-respuesta");
  var practicaRespuesta = document.getElementById("practica-respuesta");
  var practicaReferencia = document.getElementById("practica-referencia");
  var practicaError = document.getElementById("practica-error");
  var practicaBloqueEvaluacion = document.getElementById("practica-bloque-evaluacion");
  var btnMarcarRecordado = document.getElementById("btn-marcar-recordado");
  var btnMarcarRepasar = document.getElementById("btn-marcar-repasar");

  var practicaResumen = document.getElementById("practica-resumen");
  var practicaResumenContexto = document.getElementById("practica-resumen-contexto");
  var practicaResumenTotal = document.getElementById("practica-resumen-total");
  var practicaResumenRecordadas = document.getElementById("practica-resumen-recordadas");
  var practicaResumenRepasar = document.getElementById("practica-resumen-repasar");
  var btnRepetirPractica = document.getElementById("btn-repetir-practica");
  var btnNuevaSeleccionPractica = document.getElementById("btn-nueva-seleccion-practica");

  var navPendientesContador = document.getElementById("nav-pendientes-contador");
  var pendientesFiltroAsignatura = document.getElementById("pendientes-filtro-asignatura");
  var pendientesContadorFiltro = document.getElementById("pendientes-contador-filtro");
  var pendientesEstadoVacio = document.getElementById("pendientes-estado-vacio");
  var pendientesVacioTitulo = document.getElementById("pendientes-vacio-titulo");
  var pendientesVacioTexto = document.getElementById("pendientes-vacio-texto");
  var btnPendientesVerTodas = document.getElementById("btn-pendientes-ver-todas");
  var listaPendientes = document.getElementById("lista-pendientes");

  var dialogEliminar = document.getElementById("modal-confirmar-eliminar");
  var dialogTitulo = document.getElementById("modal-eliminar-titulo");
  var dialogDescripcion = document.getElementById("modal-eliminar-descripcion");
  var btnCancelarEliminar = document.getElementById("btn-cancelar-eliminar");
  var btnConfirmarEliminar = document.getElementById("btn-confirmar-eliminar");

  var anuncioEstado = document.getElementById("anuncio-estado");

  var state = {
    vistaActual: "inicio",
    editingTemaId: null,
    selectedTemaId: null,
    editingTarjetaId: null,
    pendingDeleteType: null,
    pendingDeleteId: null,
    lastDeleteTrigger: null,
    practica: {
      modo: "config",
      asignaturaFiltro: "",
      temaIdFiltro: "",
      cola: [],
      indice: 0,
      respuestaRevelada: false,
      recordadas: 0,
      repasar: 0
    },
    pendientes: {
      asignaturaFiltro: "",
      reveladas: {}
    }
  };

  function anunciar(mensaje) {
    anuncioEstado.textContent = "";
    window.setTimeout(function () {
      anuncioEstado.textContent = mensaje;
    }, 20);
  }

  /**
   * Analiza una fecha YYYY-MM-DD en horario local sin desfase UTC.
   */
  function parseLocalDate(fechaTexto) {
    if (typeof fechaTexto !== "string") {
      return null;
    }
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fechaTexto.trim());
    if (!match) {
      return null;
    }
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    var date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function formatearFechaLocal(fechaTexto) {
    if (!fechaTexto) {
      return "Por definir";
    }
    var fecha = parseLocalDate(fechaTexto);
    if (!fecha) {
      return fechaTexto;
    }
    try {
      return new Intl.DateTimeFormat("es-CO", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(fecha);
    } catch (_error) {
      return fechaTexto;
    }
  }

  function obtenerEstadoFecha(fechaTexto) {
    if (!fechaTexto) {
      return { texto: "Añade la fecha del parcial", clase: "" };
    }
    var fechaParcial = parseLocalDate(fechaTexto);
    if (!fechaParcial) {
      return { texto: "Fecha registrada", clase: "" };
    }

    var ahora = new Date();
    var hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    var diffMs = fechaParcial.getTime() - hoy.getTime();
    var diffDias = Math.round(diffMs / 86400000);

    if (diffDias === 0) {
      return { texto: "Parcial hoy", clase: "is-soon" };
    }
    if (diffDias === 1) {
      return { texto: "Falta 1 día", clase: "is-soon" };
    }
    if (diffDias > 1 && diffDias <= 7) {
      return { texto: "Faltan " + diffDias + " días", clase: "is-soon" };
    }
    if (diffDias > 7) {
      return { texto: "Faltan " + diffDias + " días", clase: "" };
    }
    if (diffDias === -1) {
      return { texto: "Fue ayer", clase: "is-past" };
    }
    return { texto: "Pasó hace " + Math.abs(diffDias) + " días", clase: "is-past" };
  }

  function ordenarTemasPorFecha(temas) {
    return temas.slice().sort(function (a, b) {
      var fechaA = parseLocalDate(a.fechaParcial);
      var fechaB = parseLocalDate(b.fechaParcial);
      var tiempoA = fechaA ? fechaA.getTime() : Number.MAX_SAFE_INTEGER;
      var tiempoB = fechaB ? fechaB.getTime() : Number.MAX_SAFE_INTEGER;

      if (tiempoA !== tiempoB) {
        return tiempoA - tiempoB;
      }
      return a.nombre.localeCompare(b.nombre, "es");
    });
  }

  function formatearConteo(cantidad, singular, plural) {
    return cantidad === 1 ? "1 " + singular : cantidad + " " + plural;
  }

  function resumirTexto(texto, maximo) {
    if (texto.length <= maximo) {
      return texto;
    }
    return texto.slice(0, maximo - 1).trimEnd() + "…";
  }

  function obtenerInfoUltimaMarca(ultimaMarca) {
    if (ultimaMarca === "recordado") {
      return { texto: "Última marca: Lo recordé", clase: "is-recordado" };
    }
    if (ultimaMarca === "repasar") {
      return { texto: "Última marca: Debo repasarlo", clase: "is-repasar" };
    }
    return { texto: "Sin practicar", clase: "" };
  }

  function cambiarVista(nombreVista) {
    state.vistaActual = nombreVista;

    viewSections.forEach(function (section) {
      var coincide = section.getAttribute("data-view") === nombreVista;
      section.hidden = !coincide;
    });

    var navActivo = nombreVista === "tarjetas" ? "temas" : nombreVista;
    navButtons.forEach(function (btn) {
      var activo = btn.getAttribute("data-nav") === navActivo;
      btn.classList.toggle("is-active", activo);
      if (activo) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    window.scrollTo(0, 0);
  }

  function limpiarErrorCampo(input, errorEl) {
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function mostrarErrorCampo(input, errorEl, mensaje) {
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = mensaje;
    errorEl.hidden = false;
  }

  function limpiarErroresTema() {
    limpiarErrorCampo(inputTemaNombre, errorNombre);
    limpiarErrorCampo(inputTemaAsignatura, errorAsignatura);
    limpiarErrorCampo(inputTemaFecha, errorFecha);
  }

  function limpiarErroresTarjeta() {
    limpiarErrorCampo(inputTarjetaPregunta, errorTarjetaPregunta);
    limpiarErrorCampo(inputTarjetaRespuesta, errorTarjetaRespuesta);
    limpiarErrorCampo(inputTarjetaReferencia, errorTarjetaReferencia);
  }

  function mostrarFeedback(elemento, mensaje, esError) {
    elemento.textContent = mensaje;
    elemento.hidden = false;
    elemento.style.color = esError ? "var(--danger)" : "var(--green)";
    elemento.style.backgroundColor = esError ? "var(--danger-soft)" : "var(--green-soft)";
    elemento.style.borderColor = esError ? "var(--danger-border)" : "var(--green-border)";
  }

  function ocultarFeedback(elemento) {
    elemento.textContent = "";
    elemento.hidden = true;
  }

  function salirModoEdicionTema() {
    state.editingTemaId = null;
    inputTemaId.value = "";
    temaForm.reset();
    limpiarErroresTema();
    temaFormTitulo.textContent = "Nuevo tema";
    btnGuardarTema.textContent = "Guardar tema";
    btnCancelarEdicion.hidden = true;
  }

  function iniciarEdicionTema(tema) {
    state.editingTemaId = tema.id;
    inputTemaId.value = tema.id;
    inputTemaNombre.value = tema.nombre;
    inputTemaAsignatura.value = tema.asignatura;
    inputTemaFecha.value = tema.fechaParcial;

    limpiarErroresTema();
    ocultarFeedback(temaFormFeedback);
    temaFormTitulo.textContent = "Editar tema";
    btnGuardarTema.textContent = "Guardar cambios";
    btnCancelarEdicion.hidden = false;

    renderTodo();
    inputTemaNombre.focus();
  }

  function salirModoEdicionTarjeta() {
    state.editingTarjetaId = null;
    inputTarjetaId.value = "";
    tarjetaForm.reset();
    limpiarErroresTarjeta();
    tarjetaFormTitulo.textContent = "Nueva tarjeta";
    btnGuardarTarjeta.textContent = "Guardar tarjeta";
    btnCancelarEdicionTarjeta.hidden = true;
  }

  function iniciarEdicionTarjeta(tarjeta) {
    state.editingTarjetaId = tarjeta.id;
    inputTarjetaId.value = tarjeta.id;
    inputTarjetaPregunta.value = tarjeta.pregunta;
    inputTarjetaRespuesta.value = tarjeta.respuesta;
    inputTarjetaReferencia.value = tarjeta.referencia;

    limpiarErroresTarjeta();
    ocultarFeedback(tarjetaFormFeedback);
    tarjetaFormTitulo.textContent = "Editar tarjeta";
    btnGuardarTarjeta.textContent = "Guardar cambios";
    btnCancelarEdicionTarjeta.hidden = false;

    renderVistaTarjetas();
    inputTarjetaPregunta.focus();
  }

  function validarFormularioTema() {
    limpiarErroresTema();
    var primerInvalido = null;

    var nombre = inputTemaNombre.value.trim();
    var asignatura = inputTemaAsignatura.value.trim();
    var fechaParcial = inputTemaFecha.value.trim();

    if (!nombre) {
      mostrarErrorCampo(
        inputTemaNombre,
        errorNombre,
        "Escribe el nombre del tema (no puede quedar vacío)."
      );
      primerInvalido = primerInvalido || inputTemaNombre;
    }

    if (!asignatura) {
      mostrarErrorCampo(
        inputTemaAsignatura,
        errorAsignatura,
        "Indica la asignatura del tema (no puede quedar vacía)."
      );
      primerInvalido = primerInvalido || inputTemaAsignatura;
    }

    if (!fechaParcial) {
      mostrarErrorCampo(
        inputTemaFecha,
        errorFecha,
        "Selecciona la fecha del parcial."
      );
      primerInvalido = primerInvalido || inputTemaFecha;
    } else if (!parseLocalDate(fechaParcial)) {
      mostrarErrorCampo(
        inputTemaFecha,
        errorFecha,
        "Ingresa una fecha válida."
      );
      primerInvalido = primerInvalido || inputTemaFecha;
    }

    if (primerInvalido) {
      primerInvalido.focus();
      return null;
    }

    return {
      nombre: nombre,
      asignatura: asignatura,
      fechaParcial: fechaParcial
    };
  }

  function validarFormularioTarjeta() {
    limpiarErroresTarjeta();
    var primerInvalido = null;

    var pregunta = inputTarjetaPregunta.value.trim();
    var respuesta = inputTarjetaRespuesta.value.trim();
    var referencia = inputTarjetaReferencia.value.trim();

    if (!pregunta) {
      mostrarErrorCampo(
        inputTarjetaPregunta,
        errorTarjetaPregunta,
        "Escribe la pregunta de la tarjeta (no puede quedar vacía)."
      );
      primerInvalido = primerInvalido || inputTarjetaPregunta;
    }

    if (!respuesta) {
      mostrarErrorCampo(
        inputTarjetaRespuesta,
        errorTarjetaRespuesta,
        "Escribe la respuesta de la tarjeta (no puede quedar vacía)."
      );
      primerInvalido = primerInvalido || inputTarjetaRespuesta;
    }

    if (!referencia) {
      mostrarErrorCampo(
        inputTarjetaReferencia,
        errorTarjetaReferencia,
        "Indica la fuente o referencia (no puede quedar vacía)."
      );
      primerInvalido = primerInvalido || inputTarjetaReferencia;
    }

    if (primerInvalido) {
      primerInvalido.focus();
      return null;
    }

    return {
      pregunta: pregunta,
      respuesta: respuesta,
      referencia: referencia
    };
  }

  function crearBadgeFecha(fechaParcial) {
    var estadoFecha = obtenerEstadoFecha(fechaParcial);
    var span = document.createElement("span");
    span.className = "date-status-badge" + (estadoFecha.clase ? " " + estadoFecha.clase : "");
    span.textContent = estadoFecha.texto;
    return span;
  }

  function contarTarjetasPorTemaMap(tarjetas) {
    var mapa = {};
    tarjetas.forEach(function (tarjeta) {
      mapa[tarjeta.temaId] = (mapa[tarjeta.temaId] || 0) + 1;
    });
    return mapa;
  }

  function abrirTarjetasDeTema(temaId) {
    var tema = storage.getTemaById(temaId);
    if (!tema) {
      return;
    }
    state.selectedTemaId = tema.id;
    salirModoEdicionTarjeta();
    ocultarFeedback(tarjetaFormFeedback);
    renderVistaTarjetas();
    cambiarVista("tarjetas");
    inputTarjetaPregunta.focus();
  }

  function obtenerAsignaturasUnicas(temas) {
    var vistas = {};
    var lista = [];
    temas.forEach(function (tema) {
      if (!vistas[tema.asignatura]) {
        vistas[tema.asignatura] = true;
        lista.push(tema.asignatura);
      }
    });
    return lista.sort(function (a, b) {
      return a.localeCompare(b, "es");
    });
  }

  function obtenerTarjetasFiltradasPractica(asignatura, temaId) {
    var temasOrdenados = ordenarTemasPorFecha(storage.getTemas());
    var ordenTema = {};
    var temasPorId = {};

    temasOrdenados.forEach(function (tema, index) {
      temasPorId[tema.id] = tema;
      ordenTema[tema.id] = index;
    });

    var filtradas = storage.getTarjetas().filter(function (tarjeta) {
      var tema = temasPorId[tarjeta.temaId];
      if (!tema) {
        return false;
      }
      if (temaId) {
        return tarjeta.temaId === temaId;
      }
      if (asignatura) {
        return tema.asignatura === asignatura;
      }
      return true;
    });

    return filtradas.sort(function (a, b) {
      var ordA = ordenTema[a.temaId];
      var ordB = ordenTema[b.temaId];
      if (ordA !== ordB) {
        return ordA - ordB;
      }
      return (a.creadoEn || "").localeCompare(b.creadoEn || "");
    });
  }

  function renderFiltrosPractica(temasOrdenados, todasTarjetas) {
    var asignaturas = obtenerAsignaturasUnicas(temasOrdenados);
    if (state.practica.asignaturaFiltro && asignaturas.indexOf(state.practica.asignaturaFiltro) === -1) {
      state.practica.asignaturaFiltro = "";
    }

    practicaFiltroAsignatura.innerHTML = "";
    var opcionTodasAsig = document.createElement("option");
    opcionTodasAsig.value = "";
    opcionTodasAsig.textContent = "Todas";
    practicaFiltroAsignatura.appendChild(opcionTodasAsig);

    asignaturas.forEach(function (asig) {
      var opt = document.createElement("option");
      opt.value = asig;
      opt.textContent = asig;
      practicaFiltroAsignatura.appendChild(opt);
    });
    practicaFiltroAsignatura.value = state.practica.asignaturaFiltro;

    var temasParaFiltro = temasOrdenados.filter(function (tema) {
      return !state.practica.asignaturaFiltro || tema.asignatura === state.practica.asignaturaFiltro;
    });

    var existeTemaFiltro = temasParaFiltro.some(function (tema) {
      return tema.id === state.practica.temaIdFiltro;
    });
    if (state.practica.temaIdFiltro && !existeTemaFiltro) {
      state.practica.temaIdFiltro = "";
    }

    practicaFiltroTema.innerHTML = "";
    var opcionTodosTemas = document.createElement("option");
    opcionTodosTemas.value = "";
    opcionTodosTemas.textContent = "Todos";
    practicaFiltroTema.appendChild(opcionTodosTemas);

    temasParaFiltro.forEach(function (tema) {
      var opt = document.createElement("option");
      opt.value = tema.id;
      opt.textContent = state.practica.asignaturaFiltro
        ? tema.nombre
        : tema.nombre + " (" + tema.asignatura + ")";
      practicaFiltroTema.appendChild(opt);
    });
    practicaFiltroTema.value = state.practica.temaIdFiltro;

    var disponibles = obtenerTarjetasFiltradasPractica(
      state.practica.asignaturaFiltro,
      state.practica.temaIdFiltro
    );
    var cantidad = disponibles.length;

    practicaDisponiblesTexto.textContent =
      "Tarjetas disponibles: " + formatearConteo(cantidad, "tarjeta", "tarjetas");
    btnEmpezarPractica.textContent = "Empezar práctica (" + cantidad + ")";
    btnEmpezarPractica.disabled = cantidad === 0;

    if (todasTarjetas.length === 0) {
      practicaEstadoVacio.hidden = false;
      practicaVacioTitulo.textContent = "No hay tarjetas para practicar";
      practicaVacioTexto.textContent =
        "Crea primero un tema y añade al menos una tarjeta en «Mis temas».";
      btnPracticaLimpiarFiltros.hidden = true;
    } else if (cantidad === 0) {
      practicaEstadoVacio.hidden = false;
      practicaVacioTitulo.textContent = "No hay tarjetas en esta selección";
      practicaVacioTexto.textContent =
        "La asignatura o tema seleccionado aún no tiene tarjetas. Cambia el filtro o añade tarjetas desde «Mis temas».";
      btnPracticaLimpiarFiltros.hidden = false;
    } else {
      practicaEstadoVacio.hidden = true;
    }
  }

  function renderPanelesPractica(temasOrdenados, todasTarjetas) {
    renderFiltrosPractica(temasOrdenados, todasTarjetas);

    if (state.practica.modo === "sesion") {
      var tarjetaActual = state.practica.cola[state.practica.indice];
      var temaActual = tarjetaActual ? storage.getTemaById(tarjetaActual.temaId) : null;

      if (!tarjetaActual || !temaActual) {
        state.practica.modo = "config";
      } else {
        practicaConfig.hidden = true;
        practicaResumen.hidden = true;
        practicaSesion.hidden = false;

        practicaTarjetaAsignatura.textContent = temaActual.asignatura;
        practicaTarjetaTema.textContent = temaActual.nombre;

        var infoMarca = obtenerInfoUltimaMarca(tarjetaActual.ultimaMarca);
        practicaUltimaMarca.textContent = infoMarca.texto;
        practicaUltimaMarca.className = "mark-badge" + (infoMarca.clase ? " " + infoMarca.clase : "");

        practicaProgreso.textContent =
          "Tarjeta " + (state.practica.indice + 1) + " de " + state.practica.cola.length;
        practicaPregunta.textContent = tarjetaActual.pregunta;
        practicaRespuesta.textContent = tarjetaActual.respuesta;
        window.MedRepasoReferences.render(practicaReferencia, tarjetaActual.referencia);

        var revelada = state.practica.respuestaRevelada;
        practicaBloqueRevelar.hidden = revelada;
        practicaBloqueRespuesta.hidden = !revelada;
        practicaBloqueEvaluacion.hidden = !revelada;
        return;
      }
    }

    if (state.practica.modo === "resumen") {
      practicaConfig.hidden = true;
      practicaSesion.hidden = true;
      practicaResumen.hidden = false;

      var totalSesion = state.practica.cola.length;
      practicaResumenTotal.textContent = String(totalSesion);
      practicaResumenRecordadas.textContent = String(state.practica.recordadas);
      practicaResumenRepasar.textContent = String(state.practica.repasar);
      practicaResumenContexto.textContent = describirSeleccionPractica(
        state.practica.asignaturaFiltro,
        state.practica.temaIdFiltro
      );
      return;
    }

    practicaConfig.hidden = false;
    practicaSesion.hidden = true;
    practicaResumen.hidden = true;
  }

  function describirSeleccionPractica(asignatura, temaId) {
    if (temaId) {
      var tema = storage.getTemaById(temaId);
      if (tema) {
        return "Tema practicado: " + tema.nombre + " (" + tema.asignatura + ").";
      }
    }
    if (asignatura) {
      return "Asignatura practicada: " + asignatura + ".";
    }
    return "Selección practicada: todas las asignaturas y temas.";
  }

  function iniciarSesionPractica(asignatura, temaId) {
    var cola = obtenerTarjetasFiltradasPractica(asignatura, temaId);
    state.practica.asignaturaFiltro = asignatura;
    state.practica.temaIdFiltro = temaId;
    ocultarFeedback(practicaError);

    if (cola.length === 0) {
      state.practica.modo = "config";
      state.practica.cola = [];
      state.practica.indice = 0;
      state.practica.respuestaRevelada = false;
      renderTodo();
      cambiarVista("practicar");
      practicaFiltroAsignatura.focus();
      return;
    }

    state.practica.modo = "sesion";
    state.practica.cola = cola;
    state.practica.indice = 0;
    state.practica.respuestaRevelada = false;
    state.practica.recordadas = 0;
    state.practica.repasar = 0;

    renderTodo();
    cambiarVista("practicar");
    btnMostrarRespuesta.focus();
  }

  function practicarDesdeAccesoDirecto(asignatura, temaId) {
    iniciarSesionPractica(asignatura, temaId);
  }

  function revelarRespuestaPractica() {
    if (state.practica.modo !== "sesion") {
      return;
    }
    state.practica.respuestaRevelada = true;
    ocultarFeedback(practicaError);
    renderTodo();
    btnMarcarRecordado.focus();
  }

  function autoevaluarTarjetaActual(marca) {
    if (state.practica.modo !== "sesion" || !state.practica.respuestaRevelada) {
      return;
    }

    var tarjetaActual = state.practica.cola[state.practica.indice];
    if (!tarjetaActual) {
      return;
    }

    ocultarFeedback(practicaError);
    var actualizada = storage.marcarTarjeta(tarjetaActual.id, marca);
    if (!actualizada) {
      practicaError.textContent =
        "No se pudo guardar tu autoevaluación en este navegador. Intenta nuevamente.";
      practicaError.hidden = false;
      anunciar("Error al guardar la autoevaluación.");
      return;
    }

    state.practica.cola[state.practica.indice] = actualizada;
    if (marca === "recordado") {
      state.practica.recordadas += 1;
    } else {
      state.practica.repasar += 1;
    }

    state.practica.indice += 1;
    state.practica.respuestaRevelada = false;

    if (state.practica.indice >= state.practica.cola.length) {
      state.practica.modo = "resumen";
      renderTodo();
      anunciar("Sesión de práctica completada.");
      btnRepetirPractica.focus();
    } else {
      renderTodo();
      anunciar("Autoevaluación guardada. Siguiente tarjeta.");
      btnMostrarRespuesta.focus();
    }
  }

  function crearBadgePendientes(cantidad) {
    var badge = document.createElement("span");
    badge.className = "pending-count-badge" + (cantidad === 0 ? " is-zero" : "");
    badge.textContent = formatearConteo(cantidad, "por repasar", "por repasar");
    return badge;
  }

  function renderInicio(temasOrdenados, todasTarjetas, conteoPorTema, pendientesPorTema) {
    var totalPendientes = todasTarjetas.filter(function (tarjeta) {
      return tarjeta.ultimaMarca === "repasar";
    }).length;

    inicioTotalTemas.textContent = String(temasOrdenados.length);
    inicioTotalTarjetas.textContent = String(todasTarjetas.length);
    inicioTotalPendientes.textContent = String(totalPendientes);
    inicioListaTemas.innerHTML = "";

    if (temasOrdenados.length === 0) {
      var vacio = document.createElement("div");
      vacio.className = "card empty-state";

      var tituloVacio = document.createElement("h3");
      tituloVacio.textContent = "Aún no has registrado temas";

      var textoVacio = document.createElement("p");
      textoVacio.textContent = "Entra a «Mis temas» para añadir tu primer tema con su asignatura y fecha de parcial.";

      vacio.appendChild(tituloVacio);
      vacio.appendChild(textoVacio);
      inicioListaTemas.appendChild(vacio);
      return;
    }

    temasOrdenados.forEach(function (tema) {
      var cantidadTarjetas = conteoPorTema[tema.id] || 0;
      var item = document.createElement("article");
      item.className = "card preview-item";

      var info = document.createElement("div");
      var meta = document.createElement("div");
      meta.className = "topic-meta";

      var badgeAsignatura = document.createElement("span");
      badgeAsignatura.className = "subject-badge";
      badgeAsignatura.textContent = tema.asignatura;

      var badgeTarjetas = document.createElement("span");
      badgeTarjetas.className = "cards-count-badge";
      badgeTarjetas.textContent = formatearConteo(cantidadTarjetas, "tarjeta", "tarjetas");

      meta.appendChild(badgeAsignatura);
      meta.appendChild(crearBadgeFecha(tema.fechaParcial));
      meta.appendChild(badgeTarjetas);
      meta.appendChild(crearBadgePendientes(pendientesPorTema[tema.id] || 0));

      var titulo = document.createElement("h3");
      titulo.className = "preview-item-title";
      titulo.textContent = tema.nombre;

      var fecha = document.createElement("p");
      fecha.className = "topic-date-text";
      fecha.textContent = "Parcial: " + formatearFechaLocal(tema.fechaParcial);

      info.appendChild(meta);
      info.appendChild(titulo);
      info.appendChild(fecha);

      var acciones = document.createElement("div");
      acciones.className = "topic-actions";

      var btnPracticar = document.createElement("button");
      btnPracticar.type = "button";
      btnPracticar.className = "btn btn-primary btn-sm";
      btnPracticar.textContent = "Practicar";
      btnPracticar.setAttribute("aria-label", "Practicar tarjetas de " + tema.nombre);
      btnPracticar.addEventListener("click", function () {
        practicarDesdeAccesoDirecto(tema.asignatura, tema.id);
      });

      var btnTarjetas = document.createElement("button");
      btnTarjetas.type = "button";
      btnTarjetas.className = "btn btn-secondary btn-sm";
      btnTarjetas.textContent = "Tarjetas";
      btnTarjetas.setAttribute("aria-label", "Abrir tarjetas de " + tema.nombre);
      btnTarjetas.addEventListener("click", function () {
        abrirTarjetasDeTema(tema.id);
      });

      acciones.appendChild(btnPracticar);
      acciones.appendChild(btnTarjetas);

      item.appendChild(info);
      item.appendChild(acciones);
      inicioListaTemas.appendChild(item);
    });
  }

  function renderListaTemas(temasOrdenados, conteoPorTema, pendientesPorTema) {
    var total = temasOrdenados.length;
    contadorListaTemas.textContent = formatearConteo(total, "tema", "temas");
    listaTemas.innerHTML = "";

    if (total === 0) {
      var vacio = document.createElement("div");
      vacio.className = "card empty-state";

      var tituloVacio = document.createElement("h3");
      tituloVacio.textContent = "No hay temas guardados todavía";

      var textoVacio = document.createElement("p");
      textoVacio.textContent = "Usa el formulario superior para agregar tu primer tema con asignatura y fecha del parcial.";

      vacio.appendChild(tituloVacio);
      vacio.appendChild(textoVacio);
      listaTemas.appendChild(vacio);
      return;
    }

    temasOrdenados.forEach(function (tema) {
      var cantidadTarjetas = conteoPorTema[tema.id] || 0;
      var card = document.createElement("article");
      card.className = "card topic-card";
      if (state.editingTemaId === tema.id) {
        card.classList.add("is-editing");
      }

      var info = document.createElement("div");
      info.className = "topic-info";

      var meta = document.createElement("div");
      meta.className = "topic-meta";

      var badgeAsignatura = document.createElement("span");
      badgeAsignatura.className = "subject-badge";
      badgeAsignatura.textContent = tema.asignatura;

      var badgeTarjetas = document.createElement("span");
      badgeTarjetas.className = "cards-count-badge";
      badgeTarjetas.textContent = formatearConteo(cantidadTarjetas, "tarjeta", "tarjetas");

      meta.appendChild(badgeAsignatura);
      meta.appendChild(crearBadgeFecha(tema.fechaParcial));
      meta.appendChild(badgeTarjetas);
      meta.appendChild(crearBadgePendientes(pendientesPorTema[tema.id] || 0));

      var titulo = document.createElement("h3");
      titulo.className = "topic-title";
      titulo.textContent = tema.nombre;

      var fechaTexto = document.createElement("p");
      fechaTexto.className = "topic-date-text";
      fechaTexto.textContent = "Fecha del parcial: " + formatearFechaLocal(tema.fechaParcial);

      info.appendChild(meta);
      info.appendChild(titulo);
      info.appendChild(fechaTexto);

      var acciones = document.createElement("div");
      acciones.className = "topic-actions";

      var btnPracticar = document.createElement("button");
      btnPracticar.type = "button";
      btnPracticar.className = "btn btn-primary btn-sm";
      btnPracticar.textContent = "Practicar";
      btnPracticar.setAttribute("aria-label", "Practicar tarjetas del tema " + tema.nombre);
      btnPracticar.addEventListener("click", function () {
        practicarDesdeAccesoDirecto(tema.asignatura, tema.id);
      });

      var btnTarjetas = document.createElement("button");
      btnTarjetas.type = "button";
      btnTarjetas.className = "btn btn-secondary btn-sm";
      btnTarjetas.textContent = "Tarjetas";
      btnTarjetas.setAttribute("aria-label", "Gestionar tarjetas del tema " + tema.nombre);
      btnTarjetas.addEventListener("click", function () {
        abrirTarjetasDeTema(tema.id);
      });

      var btnEditar = document.createElement("button");
      btnEditar.type = "button";
      btnEditar.className = "btn btn-secondary btn-sm";
      btnEditar.textContent = "Editar";
      btnEditar.setAttribute("aria-label", "Editar tema " + tema.nombre);
      btnEditar.addEventListener("click", function () {
        iniciarEdicionTema(tema);
      });

      var btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn btn-danger-outline btn-sm";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.setAttribute("aria-label", "Eliminar tema " + tema.nombre);
      btnEliminar.addEventListener("click", function () {
        abrirConfirmacionEliminar("tema", tema, btnEliminar);
      });

      acciones.appendChild(btnPracticar);
      acciones.appendChild(btnTarjetas);
      acciones.appendChild(btnEditar);
      acciones.appendChild(btnEliminar);

      card.appendChild(info);
      card.appendChild(acciones);
      listaTemas.appendChild(card);
    });
  }

  function renderVistaTarjetas() {
    if (!state.selectedTemaId) {
      return;
    }

    var tema = storage.getTemaById(state.selectedTemaId);
    if (!tema) {
      state.selectedTemaId = null;
      salirModoEdicionTarjeta();
      if (state.vistaActual === "tarjetas") {
        cambiarVista("temas");
      }
      return;
    }

    var tarjetasTema = storage.getTarjetasByTema(tema.id);
    var estadoFecha = obtenerEstadoFecha(tema.fechaParcial);

    tarjetasTemaTitulo.textContent = tema.nombre;
    tarjetasTemaAsignatura.textContent = tema.asignatura;
    tarjetasTemaEstadoFecha.textContent = estadoFecha.texto;
    tarjetasTemaEstadoFecha.className = "date-status-badge" + (estadoFecha.clase ? " " + estadoFecha.clase : "");
    tarjetasTemaFecha.textContent = "Fecha del parcial: " + formatearFechaLocal(tema.fechaParcial);
    tarjetasContadorLista.textContent = formatearConteo(tarjetasTema.length, "tarjeta", "tarjetas");
    tarjetasPendientesLista.textContent = formatearConteo(tarjetasTema.filter(function (tarjeta) {
      return tarjeta.ultimaMarca === "repasar";
    }).length, "pendiente", "pendientes");

    listaTarjetas.innerHTML = "";

    if (tarjetasTema.length === 0) {
      var vacio = document.createElement("div");
      vacio.className = "card empty-state";

      var tituloVacio = document.createElement("h3");
      tituloVacio.textContent = "Este tema aún no tiene tarjetas";

      var textoVacio = document.createElement("p");
      textoVacio.textContent = "Usa el formulario para crear la primera tarjeta con pregunta, respuesta y referencia del material de clase.";

      vacio.appendChild(tituloVacio);
      vacio.appendChild(textoVacio);
      listaTarjetas.appendChild(vacio);
      return;
    }

    tarjetasTema.forEach(function (tarjeta, indice) {
      var card = document.createElement("article");
      card.className = "card study-card";
      if (state.editingTarjetaId === tarjeta.id) {
        card.classList.add("is-editing");
      }

      var metaTarjeta = document.createElement("div");
      metaTarjeta.className = "topic-meta";
      var infoMarca = obtenerInfoUltimaMarca(tarjeta.ultimaMarca);
      var badgeMarca = document.createElement("span");
      badgeMarca.className = "mark-badge" + (infoMarca.clase ? " " + infoMarca.clase : "");
      badgeMarca.textContent = infoMarca.texto;
      metaTarjeta.appendChild(badgeMarca);

      var bloquePregunta = document.createElement("div");
      bloquePregunta.className = "study-card-block";
      var labelPregunta = document.createElement("p");
      labelPregunta.className = "study-card-label";
      labelPregunta.textContent = "Pregunta " + (indice + 1);
      var textoPregunta = document.createElement("p");
      textoPregunta.className = "study-card-text";
      textoPregunta.textContent = tarjeta.pregunta;
      bloquePregunta.appendChild(labelPregunta);
      bloquePregunta.appendChild(textoPregunta);

      var bloqueRespuesta = document.createElement("div");
      bloqueRespuesta.className = "study-card-block";
      var labelRespuesta = document.createElement("p");
      labelRespuesta.className = "study-card-label study-card-label-green";
      labelRespuesta.textContent = "Respuesta";
      var textoRespuesta = document.createElement("p");
      textoRespuesta.className = "study-card-text";
      textoRespuesta.textContent = tarjeta.respuesta;
      bloqueRespuesta.appendChild(labelRespuesta);
      bloqueRespuesta.appendChild(textoRespuesta);

      var bloqueReferencia = document.createElement("div");
      bloqueReferencia.className = "study-card-block";
      var labelReferencia = document.createElement("p");
      labelReferencia.className = "study-card-label";
      labelReferencia.textContent = "Fuente o referencia";
      var textoReferencia = document.createElement("p");
      textoReferencia.className = "study-card-reference";
      window.MedRepasoReferences.render(textoReferencia, tarjeta.referencia);
      bloqueReferencia.appendChild(labelReferencia);
      bloqueReferencia.appendChild(textoReferencia);

      var acciones = document.createElement("div");
      acciones.className = "topic-actions";

      var btnEditar = document.createElement("button");
      btnEditar.type = "button";
      btnEditar.className = "btn btn-secondary btn-sm";
      btnEditar.textContent = "Editar";
      btnEditar.setAttribute("aria-label", "Editar tarjeta: " + resumirTexto(tarjeta.pregunta, 50));
      btnEditar.addEventListener("click", function () {
        iniciarEdicionTarjeta(tarjeta);
      });

      var btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn btn-danger-outline btn-sm";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.setAttribute("aria-label", "Eliminar tarjeta: " + resumirTexto(tarjeta.pregunta, 50));
      btnEliminar.addEventListener("click", function () {
        abrirConfirmacionEliminar("tarjeta", tarjeta, btnEliminar);
      });

      acciones.appendChild(btnEditar);
      acciones.appendChild(btnEliminar);

      card.appendChild(metaTarjeta);
      card.appendChild(bloquePregunta);
      card.appendChild(bloqueRespuesta);
      card.appendChild(bloqueReferencia);
      card.appendChild(acciones);
      listaTarjetas.appendChild(card);
    });
  }

  function renderVistaPendientes(temasOrdenados, todasTarjetas) {
    var temasPorId = {};
    var ordenTema = {};
    temasOrdenados.forEach(function (tema, indice) {
      temasPorId[tema.id] = tema;
      ordenTema[tema.id] = indice;
    });

    var idsVistos = {};
    var pendientesTotales = [];
    todasTarjetas.forEach(function (tarjeta) {
      if (tarjeta.ultimaMarca !== "repasar") {
        return;
      }
      if (!temasPorId[tarjeta.temaId] || idsVistos[tarjeta.id]) {
        return;
      }
      idsVistos[tarjeta.id] = true;
      pendientesTotales.push(tarjeta);
    });

    pendientesTotales.sort(function (a, b) {
      var ordA = ordenTema[a.temaId];
      var ordB = ordenTema[b.temaId];
      if (ordA !== ordB) {
        return ordA - ordB;
      }
      return (a.creadoEn || "").localeCompare(b.creadoEn || "");
    });

    var totalPendientes = pendientesTotales.length;
    navPendientesContador.textContent = String(totalPendientes);
    navPendientesContador.setAttribute(
      "aria-label",
      formatearConteo(totalPendientes, "pendiente", "pendientes")
    );

    var conteoPorAsig = {};
    pendientesTotales.forEach(function (tarjeta) {
      var tema = temasPorId[tarjeta.temaId];
      conteoPorAsig[tema.asignatura] = (conteoPorAsig[tema.asignatura] || 0) + 1;
    });

    var asignaturas = obtenerAsignaturasUnicas(temasOrdenados);
    if (
      state.pendientes.asignaturaFiltro &&
      asignaturas.indexOf(state.pendientes.asignaturaFiltro) === -1
    ) {
      state.pendientes.asignaturaFiltro = "";
    }

    pendientesFiltroAsignatura.innerHTML = "";
    var opcionTodas = document.createElement("option");
    opcionTodas.value = "";
    opcionTodas.textContent = "Todas (" + totalPendientes + ")";
    pendientesFiltroAsignatura.appendChild(opcionTodas);

    asignaturas.forEach(function (asig) {
      var opt = document.createElement("option");
      opt.value = asig;
      opt.textContent = asig + " (" + (conteoPorAsig[asig] || 0) + ")";
      pendientesFiltroAsignatura.appendChild(opt);
    });
    pendientesFiltroAsignatura.value = state.pendientes.asignaturaFiltro;

    var pendientesFiltradas = pendientesTotales.filter(function (tarjeta) {
      if (!state.pendientes.asignaturaFiltro) {
        return true;
      }
      var tema = temasPorId[tarjeta.temaId];
      return tema && tema.asignatura === state.pendientes.asignaturaFiltro;
    });

    pendientesContadorFiltro.textContent = formatearConteo(
      pendientesFiltradas.length,
      "pendiente",
      "pendientes"
    );

    listaPendientes.innerHTML = "";

    if (totalPendientes === 0) {
      pendientesEstadoVacio.hidden = false;
      pendientesVacioTitulo.textContent = "No tienes tarjetas pendientes por repasar";
      pendientesVacioTexto.textContent =
        "Las tarjetas nuevas o marcadas como «Lo recordé» no aparecen aquí. Solo se muestran las marcadas como «Debo repasarlo» al practicar.";
      btnPendientesVerTodas.hidden = true;
      return;
    }

    if (pendientesFiltradas.length === 0) {
      pendientesEstadoVacio.hidden = false;
      pendientesVacioTitulo.textContent =
        "No hay tarjetas pendientes en " + state.pendientes.asignaturaFiltro;
      pendientesVacioTexto.textContent =
        "Puedes cambiar el filtro para consultar pendientes de otras asignaturas.";
      btnPendientesVerTodas.hidden = false;
      return;
    }

    pendientesEstadoVacio.hidden = true;

    pendientesFiltradas.forEach(function (tarjeta) {
      var tema = temasPorId[tarjeta.temaId];
      var revelada = Boolean(state.pendientes.reveladas[tarjeta.id]);

      var card = document.createElement("article");
      card.className = "card study-card";

      var meta = document.createElement("div");
      meta.className = "topic-meta";

      var badgeAsignatura = document.createElement("span");
      badgeAsignatura.className = "subject-badge";
      badgeAsignatura.textContent = tema.asignatura;

      var badgeTema = document.createElement("span");
      badgeTema.className = "date-status-badge";
      badgeTema.textContent = tema.nombre;

      meta.appendChild(badgeAsignatura);
      meta.appendChild(badgeTema);

      var bloquePregunta = document.createElement("div");
      bloquePregunta.className = "study-card-block";
      var labelPregunta = document.createElement("p");
      labelPregunta.className = "study-card-label";
      labelPregunta.textContent = "Pregunta";
      var textoPregunta = document.createElement("p");
      textoPregunta.className = "study-card-text";
      textoPregunta.textContent = tarjeta.pregunta;
      bloquePregunta.appendChild(labelPregunta);
      bloquePregunta.appendChild(textoPregunta);

      var bloqueRevelar = document.createElement("div");
      bloqueRevelar.className = "topic-actions";
      bloqueRevelar.hidden = revelada;

      var btnMostrar = document.createElement("button");
      btnMostrar.type = "button";
      btnMostrar.className = "btn btn-primary btn-sm";
      btnMostrar.textContent = "Mostrar respuesta";
      btnMostrar.setAttribute("aria-label", "Mostrar respuesta de: " + resumirTexto(tarjeta.pregunta, 50));
      btnMostrar.addEventListener("click", function () {
        state.pendientes.reveladas[tarjeta.id] = true;
        renderTodo();
        var btnRec = listaPendientes.querySelector(
          '[data-pendiente-recordado="' + tarjeta.id + '"]'
        );
        if (btnRec) {
          btnRec.focus();
        }
      });
      bloqueRevelar.appendChild(btnMostrar);

      var bloqueRespuesta = document.createElement("div");
      bloqueRespuesta.className = "practice-answer-box";
      bloqueRespuesta.hidden = !revelada;

      var bloqueResp = document.createElement("div");
      bloqueResp.className = "study-card-block";
      var labelResp = document.createElement("p");
      labelResp.className = "study-card-label study-card-label-green";
      labelResp.textContent = "Respuesta";
      var textoResp = document.createElement("p");
      textoResp.className = "study-card-text";
      textoResp.textContent = tarjeta.respuesta;
      bloqueResp.appendChild(labelResp);
      bloqueResp.appendChild(textoResp);

      var bloqueRef = document.createElement("div");
      bloqueRef.className = "study-card-block";
      var labelRef = document.createElement("p");
      labelRef.className = "study-card-label";
      labelRef.textContent = "Fuente o referencia";
      var textoRef = document.createElement("p");
      textoRef.className = "study-card-reference";
      window.MedRepasoReferences.render(textoRef, tarjeta.referencia);
      bloqueRef.appendChild(labelRef);
      bloqueRef.appendChild(textoRef);

      var errorTarjeta = document.createElement("p");
      errorTarjeta.className = "form-feedback form-feedback-error pending-card-error";
      errorTarjeta.setAttribute("role", "alert");
      errorTarjeta.hidden = true;

      var acciones = document.createElement("div");
      acciones.className = "topic-actions";

      var btnRecordado = document.createElement("button");
      btnRecordado.type = "button";
      btnRecordado.className = "btn btn-success btn-sm";
      btnRecordado.textContent = "Lo recordé";
      btnRecordado.setAttribute("data-pendiente-recordado", tarjeta.id);
      btnRecordado.setAttribute("aria-label", "Marcar como recordada: " + resumirTexto(tarjeta.pregunta, 50));
      btnRecordado.addEventListener("click", function () {
        errorTarjeta.hidden = true;
        errorTarjeta.textContent = "";

        var actualizada = storage.marcarTarjeta(tarjeta.id, "recordado");
        if (!actualizada) {
          errorTarjeta.textContent =
            "No se pudo guardar en este navegador. La tarjeta sigue en pendientes.";
          errorTarjeta.hidden = false;
          anunciar("Error al guardar la autoevaluación.");
          return;
        }

        delete state.pendientes.reveladas[tarjeta.id];
        renderTodo();
        anunciar("Tarjeta marcada como recordada y quitada de pendientes.");

        var siguienteBoton = listaPendientes.querySelector("button:not([hidden])");
        if (siguienteBoton) {
          siguienteBoton.focus();
        } else {
          pendientesFiltroAsignatura.focus();
        }
      });

      acciones.appendChild(btnRecordado);

      bloqueRespuesta.appendChild(bloqueResp);
      bloqueRespuesta.appendChild(bloqueRef);
      bloqueRespuesta.appendChild(errorTarjeta);
      bloqueRespuesta.appendChild(acciones);

      card.appendChild(meta);
      card.appendChild(bloquePregunta);
      card.appendChild(bloqueRevelar);
      card.appendChild(bloqueRespuesta);
      listaPendientes.appendChild(card);
    });
  }

  function renderTodo() {
    var snapshot = storage.readSnapshot();
    alertaAlmacenamiento.hidden = snapshot.ok && !errorBancoInicial;
    alertaAlmacenamiento.textContent = snapshot.ok ? errorBancoInicial : (
      snapshot.error === "read_error"
        ? "No se pueden leer los datos de este navegador. Comprueba que el navegador permita guardarlos y recarga la página. No se guardarán cambios mientras continúe el problema."
        : "No se pudieron leer los datos guardados. Se han conservado sin reemplazarlos. No se guardarán cambios mientras continúe el problema."
    );
    if (!snapshot.ok) {
      inicioTotalTemas.textContent = "—";
      inicioTotalTarjetas.textContent = "—";
      inicioTotalPendientes.textContent = "—";
      navPendientesContador.textContent = "—";
      navPendientesContador.setAttribute("aria-label", "No disponible");
      return;
    }
    var temasOrdenados = ordenarTemasPorFecha(snapshot.temas);
    var todasTarjetas = snapshot.tarjetas;
    var conteoPorTema = contarTarjetasPorTemaMap(todasTarjetas);
    var pendientesPorTema = contarTarjetasPorTemaMap(todasTarjetas.filter(function (tarjeta) {
      return tarjeta.ultimaMarca === "repasar";
    }));

    renderInicio(temasOrdenados, todasTarjetas, conteoPorTema, pendientesPorTema);
    renderListaTemas(temasOrdenados, conteoPorTema, pendientesPorTema);
    renderVistaTarjetas();
    renderPanelesPractica(temasOrdenados, todasTarjetas);
    renderVistaPendientes(temasOrdenados, todasTarjetas);
  }

  function abrirConfirmacionEliminar(tipo, item, triggerButton) {
    state.pendingDeleteType = tipo;
    state.pendingDeleteId = item.id;
    state.lastDeleteTrigger = triggerButton;

    if (tipo === "tema") {
      var tarjetasAsociadas = storage.getTarjetasByTema(item.id).length;
      dialogTitulo.textContent = "Eliminar tema";
      btnConfirmarEliminar.textContent = "Sí, eliminar tema";

      if (tarjetasAsociadas > 0) {
        dialogDescripcion.textContent =
          "¿Confirmas que deseas eliminar el tema «" +
          item.nombre +
          "» (" +
          item.asignatura +
          ")? También se " + (tarjetasAsociadas === 1 ? "eliminará " : "eliminarán ") +
          formatearConteo(tarjetasAsociadas, "tarjeta asociada", "tarjetas asociadas") +
          " de este navegador.";
      } else {
        dialogDescripcion.textContent =
          "¿Confirmas que deseas eliminar el tema «" +
          item.nombre +
          "» (" +
          item.asignatura +
          ")? Este tema no tiene tarjetas asociadas.";
      }
    } else {
      dialogTitulo.textContent = "Eliminar tarjeta";
      btnConfirmarEliminar.textContent = "Sí, eliminar tarjeta";
      dialogDescripcion.textContent =
        "¿Confirmas que deseas eliminar la tarjeta «" +
        resumirTexto(item.pregunta, 90) +
        "»? Esta acción solo afecta los datos guardados en este navegador.";
    }

    if (typeof dialogEliminar.showModal === "function") {
      dialogEliminar.showModal();
      btnCancelarEliminar.focus();
    } else if (window.confirm(dialogDescripcion.textContent)) {
      ejecutarEliminacion();
    } else {
      state.pendingDeleteType = null;
      state.pendingDeleteId = null;
      state.lastDeleteTrigger = null;
    }
  }

  function cerrarConfirmacionEliminar(restaurarFoco) {
    if (dialogEliminar.open) {
      dialogEliminar.close();
    }
    state.pendingDeleteType = null;
    state.pendingDeleteId = null;
    if (restaurarFoco && state.lastDeleteTrigger && state.lastDeleteTrigger.isConnected) {
      state.lastDeleteTrigger.focus();
    }
    state.lastDeleteTrigger = null;
  }

  function ejecutarEliminacion() {
    var tipoEliminar = state.pendingDeleteType;
    var idEliminar = state.pendingDeleteId;
    if (!tipoEliminar || !idEliminar) {
      cerrarConfirmacionEliminar(false);
      return;
    }

    if (tipoEliminar === "tema") {
      var temaEliminado = storage.deleteTema(idEliminar);
      if (state.editingTemaId === idEliminar) {
        salirModoEdicionTema();
      }
      if (state.selectedTemaId === idEliminar) {
        state.selectedTemaId = null;
        salirModoEdicionTarjeta();
      }
      if (state.practica.temaIdFiltro === idEliminar) {
        state.practica.temaIdFiltro = "";
      }

      cerrarConfirmacionEliminar(false);

      if (temaEliminado) {
        renderTodo();
        mostrarFeedback(temaFormFeedback, "Tema eliminado junto con sus tarjetas.", false);
        anunciar("Tema eliminado correctamente.");
        inputTemaNombre.focus();
      } else {
        mostrarFeedback(temaFormFeedback, "No se pudo eliminar el tema en este navegador.", true);
      }
      return;
    }

    var tarjetaEliminada = storage.deleteTarjeta(idEliminar);
    if (state.editingTarjetaId === idEliminar) {
      salirModoEdicionTarjeta();
    }

    cerrarConfirmacionEliminar(false);

    if (tarjetaEliminada) {
      renderTodo();
      mostrarFeedback(tarjetaFormFeedback, "Tarjeta eliminada.", false);
      anunciar("Tarjeta eliminada correctamente.");
      inputTarjetaPregunta.focus();
    } else {
      mostrarFeedback(tarjetaFormFeedback, "No se pudo eliminar la tarjeta en este navegador.", true);
    }
  }

  navButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var destino = btn.getAttribute("data-nav");
      if (destino !== "tarjetas") {
        salirModoEdicionTarjeta();
      }
      if (destino === "practicar") {
        state.practica.modo = "config";
        ocultarFeedback(practicaError);
        renderTodo();
      }
      if (destino === "pendientes") {
        state.pendientes.reveladas = {};
        renderTodo();
      }
      cambiarVista(destino);
    });
  });

  goButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var destino = btn.getAttribute("data-go");
      if (destino === "practicar") {
        state.practica.modo = "config";
        ocultarFeedback(practicaError);
        renderTodo();
      }
      if (destino === "pendientes") {
        state.pendientes.reveladas = {};
        renderTodo();
      }
      cambiarVista(destino);
      if (destino === "temas") {
        inputTemaNombre.focus();
      } else if (destino === "pendientes") {
        pendientesFiltroAsignatura.focus();
      }
    });
  });

  btnRepasoRapido.addEventListener("click", function () {
    practicarDesdeAccesoDirecto("", "");
  });

  btnVolverTemas.addEventListener("click", function () {
    salirModoEdicionTarjeta();
    ocultarFeedback(tarjetaFormFeedback);
    state.selectedTemaId = null;
    cambiarVista("temas");
    inputTemaNombre.focus();
  });

  practicaFiltroAsignatura.addEventListener("change", function () {
    state.practica.asignaturaFiltro = practicaFiltroAsignatura.value;
    state.practica.temaIdFiltro = "";
    renderTodo();
  });

  practicaFiltroTema.addEventListener("change", function () {
    state.practica.temaIdFiltro = practicaFiltroTema.value;
    renderTodo();
  });

  btnPracticaLimpiarFiltros.addEventListener("click", function () {
    state.practica.asignaturaFiltro = "";
    state.practica.temaIdFiltro = "";
    renderTodo();
    practicaFiltroAsignatura.focus();
  });

  pendientesFiltroAsignatura.addEventListener("change", function () {
    state.pendientes.asignaturaFiltro = pendientesFiltroAsignatura.value;
    renderTodo();
  });

  btnPendientesVerTodas.addEventListener("click", function () {
    state.pendientes.asignaturaFiltro = "";
    renderTodo();
    pendientesFiltroAsignatura.focus();
  });

  btnEmpezarPractica.addEventListener("click", function () {
    iniciarSesionPractica(state.practica.asignaturaFiltro, state.practica.temaIdFiltro);
  });

  btnSalirPractica.addEventListener("click", function () {
    state.practica.modo = "config";
    state.practica.respuestaRevelada = false;
    ocultarFeedback(practicaError);
    renderTodo();
    practicaFiltroAsignatura.focus();
  });

  btnMostrarRespuesta.addEventListener("click", function () {
    revelarRespuestaPractica();
  });

  btnMarcarRecordado.addEventListener("click", function () {
    autoevaluarTarjetaActual("recordado");
  });

  btnMarcarRepasar.addEventListener("click", function () {
    autoevaluarTarjetaActual("repasar");
  });

  btnRepetirPractica.addEventListener("click", function () {
    iniciarSesionPractica(state.practica.asignaturaFiltro, state.practica.temaIdFiltro);
  });

  btnNuevaSeleccionPractica.addEventListener("click", function () {
    state.practica.modo = "config";
    state.practica.respuestaRevelada = false;
    ocultarFeedback(practicaError);
    renderTodo();
    practicaFiltroAsignatura.focus();
  });

  [
    { input: inputTemaNombre, error: errorNombre },
    { input: inputTemaAsignatura, error: errorAsignatura },
    { input: inputTemaFecha, error: errorFecha }
  ].forEach(function (par) {
    par.input.addEventListener("input", function () {
      limpiarErrorCampo(par.input, par.error);
      ocultarFeedback(temaFormFeedback);
    });
  });

  [
    { input: inputTarjetaPregunta, error: errorTarjetaPregunta },
    { input: inputTarjetaRespuesta, error: errorTarjetaRespuesta },
    { input: inputTarjetaReferencia, error: errorTarjetaReferencia }
  ].forEach(function (par) {
    par.input.addEventListener("input", function () {
      limpiarErrorCampo(par.input, par.error);
      ocultarFeedback(tarjetaFormFeedback);
    });
  });

  temaForm.addEventListener("submit", function (event) {
    event.preventDefault();
    ocultarFeedback(temaFormFeedback);

    var datosValidos = validarFormularioTema();
    if (!datosValidos) {
      return;
    }

    if (state.editingTemaId) {
      var actualizado = storage.updateTema(state.editingTemaId, datosValidos);
      if (!actualizado) {
        mostrarFeedback(temaFormFeedback, "No se pudieron guardar los cambios en el navegador.", true);
        return;
      }
      salirModoEdicionTema();
      renderTodo();
      mostrarFeedback(temaFormFeedback, "Cambios guardados en «" + actualizado.nombre + "».", false);
      anunciar("Tema actualizado correctamente.");
      inputTemaNombre.focus();
    } else {
      var creado = storage.createTema(datosValidos);
      if (!creado) {
        mostrarFeedback(temaFormFeedback, "No se pudo guardar el tema en el navegador.", true);
        return;
      }
      temaForm.reset();
      limpiarErroresTema();
      renderTodo();
      mostrarFeedback(temaFormFeedback, "Tema «" + creado.nombre + "» guardado.", false);
      anunciar("Tema guardado correctamente.");
      inputTemaNombre.focus();
    }
  });

  btnCancelarEdicion.addEventListener("click", function () {
    salirModoEdicionTema();
    ocultarFeedback(temaFormFeedback);
    renderTodo();
    inputTemaNombre.focus();
  });

  tarjetaForm.addEventListener("submit", function (event) {
    event.preventDefault();
    ocultarFeedback(tarjetaFormFeedback);

    if (!state.selectedTemaId) {
      mostrarFeedback(tarjetaFormFeedback, "Selecciona un tema válido antes de guardar la tarjeta.", true);
      return;
    }

    var datosValidos = validarFormularioTarjeta();
    if (!datosValidos) {
      return;
    }

    if (state.editingTarjetaId) {
      var tarjetaActualizada = storage.updateTarjeta(state.editingTarjetaId, datosValidos);
      if (!tarjetaActualizada) {
        mostrarFeedback(tarjetaFormFeedback, "No se pudieron guardar los cambios de la tarjeta en este navegador.", true);
        return;
      }
      salirModoEdicionTarjeta();
      renderTodo();
      mostrarFeedback(tarjetaFormFeedback, "Cambios guardados en la tarjeta.", false);
      anunciar("Tarjeta actualizada correctamente.");
      inputTarjetaPregunta.focus();
    } else {
      var tarjetaCreada = storage.createTarjeta(state.selectedTemaId, datosValidos);
      if (!tarjetaCreada) {
        mostrarFeedback(tarjetaFormFeedback, "No se pudo guardar la tarjeta en este navegador.", true);
        return;
      }
      tarjetaForm.reset();
      limpiarErroresTarjeta();
      renderTodo();
      mostrarFeedback(tarjetaFormFeedback, "Tarjeta guardada en este tema.", false);
      anunciar("Tarjeta guardada correctamente.");
      inputTarjetaPregunta.focus();
    }
  });

  btnCancelarEdicionTarjeta.addEventListener("click", function () {
    salirModoEdicionTarjeta();
    ocultarFeedback(tarjetaFormFeedback);
    renderTodo();
    inputTarjetaPregunta.focus();
  });

  btnCancelarEliminar.addEventListener("click", function () {
    cerrarConfirmacionEliminar(true);
  });

  btnConfirmarEliminar.addEventListener("click", function () {
    ejecutarEliminacion();
  });

  dialogEliminar.addEventListener("cancel", function (event) {
    event.preventDefault();
    cerrarConfirmacionEliminar(true);
  });

  dialogEliminar.addEventListener("click", function (event) {
    if (event.target === dialogEliminar) {
      cerrarConfirmacionEliminar(true);
    }
  });

  window.addEventListener("storage", function (event) {
    if (event.key === "medrepaso_v1" || event.key === null) {
      renderTodo();
    }
  });

  var resultadoBanco = storage.ensureStarterContent(window.MedRepasoStarterData);
  if (!resultadoBanco.ok) {
    errorBancoInicial = "No se pudo cargar el banco inicial. Se conservaron tus datos. Comprueba que el navegador permita guardarlos y recarga la página para intentarlo de nuevo.";
  }
  renderTodo();
  cambiarVista("inicio");
})();
