// Carga los datos iniciales. Se ejecuta desde backend/ con: npm run seed
// No borra nada: solo agrega los casos si la colección está vacía y el administrador si no existe.
import { cerrarBaseDatos, conectarBaseDatos } from '../backend/src/config/baseDatos.js';
import { entorno } from '../backend/src/config/entorno.js';
import { Rescate } from '../backend/src/models/Rescate.js';
import { Usuario } from '../backend/src/models/Usuario.js';

// Los mismos cuatro casos que ya se mostraban en rescates.html.
const casos = [
  { titulo: 'Perrito de la calle Bolívar', descripcion: 'Herida en una pata trasera y desnutrición.', categoria: 'Perro', urgencia: 'Alta', estado: 'En Tratamiento' },
  { titulo: 'Gatita del mercado', descripcion: 'Deshidratada, sin heridas visibles.', categoria: 'Gato', urgencia: 'Media', estado: 'Rescatado' },
  { titulo: 'Ave playera herida', descripcion: 'Ala fracturada encontrada en la playa.', categoria: 'Silvestre', urgencia: 'Alta', estado: 'En Tratamiento' },
  { titulo: 'Cachorro de la vía a Chamanga', descripcion: 'Sano, abandonado en la carretera.', categoria: 'Perro', urgencia: 'Baja', estado: 'En Adopción' },
];

const { ADMIN_CORREO, ADMIN_CLAVE } = process.env;
if (!ADMIN_CORREO || !ADMIN_CLAVE) throw new Error('Defina ADMIN_CORREO y ADMIN_CLAVE en backend/.env');

await conectarBaseDatos(entorno.mongoUri);
try {
  if ((await Rescate.countDocuments()) === 0) {
    await Rescate.insertMany(casos);
    console.log(`Se agregaron ${casos.length} rescates`);
  } else {
    console.log('La colección rescates ya tiene datos, no se modificó');
  }

  if (await Usuario.exists({ correo: ADMIN_CORREO.toLowerCase() })) {
    console.log('El administrador ya existe');
  } else {
    await Usuario.create({ correo: ADMIN_CORREO, claveHash: await Usuario.cifrar(ADMIN_CLAVE), rol: 'administrador' });
    console.log(`Administrador creado: ${ADMIN_CORREO}`);
  }
} finally {
  await cerrarBaseDatos();
}
