---
name: ui-ux-design
description: Sistema de diseño y criterios UI/UX de la web de Sofá Fresh (limpieza de sofás, colchones y tapicería a domicilio en Albacete). Úsala SIEMPRE antes de diseñar, maquetar o rediseñar cualquier sección o componente (hero, servicios, antes/después, proceso, reseñas, ubicación, footer), al elegir colores, tipografías, espaciados o layout, o cuando el usuario pida "que quede bonito", "otro diseño", "más moderno" o revisar la UX.
---

# UI/UX — Sofá Fresh

Objetivo: una web de servicio local que transmita **limpieza, frescura y confianza**, y que lleve al usuario a **pedir precio por WhatsApp** (acción principal) o **llamar** (secundaria) en el menor número de pasos.

## 1. Principios

1. **El resultado manda.** Las fotos reales de antes/después son la mejor prueba: grandes, comparables y arriba del todo.
2. **Una acción principal por pantalla:** "Pedir precio por WhatsApp" (verde WhatsApp). Llamar es secundaria (ghost/borde). En móvil, barra fija inferior *Llamar · WhatsApp* siempre visible.
3. **Móvil primero.** En la primera pantalla a 375 px debe verse: qué hacemos, dónde (Albacete y provincia) y el botón de WhatsApp. La prueba social real (5,0 en Google) a un scroll como mucho.
4. **Honestidad.** Nada inventado: ni años, ni nº de clientes, ni precios, ni reseñas. Solo lo que hay en `src/data/site.ts`.
5. **Contraste y legibilidad antes que estética.** Texto ≥ 4.5:1 (WCAG AA), cuerpo ≥ 16 px.
6. **Coherencia.** Solo tokens de `src/styles/tokens.css`. Si necesitas un valor nuevo, añádelo allí; nunca un color suelto en un componente.

## 2. Tokens de diseño

Viven en `src/styles/tokens.css` (importado desde `global.css`). La paleta sale del logo y **no se cambia** sin que el usuario lo pida:

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#f5f9ff` | Fondo de página |
| `--white` | `#ffffff` | Tarjetas, cabecera |
| `--ink` | `#0a2463` | Texto principal, secciones oscuras (hero, reseñas, footer) |
| `--ink-2` | `#163a8a` | Texto secundario fuerte |
| `--blue` / `--blue-2` | `#1252cc` / `#0e43a8` | Acento, tarjeta destacada, hover |
| `--sky` / `--sky-2` | `#e1eeff` / `#c9e0ff` | Fondos suaves, iconos, chips |
| `--accent` | `#8ccbff` | Celeste de los destellos: acentos sobre fondo marino |
| `--muted` | `#3f5378` | Párrafos secundarios sobre claro |
| `--on-ink` / `--on-ink-muted` | `#d3e2ff` / `#a9c3f0` | Texto sobre marino |
| `--wa` / `--wa-2` | `#0e7f40` / `#0b6a35` | WhatsApp (oscurecido para 5:1 con blanco) |
| `--star` | `#f5b301` | Estrellas de valoración |

Además: escala de espaciado, radios (`--radius` 28 px tarjetas, `--radius-sm` 18 px, pill 999 px), sombras (`--shadow`), y movimiento (`--ease-out`, `--dur-fast/base/slow`) — ver skill `animations`.

**Tipografía** (cargada con la API de fuentes de Astro, ver `media-optimization`):
- `--font-display` → **Fraunces** (serif suave, eje `SOFT`): titulares. Cursiva (`<em>`) **solo en el titular del hero y como mucho en un h2 más** ("hablan solos"); repetida en cada título parece plantilla.
- `--font-body` → **Plus Jakarta Sans**: todo lo demás.
- Interlineado 1.0–1.1 en titulares, 1.55 en cuerpo. Ancho de línea ≤ 70ch.

## 3. Layout y composición

- Contenedor: `.container` (`max-width: var(--max)` + `padding-inline: var(--gutter)`).
- Secciones con `.section` (`padding-block` 120 px escritorio / 76 px móvil).
- **Alterna el ritmo:** sección marina (hero) → clara → tarjeta blanca redondeada inset → clara → marina (reseñas) → clara → footer marino. No pongas dos secciones seguidas con el mismo fondo y estructura.
- Cabecera de sección `.head`: etiqueta `.eyebrow` (texto en mayúsculas, sin píldora) + `h2.serif` a la izquierda y entradilla a la derecha, alineada con la base del título. Todo el contenido de la sección también alineado a la izquierda.
- Grid para estructuras (bento de servicios, reseñas), flex para alinear dentro.
- Mucho aire. Si dudas, más.

## 4. Secciones y su UX

| Sección | Debe incluir | Errores a evitar |
|---|---|---|
| **Cabecera** | Logo, 5 anclas, teléfono clicable, botón WhatsApp. Pegada arriba | Más de 6 enlaces; ocultar WhatsApp en móvil |
| **Hero** | Titular ≤ 8 palabras, qué/dónde, 2 CTAs, comparador antes/después con imagen LCP, 4 datos (presupuesto gratis, secado, productos, reseñas) | Texto ilegible; imagen lazy |
| **Servicios** | 5 servicios + "si tiene tapicería, la limpiamos", tipos de tejido como etiquetas | Párrafos largos |
| **Antes/después** | Comparador deslizante accesible (range + teclado), fotos reales con título y nota | Fotos sin `alt`; varias imágenes eager |
| **Proceso** | 3 pasos (foto → precio → vamos a casa) + garantías | Más de 3 pasos |
| **Reseñas** | Nota 5,0, nº de reseñas, textos reales literales | Inventar o editar reseñas |
| **Ubicación** | Dirección, zona, horario, mapa diferido, "Cómo llegar" | Mapa que bloquea la carga |
| **Footer** | CTA final, teléfono, horario, dirección, TikTok, servicios | — |

## 5. Natural y profesional: qué evitar

Decidido en la revisión del 3 de diciembre de 2026: la web debe parecer hecha a mano para este negocio, no una plantilla.
- Nada de elementos girados, manchas de brillo (radial-gradient decorativos) ni iconos que parpadean.
- No repitas un dato en dos sitios de la misma pantalla (p. ej. la nota de reseñas).
- Números "01, 02…" solo si hay un orden real (pasos, galería), no en servicios.
- Radios contenidos (20 / 14 px) y una sola sombra suave; mejor líneas finas que tarjetas cuando son datos (fila de datos del hero).
- Tipografía grande solo en los titulares; las cintas y etiquetas, en la sans a tamaño de texto.

## 6. Estados interactivos obligatorios

`default`, `hover` (dentro de `@media (hover: hover)`), `focus-visible` (anillo `3px solid var(--blue)`, o `--accent` sobre marino), `active` (`scale(0.98)`). Objetivo táctil mínimo 44×44 px (botones principales 58 px).

## 7. Accesibilidad (no negociable)

- HTML semántico, un solo `h1`, `lang="es"`, enlace "Saltar al contenido".
- `alt` descriptivo en fotos de trabajos; decorativos con `aria-hidden="true"`.
- Navegable con teclado (tabs de la galería con flechas, comparador con flechas).
- `prefers-reduced-motion` respetado (marquee y reveals se paran).

## 8. Proceso de trabajo

1. Enuncia en 2–3 líneas el objetivo de la sección y la acción que debe provocar.
2. Comprueba los tokens; añade los que falten en `tokens.css`.
3. Construye con la skill `astro-component`.
4. Añade movimiento con `animations` (al final, nunca como sustituto de jerarquía).
5. Verifica con `astro dev --background` a 375, 768 y 1440 px (capturas con `chrome-headless-shell` de `~/.cache/puppeteer` si no hay navegador).
6. Autoevaluación: ¿se entiende en 3 segundos qué hacemos y cómo pedir precio? ¿sobra algo?

Para auditar lo hecho: `ui-review`. Antes de publicar: `pre-deploy-check`.
