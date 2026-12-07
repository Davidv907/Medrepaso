// Pruebas de comportamiento: node --test storage.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname, 'js/storage.js'), 'utf8');

function browser(raw = null) {
  const disk = { raw, blocked: false, readBlocked: false };
  function reload() {
    const window = {
      crypto: require('node:crypto').webcrypto,
      localStorage: {
        getItem: () => {
          if (disk.readBlocked) throw new Error('Read denied');
          return disk.raw;
        },
        setItem: (_key, value) => {
          if (disk.blocked) throw new Error('No space');
          disk.raw = value;
        }
      }
    };
    vm.runInNewContext(code, { window });
    return window.MedRepasoStorage;
  }
  return { disk, reload };
}
const topic = nombre => ({ nombre, asignatura: 'Morfología', fechaParcial: '2026-12-15' });
const card = pregunta => ({ pregunta, respuesta: 'Respuesta de prueba', referencia: 'Material de prueba, p. 1' });

test('los temas de la primera versión se conservan al añadir tarjetas', () => {
  const old = { version: 1, temas: [{ id: 'anterior', ...topic('Tema existente') }] };
  const env = browser(JSON.stringify(old));
  let store = env.reload();
  assert.equal(store.getTemas()[0].nombre, 'Tema existente');
  assert.equal(store.getTarjetas().length, 0);
  store.createTarjeta('anterior', card('Pregunta nueva'));
  store = env.reload();
  assert.equal(store.getTemas().length, 1);
  assert.equal(store.getTarjetasByTema('anterior')[0].pregunta, 'Pregunta nueva');
});

test('editar y borrar tarjetas no altera otro tema ni sus tarjetas', () => {
  const env = browser();
  let store = env.reload();
  const a = store.createTema(topic('Tema A'));
  const b = store.createTema(topic('Tema B'));
  const ca = store.createTarjeta(a.id, card('Pregunta A'));
  const cb = store.createTarjeta(b.id, card('Pregunta B'));
  store.updateTarjeta(ca.id, card('Pregunta A editada'));
  store = env.reload();
  assert.equal(store.getTarjetasByTema(a.id)[0].pregunta, 'Pregunta A editada');
  assert.equal(store.getTarjetasByTema(b.id)[0].id, cb.id);
  assert.equal(store.deleteTarjeta(ca.id), true);
  assert.equal(store.getTarjetasByTema(a.id).length, 0);
  assert.equal(store.getTarjetasByTema(b.id).length, 1);
});

test('eliminar un tema elimina sus tarjetas y conserva las demás', () => {
  const env = browser();
  let store = env.reload();
  const a = store.createTema(topic('Tema A'));
  const b = store.createTema(topic('Tema B'));
  store.createTarjeta(a.id, card('Pregunta A'));
  const cb = store.createTarjeta(b.id, card('Pregunta B'));
  assert.equal(store.deleteTema(a.id), true);
  store = env.reload();
  assert.equal(store.getTemas().length, 1);
  assert.equal(store.getTarjetas().length, 1);
  assert.equal(store.getTarjetas()[0].id, cb.id);
  assert.equal(store.createTarjeta(a.id, card('Sin tema')), null);
});

test('un error de escritura se informa sin destruir los datos guardados', () => {
  const env = browser();
  let store = env.reload();
  const a = store.createTema(topic('Tema conservado'));
  const ca = store.createTarjeta(a.id, card('Pregunta conservada'));
  const before = env.disk.raw;
  env.disk.blocked = true;
  assert.equal(store.createTarjeta(a.id, card('No se guarda')), null);
  assert.equal(store.updateTarjeta(ca.id, card('No se edita')), null);
  assert.equal(store.deleteTema(a.id), false);
  assert.equal(env.disk.raw, before);
  store = env.reload();
  assert.equal(store.getTarjetas()[0].pregunta, 'Pregunta conservada');
});

test('la última autoevaluación persiste y nunca duplica pendientes', () => {
  const env = browser();
  let store = env.reload();
  const a = store.createTema(topic('Tema de práctica'));
  const c = store.createTarjeta(a.id, card('Pregunta'));
  assert.equal(store.getTarjetasPendientes().length, 0);
  store.marcarTarjeta(c.id, 'repasar');
  store.marcarTarjeta(c.id, 'repasar');
  store = env.reload();
  assert.equal(store.getTarjetas().length, 1);
  assert.equal(store.getTarjetasPendientes().length, 1);
  store.updateTarjeta(c.id, card('Pregunta editada'));
  assert.equal(store.getTarjetasPendientes().length, 1);
  store.marcarTarjeta(c.id, 'recordado');
  store = env.reload();
  assert.equal(store.getTarjetasPendientes().length, 0);
  assert.equal(store.getTarjetas()[0].ultimaMarca, 'recordado');
});

test('si falla guardar la autoevaluación se conserva la marca previa', () => {
  const env = browser();
  let store = env.reload();
  const a = store.createTema(topic('Tema de práctica'));
  const c = store.createTarjeta(a.id, card('Pregunta'));
  store.marcarTarjeta(c.id, 'repasar');
  env.disk.blocked = true;
  assert.equal(store.marcarTarjeta(c.id, 'recordado'), null);
  store = env.reload();
  assert.equal(store.getTarjetas()[0].ultimaMarca, 'repasar');
});

test('un contenido ilegible no se reemplaza al intentar guardar', () => {
  for (const raw of ['{incompleto', JSON.stringify({version: 2, temas: []}),
    JSON.stringify({version: 1, temas: [{id: 'incompleto'}]})]) {
    const env = browser(raw);
    const store = env.reload();
    assert.equal(store.getStorageStatus().ok, false);
    assert.equal(store.createTema(topic('No debe reemplazar')), null);
    assert.equal(store.deleteTema('incompleto'), false);
    assert.equal(env.disk.raw, raw);
  }
});

test('un fallo de lectura no permite sobrescribir datos existentes', () => {
  const env = browser();
  const store = env.reload();
  store.createTema(topic('Debe conservarse'));
  const before = env.disk.raw;
  env.disk.readBlocked = true;
  assert.equal(store.readSnapshot().error, 'read_error');
  assert.equal(store.createTema(topic('No se guarda')), null);
  assert.equal(env.disk.raw, before);
});

test('solo se aceptan las dos marcas de autoevaluación previstas', () => {
  const env = browser();
  const store = env.reload();
  const a = store.createTema(topic('Tema'));
  const c = store.createTarjeta(a.id, card('Pregunta'));
  const before = env.disk.raw;
  assert.equal(store.marcarTarjeta(c.id, 'toString'), null);
  assert.equal(env.disk.raw, before);
});
