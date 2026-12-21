import { defineConfig } from "astro/config";

const base = process.env.ASTRO_BASE || "/";
const basePath = base.replace(/\/?$/, "/");

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  base,
  redirects: {
    "/tecnologia/resultados": `${basePath}tecnologia/arquitectura/`,
    "/tecnologia/plataforma/frontend": `${basePath}tecnologia/plataforma/#aplicacion-web`,
  },
});
