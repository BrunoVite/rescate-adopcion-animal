// Respuestas de error en un solo lugar, siempre en formato JSON.
import mongoose from 'mongoose';

export function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.path}` });
}

// Express reconoce el manejador de errores porque recibe cuatro parámetros.
export function manejarErrores(err, _req, res, _next) {
  if (err instanceof mongoose.Error.ValidationError) {
    const detalles = Object.fromEntries(Object.entries(err.errors).map(([campo, e]) => [campo, e.message]));
    return res.status(400).json({ error: 'Datos no válidos', detalles });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: `El valor de "${err.path}" no es válido` });
  }
  // Errores del cliente detectados por Express, como un JSON mal escrito.
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: 'La petición no se pudo leer. Revise el JSON enviado' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}
