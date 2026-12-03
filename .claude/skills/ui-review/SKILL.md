---
name: ui-review
description: Audita una sección, componente o la home de Sofá Fresh en diseño visual, UX de conversión (WhatsApp/llamar), accesibilidad, responsive y rendimiento percibido, y devuelve una lista priorizada de mejoras con el código para aplicarlas. Úsala cuando el usuario pida revisar, auditar, pulir o "dar una vuelta" a la interfaz, o antes de dar por terminado un cambio grande de UI.
---

# UI Review — Sofá Fresh

Aplica los criterios de `ui-ux-design`, `animations` y `astro-component`. Léelas si no están cargadas.

## Proceso

1. **Alcance:** por defecto `src/pages/index.astro` y todos sus componentes, `tokens.css`, `global.css`, `Base.astro`, `src/data/site.ts`.
2. **Lee el código completo**, incluidos los `<script>`.
3. **Míralo renderizado:** `astro dev --background` y capturas a 375, 768 y 1440 px. Si no hay navegador, usa `chrome-headless-shell` de `~/.cache/puppeteer`:
   ```bash
   B=$(ls -d ~/.cache/puppeteer/chrome-headless-shell/*/*/chrome-headless-shell | head -1)
   $B --headless --hide-scrollbars --window-size=390,7000 --virtual-time-budget=6000 --screenshot=<scratchpad>/m.png http://localhost:4321/
   ```
   (Para capturas, desactiva los reveals o espera: con `virtual-time-budget` el IntersectionObserver solo revela lo visible.)
4. **Evalúa** cada categoría.
5. **Informa** con el formato de salida. No apliques cambios salvo que el usuario lo pida.

## Qué buscar

**Conversión (lo primero en un negocio local)**
- ¿Se ve el botón de WhatsApp sin scroll a 375 px? ¿Barra fija inferior en móvil?
- ¿Teléfono clicable (`tel:`)? ¿Mensajes de WhatsApp prellenados?
- ¿Prueba social (5,0 en Google) visible pronto?

**Jerarquía y layout**
- Varias acciones primarias compitiendo; dos secciones seguidas con el mismo ritmo.
- Espaciados fuera de escala, alineaciones rotas.

**Consistencia visual**
- Colores hex fuera de `tokens.css`: `grep -rnE "#[0-9a-fA-F]{3,8}\b" src/components src/layouts`.
- Radios, sombras o tamaños de texto fuera del patrón.

**Accesibilidad**
- Contraste < 4.5:1 (cuidado con `--on-ink-muted` en texto pequeño y con `--accent` sobre blanco: no usar para texto).
- Falta `focus-visible`, `aria-label` en botones de solo icono, tabs sin teclado.
- Información solo por color.

**Responsive**
- Scroll horizontal, texto cortado, barra fija tapando contenido del footer.

**Rendimiento percibido**
- Imágenes eager de más, `sizes` incorrectos, animaciones de propiedades caras, CLS.

## Formato de salida

```
## Resumen
2–3 frases: impresión general y las 3 mejoras de mayor impacto.

## Hallazgos
### 🔴 Alta — <título>
[Componente.astro:123](src/components/Componente.astro#L123) — qué pasa y por qué importa.
**Arreglo:** snippet (antes → después).

### 🟡 Media — …
### 🟢 Pulido — …

## Lo que ya está bien
```

Máximo ~15 hallazgos; agrupa repetidos.
