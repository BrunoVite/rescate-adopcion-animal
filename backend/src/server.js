// Punto de entrada: conecta la base de datos y luego abre el puerto.
import { app } from './app.js';
import { cerrarBaseDatos, conectarBaseDatos } from './config/baseDatos.js';
import { entorno } from './config/entorno.js';

try {
  await conectarBaseDatos(entorno.mongoUri);
} catch (err) {
  console.error('No se pudo conectar con MongoDB:', err.message);
  process.exit(1);
}

const servidor = app.listen(entorno.puerto, () => {
  console.log(`API escuchando en http://localhost:${entorno.puerto}`);
});

// Cierre ordenado con Ctrl+C o cuando el servicio en la nube detiene el proceso.
for (const senal of ['SIGINT', 'SIGTERM']) {
  process.on(senal, () => servidor.close(async () => {
    await cerrarBaseDatos();
    process.exit(0);
  }));
}
