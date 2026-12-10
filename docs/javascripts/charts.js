(function () {
  const chartInstances = [];

  function destroyCharts() {
    while (chartInstances.length) {
      const c = chartInstances.pop();
      try { c.destroy(); } catch (_) {}
    }
  }

  function getThemeColors() {
    const themeRoot = document.body.closest("[data-md-color-scheme]");
    const isDark = themeRoot?.getAttribute("data-md-color-scheme") === "slate";
    return {
      text: isDark ? "#e6edf3" : "#1f2933",
      grid: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 69, 61, 0.1)",
      green: isDark ? "#38b29b" : "#00453d",
      amber: "#ffa02e",
      cream: "#faf4dc",
      tealSoft: "rgba(0, 69, 61, 0.22)",
      amberSoft: "rgba(255, 160, 46, 0.24)",
      slate: isDark ? "#8b949e" : "#64748b",
    };
  }

  function resolveDataUrl() {
    // La página de resultados vive en /tecnologia/resultados/ (incluye subpaths de GitHub Pages).
    const path = window.location.pathname;
    if (path.endsWith("/tecnologia/resultados/") || path.endsWith("/tecnologia/resultados/index.html")) {
      return "../../datos/resultados.json";
    }
    return "datos/resultados.json";
  }

  async function renderResultsCharts() {
    const elAutonomia = document.getElementById("chartAutonomia");
    const elRf = document.getElementById("chartRf");
    const elDistribucion = document.getElementById("chartDistribucion");
    const elTtff = document.getElementById("chartTtff");

    if (!elAutonomia && !elRf && !elDistribucion && !elTtff) {
      return;
    }

    if (typeof Chart === "undefined") {
      return;
    }

    let data;
    try {
      const res = await fetch(resolveDataUrl());
      if (!res.ok) throw new Error("HTTP " + res.status);
      data = await res.json();
    } catch (err) {
      console.warn("No se pudo cargar datos/resultados.json:", err);
      return;
    }

    destroyCharts();
    const c = getThemeColors();
    Chart.defaults.color = c.text;
    Chart.defaults.font.family = "'Plus Jakarta Sans', system-ui, sans-serif";

    if (elAutonomia && data.autonomia_por_intervalo) {
      chartInstances.push(new Chart(elAutonomia, {
        type: "bar",
        data: {
          labels: data.autonomia_por_intervalo.etiquetas,
          datasets: [
            {
              label: "Sin Bypass Inercial (días)",
              data: data.autonomia_por_intervalo.dias_sin_bypass,
              backgroundColor: c.slate,
              borderRadius: 6,
            },
            {
              label: "Con Bypass Inercial (días)",
              data: data.autonomia_por_intervalo.dias_con_bypass,
              backgroundColor: c.amber,
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" } },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, grid: { color: c.grid }, title: { display: true, text: "Días estimados" } },
          },
        },
      }));
    }

    if (elRf && data.enlace_rf) {
      chartInstances.push(new Chart(elRf, {
        type: "line",
        data: {
          labels: data.enlace_rf.distancias_km,
          datasets: [
            {
              label: "Entrega de paquetes (PDR %)",
              data: data.enlace_rf.pdr_porcentaje,
              borderColor: c.amber,
              backgroundColor: c.amberSoft,
              yAxisID: "y",
              tension: 0.3,
              fill: true,
            },
            {
              label: "RSSI promedio (dBm)",
              data: data.enlace_rf.rssi_dbm,
              borderColor: c.green,
              backgroundColor: c.tealSoft,
              yAxisID: "y1",
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" } },
          scales: {
            x: { grid: { display: false } },
            y: {
              type: "linear",
              position: "left",
              min: 0,
              max: 105,
              grid: { color: c.grid },
              title: { display: true, text: "PDR (%)" },
            },
            y1: {
              type: "linear",
              position: "right",
              min: -135,
              max: -60,
              grid: { drawOnChartArea: false },
              title: { display: true, text: "RSSI (dBm)" },
            },
          },
        },
      }));
    }

    if (elDistribucion && data.distribucion_reportes) {
      chartInstances.push(new Chart(elDistribucion, {
        type: "doughnut",
        data: {
          labels: data.distribucion_reportes.etiquetas,
          datasets: [
            {
              data: data.distribucion_reportes.porcentajes,
              backgroundColor: [c.green, "#2a9d8f", c.amber, c.slate],
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" } },
        },
      }));
    }

    if (elTtff && data.ttff_escenarios) {
      chartInstances.push(new Chart(elTtff, {
        type: "bar",
        data: {
          labels: data.ttff_escenarios.etiquetas,
          datasets: [
            {
              label: "TTFF promedio (segundos)",
              data: data.ttff_escenarios.segundos_promedio,
              backgroundColor: c.green,
              borderRadius: 6,
            },
          ],
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { beginAtZero: true, grid: { color: c.grid }, title: { display: true, text: "Segundos" } },
            y: { grid: { display: false } },
          },
        },
      }));
    }
  }

  // Compatible con la carga de Astro y la navegación instantánea de MkDocs.
  if (typeof document$ !== "undefined") {
    document$.subscribe(renderResultsCharts);
  } else {
    document.addEventListener("DOMContentLoaded", renderResultsCharts);
  }

  // Astro aplica el tema en <html>; MkDocs Material, en <body>.
  const observer = new MutationObserver(renderResultsCharts);
  const themeOptions = { attributeFilter: ["data-md-color-scheme"] };
  observer.observe(document.documentElement, themeOptions);
  observer.observe(document.body, themeOptions);
})();
