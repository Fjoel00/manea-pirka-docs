import {
  firmwareEdges,
  firmwareModes,
  firmwareSimulations,
  type FirmwareEdgeId,
  type FirmwareModeId,
  type FirmwareNodeId,
  type FirmwareSimulationId,
} from "../data/firmware";

const STEP_DURATION_MS = 3_000;
// Match the breakpoint of the stacked map in firmware-explorer.css.
const STACKED_MAP_QUERY = "(max-width: 760px)";
const IDLE_MESSAGE = "Elegí una secuencia para recorrer sus pasos.";

function connectStackedMap(
  svg: SVGSVGElement,
  nodes: Map<FirmwareNodeId, HTMLElement>,
  paths: Map<FirmwareEdgeId, SVGPathElement>,
): void {
  const stacked = window.matchMedia(STACKED_MAP_QUERY);
  const canvas = svg.parentElement;
  if (!canvas) return;

  const layout = (): void => {
    if (!stacked.matches) {
      svg.setAttribute("viewBox", "0 0 1000 448");
      firmwareEdges.forEach((edge) => paths.get(edge.id)?.setAttribute("d", edge.path));
      return;
    }

    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
    const boxes = new Map([...nodes].map(([id, node]) => [id, node.getBoundingClientRect()]));

    firmwareEdges.forEach((edge) => {
      const from = boxes.get(edge.from);
      const to = boxes.get(edge.to);
      const path = paths.get(edge.id);
      if (!from || !to || !path) return;

      if (edge.mobile === "vertical") {
        const groupBreak = edge.to === "scheduler" || edge.to === "lorawan";
        const x = from.left - bounds.left + from.width * (groupBreak ? .9 : .5);
        path.setAttribute("d", `M ${x} ${from.bottom - bounds.top} V ${to.top - bounds.top}`);
        return;
      }

      // Route non-adjacent blocks through the gutters rather than under other cards.
      const { side, lane, start, end } = edge.mobile;
      const x1 = from[side] - bounds.left;
      const x2 = to[side] - bounds.left;
      const y1 = from.top - bounds.top + from.height * start;
      const y2 = to.top - bounds.top + to.height * end;
      const direction = side === "left" ? -1 : 1;
      const gutter = x1 + direction * (11 + lane * 10);
      const radius = 5;
      const turn = gutter - direction * radius;
      path.setAttribute("d", `M ${x1} ${y1} H ${turn} Q ${gutter} ${y1} ${gutter} ${y1 + radius} V ${y2 - radius} Q ${gutter} ${y2} ${turn} ${y2} H ${x2}`);
    });
  };

  const resizeObserver = new ResizeObserver(() => {
    if (stacked.matches) layout();
  });
  resizeObserver.observe(canvas);
  nodes.forEach((node) => resizeObserver.observe(node));
  stacked.addEventListener("change", layout);
  layout();
}

export function initializeFirmwareExplorer(): void {
  document.querySelectorAll<HTMLElement>("[data-firmware-explorer]").forEach((root) => {
    if (root.dataset.initialized === "true") return;

    const modeDescription = root.querySelector<HTMLElement>("[data-fw-mode-description]");
    const status = root.querySelector<HTMLElement>("[data-fw-status]");
    const play = root.querySelector<HTMLButtonElement>("[data-fw-play]");
    const prev = root.querySelector<HTMLButtonElement>("[data-fw-prev]");
    const next = root.querySelector<HTMLButtonElement>("[data-fw-next]");
    const reset = root.querySelector<HTMLButtonElement>("[data-fw-reset]");
    const svg = root.querySelector<SVGSVGElement>("[data-fw-svg]");
    if (!modeDescription || !status || !play || !prev || !next || !reset || !svg) return;

    root.dataset.initialized = "true";
    const modeButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-fw-mode]")];
    const simulationButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-fw-simulation]")];
    const nodes = new Map(
      [...root.querySelectorAll<HTMLElement>("[data-fw-node]")].map((node) => [node.dataset.fwNode as FirmwareNodeId, node]),
    );
    const paths = new Map(
      [...svg.querySelectorAll<SVGPathElement>("[data-fw-edge]")].map((path) => [path.dataset.fwEdge as FirmwareEdgeId, path]),
    );
    connectStackedMap(svg, nodes, paths);

    let mode = firmwareModes[0];
    let simulation: (typeof firmwareSimulations)[number] | undefined;
    let stepIndex = 0;
    let playing = false;
    let timer: number | undefined;

    const render = (): void => {
      const step = simulation?.steps[stepIndex];
      const highlighted = Boolean(step) || mode.id !== "overview";
      root.dataset.mode = simulation ? "simulation" : mode.id;
      root.dataset.playing = String(playing);

      const activeNodes = new Set(step?.nodes ?? mode.nodes);
      const activeEdges = new Set(step?.edges ?? mode.edges);
      nodes.forEach((node, id) => {
        node.classList.toggle("is-active", highlighted && activeNodes.has(id));
        node.classList.toggle("is-muted", highlighted && !activeNodes.has(id));
      });
      paths.forEach((path, id) => {
        path.classList.toggle("is-active", highlighted && activeEdges.has(id));
        path.classList.toggle("is-muted", highlighted && !activeEdges.has(id));
      });

      const atEnd = Boolean(simulation && stepIndex === simulation.steps.length - 1);
      play.disabled = !simulation;
      play.textContent = playing ? "Pausar" : atEnd ? "Repetir" : "Reproducir";

      prev.disabled = next.disabled = reset.disabled = !simulation;
      // Keep the focused step button in the tab sequence when it reaches a limit.
      prev.setAttribute("aria-disabled", String(!simulation || stepIndex === 0));
      next.setAttribute("aria-disabled", String(!simulation || atEnd));

      if (!simulation || !step) {
        status.textContent = IDLE_MESSAGE;
        return;
      }
      const title = `Paso ${stepIndex + 1} de ${simulation.steps.length} · ${step.title}`;
      if (status.firstElementChild?.textContent === title && status.lastElementChild?.textContent === step.explanation) return;
      const heading = document.createElement("strong");
      heading.textContent = title;
      const explanation = document.createElement("span");
      explanation.textContent = step.explanation;
      status.replaceChildren(heading, explanation);
    };

    function stop(): void {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
      playing = false;
    }

    function schedule(): void {
      timer = window.setTimeout(() => {
        if (!simulation) return;
        stepIndex += 1;
        if (stepIndex === simulation.steps.length - 1) stop();
        render();
        if (playing) schedule();
      }, STEP_DURATION_MS);
    }

    function moveStep(delta: number): void {
      if (!simulation) return;
      const target = stepIndex + delta;
      if (target < 0 || target >= simulation.steps.length) return;
      stop();
      stepIndex = target;
      render();
    }

    modeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selection = firmwareModes.find((item) => item.id === (button.dataset.fwMode as FirmwareModeId));
        if (!selection) return;
        stop();
        simulation = undefined;
        stepIndex = 0;
        mode = selection;
        modeButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        simulationButtons.forEach((item) => item.setAttribute("aria-pressed", "false"));
        modeDescription.textContent = selection.description;
        render();
      });
    });

    simulationButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selection = firmwareSimulations.find((item) => item.id === (button.dataset.fwSimulation as FirmwareSimulationId));
        if (!selection) return;
        stop();
        simulation = selection;
        stepIndex = 0;
        modeButtons.forEach((item) => item.setAttribute("aria-pressed", "false"));
        simulationButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        modeDescription.textContent = "El diagrama sigue el paso actual. Elegí un modo para salir de la simulación.";
        render();
      });
    });

    play.addEventListener("click", () => {
      if (!simulation) return;
      if (playing) {
        stop();
      } else {
        if (stepIndex === simulation.steps.length - 1) stepIndex = 0;
        playing = true;
        schedule();
      }
      render();
    });
    prev.addEventListener("click", () => moveStep(-1));
    next.addEventListener("click", () => moveStep(1));
    reset.addEventListener("click", () => {
      stop();
      stepIndex = 0;
      render();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden || !playing) return;
      stop();
      render();
    });

    render();
  });
}
