# Backend: API REST de Huellas de Esperanza

Servidor del Sistema de Control de Rescate y Adopción Animal. Guarda los casos en MongoDB y los expone como una API REST en formato JSON.

## Tecnologías

| Dependencia | Uso |
|---|---|
| Node.js 20 o superior y Express 5 | Servidor y rutas HTTP |
| MongoDB 8 y Mongoose 9 | Base de datos documental y modelos |
| jsonwebtoken y bcryptjs | Autenticación con token JWT y claves cifradas |
| helmet, cors y express-rate-limit | Cabeceras de seguridad, orígenes permitidos y límite de intentos |
| dotenv | Variables de entorno |

## Cómo ejecutarlo

1. Tener MongoDB en marcha en el puerto 27017. La instalación está en la [guía oficial](https://www.mongodb.com/docs/manual/administration/install-community/).
2. Desde la raíz del repositorio:

```bash
cd backend
npm install
cp .env.example .env    # luego edite los valores
npm run seed            # carga 4 casos de ejemplo y el administrador
npm start               # http://localhost:3000
```

Para desarrollar con recarga automática use `npm run dev`.

## Variables de entorno

Las credenciales van en `backend/.env`, que no se sube a GitHub. El archivo `.env.example` sirve de plantilla.

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `MONGODB_URI` | Cadena de conexión con MongoDB, local o Atlas | `mongodb://127.0.0.1:27017/huellas_esperanza` |
| `JWT_SECRET` | Clave para firmar los tokens | una cadena larga al azar |
| `JWT_EXPIRA` | Duración del token | `2h` |
| `CORS_ORIGIN` | Orígenes que pueden usar la API, separados por coma | `http://localhost:4200` |
| `ADMIN_CORREO` y `ADMIN_CLAVE` | Administrador que crea `npm run seed` | `admin@huellas.example` |

## Endpoints

| Método | Ruta | Acceso | Descripción | Éxito |
|---|---|---|---|---|
| GET | `/rescates` | Público | Lista todos los casos | 200 |
| GET | `/rescates/{id}` | Público | Busca un caso | 200 |
| POST | `/rescates` | Público | Registra un animal rescatado | 201 |
| PUT | `/rescates/{id}` | Con token | Actualiza el estado o los detalles | 200 |
| DELETE | `/rescates/{id}` | Con token | Elimina un registro | 200 |
| POST | `/auth/login` | Público | Entrega el token | 200 |

El listado acepta los filtros `categoria`, `urgencia` y `estado`, por ejemplo `/rescates?categoria=Perro`.

Errores: 400 datos no válidos, 401 sin sesión, 404 no existe y 429 demasiados intentos de inicio de sesión.

### Ejemplo con cURL

```bash
# Registrar un caso
curl -X POST http://localhost:3000/rescates \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Gatito de la terminal","descripcion":"Encontrado bajo un bus, asustado.","categoria":"Gato","urgencia":"Media"}'

# Iniciar sesión y usar el token para actualizar
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"correo":"admin@huellas.example","clave":"SU_CLAVE"}'

curl -X PUT http://localhost:3000/rescates/ID \
  -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" \
  -d '{"estado":"En Tratamiento"}'
```

En `docs/postman/` hay una colección lista para importar en Postman. Al ejecutar "Iniciar sesión" guarda el token para las demás peticiones.

## Estructura

```
backend/
├── src/
│   ├── config/        entorno y conexión con MongoDB
│   ├── models/        Rescate y Usuario
│   ├── controllers/   lógica de cada endpoint
│   ├── routes/        rutas HTTP
│   ├── middleware/    autenticación y errores
│   ├── app.js         aplicación Express
│   └── server.js      arranque
└── tests/             pruebas automáticas
```

## Pruebas

```bash
npm test
```

Usan una base aparte llamada `huellas_pruebas`, que se borra al terminar. Necesitan MongoDB en marcha.

## Capturas

| Listar los casos | Registrar un caso |
|---|---|
| ![GET /rescates](../docs/img/api-listar.png) | ![POST /rescates](../docs/img/api-crear.png) |
