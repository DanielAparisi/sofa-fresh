---
name: animations
description: Animaciones y micro-interacciones de la web de Sofá Fresh — reveal al hacer scroll, marquee, destellos, hover en tarjetas y botones, cabecera al hacer scroll, comparador antes/después. Úsala cuando el usuario pida animaciones, efectos, "que se mueva", "algo chulo", transiciones o micro-interacciones, o al terminar de maquetar una sección nueva.
---

# Animaciones — Sofá Fresh

Meta: movimiento que evoca **frescura y limpieza** (destellos, deslizamientos suaves, brillo), fluido a 60 fps y que nunca estorba a pedir presupuesto.

## Reglas de oro

1. **Solo `transform` y `opacity`** (y `filter` con moderación). Nunca animes `width`, `height`, `top`, `left`, `margin` ni `box-shadow` directamente.
2. **CSS primero.** JS solo para disparar estados (IntersectionObserver). Sin librerías.
3. **`prefers-reduced-motion` siempre**: ya hay una regla global en `global.css` que anula animaciones y transiciones.
4. **Duraciones con tokens:** `--dur-fast` (150 ms) micro, `--dur-base` (250 ms) hover, `--dur-slow` (700 ms) reveals. Curva `--ease-out`. Nunca > 1.2 s (salvo bucles como el marquee).
5. **Sutileza:** desplazamientos 16–32 px, escalas 0.97–1.04. Un único efecto "wow" (el hero); el resto, discreto.
6. **Sin layout shift** y **contenido visible sin JS**.

## Recetario (ya implementado — reutiliza, no dupliques)

### 1. Reveal al hacer scroll — `data-reveal`

Estilos en `src/styles/global.css`, script único en `src/layouts/Base.astro`:

```astro
<div data-reveal>…</div>                     <!-- sube y aparece -->
<div data-reveal="zoom">…</div>              <!-- escala 0.96 → 1 -->
{items.map((x, i) => <li data-reveal style={`--reveal-i: ${i}`}>…</li>)}  <!-- escalonado 80 ms -->
```

- La clase `.js` en `<html>` activa el estado oculto: sin JS todo es visible.
- No pongas `data-reveal` en el hero (está en la primera pantalla: debe verse ya, es el LCP).

### 2. Hero

- Titular con entrada por líneas (`.rise` + `--i`), una sola vez al cargar.
- Brillo radial azul muy suave de fondo, estático. Es el único brillo decorativo de la página.
- El comparador va recto y sin insignias flotantes encima.

### 3. Marquee (cinta de servicios)

Dos copias del contenido en un track con `translateX(0 → -50%)` infinito, `linear`, lento (60 s), texto en la sans a 18–22 px. Se pausa con hover y con reduced-motion. La copia visual es `aria-hidden`; el texto accesible va en un `.sr-only`.

### 4. Micro-interacciones

- **Botón:** hover `translateY(-2px)`; active `scale(0.98)`.
- **Tarjeta:** hover `translateY(-4px)` solo dentro de `@media (hover: hover)`.
- **Nav:** fondo `--sky` en pill al hover.
- **Cabecera:** al pasar 40 px de scroll se añade `.is-scrolled` (sombra más marcada y barra algo más compacta). Se hace con un IntersectionObserver sobre un centinela, no con un listener de `scroll`.
- **Galería:** la tab activa se desplaza (`translateX(-6px)`) y cambia a marino.

### 5. Destellos ✦

El icono `sparkle` (de `Icon.astro`) es el motivo de marca, siempre **estático** (separadores de la cinta, tarjeta "¿Tienes otra cosa?"). No lo animes: el parpadeo se descartó por poco profesional.

## Checklist

- [ ] Probado con `prefers-reduced-motion: reduce`.
- [ ] Sin CLS al cargar.
- [ ] Decorativos con `aria-hidden="true"` y `pointer-events: none`.
- [ ] Contenido visible con JS desactivado.
- [ ] En móvil nada pesado (sin parallax ni canvas).
