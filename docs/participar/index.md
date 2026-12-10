<header class="manea-participate-hero">
  <div class="manea-participate-hero__copy">
    <span class="manea-participate-eyebrow">Piloto en campo · Colaboración</span>
    <h1>Sumate a Manea-Pirka</h1>
    <p>¿Qué te ayudaría a manejar el rodeo? Buscamos productores para el piloto en campo y personas que quieran aportar experiencia técnica o acercar una propuesta.</p>
    <a class="manea-btn manea-btn--primary" href="#formulario">Contanos cómo querés participar <span aria-hidden="true">↓</span></a>
  </div>
  <img src="../assets/mvp-productor.jpg" alt="" width="1376" height="768">
</header>

<section id="formulario" aria-labelledby="participate-form-title">
  <span class="manea-participate-eyebrow">Consultas y colaboración</span>
  <h2 id="participate-form-title">Contanos tu propuesta</h2>
  <p class="manea-participate-intro">Elegí la opción que mejor te represente. Solo necesitamos tu nombre, un contacto y un mensaje para preparar el resumen.</p>
  <div class="manea-form-shell">
    <form id="maneaColabForm" method="post" novalidate>
      <fieldset class="manea-field manea-participate-group">
        <legend>1. ¿Cómo te gustaría participar?</legend>
        <div class="manea-profile-grid">
          <label class="manea-profile-opt">
            <input type="radio" name="perfil" value="Productor / Validación MVP en campo" checked>
            <span class="manea-profile-opt__box">
              <strong>Piloto en campo</strong>
              <span>Quiero probar el collar o contar los desafíos que enfrento con mi rodeo.</span>
            </span>
          </label>
          <label class="manea-profile-opt">
            <input type="radio" name="perfil" value="Colaboración Técnica">
            <span class="manea-profile-opt__box">
              <strong>Colaboración técnica</strong>
              <span>Quiero aportar en software, datos, conectividad, mecánica o pruebas.</span>
            </span>
          </label>
          <label class="manea-profile-opt">
            <input type="radio" name="perfil" value="Consulta General / Alianza">
            <span class="manea-profile-opt__box">
              <strong>Consulta o alianza</strong>
              <span>Tengo preguntas sobre el proyecto o quiero proponer una colaboración.</span>
            </span>
          </label>
        </div>
      </fieldset>
      <details class="manea-participate-topics">
        <summary>Temas de interés <span>(opcional)</span></summary>
        <div class="manea-check-grid" role="group" aria-label="Temas de interés">
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Pérdida o robo de animales"> Pérdida o robo de animales</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Fugas y rotura de alambrados"> Fugas y roturas de alambrado</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Falta de señal celular en el campo"> Falta de señal celular</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Tiempo y costo de recorridas"> Tiempo y costo de recorridas</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Control de pastoreo y aguadas"> Pastoreo y aguadas</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Autonomía de batería en campo"> Autonomía de batería</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Aporte en Backend / Frontend / Datos"> Software y datos</label>
          <label class="manea-chip"><input type="checkbox" name="problemas" value="Pruebas piloto de MVP real"> Pruebas piloto</label>
        </div>
      </details>
      <fieldset class="manea-field manea-participate-group">
        <legend>2. Tus datos y tu mensaje</legend>
        <p class="manea-participate-fields-note">Los campos marcados con * son obligatorios.</p>
        <div class="manea-form-grid">
          <div class="manea-field">
            <label for="fNombre">Nombre y apellido *</label>
            <input id="fNombre" name="nombre" type="text" autocomplete="name" required>
          </div>
          <div class="manea-field">
            <label for="fContacto">Email o WhatsApp *</label>
            <input id="fContacto" name="contacto" type="text" placeholder="Ej. juan@campo.com o +54 9 …" required>
          </div>
          <div class="manea-field">
            <label for="fUbicacion">Localidad y provincia <span>(opcional)</span></label>
            <input id="fUbicacion" name="ubicacion" type="text" placeholder="Ej. Rafaela, Santa Fe">
          </div>
          <div class="manea-field">
            <label for="fContexto">Establecimiento o especialidad <span>(opcional)</span></label>
            <input id="fContexto" name="contexto" type="text" placeholder="Ej. 150 cabezas o desarrollo de software">
          </div>
        </div>
        <div class="manea-field">
          <label for="fMensaje">Tu mensaje *</label>
          <textarea id="fMensaje" name="mensaje" rows="4" placeholder="Contanos qué te gustaría probar, resolver o aportar." required></textarea>
        </div>
      </fieldset>
      <div class="manea-participate-availability" id="maneaFormAvailability" data-collab-availability>
        <strong>Envío no disponible por ahora.</strong> Podés preparar y copiar un resumen para compartirlo por el canal que prefieras. Copiarlo no lo envía al equipo.
      </div>
      <div class="manea-form-actions" aria-describedby="maneaFormAvailability">
        <button type="submit" class="manea-btn manea-btn--primary" data-collab-submit hidden disabled>Enviar consulta</button>
        <button type="button" id="btnCopiarResumen" class="manea-btn manea-btn--secondary" disabled>Copiar resumen</button>
      </div>
      <noscript><p>Activá JavaScript para preparar el resumen.</p></noscript>
      <div id="maneaFormStatus" class="manea-form-status" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>
