// Controlador de rescates: recibe la petición, usa el modelo y arma la respuesta JSON.
import { Rescate } from '../models/Rescate.js';

// Solo se aceptan estos campos; cualquier otro que envíe el cliente se ignora.
const CAMPOS = ['titulo', 'descripcion', 'categoria', 'urgencia', 'estado'];
const FILTROS = ['categoria', 'urgencia', 'estado'];

const elegir = (origen, campos) =>
  Object.fromEntries(campos.filter((c) => origen?.[c] !== undefined).map((c) => [c, origen[c]]));

const noEncontrado = (res) => res.status(404).json({ error: 'No existe un rescate con ese id' });

// GET /rescates: lista todos los casos, del más reciente al más antiguo.
export async function listarRescates(req, res) {
  const rescates = await Rescate.find(elegir(req.query, FILTROS)).sort({ creadoEn: -1, _id: -1 });
  res.status(200).json(rescates);
}

// GET /rescates/:id: busca un caso específico.
export async function obtenerRescate(req, res) {
  const rescate = await Rescate.findById(req.params.id);
  if (!rescate) return noEncontrado(res);
  res.status(200).json(rescate);
}

// POST /rescates: registra un nuevo animal rescatado.
export async function crearRescate(req, res) {
  const rescate = await Rescate.create(elegir(req.body, CAMPOS));
  res.status(201).location(`/rescates/${rescate.id}`).json(rescate);
}

// PUT /rescates/:id: actualiza el estado o los detalles de un expediente.
export async function actualizarRescate(req, res) {
  const cambios = elegir(req.body, CAMPOS);
  if (Object.keys(cambios).length === 0) {
    return res.status(400).json({ error: 'Envíe al menos un campo para actualizar' });
  }
  const rescate = await Rescate.findById(req.params.id);
  if (!rescate) return noEncontrado(res);
  rescate.set(cambios);
  await rescate.save(); // save() vuelve a validar todo el documento
  res.status(200).json(rescate);
}

// DELETE /rescates/:id: elimina un registro.
export async function eliminarRescate(req, res) {
  const rescate = await Rescate.findByIdAndDelete(req.params.id);
  if (!rescate) return noEncontrado(res);
  res.status(200).json({ mensaje: 'Rescate eliminado', rescate });
}
