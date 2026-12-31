// Lee las variables de entorno una sola vez y avisa si falta alguna obligatoria.
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true });

for (const nombre of ['MONGODB_URI', 'JWT_SECRET']) {
  if (!process.env[nombre]) {
    throw new Error(`Falta la variable de entorno ${nombre}. Revise backend/.env.example`);
  }
}

export const entorno = {
  puerto: Number(process.env.PORT) || 3000,
  mongoUri: process.env.MONGODB_URI,
  jwtSecreto: process.env.JWT_SECRET,
  jwtExpira: process.env.JWT_EXPIRA || '2h',
  corsOrigenes: (process.env.CORS_ORIGIN || 'http://localhost:4200').split(',').map((o) => o.trim()),
};
