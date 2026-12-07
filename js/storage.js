(function (global) {
  "use strict";

  var STORAGE_KEY = "medrepaso_v1";

  function createEmptyStore() {
    return {
      version: 1,
      starterVersion: 0,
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
    if (marca === "recordado" || marca === "repasar") {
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
    return {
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
  }

  /**
   * Lee el almacenamiento sin descartar silenciosamente datos ilegibles.
   * Un navegador nuevo (raw === null) devuelve ok: true con listas vacías.
   * Si falla la lectura o el contenido es ilegible, devuelve ok: false para
   * impedir que futuras mutaciones sobrescriban los datos originales.
   */
  function readStoreSafe() {
    var raw;
    try {
      raw = global.localStorage.getItem(STORAGE_KEY);
    } catch (_error) {
      return {
        ok: false,
        error: "read_error",
        store: createEmptyStore()
      };
    }

    if (raw === null) {
      return {
        ok: true,
        error: null,
        store: createEmptyStore()
      };
    }

    try {
      var parsed = JSON.parse(raw);
      if (
        !parsed ||
        typeof parsed !== "object" ||
        Array.isArray(parsed) ||
        !Array.isArray(parsed.temas) ||
        (parsed.tarjetas !== undefined && !Array.isArray(parsed.tarjetas)) ||
        (parsed.version !== undefined && parsed.version !== 1) ||
        (parsed.starterVersion !== undefined &&
          (!Number.isInteger(parsed.starterVersion) || parsed.starterVersion < 0)) ||
        !parsed.temas.every(isValidTemaRecord) ||
        (Array.isArray(parsed.tarjetas) && !parsed.tarjetas.every(isValidTarjetaRecord))
      ) {
        return {
          ok: false,
          error: "corrupt_data",
          store: createEmptyStore()
        };
      }

      var tarjetasValidas = Array.isArray(parsed.tarjetas)
        ? parsed.tarjetas.filter(isValidTarjetaRecord).map(normalizeTarjetaRecord)
        : [];
      var idsTemas = new Set(parsed.temas.map(function (tema) { return tema.id; }));
      var idsTarjetas = new Set(tarjetasValidas.map(function (tarjeta) { return tarjeta.id; }));
      if (idsTemas.size !== parsed.temas.length || idsTarjetas.size !== tarjetasValidas.length ||
          tarjetasValidas.some(function (tarjeta) { return !idsTemas.has(tarjeta.temaId); })) {
        return { ok: false, error: "corrupt_data", store: createEmptyStore() };
      }

      return {
        ok: true,
        error: null,
        store: {
          version: 1,
          starterVersion: parsed.starterVersion || 0,
          temas: parsed.temas.filter(isValidTemaRecord),
          tarjetas: tarjetasValidas
        }
      };
    } catch (_error) {
      return {
        ok: false,
        error: "corrupt_data",
        store: createEmptyStore()
      };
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

  function getStorageStatus() {
    var result = readStoreSafe();
    return {
      ok: result.ok,
      error: result.error
    };
  }

  // Una sola escritura añade el banco sin reemplazar los datos del estudiante.
  // La versión impide que reaparezcan las tarjetas eliminadas voluntariamente.
  function ensureStarterContent(catalog) {
    var result = readStoreSafe();
    if (!result.ok) {
      return { ok: false, error: result.error };
    }
    if (!catalog || !Number.isInteger(catalog.version) || catalog.version < 1 ||
        !Array.isArray(catalog.temas) || !Array.isArray(catalog.tarjetas) ||
        !catalog.temas.every(isValidTemaRecord) ||
        !catalog.tarjetas.every(isValidTarjetaRecord)) {
      return { ok: false, error: "invalid_catalog" };
    }
    var catalogTemaIds = new Set(catalog.temas.map(function (tema) { return tema.id; }));
    var catalogCardIds = new Set(catalog.tarjetas.map(function (tarjeta) { return tarjeta.id; }));
    if (catalogTemaIds.size !== catalog.temas.length ||
        catalogCardIds.size !== catalog.tarjetas.length ||
        catalog.tarjetas.some(function (tarjeta) { return !catalogTemaIds.has(tarjeta.temaId); })) {
      return { ok: false, error: "invalid_catalog" };
    }
    var store = result.store;
    if (store.starterVersion >= catalog.version) {
      return { ok: true, error: null, addedTemas: 0, addedTarjetas: 0 };
    }
    var nowIso = new Date().toISOString();
    var temaIds = new Set(store.temas.map(function (tema) { return tema.id; }));
    var cardIds = new Set(store.tarjetas.map(function (tarjeta) { return tarjeta.id; }));
    var temasNuevos = catalog.temas.filter(function (tema) { return !temaIds.has(tema.id); });
    var tarjetasNuevas = catalog.tarjetas.filter(function (tarjeta) { return !cardIds.has(tarjeta.id); });
    temasNuevos.forEach(function (tema) {
      store.temas.push({
        id: tema.id, nombre: tema.nombre, asignatura: tema.asignatura,
        fechaParcial: tema.fechaParcial, creadoEn: nowIso, actualizadoEn: nowIso
      });
    });
    tarjetasNuevas.forEach(function (tarjeta) {
      store.tarjetas.push(normalizeTarjetaRecord({
        id: tarjeta.id, temaId: tarjeta.temaId, pregunta: tarjeta.pregunta,
        respuesta: tarjeta.respuesta, referencia: tarjeta.referencia,
        ultimaMarca: null, ultimaPracticaEn: null,
        creadoEn: nowIso, actualizadoEn: nowIso
      }));
    });
    store.starterVersion = catalog.version;
    if (!writeStore(store)) {
      return { ok: false, error: "write_error" };
    }
    return { ok: true, error: null, addedTemas: temasNuevos.length, addedTarjetas: tarjetasNuevas.length };
  }

  function readSnapshot() {
    var result = readStoreSafe();
    return {
      ok: result.ok,
      error: result.error,
      temas: result.store.temas.slice(),
      tarjetas: result.store.tarjetas.slice()
    };
  }

  function getTemas() {
    return readStoreSafe().store.temas.slice();
  }

  function getTemaById(id) {
    var temas = readStoreSafe().store.temas;
    return temas.find(function (tema) {
      return tema.id === id;
    }) || null;
  }

  function createTema(datos) {
    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return null;
    }

    var store = readResult.store;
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
    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return null;
    }

    var store = readResult.store;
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
    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return false;
    }

    var store = readResult.store;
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
    return readStoreSafe().store.tarjetas.slice();
  }

  function getTarjetasByTema(temaId) {
    return readStoreSafe().store.tarjetas.filter(function (tarjeta) {
      return tarjeta.temaId === temaId;
    });
  }

  function getTarjetasPendientes() {
    return readStoreSafe().store.tarjetas.filter(function (tarjeta) {
      return tarjeta.ultimaMarca === "repasar";
    });
  }

  function createTarjeta(temaId, datos) {
    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return null;
    }

    var store = readResult.store;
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
    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return null;
    }

    var store = readResult.store;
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

    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return null;
    }

    var store = readResult.store;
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
    var readResult = readStoreSafe();
    if (!readResult.ok) {
      return false;
    }

    var store = readResult.store;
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
    ensureStarterContent: ensureStarterContent,
    getStorageStatus: getStorageStatus,
    readSnapshot: readSnapshot,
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
