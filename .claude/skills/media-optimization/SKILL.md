---
name: media-optimization
description: Optimización de imágenes y fuentes en Sofá Fresh — <Image /> de astro:assets, fotos de antes/después, widths y sizes, imagen LCP del hero, evitar CLS, mapa diferido, OG image, y tipografías con la API de fuentes de Astro (Fraunces + Plus Jakarta Sans). Úsala al añadir o cambiar una foto, al tocar tipografías o el <head>, o cuando el usuario hable de "va lenta", "pesa mucho", Lighthouse, LCP/CLS o rendimiento.
---

# Imágenes y fuentes — Sofá Fresh

Objetivos en móvil 4G: **LCP < 2.5 s, CLS < 0.1**, home < 1.5 MB en primera carga.

Docs: https://docs.astro.build/en/guides/images/ · https://docs.astro.build/en/guides/fonts/

## 1. Imágenes

### Dónde va cada archivo

| Ubicación | Qué | Se optimiza |
|---|---|---|
| `src/assets/img/` | Fotos de trabajos (`<tipo>-antes.webp` / `<tipo>-despues.webp`) y logo | ✅ |
| `public/` | Solo `favicon.svg`, OG por defecto, `robots.txt` | ❌ |

Una foto de contenido en `public/` está mal. Nombres kebab-case descriptivos.

### Pares antes/después

- Mismo encuadre y mismas dimensiones en las dos fotos del par (si no, el comparador "salta").
- Lado largo máx. 1600 px; original < 1 MB (`find src/assets -size +1M`).
- Se añaden en `results` de `src/data/site.ts` con `title` y `note`; el `alt` lo genera `BeforeAfter` ("{label} antes/después de la limpieza").

### Reglas

1. **Siempre `widths` + `sizes`** coherentes con el layout real. `BeforeAfter` filtra `widths` a ≤ ancho original.
2. **Solo UNA imagen eager + `fetchpriority="high"`**: la "después" del hero. Todo lo demás lazy.
3. **Sin CLS:** contenedores con `aspect-ratio` + `object-fit: cover`.
4. El logo con `height` fijo y `densities={[1, 2]}`.
5. Mapa de Google: `<iframe loading="lazy">`. Ojo: pone cookies de terceros (ver `pre-deploy-check`, apartado legal).

## 2. Fuentes

Se cargan con la **API de fuentes de Astro** (autoalojadas, con fallbacks métricos), nunca con `<link>` a Google Fonts ni `@import`.

`astro.config.mjs`:
```js
fonts: [
  {
    provider: fontProviders.google(),
    name: 'Fraunces',
    cssVariable: '--font-display',
    weights: ['400 600'],
    styles: ['normal', 'italic'],      // la cursiva se usa en los <em> de los titulares
    subsets: ['latin'],
    fallbacks: ['Georgia', 'serif'],
    // Ejes fijados al único valor que usamos: de ~270 KB a ~83 KB (normal + cursiva)
    options: { experimental: { variableAxis: { opsz: [120], SOFT: [100] } } },
  },
  {
    provider: fontProviders.google(),
    name: 'Plus Jakarta Sans',
    cssVariable: '--font-body',
    weights: ['400 800'],
    styles: ['normal'],
    subsets: ['latin'],
    fallbacks: ['system-ui', 'sans-serif'],
  },
],
```

`Base.astro`:
```astro
import { Font } from 'astro:assets';
<Font cssVariable="--font-display" preload />
<Font cssVariable="--font-body" preload />
```

Reglas: fija con `variableAxis` los ejes que solo usas con un valor (cada rango multiplica el peso); no redefinas `--font-display` / `--font-body` en `tokens.css` (los define `<Font />`); subset `latin` basta para español; preload solo de lo crítico; WOFF2.

## Checklist

⚠️ Si Astro no puede descargar una fuente, **el build termina igualmente** con un aviso `Could not resolve font face` y usa el fallback (Georgia). Revisa siempre la salida y el número de `.woff2`. En el sandbox de Claude Code, Node no tiene red: el build con fuentes nuevas hay que lanzarlo fuera del sandbox (después quedan en caché).

```bash
npm run build
find dist/_astro -type f \( -name '*.webp' -o -name '*.avif' -o -name '*.jpg' \) -size +250k
find dist -name '*.woff2' | xargs du -ch | tail -1   # objetivo < 150 KB
ls dist/_astro/fonts/*.woff2 | wc -l                 # deben ser 3 (Fraunces, Fraunces cursiva, Jakarta)
grep -rn "fonts.googleapis\|@import url" src     # debe salir vacío
grep -rn "<img" src --include='*.astro'          # <img> crudos: revisar
```
