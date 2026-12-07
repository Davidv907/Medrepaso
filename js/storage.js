(function (global) {
  "use strict";

  var STORAGE_KEY = "medrepaso_v1";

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
        ? parsed.tarjetas.filter(isValidTarjetaRecord)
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
      creadoEn: actual.creadoEn || new Date().toISOString(),
      actualizadoEn: new Date().toISOString()
    };

    store.tarjetas[index] = actualizada;
    if (!writeStore(store)) {
      return null;
    }
    return actualizada;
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
    createTarjeta: createTarjeta,
    updateTarjeta: updateTarjeta,
    deleteTarjeta: deleteTarjeta
  };
})(window);
