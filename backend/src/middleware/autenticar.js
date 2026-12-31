// Protege una ruta: exige la cabecera "Authorization: Bearer <token>".
import jwt from 'jsonwebtoken';
import { entorno } from '../config/entorno.js';

export function autenticar(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');
  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Debe iniciar sesión para realizar esta acción' });
  }
  try {
    req.usuario = jwt.verify(token, entorno.jwtSecreto, { algorithms: ['HS256'] });
    next();
  } catch {
    res.status(401).json({ error: 'El token no es válido o ya venció' });
  }
}
