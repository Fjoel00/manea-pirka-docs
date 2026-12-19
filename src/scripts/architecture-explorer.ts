import {
  architectureEdges,
  architectureMapLayouts,
  architectureModes,
  architectureNodes,
  architectureSimulations,
  type ArchitectureEdgeId,
  type ArchitectureModeId,
  type ArchitectureNodeId,
  type SimulationStep,
} from "../data/architecture";

const STEP_DURATION_MS = 1_750;

function getElement<T extends Element>(root: ParentNode, selector: string): T | null {
  return root.querySelector<T>(selector);
}

function setText(root: ParentNode, selector: string, value: string): void {
  const element = getElement<HTMLElement>(root, selector);
  if (element) element.textContent = value;
}

export function initializeArchitectureExplorer(): void {
  document.querySelectorAll<HTMLElement>("[data-architecture-explorer]").forEach((root) => {
    if (root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";

    const svg = getElement<SVGSVGElement>(root, "[data-map-svg]");
    const mapToggle = getElement<HTMLButtonElement>(root, "[data-map-toggle]");
    const mapViewport = getElement<HTMLElement>(root, "[data-map-viewport]");
    const geofenceModule = getElement<HTMLElement>(root, "[data-geofence-module]");
    const modeDescription = getElement<HTMLElement>(root, "[data-mode-description]");
    const simulationStatus = getElement<HTMLElement>(root, "[data-sim-status]");
    const playButton = getElement<HTMLButtonElement>(root, "[data-sim-play]");
    const pauseButton = getElement<HTMLButtonElement>(root, "[data-sim-pause]");
    const resetButton = getElement<HTMLButtonElement>(root, "[data-sim-reset]");
    const simulationButtons = root.querySelectorAll<HTMLButtonElement>("[data-sim-start]");
    const detailPanel = getElement<HTMLDialogElement>(root, "[data-node-detail]");
    const detailContent = getElement<HTMLElement>(root, "[data-detail-content]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactMapQuery = window.matchMedia("(max-width: 729px)");
    let expandedMap = false;

    let modeId: ArchitectureModeId = "overview";
    let selectedNodeId: ArchitectureNodeId | null = null;
    let hoveredNodeId: ArchitectureNodeId | null = null;
    let simulationId: "gps" | "geofence-exit" | null = null;
    let simulationStep = -1;
    let playing = false;
    let completed = false;
    let timer: number | undefined;
    let pausedByVisibility = false;
    let mapVisible = true;
    let previousFocus: HTMLElement | null = null;

    const nodeElements = [...root.querySelectorAll<HTMLButtonElement>("[data-node]")];
    const edgeElements = [...root.querySelectorAll<SVGPathElement>("[data-edge]")];
    const pulseElements = [...root.querySelectorAll<SVGCircleElement>("[data-pulse]")];
    const simulationDefinitions = new Map(architectureSimulations.map((item) => [item.id, item]));
    const modeDefinitions = new Map(architectureModes.map((item) => [item.id, item]));
    const nodeDefinitions = new Map(architectureNodes.map((item) => [item.id, item]));

    function currentStep(): SimulationStep | null {
      if (!simulationId || simulationStep < 0) return null;
      return simulationDefinitions.get(simulationId)?.steps[simulationStep] ?? null;
    }

    function renderGraph(): void {
      const mode = modeDefinitions.get(modeId);
      const step = currentStep();
      const activeNodes = new Set<ArchitectureNodeId>(
        step?.nodes ?? mode?.nodes ?? architectureNodes.map((node) => node.id),
      );
      const activeEdges = new Set<ArchitectureEdgeId>(
        step?.edges ?? mode?.edges ?? architectureEdges.map((edge) => edge.id),
      );
      const focusNodeId = selectedNodeId ?? hoveredNodeId;
      const connectedNodeIds = new Set<ArchitectureNodeId>();
      const connectedEdgeIds = new Set<ArchitectureEdgeId>();

      if (focusNodeId && !step) {
        architectureEdges.forEach((edge) => {
          if (activeEdges.has(edge.id) && (edge.from === focusNodeId || edge.to === focusNodeId)) {
            connectedNodeIds.add(edge.from);
            connectedNodeIds.add(edge.to);
            connectedEdgeIds.add(edge.id);
          }
        });
      }

      nodeElements.forEach((element) => {
        const id = element.dataset.node as ArchitectureNodeId;
        const visible = id !== "pending-command" || (step
          ? simulationId === "geofence-exit" && activeNodes.has(id)
          : modeId === "commands");
        const selected = id === selectedNodeId;
        const connected = connectedNodeIds.has(id) && !selected;
        const flowActive =
          activeNodes.has(id) &&
          (step ? playing : modeId !== "overview");
        const dimmed =
          !activeNodes.has(id) &&
          !selected &&
          !connected;

        element.hidden = !visible;
        element.classList.toggle("is-selected", selected);
        element.classList.toggle("is-connected", connected);
        element.classList.toggle("is-flow-active", flowActive);
        element.classList.toggle("is-dimmed", dimmed);
        element.setAttribute("aria-pressed", String(selected));
      });
      geofenceModule?.classList.toggle("is-active", activeNodes.has("geofences") && Boolean(step || modeId !== "overview"));

      edgeElements.forEach((element) => {
        const id = element.dataset.edge as ArchitectureEdgeId;
        const isActive = activeEdges.has(id);
        const isConnected = connectedEdgeIds.has(id);
        element.toggleAttribute("data-inactive", !isActive);
        element.classList.toggle("is-active", isActive);
        element.classList.toggle("is-connected", isConnected);
      });

      pulseElements.forEach((element) => {
        const id = element.dataset.pulse as ArchitectureEdgeId;
        const active = activeEdges.has(id) && (step
          ? playing
          : modeId !== "overview" || connectedEdgeIds.has(id));
        element.classList.toggle("is-active", active);
      });
    }

    function renderConnections(nodeId: ArchitectureNodeId): void {
      const list = getElement<HTMLUListElement>(root, "[data-detail-connections]");
      if (!list) return;
      list.replaceChildren();

      architectureEdges
        .filter((edge) => edge.from === nodeId || edge.to === nodeId)
        .forEach((edge) => {
          const otherNodeId = edge.from === nodeId ? edge.to : edge.from;
          const otherNode = nodeDefinitions.get(otherNodeId);
          if (!otherNode) return;
          const item = document.createElement("li");
          const direction = edge.from === nodeId ? "→" : "←";
          item.textContent = `${direction} ${otherNode.title} · ${edge.label}`;
          list.append(item);
        });

      if (list.childElementCount === 0) {
        const item = document.createElement("li");
        item.textContent = "Sin conexiones registradas.";
        list.append(item);
      }
    }

    function selectNode(nodeId: ArchitectureNodeId, element: HTMLButtonElement): void {
      const node = nodeDefinitions.get(nodeId);
      if (!node || !detailPanel || !detailContent) return;

      selectedNodeId = nodeId;
      previousFocus = element;
      detailContent.hidden = false;
      setText(root, "[data-detail-title]", node.title);
      setText(root, "[data-detail-responsibility]", node.responsibility);
      setText(root, "[data-detail-input]", node.input);
      setText(root, "[data-detail-output]", node.output);
      const capability = getElement<HTMLElement>(detailPanel, "[data-detail-capability]");
      const relatedDetail = nodeId === "event-worker"
        ? nodeDefinitions.get("geofences")
        : nodeId === "postgres" || nodeId === "command-worker"
          ? nodeDefinitions.get("pending-command")
          : undefined;
      if (capability) capability.hidden = !relatedDetail;
      setText(detailPanel, "[data-detail-capability-title]", relatedDetail?.title ?? "");
      setText(detailPanel, "[data-detail-capability-description]", relatedDetail?.responsibility ?? "");

      const technologies = getElement<HTMLUListElement>(root, "[data-detail-technologies]");
      technologies?.replaceChildren();
      node.technologies.forEach((technology) => {
        const tag = document.createElement("li");
        tag.textContent = technology;
        technologies?.append(tag);
      });

      renderConnections(nodeId);
      renderGraph();
      if (!detailPanel.open) detailPanel.showModal();
      getElement<HTMLButtonElement>(detailPanel, "[data-detail-close]")?.focus();
    }

    function closeDetails(restoreFocus = true): void {
      selectedNodeId = null;
      if (detailContent) detailContent.hidden = true;
      if (detailPanel?.open) detailPanel.close();
      renderGraph();
      if (restoreFocus) previousFocus?.focus();
      previousFocus = null;
    }

    function stopTimer(): void {
      if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }
    }

    function updateSimulationControls(): void {
      const hasSimulation = simulationId !== null;
      simulationButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(hasSimulation && button.dataset.simStart === simulationId));
      });
      if (playButton) {
        playButton.disabled = !hasSimulation || playing;
        playButton.setAttribute("aria-label", playing ? "Simulación en curso" : "Reproducir simulación");
      }
      if (pauseButton) {
        pauseButton.disabled = !hasSimulation || !playing;
      }
      if (resetButton) {
        resetButton.disabled = !hasSimulation;
      }
    }

    function renderSimulationStep(): void {
      const sequence = simulationId ? simulationDefinitions.get(simulationId) : undefined;
      const step = currentStep();
      if (!sequence || !step || !simulationStatus) return;

      simulationStatus.replaceChildren();
      const title = document.createElement("strong");
      title.textContent = step.title;
      const explanation = document.createElement("span");
      explanation.textContent = step.explanation;
      simulationStatus.append(title, explanation);
      root.dataset.simulation = sequence.id;
      renderGraph();
      updateSimulationControls();
    }

    function scheduleNextStep(): void {
      stopTimer();
      if (!playing) return;

      timer = window.setTimeout(() => {
        const sequence = simulationId ? simulationDefinitions.get(simulationId) : undefined;
        if (!sequence) return;

        if (simulationStep >= sequence.steps.length - 1) {
          playing = false;
          completed = true;
          timer = undefined;
          renderGraph();
          updateSimulationControls();
          if (simulationStatus) {
            const done = document.createElement("strong");
            done.textContent = "Secuencia completada";
            const note = document.createElement("span");
            note.textContent = "La simulación fue solo visual; no se enviaron datos ni comandos.";
            simulationStatus.replaceChildren(done, note);
          }
          return;
        }

        simulationStep += 1;
        renderSimulationStep();
        scheduleNextStep();
      }, STEP_DURATION_MS);
    }

    function startSimulation(id: "gps" | "geofence-exit"): void {
      const sequence = simulationDefinitions.get(id);
      if (!sequence) return;
      stopTimer();
      simulationId = id;
      simulationStep = 0;
      completed = false;
      playing = true;
      pausedByVisibility = false;
      if (simulationStatus) {
        simulationStatus.dataset.simulationLabel = sequence.title;
      }
      renderSimulationStep();
      scheduleNextStep();
    }

    function playSimulation(): void {
      if (!simulationId) return;
      const sequence = simulationDefinitions.get(simulationId);
      if (!sequence) return;

      if (simulationStep < 0 || completed) {
        simulationStep = 0;
      }
      playing = true;
      completed = false;
      pausedByVisibility = false;
      renderSimulationStep();
      scheduleNextStep();
    }

    function pauseSimulation(visibilityPause = false): void {
      if (!playing) return;
      stopTimer();
      playing = false;
      pausedByVisibility = visibilityPause;
      renderGraph();
      updateSimulationControls();

      if (!visibilityPause && simulationStatus) {
        const sequence = simulationId ? simulationDefinitions.get(simulationId) : undefined;
        const step = currentStep();
        simulationStatus.replaceChildren();
        const title = document.createElement("strong");
        title.textContent = "Simulación pausada";
        const note = document.createElement("span");
        note.textContent = step
          ? `${step.title}. Podés reanudar o reiniciar la secuencia.`
          : sequence?.title ?? "Podés reanudar o reiniciar la secuencia.";
        simulationStatus.append(title, note);
      }
    }

    function resetSimulation(): void {
      stopTimer();
      playing = false;
      pausedByVisibility = false;
      simulationStep = -1;
      completed = false;
      delete root.dataset.simulation;
      if (simulationStatus) {
        simulationStatus.replaceChildren();
        const message = document.createElement("span");
        message.className = "architecture-explorer__simulation-placeholder";
        message.textContent = simulationId
          ? "Secuencia reiniciada. Reproducila para volver a recorrerla."
          : "Elegí una secuencia para ver cómo avanza la información.";
        simulationStatus.append(message);
      }
      renderGraph();
      updateSimulationControls();
    }

    function setMode(id: ArchitectureModeId): void {
      const mode = modeDefinitions.get(id);
      if (!mode) return;

      if (simulationId) {
        resetSimulation();
        simulationId = null;
        simulationStep = -1;
        if (simulationStatus) {
          simulationStatus.replaceChildren();
          const message = document.createElement("span");
          message.className = "architecture-explorer__simulation-placeholder";
          message.textContent = "Elegí una secuencia para ver cómo avanza la información.";
          simulationStatus.append(message);
        }
        updateSimulationControls();
      }
      modeId = id;
      root.dataset.mode = id;
      root.querySelectorAll<HTMLButtonElement>("[data-mode-button]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.modeButton === id));
      });
      if (modeDescription) modeDescription.textContent = mode.description;
      renderGraph();
    }

    nodeElements.forEach((element) => {
      element.addEventListener("click", () => {
        selectNode(element.dataset.node as ArchitectureNodeId, element);
      });
      element.addEventListener("pointerenter", () => {
        hoveredNodeId = element.dataset.node as ArchitectureNodeId;
        renderGraph();
      });
      element.addEventListener("pointerleave", () => {
        hoveredNodeId = null;
        renderGraph();
      });
      element.addEventListener("focus", () => {
        hoveredNodeId = element.dataset.node as ArchitectureNodeId;
        renderGraph();
      });
      element.addEventListener("blur", () => {
        hoveredNodeId = null;
        renderGraph();
      });
    });

    root.querySelectorAll<HTMLButtonElement>("[data-mode-button]").forEach((button) => {
      button.addEventListener("click", () => setMode(button.dataset.modeButton as ArchitectureModeId));
    });
    root.querySelector<HTMLButtonElement>("[data-detail-close]")?.addEventListener("click", () => closeDetails());
    detailPanel?.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeDetails();
    });
    detailPanel?.addEventListener("click", (event) => {
      if (event.target === detailPanel) closeDetails();
    });
    simulationButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.simStart;
        startSimulation(id === "geofence-exit" ? "geofence-exit" : "gps");
      });
    });
    playButton?.addEventListener("click", playSimulation);
    pauseButton?.addEventListener("click", () => pauseSimulation());
    resetButton?.addEventListener("click", resetSimulation);

    root.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && selectedNodeId) {
        closeDetails();
      }
    });

    function syncMapLayout(): void {
      const compact = compactMapQuery.matches;
      const expanded = compact && expandedMap;
      const layout = compact && !expanded ? "flow" : "wide";
      const { width, height } = architectureMapLayouts[layout];
      root.dataset.mapLayout = layout;
      root.toggleAttribute("data-map-expanded", expanded);
      svg?.setAttribute("viewBox", `0 0 ${width} ${height}`);
      if (mapToggle) {
        mapToggle.hidden = !compact;
        mapToggle.textContent = expanded ? "Volver al flujo vertical" : "Ver mapa completo";
      }
      if (mapViewport) {
        if (expanded) {
          mapViewport.tabIndex = 0;
          mapViewport.setAttribute("role", "region");
          mapViewport.setAttribute("aria-label", "Mapa completo con desplazamiento horizontal");
        } else {
          mapViewport.removeAttribute("tabindex");
          mapViewport.removeAttribute("role");
          mapViewport.removeAttribute("aria-label");
          mapViewport.scrollLeft = 0;
        }
      }
    }

    function syncSvgPlayback(): void {
      if (!svg || reducedMotion.matches || !mapVisible || document.hidden) {
        svg?.pauseAnimations();
        return;
      }
      svg.unpauseAnimations();
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        mapVisible = entry.isIntersecting;
        root.dataset.visible = String(mapVisible);
        syncSvgPlayback();
        if (!mapVisible && playing) {
          pauseSimulation(true);
        } else if (mapVisible && pausedByVisibility && !document.hidden) {
          pausedByVisibility = false;
          playing = true;
          renderGraph();
          updateSimulationControls();
          scheduleNextStep();
        }
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(root);

    document.addEventListener("visibilitychange", () => {
      syncSvgPlayback();
      if (document.hidden && playing) {
        pauseSimulation(true);
      } else if (!document.hidden && mapVisible && pausedByVisibility) {
        pausedByVisibility = false;
        playing = true;
        renderGraph();
        updateSimulationControls();
        scheduleNextStep();
      }
    });

    reducedMotion.addEventListener("change", syncSvgPlayback);
    compactMapQuery.addEventListener("change", syncMapLayout);
    mapToggle?.addEventListener("click", () => {
      expandedMap = !expandedMap;
      syncMapLayout();
    });
    syncMapLayout();
    svg?.pauseAnimations();
    renderGraph();
    updateSimulationControls();
  });
}
