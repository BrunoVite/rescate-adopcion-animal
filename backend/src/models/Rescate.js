// Modelo de datos: colección "rescates".
import mongoose from 'mongoose';

export const CATEGORIAS = ['Perro', 'Gato', 'Silvestre'];
export const URGENCIAS = ['Alta', 'Media', 'Baja'];
export const ESTADOS = ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'];

const mensajeLista = (campo, valores) => `${campo} debe ser uno de estos valores: ${valores.join(', ')}`;

const rescateSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
      minlength: [3, 'El título debe tener al menos 3 caracteres'],
      maxlength: [60, 'El título no puede pasar de 60 caracteres'],
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true,
      minlength: [10, 'La descripción debe tener al menos 10 caracteres'],
      maxlength: [500, 'La descripción no puede pasar de 500 caracteres'],
    },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: { values: CATEGORIAS, message: mensajeLista('La categoría', CATEGORIAS) },
    },
    urgencia: {
      type: String,
      required: [true, 'La urgencia es obligatoria'],
      enum: { values: URGENCIAS, message: mensajeLista('La urgencia', URGENCIAS) },
    },
    // Todo caso nuevo empieza como "Rescatado".
    estado: {
      type: String,
      default: 'Rescatado',
      required: [true, 'El estado es obligatorio'],
      enum: { values: ESTADOS, message: mensajeLista('El estado', ESTADOS) },
    },
  },
  {
    collection: 'rescates',
    versionKey: false,
    timestamps: { createdAt: 'creadoEn', updatedAt: 'actualizadoEn' },
    // En el JSON se entrega "id" en lugar del "_id" interno de MongoDB.
    toJSON: {
      transform: (_doc, { _id, ...datos }) => ({ id: _id.toString(), ...datos }),
    },
  },
);

// Índice para los filtros del listado.
rescateSchema.index({ categoria: 1, urgencia: 1, estado: 1 });

export const Rescate = mongoose.model('Rescate', rescateSchema);
