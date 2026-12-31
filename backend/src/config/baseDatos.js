// Conexión con MongoDB por medio de Mongoose.
import mongoose from 'mongoose';

// Evita que un filtro recibido del cliente incluya operadores como $ne o $gt.
mongoose.set('sanitizeFilter', true);

export async function conectarBaseDatos(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`MongoDB conectado: base "${mongoose.connection.name}"`);
}

export async function cerrarBaseDatos() {
  await mongoose.disconnect();
}
