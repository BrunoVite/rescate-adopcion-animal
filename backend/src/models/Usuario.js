// Modelo de datos: colección "usuarios". La clave se guarda cifrada con bcrypt.
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const usuarioSchema = new mongoose.Schema(
  {
    correo: { type: String, required: true, unique: true, lowercase: true, trim: true },
    claveHash: { type: String, required: true, select: false },
    rol: { type: String, enum: ['administrador', 'voluntario'], default: 'voluntario' },
  },
  { collection: 'usuarios', versionKey: false },
);

usuarioSchema.statics.cifrar = (clave) => bcrypt.hash(clave, 10);

usuarioSchema.methods.claveCorrecta = function claveCorrecta(clave) {
  return bcrypt.compare(clave, this.claveHash);
};

export const Usuario = mongoose.model('Usuario', usuarioSchema);
