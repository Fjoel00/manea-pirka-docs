document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const diagram = event.target.closest("[data-platform-diagram]");
  if (!diagram) {
    return;
  }

  const component = event.target.closest("[data-platform-component]");
  if (component instanceof HTMLButtonElement) {
    const overview = diagram.querySelector("[data-platform-overview]");
    const detail = diagram.querySelector("[data-platform-detail]");
    const title = diagram.querySelector("[data-platform-detail-title]");
    const description = diagram.querySelector("[data-platform-detail-description]");
    if (!overview || !detail || !title || !description) {
      return;
    }

    diagram.querySelectorAll("[data-platform-component]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button === component));
    });
    title.textContent = component.dataset.title || component.textContent.trim();
    description.textContent = component.dataset.description || "";
    overview.hidden = true;
    overview.setAttribute("aria-hidden", "true");
    overview.inert = true;
    detail.hidden = false;
    detail.setAttribute("aria-hidden", "false");
    detail.inert = false;
    diagram.dataset.selectedComponent = component.dataset.title || component.textContent.trim();
    diagram.querySelector("[data-platform-back]")?.focus();
    return;
  }

  if (event.target.closest("[data-platform-back]")) {
    showPlatformOverview(diagram);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !(event.target instanceof Element)) {
    return;
  }

  const diagram = event.target.closest("[data-platform-diagram]");
  if (diagram && !diagram.querySelector("[data-platform-detail]")?.hidden) {
    showPlatformOverview(diagram);
  }
});

function showPlatformOverview(diagram) {
  const overview = diagram.querySelector("[data-platform-overview]");
  const detail = diagram.querySelector("[data-platform-detail]");
  if (!overview || !detail) {
    return;
  }

  overview.hidden = false;
  overview.setAttribute("aria-hidden", "false");
  overview.inert = false;
  detail.hidden = true;
  detail.setAttribute("aria-hidden", "true");
  detail.inert = true;
  const selectedName = diagram.dataset.selectedComponent;
  const selected = [...diagram.querySelectorAll("[data-platform-component]")].find(
    (component) => (component.dataset.title || component.textContent.trim()) === selectedName,
  );
  selected?.focus();
}
