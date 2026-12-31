// Pruebas de la API con el ejecutor de Node. Usan una base aparte que se borra al terminar.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import mongoose from 'mongoose';

const BASE_PRUEBAS = 'huellas_pruebas';
process.env.MONGODB_URI = process.env.MONGODB_URI_PRUEBAS || `mongodb://127.0.0.1:27017/${BASE_PRUEBAS}`;
process.env.JWT_SECRET = 'clave-solo-para-pruebas-automaticas-0123456789';

const { app } = await import('../src/app.js');
const { conectarBaseDatos } = await import('../src/config/baseDatos.js');
const { Usuario } = await import('../src/models/Usuario.js');

let servidor, url, token, id;
const caso = { titulo: 'Perro de prueba', descripcion: 'Encontrado cerca del parque central.', categoria: 'Perro', urgencia: 'Alta' };

async function pedir(metodo, ruta, { cuerpo, conToken, crudo } = {}) {
  const res = await fetch(url + ruta, {
    method: metodo,
    headers: { 'Content-Type': 'application/json', ...(conToken && { Authorization: `Bearer ${token}` }) },
    body: crudo ?? (cuerpo && JSON.stringify(cuerpo)),
  });
  return { status: res.status, tipo: res.headers.get('content-type'), datos: await res.json() };
}

before(async () => {
  await conectarBaseDatos(process.env.MONGODB_URI);
  assert.equal(mongoose.connection.name, BASE_PRUEBAS, 'Las pruebas solo corren en su propia base');
  await mongoose.connection.dropDatabase();
  await Usuario.create({ correo: 'admin@prueba.example', claveHash: await Usuario.cifrar('Clave-123'), rol: 'administrador' });
  servidor = app.listen(0);
  await new Promise((listo) => servidor.once('listening', listo));
  url = `http://127.0.0.1:${servidor.address().port}`;
});

after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  servidor.close();
  servidor.closeAllConnections();
});

test('GET /rescates devuelve 200 y una lista JSON', async () => {
  const r = await pedir('GET', '/rescates');
  assert.equal(r.status, 200);
  assert.match(r.tipo, /application\/json/);
  assert.deepEqual(r.datos, []);
});

test('POST /rescates crea el caso con estado Rescatado', async () => {
  const r = await pedir('POST', '/rescates', { cuerpo: { ...caso, campoExtra: 'x' } });
  assert.equal(r.status, 201);
  assert.equal(r.datos.estado, 'Rescatado');
  assert.equal(r.datos.campoExtra, undefined);
  assert.equal(r.datos._id, undefined);
  id = r.datos.id;
});

test('POST /rescates rechaza datos no válidos con 400', async () => {
  const r = await pedir('POST', '/rescates', { cuerpo: { ...caso, titulo: '', categoria: 'Pez' } });
  assert.equal(r.status, 400);
  assert.deepEqual(Object.keys(r.datos.detalles).sort(), ['categoria', 'titulo']);
});

test('POST /rescates rechaza un JSON mal escrito con 400', async () => {
  assert.equal((await pedir('POST', '/rescates', { crudo: '{mal' })).status, 400);
});

test('GET /rescates/:id devuelve el caso, 404 si no existe y 400 si el id no es válido', async () => {
  assert.equal((await pedir('GET', `/rescates/${id}`)).datos.titulo, caso.titulo);
  assert.equal((await pedir('GET', `/rescates/${new mongoose.Types.ObjectId()}`)).status, 404);
  assert.equal((await pedir('GET', '/rescates/abc')).status, 400);
});

test('GET /rescates filtra por categoría y no acepta operadores de MongoDB', async () => {
  assert.equal((await pedir('GET', '/rescates?categoria=Perro')).datos.length, 1);
  assert.equal((await pedir('GET', '/rescates?categoria=Gato')).datos.length, 0);
  // Si $ne se ejecutara, "distinto de Perro" no devolvería ningún caso.
  const inyeccion = await pedir('GET', '/rescates?categoria[$ne]=Perro');
  assert.equal(inyeccion.datos.length, 1);
});

test('PUT y DELETE sin token devuelven 401', async () => {
  assert.equal((await pedir('PUT', `/rescates/${id}`, { cuerpo: { estado: 'Adoptado' } })).status, 401);
  assert.equal((await pedir('DELETE', `/rescates/${id}`)).status, 401);
});

test('POST /auth/login rechaza la clave incorrecta y entrega un token con la correcta', async () => {
  const correo = 'admin@prueba.example';
  assert.equal((await pedir('POST', '/auth/login', { cuerpo: { correo, clave: 'otra' } })).status, 401);
  assert.equal((await pedir('POST', '/auth/login', { cuerpo: { correo: { $ne: '' }, clave: 'x' } })).status, 400);
  const r = await pedir('POST', '/auth/login', { cuerpo: { correo, clave: 'Clave-123' } });
  assert.equal(r.status, 200);
  assert.equal(r.datos.usuario.claveHash, undefined);
  token = r.datos.token;
});

test('PUT /rescates/:id actualiza solo lo enviado y valida el estado', async () => {
  const r = await pedir('PUT', `/rescates/${id}`, { cuerpo: { estado: 'En Tratamiento' }, conToken: true });
  assert.equal(r.status, 200);
  assert.equal(r.datos.estado, 'En Tratamiento');
  assert.equal(r.datos.titulo, caso.titulo);
  assert.equal((await pedir('PUT', `/rescates/${id}`, { cuerpo: { estado: 'Perdido' }, conToken: true })).status, 400);
  assert.equal((await pedir('PUT', `/rescates/${id}`, { cuerpo: {}, conToken: true })).status, 400);
});

test('DELETE /rescates/:id elimina el caso', async () => {
  assert.equal((await pedir('DELETE', `/rescates/${id}`, { conToken: true })).status, 200);
  assert.equal((await pedir('GET', `/rescates/${id}`)).status, 404);
  assert.equal((await pedir('DELETE', `/rescates/${id}`, { conToken: true })).status, 404);
});

test('Una ruta que no existe devuelve 404 en JSON', async () => {
  assert.equal((await pedir('GET', '/nada')).status, 404);
});
