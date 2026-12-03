---
name: pre-deploy-check
description: Auditoría completa de Sofá Fresh antes de publicar en Netlify — build, contenido y enlaces (teléfono, WhatsApp, dirección), SEO y JSON-LD de negocio local, imágenes, accesibilidad, rendimiento, UI/animaciones y legal. Úsala cuando el usuario diga "revisa antes de subir", "¿está listo para publicar?", "deploy", "checklist" o "auditoría".
disable-model-invocation: true
---

# Pre-deploy check — Sofá Fresh

Ejecuta en orden. No corrijas nada sin preguntar salvo errores triviales; al final, informe con ✅ / ⚠️ / ❌ por apartado y arreglos priorizados.

## 1. Build
```bash
npm run build
find dist -name '*.js' -exec du -h {} + | sort -h | tail
```
Cualquier error o warning es ❌.

## 2. Contenido y enlaces
- Restos de plantilla: `grep -rniE "astro basics|lorem|todo|fixme|welcome" src/`.
- `_diseno-anterior/` no se despliega (está fuera de `src/`) — confirmar que no se importa nada de ahí.
- Teléfono, horario (L–S 7:00–19:00), dirección (Calle Padre Romano, 32, Albacete) y TikTok coinciden en toda la web y en el JSON-LD: todo debe salir de `src/data/site.ts`.
- Enlaces `wa.me` y `tel:` correctos; anclas (`#servicios`, `#resultados`, `#como`, `#opiniones`, `#donde`) existen.

## 3. SEO
- `lang="es"`, `<title>` ≤ 60 caracteres, description ≤ 160, canonical, Open Graph (+ `og:image` 1200×630).
- Un solo `h1`; headings sin saltos.
- `site` en `astro.config.mjs` para canonical/sitemap. Recomendado `@astrojs/sitemap` y `robots.txt`.
- JSON-LD `HomeAndConstructionBusiness` (o `LocalBusiness`) con dirección, teléfono, horario, `areaServed`, `sameAs`. Si se añade `aggregateRating`, solo con datos reales de Google.

## 4. Imágenes
Ver checklist de `media-optimization`. Una sola imagen eager (hero).

## 5. Accesibilidad
Contraste de los tokens, foco visible, skip link, comparador y tabs con teclado, iconos decorativos ocultos. Lighthouse/axe sobre `npm run preview` si hay navegador.

## 6. Rendimiento
Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, CLS < 0.1, LCP < 2.5 s. Fuentes autoalojadas con preload. Iframe del mapa lazy.

## 7. UI y animaciones
375 / 768 / 1440 px sin scroll horizontal; checklist de `animations`; `grep -rnE "#[0-9a-fA-F]{3,8}\b" src/components` vacío.

## 8. Legal (España / UE)
- Aviso legal, privacidad y cookies enlazados en el footer (datos del titular: LSSI).
- El iframe de Google Maps pone cookies: banner de consentimiento o fachada clicable que cargue el mapa al pulsar.

## Informe final
```
## Resultado pre-deploy — <fecha>
Build ............... ✅/⚠️/❌
Contenido/enlaces ... …
SEO ................. …
Imágenes ............ …
Accesibilidad ....... …
Rendimiento ......... …
UI/animaciones ...... …
Legal ............... …

### Bloqueantes (❌)
### Recomendados (⚠️)
```
Veredicto: **listo para publicar** o **no publicar todavía** (y por qué).
