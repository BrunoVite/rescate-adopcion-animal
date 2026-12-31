# Base de datos

Base documental en MongoDB llamada `huellas_esperanza`, con dos colecciones.

## Colección `rescates`

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | ObjectId | Lo genera MongoDB como `_id`; la API lo entrega como `id` |
| `titulo` | Texto | Obligatorio, de 3 a 60 caracteres |
| `descripcion` | Texto | Obligatoria, de 10 a 500 caracteres |
| `categoria` | Texto | Perro, Gato o Silvestre |
| `urgencia` | Texto | Alta, Media o Baja |
| `estado` | Texto | Rescatado, En Tratamiento, En Adopción o Adoptado. Empieza en Rescatado |
| `creadoEn`, `actualizadoEn` | Fecha | Automáticas |

Tiene un índice por `categoria`, `urgencia` y `estado` para los filtros del listado.

## Colección `usuarios`

| Campo | Tipo | Reglas |
|---|---|---|
| `correo` | Texto | Obligatorio y único |
| `claveHash` | Texto | Clave cifrada con bcrypt, nunca se entrega en las respuestas |
| `rol` | Texto | administrador o voluntario |

Los datos iniciales están en [`db/semilla.mjs`](../db/semilla.mjs).
