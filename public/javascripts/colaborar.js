(function () {
  // =========================================================================
  // CONFIGURACIÓN DE RECEPCIÓN DEL FORMULARIO (100% compatible con GitHub Pages)
  // 1) Opción recomendada (envío directo sin abrir correo):
  //    Creá un formulario gratis en https://formspree.io y pegá tu URL aquí:
  //    Ejemplo: "https://formspree.io/f/tuCodigoAqui"
  // 2) Alternativa directa por correo: completá CONTACT_EMAIL.
  // =========================================================================
  const CONFIG = {
    FORMSPREE_ENDPOINT: "",
    CONTACT_EMAIL: "contacto.manea.agro@gmail.com",
    WHATSAPP_NUMBER: "5492657390802", // +54 9 2657 390802
  };

  function buildSummary(form) {
    const perfil = (form.querySelector('input[name="perfil"]:checked') || {}).value || "";
    const problemas = Array.from(form.querySelectorAll('input[name="problemas"]:checked'))
      .map(function (el) { return el.value; });
    const nombre = (form.querySelector("#fNombre") || {}).value.trim();
    const contacto = (form.querySelector("#fContacto") || {}).value.trim();
    const ubicacion = (form.querySelector("#fUbicacion") || {}).value.trim();
    const contexto = (form.querySelector("#fContexto") || {}).value.trim();
    const mensaje = (form.querySelector("#fMensaje") || {}).value.trim();

    const lines = [
      "=== Nueva consulta / colaboración — Manea-Pirka ===",
      "Perfil: " + perfil,
      "Nombre: " + nombre,
      "Contacto: " + contacto,
      "Ubicación: " + (ubicacion || "No especificada"),
      "Establecimiento / Especialidad: " + (contexto || "No especificada"),
      "Principales problemas / intereses: " + (problemas.length ? problemas.join(", ") : "Ninguno marcado"),
      "",
      "Mensaje:",
      mensaje,
    ];

    return {
      payload: {
        perfil: perfil,
        problemas: problemas.join(", "),
        nombre: nombre,
        contacto: contacto,
        ubicacion: ubicacion,
        contexto: contexto,
        mensaje: mensaje,
      },
      text: lines.join("\n"),
    };
  }

  function showStatus(el, type, html) {
    el.className = "manea-form-status is-visible manea-form-status--" + type;
    el.innerHTML = html;
  }

  function validateForm(form, statusEl) {
    const emptyField = Array.from(form.querySelectorAll("[required]")).find((field) => !field.value.trim());
    if (!emptyField) return true;
    showStatus(statusEl, "info", "Completá tu nombre, email o WhatsApp y mensaje.");
    emptyField.focus();
    emptyField.reportValidity();
    return false;
  }

  function initColabForm() {
    const form = document.getElementById("maneaColabForm");
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";

    const statusEl = document.getElementById("maneaFormStatus");
    const copyBtn = document.getElementById("btnCopiarResumen");
    const submitBtn = form.querySelector("[data-collab-submit]");
    const availability = form.querySelector("[data-collab-availability]");
    const hasChannel = Boolean(CONFIG.FORMSPREE_ENDPOINT || CONFIG.CONTACT_EMAIL || CONFIG.WHATSAPP_NUMBER);

    if (submitBtn) {
      submitBtn.hidden = !hasChannel;
      submitBtn.disabled = !hasChannel;
      if (!CONFIG.FORMSPREE_ENDPOINT) submitBtn.textContent = "Ver opciones de envío";
    }
    if (availability && hasChannel) {
      availability.textContent = CONFIG.FORMSPREE_ENDPOINT
        ? "Podés enviar la consulta al equipo o copiar un resumen."
        : "Podés preparar la consulta y elegir cómo enviarla, o copiar un resumen.";
    }

    if (copyBtn) {
      copyBtn.disabled = false;
      if (!hasChannel) copyBtn.classList.replace("manea-btn--secondary", "manea-btn--primary");
      copyBtn.addEventListener("click", async function () {
        if (!validateForm(form, statusEl)) return;
        const data = buildSummary(form);
        try {
          await navigator.clipboard.writeText(data.text);
          showStatus(
            statusEl,
            "ok",
            "<strong>Resumen copiado.</strong> No se envió la consulta."
          );
        } catch (_) {
          showStatus(statusEl, "info", "No pudimos acceder al portapapeles. Copiá el resumen manualmente.");
          const output = document.createElement("textarea");
          output.className = "manea-collab-copy-output";
          output.setAttribute("aria-label", "Resumen para copiar");
          output.readOnly = true;
          output.rows = 7;
          output.value = data.text;
          statusEl.append(output);
          output.focus();
          output.select();
        }
      });
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (!hasChannel || submitBtn?.disabled || !validateForm(form, statusEl)) return;
      const data = buildSummary(form);

      // 1) Si configuraron Formspree, envía directo por POST JSON
      if (CONFIG.FORMSPREE_ENDPOINT) {
        try {
          if (submitBtn) submitBtn.disabled = true;
          showStatus(statusEl, "info", "Enviando tu consulta...");
          const resp = await fetch(CONFIG.FORMSPREE_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(data.payload),
          });
          if (resp.ok) {
            form.reset();
            showStatus(
              statusEl,
              "ok",
              "<strong>¡Gracias por escribirnos!</strong> Recibimos tu consulta y nos pondremos en contacto pronto."
            );
            return;
          }
          throw new Error("HTTP " + resp.status);
        } catch (_) {
          showStatus(
            statusEl,
            "info",
            "No pudimos enviar la consulta. Podés volver a intentar o usar <strong>Copiar resumen</strong>."
          );
          return;
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      }

      // 2) Si configuraron WhatsApp o Email, abrir canal directo
      const links = [];
      if (CONFIG.CONTACT_EMAIL) {
        const subject = encodeURIComponent("[Manea-Pirka] " + data.payload.perfil + " — " + data.payload.nombre);
        const body = encodeURIComponent(data.text);
        links.push(
          '<a class="manea-btn manea-btn--primary" href="mailto:' +
            CONFIG.CONTACT_EMAIL +
            "?subject=" +
            subject +
            "&body=" +
            body +
            '">Enviar por Email</a>'
        );
      }
      if (CONFIG.WHATSAPP_NUMBER) {
        const waText = encodeURIComponent(data.text);
        links.push(
          '<a class="manea-btn manea-btn--secondary" target="_blank" rel="noopener" href="https://wa.me/' +
            CONFIG.WHATSAPP_NUMBER +
            "?text=" +
            waText +
            '">Enviar por WhatsApp</a>'
        );
      }

      if (links.length) {
        showStatus(
          statusEl,
          "ok",
          "<strong>¡Tu mensaje está listo!</strong> Elegí cómo enviarlo:<div style='margin-top:0.65rem;display:flex;gap:0.6rem;flex-wrap:wrap;'>" +
          links.join("") +
            "</div>"
        );
      }
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initColabForm);
  } else {
    document.addEventListener("DOMContentLoaded", initColabForm);
  }
})();
