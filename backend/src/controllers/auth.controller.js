// Controlador de autenticación: comprueba las credenciales y entrega un token JWT.
import jwt from 'jsonwebtoken';
import { entorno } from '../config/entorno.js';
import { Usuario } from '../models/Usuario.js';

// POST /auth/login
export async function iniciarSesion(req, res) {
  const { correo, clave } = req.body ?? {};
  if (typeof correo !== 'string' || typeof clave !== 'string') {
    return res.status(400).json({ error: 'Envíe el correo y la clave' });
  }
  const usuario = await Usuario.findOne({ correo: correo.trim().toLowerCase() }).select('+claveHash');
  // Se responde lo mismo si falla el correo o la clave, para no revelar qué correos existen.
  if (!usuario || !(await usuario.claveCorrecta(clave))) {
    return res.status(401).json({ error: 'Correo o clave incorrectos' });
  }
  const token = jwt.sign({ rol: usuario.rol }, entorno.jwtSecreto, {
    subject: usuario.id,
    expiresIn: entorno.jwtExpira,
  });
  res.status(200).json({ token, usuario: { correo: usuario.correo, rol: usuario.rol } });
}
