---
name: astro-component
description: Convenciones para crear o modificar componentes y secciones .astro en Sofá Fresh (props tipadas, estilos scoped con tokens, datos en src/data/site.ts, imágenes optimizadas, accesibilidad, scripts). Úsala siempre que vayas a crear un componente, sección o layout en src/components o src/layouts, o a refactorizar uno existente.
---

# Componentes Astro — Sofá Fresh

Antes de diseñar, aplica `ui-ux-design` (tokens, jerarquía, UX). Para movimiento, `animations`. Si dudas de una API de Astro, consulta https://docs.astro.build/en/basics/astro-components/.

## Estructura

```
src/
  components/   → Header, Hero, Services, Results, Process, Reviews, Location, Footer
                  + piezas: Icon, WhatsApp, BeforeAfter
  data/site.ts  → TODO el contenido: datos de contacto, servicios, resultados, pasos, reseñas
  layouts/Base.astro → html, head, SEO, JSON-LD, fuentes, script de reveal
  styles/       → tokens.css (variables), global.css (base y utilidades)
  assets/img/   → fotos procesadas con astro:assets
```

Nombres en PascalCase. Un componente = una responsabilidad.

## Reglas

- **Contenido fuera del markup.** Textos repetitivos (servicios, reseñas, pasos, horario, teléfono) en `src/data/site.ts`. Nunca dupliques el teléfono o la dirección a mano: usa `site`, `tel`, `wa()` y `maps`.
- **Props:** `interface Props`, valores por defecto en la desestructuración. En piezas de UI reenvía `class`.
- **Estilos:** `<style>` scoped, solo `var(--…)` de `tokens.css`. Nada de hex sueltos (excepción: dentro de `tokens.css`). `:global()` solo para hijos de `<Image />` o slots. Clases BEM ligero (`bloque__elemento`).
- **Utilidades globales disponibles:** `.container`, `.section`, `.head`, `.eyebrow`, `.serif` (+ `em`), `.h2`, `.btn` con `--wa` / `--ghost` / `--light`, `.sr-only`, `[data-reveal]`.
- **Variantes:** props + `class:list`.
- **Imágenes:** importadas de `src/assets/img` y renderizadas con `<Image />` con `widths` + `sizes`. Solo la del hero `loading="eager"` + `fetchpriority="high"`. Ver `media-optimization`.
- **Comparador antes/después:** reutiliza `BeforeAfter.astro` (props `before`, `after`, `label`, `ratio`, `eager`, `sizes`). No hagas otro.
- **Enlaces vs botones:** navegación → `<a>`; acción en la página → `<button type="button">`.
- **WhatsApp:** siempre con `wa('mensaje prellenado')`. Enlaces externos con `rel="noopener"`.
- **JavaScript:** por defecto cero. Si hace falta, `<script>` en el componente, selección por `data-*`, soporte para varias instancias (`querySelectorAll`).
- **Accesibilidad:** heading del nivel correcto, `aria-*` en widgets propios (tabs con `role="tablist"`, flechas de teclado), iconos decorativos `aria-hidden`.
- **Textos:** español de España, tuteando.

## Al terminar

1. `npm run build` sin errores ni warnings.
2. Revisa en `astro dev --background` a 375 y 1440 px.
3. Prueba con teclado (Tab / Shift+Tab / Enter / flechas).
