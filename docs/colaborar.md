# Consultas, Problemas Reales y Colaboración

Queremos construir **Manea-Pirka** resolviendo problemas reales del campo. Este espacio está abierto tanto para **productores ganaderos interesados en probar el MVP en condiciones reales** como para **personas con perfil técnico** que quieran aportar ideas, experiencia o desarrollo.

<div class="manea-photo-card manea-photo-card--wide">
  <img src="../assets/mvp-productor.jpg" alt="Productor ganadero validando la plataforma Manea-Pirka en el campo">
  <div class="manea-photo-card__caption">
    <strong>Construimos junto a quienes viven el campo y quienes desarrollan tecnología</strong>
    Contanos cuál es hoy tu principal desafío en el manejo del rodeo o cómo te gustaría contribuir al proyecto.
  </div>
</div>

## Formulario de Consulta y Participación

<div class="manea-form-shell">
  <form id="maneaColabForm" novalidate>
    <div class="manea-field">
      <label>1. ¿Cómo te gustaría participar?</label>
      <div class="manea-profile-grid">
        <label class="manea-profile-opt">
          <input type="radio" name="perfil" value="Productor / Validación MVP en campo" checked>
          <span class="manea-profile-opt__box">
            <strong>Productor / MVP Real</strong>
            <span>Quiero probar collares en mi campo o contar los problemas que enfrento con mi rodeo.</span>
          </span>
        </label>
        <label class="manea-profile-opt">
          <input type="radio" name="perfil" value="Colaboración Técnica">
          <span class="manea-profile-opt__box">
            <strong>Perfil Técnico</strong>
            <span>Quiero aportar en software, datos, mapas, conectividad, mecánica o pruebas de campo.</span>
          </span>
        </label>
        <label class="manea-profile-opt">
          <input type="radio" name="perfil" value="Consulta General / Alianza">
          <span class="manea-profile-opt__box">
            <strong>Consulta / Alianza</strong>
            <span>Tengo preguntas sobre el proyecto, quiero acercar una institución o explorar una alianza.</span>
          </span>
        </label>
      </div>
    </div>

    <div class="manea-field">
      <label>2. Principales problemas o temas de interés (podés marcar varios)</label>
      <div class="manea-check-grid">
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Pérdida o robo de animales"> Pérdida o robo de animales</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Fugas y rotura de alambrados"> Fugas / rotura de alambrados</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Falta de señal celular en el campo"> Falta de señal celular</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Tiempo y costo de recorridas"> Tiempo y costo de recorridas</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Control de pastoreo y aguadas"> Control de pastoreo y aguadas</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Autonomía de batería en campo"> Autonomía de batería</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Aporte en Backend / Frontend / Datos"> Aporte en Software / Datos</label>
        <label class="manea-chip"><input type="checkbox" name="problemas" value="Pruebas piloto de MVP real"> Participar en piloto MVP</label>
      </div>
    </div>

    <div class="manea-form-grid">
      <div class="manea-field">
        <label for="fNombre">Nombre y apellido *</label>
        <input id="fNombre" name="nombre" type="text" placeholder="Ej. Juan Pérez" required>
      </div>
      <div class="manea-field">
        <label for="fContacto">Email o WhatsApp *</label>
        <input id="fContacto" name="contacto" type="text" placeholder="Ej. juan@campo.com o +54 9 ..." required>
      </div>
    </div>

    <div class="manea-form-grid">
      <div class="manea-field">
        <label for="fUbicacion">Ubicación (Localidad / Provincia / País)</label>
        <input id="fUbicacion" name="ubicacion" type="text" placeholder="Ej. Córdoba, Argentina">
      </div>
      <div class="manea-field">
        <label for="fContexto">Escala del establecimiento o especialidad técnica</label>
        <input id="fContexto" name="contexto" type="text" placeholder="Ej. 150 cabezas en 400 ha / Desarrollador Backend">
      </div>
    </div>

    <div class="manea-field">
      <label for="fMensaje">Contanos tu consulta, principal problema actual o cómo te gustaría colaborar *</label>
      <textarea id="fMensaje" name="mensaje" rows="5" placeholder="Describí brevemente tu escenario real, dudas o propuesta de colaboración..." required></textarea>
    </div>

    <div class="manea-form-actions">
      <button type="submit" class="manea-btn manea-btn--primary">Enviar consulta</button>
      <button type="button" id="btnCopiarResumen" class="manea-btn manea-btn--secondary">Copiar resumen para compartir</button>
    </div>

    <div id="maneaFormStatus" class="manea-form-status" role="status" aria-live="polite"></div>
  </form>
</div>

---

??? info "¿Sos parte del equipo y querés editar esta documentación?"
    Para quienes mantienen el repositorio (por ejemplo la sección de Backend y Frontend), las instrucciones técnicas de edición en Markdown y vista previa local están en el archivo `COMO-CONTRIBUIR.md` en la raíz del repositorio.
