# Guía rápida para colaborar en el repositorio (Juan y equipo)

¡Bienvenido! Este repositorio genera automáticamente el sitio web público de **Manea-Pirka** en GitHub Pages cada vez que se suben cambios a la rama `main`.

## Qué podés editar y sumar libremente

La sección técnica vive en `docs/tecnologia/plataforma/`, donde ya hay plantillas listas que podés adaptar, renombrar o ampliar a tu criterio:

- `docs/tecnologia/plataforma/index.md` → Resumen general del stack, ingesta y arquitectura de software.
- `docs/tecnologia/plataforma/frontend.md` → Interfaz web/mobile, mapas, gráficos y capturas de la plataforma real.

### Si querés agregar nuevas páginas
1. Creá un archivo `.md` dentro de `docs/tecnologia/plataforma/` (por ejemplo `docs/tecnologia/plataforma/alertas.md`).
2. Agregalo al menú en `mkdocs.yml` dentro de `Plataforma (Backend & Frontend):`.

### Si querés subir capturas de pantalla o diagramas propios
1. Guardá las imágenes en `docs/assets/` (por ejemplo `docs/assets/panel-mapa.png`).
2. Mostralas desde cualquier archivo dentro de `docs/tecnologia/plataforma/` usando:
   ```markdown
   ![Mapa en vivo de Manea-Pirka](../assets/panel-mapa.png)
   ```

### Si querés actualizar resultados o métricas
- Editá `docs/datos/resultados.json` y los gráficos de la sección **Tecnología → Resultados y Métricas** se actualizan solos.

## Regla de confidencialidad
No incluir referencias específicas a chips, módulos electrónicos, mapeo de pines, esquemáticos ni credenciales/claves privadas.
Documentar las funciones de la plataforma sin publicar rutas de la API ni detalles de implementación de seguridad.

## Cómo probar los cambios en tu PC antes de hacer `git push`

```bash
python -m venv .venv
# En Windows PowerShell:
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\mkdocs serve
```

Luego abrí `http://127.0.0.1:8000` en tu navegador. Cuando esté como te gusta:

```bash
git add .
git commit -m "Actualiza documentación de plataforma"
git push origin main
```
