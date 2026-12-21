# Sitio Astro

Astro genera las páginas públicas de **Inicio**, **Proyecto** (Cómo funciona, Hardware, Firmware y Plataforma) y **Participar**. Las páginas de contenido reutilizan los Markdown existentes en `docs/`, mientras Astro controla las rutas, navegación y componentes de interfaz.

## Requisitos

- Node.js `22.23.4` o superior (versión indicada en `.nvmrc`).

## Desarrollo local

```sh
npm install
npm run dev
```

Astro muestra la URL local en la terminal. La compilación estática se genera en `dist/`.

## Validaciones

```sh
npm run check
npm run build
npm run preview
```

GitHub Pages se publica desde Astro mediante `.github/workflows/deploy-docs.yml`; el workflow configura `/manea-pirka-docs` como ruta base para el repositorio de GitHub Pages. Para alojarlo en un dominio raíz (por ejemplo, Vercel), Astro usa `/` por defecto.

Los archivos Markdown fuente y `mkdocs.yml` permanecen disponibles. Los assets, datos, hoja de estilos y scripts que consume Astro están copiados en `public/`; si se actualizan en `docs/`, sincronizalos también antes de compilar.

## Actualizar los renders de Hardware

La página de Hardware de Astro usa los WebP de `public/assets/hardware/` y la geometría de `src/data/hardware-images.json`. Ambos se regeneran con `python3 scripts/prepare-hardware-assets.py` (requiere Pillow y la entrega de ingeniería local). Las fuentes del visor se guardan en `entrega-web-hardware/pcb/`; la del dorso es `PCB_3D_Bottom.png`. Revisá los recortes, los indicadores y la supresión de leyendas de pines antes de publicar una revisión nueva. El build no necesita Python ni acceso a la entrega privada: no incorpores los PNG originales, las referencias internas ni los CAD al repositorio público.
