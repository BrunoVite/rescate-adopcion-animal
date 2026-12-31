// Rutas del recurso /rescates.
import { Router } from 'express';
import {
  actualizarRescate,
  crearRescate,
  eliminarRescate,
  listarRescates,
  obtenerRescate,
} from '../controllers/rescates.controller.js';
import { autenticar } from '../middleware/autenticar.js';

const router = Router();

// Públicas: cualquier ciudadano puede consultar o reportar un caso.
router.get('/', listarRescates);
router.get('/:id', obtenerRescate);
router.post('/', crearRescate);

// Protegidas: solo el personal del refugio con sesión iniciada.
router.put('/:id', autenticar, actualizarRescate);
router.delete('/:id', autenticar, eliminarRescate);

export default router;
