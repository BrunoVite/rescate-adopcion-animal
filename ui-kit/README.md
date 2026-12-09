# UI Kit · Huellas de Esperanza

Librería de componentes visuales (Design System) del **Sistema de Control de Rescate y Adopción Animal**.
Está hecha con **CSS3 puro** (sin frameworks) y es la base visual de todas las páginas del sistema.

- Demostración: [`ui-kit/index.html`](index.html)
- Hoja de estilos: [`ui-kit/style.css`](style.css)

## Cómo usarlo

Vincule la hoja de estilos en el `<head>` de cada página (ajuste la ruta según la carpeta):

```html
<link rel="stylesheet" href="ui-kit/style.css">
```

## 1. Variables (`:root`)

Todos los colores, tamaños de letra, espacios, radios y sombras son variables. Para cambiar la línea gráfica se edita un solo valor.

| Variable | Uso |
|---|---|
| `--color-primario` | Verde del logo: botones principales, títulos |
| `--color-secundario` | Amarillo del logo: acciones secundarias, foco |
| `--color-exito` | Mensajes correctos, urgencia baja |
| `--color-error` | Errores, botón de peligro, urgencia alta |
| `--color-advertencia` | Avisos, urgencia media |
| `--espacio-1` … `--espacio-8` | Márgenes y rellenos (escala de 4 px) |
| `--radio-sm/md/lg` | Bordes redondeados |
| `--sombra-sm/md/lg` | Sombras de tarjetas y botones |

La regla `*, *::before, *::after { box-sizing: border-box; }` hace que el padding y el borde no agranden las cajas.

## 2. Botones

Clase base `.btn` + un modificador:

```html
<button class="btn btn--primario">Registrar rescate</button>
<button class="btn btn--secundario">Ver adopciones</button>
<button class="btn btn--peligro">Eliminar caso</button>
<button class="btn btn--contorno">Cancelar</button>
```

Tamaños: `.btn--sm` (pequeño) y `.btn--bloque` (todo el ancho). Estados incluidos: `:hover`, `:focus-visible`, `:active` y `:disabled`.

## 3. Formularios

```html
<div class="campo">
  <label class="campo__etiqueta" for="especie">Especie</label>
  <select class="select" id="especie">
    <option>Perro</option>
  </select>
</div>
```

Clases: `.input`, `.select`, `.textarea`. Al recibir el foco muestran un sombreado verde; un `input` con formato inválido se pinta de rojo. Use `.campo__ayuda` para el texto de ayuda y `.campo--completo` para que un campo ocupe toda la fila.

## 4. Tarjetas

```html
<article class="card" data-urgencia="alta">
  <div class="card__media">🐶</div>
  <div class="card__cuerpo">
    <h3 class="card__titulo">Nombre del animal</h3>
    <p class="card__meta">Caso R-001 · Perro</p>
  </div>
  <div class="card__pie">
    <a class="btn btn--primario btn--sm" href="#">Ver ficha</a>
  </div>
</article>
```

`data-urgencia` acepta `alta`, `media` o `baja` y colorea el borde superior. Para varias tarjetas use el contenedor `.grilla` (se acomoda solo al ancho de la pantalla).

## 5. Badges

```html
<span class="badge badge--alta">Alta</span>
<span class="badge badge--adopcion">En adopción</span>
```

- Urgencia: `badge--alta`, `badge--media`, `badge--baja`
- Estado: `badge--rescatado`, `badge--tratamiento`, `badge--adopcion`, `badge--adoptado`

## 6. Alertas

```html
<div class="alerta alerta--exito" role="status">
  <span class="alerta__icono" aria-hidden="true">✔</span>
  <p>Rescate registrado.</p>
</div>
```

Variantes: `alerta--exito`, `alerta--advertencia`, `alerta--error` y la informativa por defecto.

## Accesibilidad y diseño adaptable

- Foco visible en todos los elementos interactivos y botones de 44 px de alto (objetivo táctil).
- Los badges usan texto y punto, no solo color.
- Grillas con `auto-fill/minmax` y media queries a 768 px y 480 px.
- Respeta `prefers-reduced-motion`.

---
Bruno Vite Santos · Desarrollo de Sistemas Informáticos · UTM 2026-2
