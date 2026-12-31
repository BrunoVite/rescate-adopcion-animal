// Rutas de autenticación.
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { iniciarSesion } from '../controllers/auth.controller.js';

const router = Router();

// Máximo 20 intentos cada 15 minutos por dirección IP, contra el tanteo de claves.
const limite = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: { error: 'Demasiados intentos. Espere unos minutos' },
});

router.post('/login', limite, iniciarSesion);

export default router;
