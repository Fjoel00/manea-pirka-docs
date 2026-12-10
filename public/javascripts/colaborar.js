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
    CONTACT_EMAIL: "",
    WHATSAPP_NUMBER: "", // Ej: "5493510000000" (sin +, espacios ni guiones)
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

  function initColabForm() {
    const form = document.getElementById("maneaColabForm");
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";

    const statusEl = document.getElementById("maneaFormStatus");
    const copyBtn = document.getElementById("btnCopiarResumen");

    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        const data = buildSummary(form);
        if (!data.payload.nombre || !data.payload.contacto || !data.payload.mensaje) {
          showStatus(
            statusEl,
            "info",
            "Completá al menos <strong>Nombre</strong>, <strong>Email o WhatsApp</strong> y tu <strong>Mensaje</strong> antes de copiar el resumen."
          );
          return;
        }
        try {
          await navigator.clipboard.writeText(data.text);
          showStatus(
            statusEl,
            "ok",
            "<strong>Resumen copiado al portapapeles.</strong> Ya podés pegarlo directamente por WhatsApp o correo."
          );
        } catch (_) {
          showStatus(
            statusEl,
            "info",
            "Copiá este texto manualmente:<br><pre style='white-space:pre-wrap;margin-top:0.5rem;'>" +
              data.text.replace(/</g, "&lt;") +
              "</pre>"
          );
        }
      });
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      const data = buildSummary(form);

      if (!data.payload.nombre || !data.payload.contacto || !data.payload.mensaje) {
        showStatus(
          statusEl,
          "info",
          "Por favor completá los campos obligatorios marcados con <strong>*</strong> (Nombre, Email o WhatsApp y Mensaje)."
        );
        return;
      }

      // 1) Si configuraron Formspree, envía directo por POST JSON
      if (CONFIG.FORMSPREE_ENDPOINT) {
        try {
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
            "No pudimos enviar automáticamente en este momento. Usá el botón <strong>Copiar resumen para compartir</strong> para enviarlo directo."
          );
          return;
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
        return;
      }

      // 3) Modo demostración / previo a configurar Formspree o email
      try {
        await navigator.clipboard.writeText(data.text);
      } catch (_) {}

      showStatus(
        statusEl,
        "ok",
        "<strong>¡Consulta preparada y copiada al portapapeles!</strong> " +
          "Para recibir envíos automáticos al correo desde GitHub Pages, solo pegá tu URL de Formspree o email en <code>docs/javascripts/colaborar.js</code>."
      );
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initColabForm);
  } else {
    document.addEventListener("DOMContentLoaded", initColabForm);
  }
})();
