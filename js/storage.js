(function (global) {
  "use strict";

  var STORAGE_KEY = "medrepaso_v1";
  var VALID_MARKS = {
    recordado: true,
    repasar: true
  };

  function createEmptyStore() {
    return {
      version: 1,
      temas: [],
      tarjetas: []
    };
  }

  function generarId(prefijo) {
    if (global.crypto && typeof global.crypto.randomUUID === "function") {
      return global.crypto.randomUUID();
    }
    return (prefijo || "id") + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  function normalizeMarca(marca) {
    if (typeof marca === "string" && VALID_MARKS[marca]) {
      return marca;
    }
    return null;
  }

  function isValidTemaRecord(item) {
    return Boolean(
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.nombre === "string" &&
      typeof item.asignatura === "string" &&
      typeof item.fechaParcial === "string"
    );
  }

  function isValidTarjetaRecord(item) {
    return Boolean(
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.temaId === "string" &&
      typeof item.pregunta === "string" &&
      typeof item.respuesta === "string" &&
      typeof item.referencia === "string"
    );
  }

  function normalizeTarjetaRecord(item) {
    var normalized = {
      id: item.id,
      temaId: item.temaId,
      pregunta: item.pregunta,
      respuesta: item.respuesta,
      referencia: item.referencia,
      ultimaMarca: normalizeMarca(item.ultimaMarca),
      ultimaPracticaEn: typeof item.ultimaPracticaEn === "string" ? item.ultimaPracticaEn : null,
      creadoEn: typeof item.creadoEn === "string" ? item.creadoEn : new Date().toISOString(),
      actualizadoEn: typeof item.actualizadoEn === "string" ? item.actualizadoEn : new Date().toISOString()
    };
    return normalized;
  }

  function readStore() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createEmptyStore();
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.temas)) {
        return createEmptyStore();
      }
      var tarjetasValidas = Array.isArray(parsed.tarjetas)
        ? parsed.tarjetas.filter(isValidTarjetaRecord).map(normalizeTarjetaRecord)
        : [];

      return {
        version: 1,
        temas: parsed.temas.filter(isValidTemaRecord),
        tarjetas: tarjetasValidas
      };
    } catch (_error) {
      return createEmptyStore();
    }
  }

  function writeStore(store) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (_error) {
      return false;
    }
  }

  function getTemas() {
    return readStore().temas.slice();
  }

  function getTemaById(id) {
    var temas = readStore().temas;
    return temas.find(function (tema) {
      return tema.id === id;
    }) || null;
  }

  function createTema(datos) {
    var store = readStore();
    var nowIso = new Date().toISOString();
    var nuevoTema = {
      id: generarId("tema"),
      nombre: datos.nombre.trim(),
      asignatura: datos.asignatura.trim(),
      fechaParcial: datos.fechaParcial.trim(),
      creadoEn: nowIso,
      actualizadoEn: nowIso
    };

    store.temas.push(nuevoTema);
    if (!writeStore(store)) {
      return null;
    }
    return nuevoTema;
  }

  function updateTema(id, datos) {
    var store = readStore();
    var index = store.temas.findIndex(function (tema) {
      return tema.id === id;
    });

    if (index === -1) {
      return null;
    }

    var actual = store.temas[index];
    var actualizado = {
      id: actual.id,
      nombre: datos.nombre.trim(),
      asignatura: datos.asignatura.trim(),
      fechaParcial: datos.fechaParcial.trim(),
      creadoEn: actual.creadoEn || new Date().toISOString(),
      actualizadoEn: new Date().toISOString()
    };

    store.temas[index] = actualizado;
    if (!writeStore(store)) {
      return null;
    }
    return actualizado;
  }

  function deleteTema(id) {
    var store = readStore();
    var siguientesTemas = store.temas.filter(function (tema) {
      return tema.id !== id;
    });

    if (siguientesTemas.length === store.temas.length) {
      return false;
    }

    store.temas = siguientesTemas;
    store.tarjetas = store.tarjetas.filter(function (tarjeta) {
      return tarjeta.temaId !== id;
    });
    return writeStore(store);
  }

  function getTarjetas() {
    return readStore().tarjetas.slice();
  }

  function getTarjetasByTema(temaId) {
    return readStore().tarjetas.filter(function (tarjeta) {
      return tarjeta.temaId === temaId;
    });
  }

  function getTarjetasPendientes() {
    return readStore().tarjetas.filter(function (tarjeta) {
      return tarjeta.ultimaMarca === "repasar";
    });
  }

  function createTarjeta(temaId, datos) {
    var store = readStore();
    var existeTema = store.temas.some(function (tema) {
      return tema.id === temaId;
    });

    if (!existeTema) {
      return null;
    }

    var nowIso = new Date().toISOString();
    var nuevaTarjeta = {
      id: generarId("tar"),
      temaId: temaId,
      pregunta: datos.pregunta.trim(),
      respuesta: datos.respuesta.trim(),
      referencia: datos.referencia.trim(),
      ultimaMarca: null,
      ultimaPracticaEn: null,
      creadoEn: nowIso,
      actualizadoEn: nowIso
    };

    store.tarjetas.push(nuevaTarjeta);
    if (!writeStore(store)) {
      return null;
    }
    return nuevaTarjeta;
  }

  function updateTarjeta(id, datos) {
    var store = readStore();
    var index = store.tarjetas.findIndex(function (tarjeta) {
      return tarjeta.id === id;
    });

    if (index === -1) {
      return null;
    }

    var actual = store.tarjetas[index];
    var actualizada = {
      id: actual.id,
      temaId: actual.temaId,
      pregunta: datos.pregunta.trim(),
      respuesta: datos.respuesta.trim(),
      referencia: datos.referencia.trim(),
      ultimaMarca: normalizeMarca(actual.ultimaMarca),
      ultimaPracticaEn: actual.ultimaPracticaEn || null,
      creadoEn: actual.creadoEn || new Date().toISOString(),
      actualizadoEn: new Date().toISOString()
    };

    store.tarjetas[index] = actualizada;
    if (!writeStore(store)) {
      return null;
    }
    return actualizada;
  }

  function marcarTarjeta(id, marca) {
    var marcaValida = normalizeMarca(marca);
    if (!marcaValida) {
      return null;
    }

    var store = readStore();
    var index = store.tarjetas.findIndex(function (tarjeta) {
      return tarjeta.id === id;
    });

    if (index === -1) {
      return null;
    }

    var actual = store.tarjetas[index];
    var nowIso = new Date().toISOString();
    var marcada = {
      id: actual.id,
      temaId: actual.temaId,
      pregunta: actual.pregunta,
      respuesta: actual.respuesta,
      referencia: actual.referencia,
      ultimaMarca: marcaValida,
      ultimaPracticaEn: nowIso,
      creadoEn: actual.creadoEn || nowIso,
      actualizadoEn: actual.actualizadoEn || nowIso
    };

    store.tarjetas[index] = marcada;
    if (!writeStore(store)) {
      return null;
    }
    return marcada;
  }

  function deleteTarjeta(id) {
    var store = readStore();
    var siguientes = store.tarjetas.filter(function (tarjeta) {
      return tarjeta.id !== id;
    });

    if (siguientes.length === store.tarjetas.length) {
      return false;
    }

    store.tarjetas = siguientes;
    return writeStore(store);
  }

  global.MedRepasoStorage = {
    getTemas: getTemas,
    getTemaById: getTemaById,
    createTema: createTema,
    updateTema: updateTema,
    deleteTema: deleteTema,
    getTarjetas: getTarjetas,
    getTarjetasByTema: getTarjetasByTema,
    getTarjetasPendientes: getTarjetasPendientes,
    createTarjeta: createTarjeta,
    updateTarjeta: updateTarjeta,
    marcarTarjeta: marcarTarjeta,
    deleteTarjeta: deleteTarjeta
  };
})(window);
