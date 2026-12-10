# Manea-Pirka — Documentación Pública

Sitio de documentación pública y presentación del proyecto **Manea-Pirka** construido con **MkDocs Material** y preparado para desplegarse automáticamente en **GitHub Pages**.

## Estructura

```text
sitio-publico/
├── .github/workflows/deploy-docs.yml   # Despliegue automático a GitHub Pages
├── docs/
│   ├── assets/                         # Logos, renders del collar y fotos editoriales
│   ├── datos/resultados.json           # Datos editables para los gráficos Chart.js
│   ├── javascripts/charts.js           # Renderizado interactivo de métricas
│   ├── javascripts/colaborar.js        # Lógica del formulario de consultas y MVP
│   ├── stylesheets/manea.css           # Identidad visual (#00453D, #FFA02E, #FAF4DC)
│   ├── index.md                        # Portada centrada en consumo y objetivos
│   ├── tecnologia/                     # Arquitectura, resultados y plataforma
│   │   ├── plataforma/                 # Backend / Frontend / Infraestructura
│   │   ├── arquitectura.md             # Arquitectura funcional y diagramas Mermaid
│   │   └── resultados.md               # Gráficos interactivos y métricas
│   ├── proyecto/index.md               # Avance y hoja de ruta
│   └── participar/index.md             # Consultas, problemas reales y MVP
├── COMO-CONTRIBUIR.md                  # Guía directa para colaboradores del repo
├── mkdocs.yml                          # Configuración de MkDocs Material
└── requirements.txt                    # Dependencias Python
```

## Vista previa local

```powershell
.\.venv\Scripts\mkdocs.exe serve
```

Abrí `http://127.0.0.1:8000` en tu navegador.

## Cómo activar envíos directos del formulario en GitHub Pages

Editá las primeras líneas de `public/javascripts/colaborar.js` (la copia que usa Astro) y completá:
- `FORMSPREE_ENDPOINT` (gratis en [formspree.io](https://formspree.io) para recibir respuestas directo al correo), y/o
- `CONTACT_EMAIL` / `WHATSAPP_NUMBER`.

Sin un canal configurado, el formulario solo permite copiar un resumen y no envía consultas. Si también usás MkDocs, replicá la configuración en `docs/javascripts/colaborar.js`.

## Cómo publicar en GitHub Pages

1. Creá un **repositorio público nuevo** en GitHub (separado del firmware y diseño electrónico).
2. Subí el contenido de esta carpeta `sitio-publico/` a la rama `main`.
3. En GitHub: **Settings → Pages → Source**, seleccioná **GitHub Actions**.
4. Cada `push` a `main` compilará y publicará el sitio automáticamente.
