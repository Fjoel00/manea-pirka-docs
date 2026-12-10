# Sitio Astro

Astro genera las páginas públicas de **Inicio**, **Tecnología**, **Proyecto** y **Participar**. Las páginas de contenido reutilizan los Markdown existentes en `docs/`, mientras Astro controla las rutas, navegación y componentes de interfaz.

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
