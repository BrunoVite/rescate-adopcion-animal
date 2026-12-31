// Arma la aplicación Express. No abre el puerto, así las pruebas pueden reutilizarla.
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { entorno } from './config/entorno.js';
import authRoutes from './routes/auth.routes.js';
import rescatesRoutes from './routes/rescates.routes.js';
import { manejarErrores, rutaNoEncontrada } from './middleware/errores.js';

export const app = express();

app.use(helmet());
app.use(cors({ origin: entorno.corsOrigenes }));
app.use(express.json({ limit: '20kb' }));

app.get('/', (_req, res) => res.json({ servicio: 'API Huellas de Esperanza', estado: 'activo' }));
app.use('/auth', authRoutes);
app.use('/rescates', rescatesRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);
