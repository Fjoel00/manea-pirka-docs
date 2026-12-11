import { hardwareChapters } from "../data/hardware";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const blend = (value: number, from: number, to: number) => clamp((value - from) / (to - from));
const smooth = (value: number) => value * value * (3 - 2 * value);

function whenNear(element: HTMLElement, work: () => void) {
  if (!("IntersectionObserver" in window)) {
    work();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    work();
  }, { rootMargin: "240px 0px" });
  observer.observe(element);
}

function decode(image: HTMLImageElement, src: string) {
  image.src = src;
  return image.decode();
}

export function initExplodedViewers() {
  document.querySelectorAll<HTMLElement>("[data-exploded-viewer]").forEach((root) => {
    const track = root.querySelector<HTMLElement>("[data-hardware-track]")!;
    const dock = root.querySelector<HTMLElement>("[data-hardware-dock]")!;
    const stage = root.querySelector<HTMLElement>(".hw-stage")!;
    const controls = root.querySelector<HTMLElement>("[data-exploded-controls]")!;
    const inspector = root.querySelector<HTMLElement>("[data-inspector]")!;
    const camera = root.querySelector<SVGGElement>("[data-camera]")!;
    const assembled = root.querySelector<SVGImageElement>("[data-assembled]")!;
    const stack = root.querySelector<SVGGElement>("[data-layer-stack]")!;
    const markers = root.querySelector<HTMLElement>("[data-exploded-points]")!;
    const lines = root.querySelector<SVGGElement>("[data-hotspot-lines]")!;
    const range = root.querySelector<HTMLInputElement>("[data-hardware-range]")!;
    const percent = root.querySelector<HTMLOutputElement>("[data-hardware-percent]")!;
    const status = root.querySelector<HTMLElement>("[data-exploded-status]")!;
    const title = root.querySelector<HTMLElement>("[data-chapter-title]")!;
    const chapterCopy = root.querySelector<HTMLElement>("[data-chapter-copy]")!;
    const index = root.querySelector<HTMLElement>("[data-chapter-index]")!;
    const scrollHint = root.querySelector<HTMLElement>("[data-scroll-hint]")!;
    const intro = root.querySelector<HTMLElement>("[data-part-intro]")!;
    const close = root.querySelector<HTMLButtonElement>("[data-close-part]")!;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter-step]"));
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-select-part]"));
    const actions = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-hardware-action]"));
    const detail = Array.from(root.querySelectorAll<HTMLElement>("[data-part-detail]"));
    const runners = Array.from(root.querySelectorAll<SVGLineElement>("[data-part-line]"));
    const layers = Array.from(root.querySelectorAll<SVGGElement>("[data-part-layer]")).map((el) => ({
      el, image: el.querySelector<SVGImageElement>("image")!, id: el.dataset.partLayer!,
      dx: Number(el.dataset.dx), dy: Number(el.dataset.dy),
      start: Number(el.dataset.start), end: Number(el.dataset.end),
    }));
    const zoom = Number(camera.dataset.zoom);
    const cx = Number(camera.dataset.cx);
    const cy = Number(camera.dataset.cy);
    const closedCx = Number(camera.dataset.closedCx);
    const closedCy = Number(camera.dataset.closedCy);
    const desktop = window.matchMedia("(min-width: 1000px) and (min-height: 720px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mode: "scroll" | "manual" = "scroll";
    let chosen: string | null = null;
    let hovered: string | null = null;
    let sourceButton: HTMLButtonElement | undefined;
    let drawn = -1;
    let pending = 0;
    let activeChapter = 0;
    let ready = false;
    let loading: Promise<boolean> | undefined;
    let job = 0;
    let motionFrame = 0;
    let scrollFrame = 0;
    let scrollStart: number | undefined;
    let scrollLength = 1;
    const usesScroll = () => desktop.matches && !reduced.matches;

    function render(value: number) {
      const p = ready ? clamp(value) : 0;
      if (p === drawn) return;
      drawn = p;
      const crop = 1 - smooth(blend(p, 0, 0.72));
      const scale = 1 + (zoom - 1) * crop;
      const centerX = cx + (closedCx - cx) * crop;
      const centerY = cy + (closedCy - cy) * crop;
      camera.setAttribute("transform", `translate(${cx - centerX * scale} ${cy - centerY * scale}) scale(${scale})`);
      const split = smooth(blend(p, 0.02, 0.14));
      stack.setAttribute("visibility", split > 0 ? "visible" : "hidden");
      stack.setAttribute("opacity", String(split));
      assembled.setAttribute("opacity", String(1 - split));
      for (const layer of layers) {
        const partProgress = smooth(blend(p, layer.start, layer.end));
        layer.el.setAttribute("transform", `translate(${layer.dx * partProgress} ${layer.dy * partProgress})`);
      }
      const explore = p >= 0.985;
      markers.hidden = !explore;
      lines.setAttribute("visibility", explore ? "visible" : "hidden");
      const chapter = hardwareChapters.findLastIndex((entry) => p >= entry.start);
      if (chapter !== activeChapter) {
        activeChapter = chapter;
        index.textContent = String(chapter + 1).padStart(2, "0");
        title.textContent = hardwareChapters[chapter].title;
        chapterCopy.textContent = hardwareChapters[chapter].copy;
        steps.forEach((step, k) => {
          if (k === chapter) step.setAttribute("aria-current", "step");
          else step.removeAttribute("aria-current");
        });
      }
      const rounded = Math.round(p * 100);
      const label = `${rounded}%`;
      if (percent.value !== label) {
        range.value = String(rounded);
        percent.value = label;
      }
    }

    function loadLayers() {
      loading ??= (async () => {
        try {
          // Limitar las descargas y la decodificación concurrentes a tres.
          for (let i = 0; i < layers.length; i += 3) {
            await Promise.all(layers.slice(i, i + 3).map(async ({ image }) => {
              const src = image.dataset.src!;
              await decode(new Image(), src);
              image.setAttribute("href", src);
            }));
          }
          ready = true;
          if (mode === "scroll") render(pending);
          return true;
        } catch {
          status.hidden = false;
          status.textContent = "No se pudieron cargar las capas. Podés consultar las piezas en la lista o recargar la página.";
          actions.forEach((button) => { button.disabled = true; });
          range.disabled = true;
          return false;
        }
      })();
      return loading;
    }

    function readScrollGeometry() {
      // Cachear geometría: el listener de scroll solo programa un cuadro.
      scrollStart = window.scrollY + track.getBoundingClientRect().top - (parseFloat(getComputedStyle(dock).top) || 0);
      scrollLength = Math.max(1, track.offsetHeight - dock.offsetHeight);
    }

    function syncScroll() {
      if (mode !== "scroll" || !usesScroll()) return;
      if (scrollStart === undefined) readScrollGeometry();
      pending = clamp((window.scrollY - (scrollStart ?? 0)) / scrollLength * 1.13);
      render(pending);
    }

    function queueScroll() {
      if (scrollFrame || mode !== "scroll" || !usesScroll()) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        syncScroll();
      });
    }

    function showMode() {
      root.dataset.scrollEnabled = String(usesScroll());
      root.dataset.mode = mode;
      scrollHint.textContent = usesScroll()
        ? mode === "scroll" ? "Desplazate para abrir el collar o usá los controles." : "Control manual. Reiniciá para volver al recorrido por scroll."
        : "Usá los controles o el deslizador para separar las piezas.";
    }

    function emphasize() {
      const current = chosen ?? hovered;
      stage.dataset.highlight = chosen ? "selection" : hovered ? "hover" : "none";
      layers.forEach((layer) => layer.el.classList.toggle("is-highlighted", layer.id === current));
      runners.forEach((line) => line.classList.toggle("is-highlighted", line.dataset.partLine === current));
    }

    function select(id: string | null) {
      chosen = id;
      close.hidden = !id;
      intro.hidden = Boolean(id);
      detail.forEach((panel) => { panel.hidden = panel.dataset.partDetail !== id; });
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.selectPart === id)));
      emphasize();
    }

    function restoreFocus() {
      if (sourceButton && !sourceButton.closest("[hidden]")) sourceButton.focus({ preventScroll: true });
    }

    function animateTo(target: number, immediate = false) {
      mode = "manual";
      showMode();
      cancelAnimationFrame(motionFrame);
      const serial = ++job;
      pending = target;
      const startAnimation = () => {
        if (serial !== job) return;
        const from = Math.max(0, drawn);
        if (immediate || reduced.matches || Math.abs(target - from) < 0.001) {
          render(target);
          return;
        }
        const start = performance.now();
        function tick(now: number) {
          const frame = clamp((now - start) / 580);
          render(from + (target - from) * smooth(frame));
          if (frame < 1) motionFrame = requestAnimationFrame(tick);
        }
        motionFrame = requestAnimationFrame(tick);
      };
      if (ready) startAnimation();
      else void loadLayers().then((loaded) => { if (loaded) startAnimation(); });
    }

    root.dataset.enhanced = "true";
    controls.hidden = false;
    inspector.hidden = false;
    showMode();
    syncScroll();
    whenNear(track, () => { void loadLayers(); });

    window.addEventListener("scroll", queueScroll, { passive: true });
    const viewportChanged = () => {
      showMode();
      scrollStart = undefined;
      queueScroll();
    };
    desktop.addEventListener("change", viewportChanged);
    reduced.addEventListener("change", () => {
      if (reduced.matches) {
        cancelAnimationFrame(motionFrame);
        if (mode === "manual") render(pending);
      }
      viewportChanged();
    });
    window.addEventListener("resize", viewportChanged, { passive: true });
    if ("ResizeObserver" in window) {
      const geometry = new ResizeObserver(() => { scrollStart = undefined; queueScroll(); });
      geometry.observe(track);
      geometry.observe(dock);
    }
    void document.fonts?.ready.then(() => { scrollStart = undefined; queueScroll(); });

    for (const button of buttons) {
      const id = button.dataset.selectPart!;
      button.addEventListener("click", () => {
        sourceButton = button;
        select(chosen === id ? null : id);
        animateTo(1);
      });
      const on = () => { hovered = id; emphasize(); };
      const off = () => { if (hovered === id) hovered = null; emphasize(); };
      button.addEventListener("pointerenter", on);
      button.addEventListener("pointerleave", off);
      button.addEventListener("focus", on);
      button.addEventListener("blur", off);
    }
    close.addEventListener("click", () => {
      select(null);
      restoreFocus();
    });
    root.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !chosen) return;
      const restore = document.activeElement === close;
      select(null);
      if (restore) restoreFocus();
    });
    range.addEventListener("input", () => {
      const value = Number(range.value) / 100;
      if (value < 0.985) select(null);
      animateTo(value, true);
    });
    actions.forEach((button) => button.addEventListener("click", () => {
      const action = button.dataset.hardwareAction;
      if (action === "reset") {
        ++job;
        cancelAnimationFrame(motionFrame);
        select(null);
        if (!usesScroll()) {
          animateTo(0);
          return;
        }
        mode = "scroll";
        showMode();
        readScrollGeometry();
        window.scrollTo({ top: scrollStart });
        queueScroll();
        return;
      }
      if (action === "closed") select(null);
      animateTo(action === "open" ? 1 : 0);
    }));
  });
}

export function initPcbExplorers() {
  document.querySelectorAll<HTMLElement>("[data-pcb-viewer]").forEach((root) => {
    const interactive = root.querySelector<HTMLElement>("[data-pcb-interactive]")!;
    const imageStatus = root.querySelector<HTMLElement>("[data-pcb-image-status]")!;
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-pcb-tab]"));
    const panes = Array.from(root.querySelectorAll<HTMLElement>("[data-pcb-panel]"));
    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-pcb-detail]"));
    const lists = Array.from(root.querySelectorAll<HTMLElement>("[data-pcb-list]"));
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-select-pcb]"));
    const intro = root.querySelector<HTMLElement>("[data-pcb-intro]")!;
    const introTitle = root.querySelector<HTMLElement>("[data-pcb-intro-title]")!;
    const introCopy = root.querySelector<HTMLElement>("[data-pcb-intro-copy]")!;
    const close = root.querySelector<HTMLButtonElement>("[data-close-pcb]")!;
    const loads = new Map<number, Promise<boolean>>();
    let active = 0;
    let chosen: string | null = null;
    let sourceButton: HTMLButtonElement | undefined;
    let started = false;

    function select(id: string | null) {
      chosen = id;
      intro.hidden = Boolean(id);
      close.hidden = !id;
      panels.forEach((panel) => { panel.hidden = panel.dataset.pcbDetail !== id; });
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.selectPcb === id)));
    }

    function show(index: number) {
      active = index;
      const id = tabs[index].dataset.pcbTab;
      const perspective = id === "perspective";
      introTitle.textContent = perspective ? "Volumen y montaje" : "Explorá la electrónica";
      introCopy.textContent = perspective
        ? "Esta vista muestra cómo se distribuyen los conectores y los componentes sobre la placa. Para ver sus funciones, volvé al frente o al dorso."
        : "Elegí un indicador del render o un componente de la lista.";
      select(null);
      tabs.forEach((tab, k) => {
        tab.setAttribute("aria-selected", String(k === index));
        tab.tabIndex = k === index ? 0 : -1;
      });
      panes.forEach((pane, k) => { pane.hidden = k !== index; });
      lists.forEach((list) => { list.hidden = list.dataset.pcbList !== id; });
      const pane = panes[index];
      const image = pane.querySelector<HTMLImageElement>("[data-pcb-image]")!;
      if (!loads.has(index)) {
        loads.set(index, decode(image, image.dataset.src!).then(() => {
          pane.dataset.ready = "true";
          pane.querySelector<HTMLElement>("[data-pcb-points]")!.hidden = perspective;
          return true;
        }).catch(() => false));
      }
      imageStatus.hidden = pane.dataset.ready === "true";
      imageStatus.textContent = "Cargando vista de la placa…";
      void loads.get(index)?.then((loaded) => {
        if (active !== index) return;
        imageStatus.hidden = loaded;
        imageStatus.textContent = loaded ? "" : "No se pudo cargar esta vista. Probá con otra cara de la placa.";
      });
    }

    interactive.hidden = false;
    whenNear(root, () => { if (!started) { started = true; show(active); } });
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => { started = true; show(index); });
      tab.addEventListener("keydown", (event) => {
        const size = tabs.length;
        const next = event.key === "ArrowRight" ? (index + 1) % size
          : event.key === "ArrowLeft" ? (index - 1 + size) % size
          : event.key === "Home" ? 0 : event.key === "End" ? size - 1 : -1;
        if (next < 0) return;
        event.preventDefault();
        started = true;
        show(next);
        tabs[next].focus();
      });
    });
    buttons.forEach((button) => button.addEventListener("click", () => {
      sourceButton = button;
      select(button.dataset.selectPcb === chosen ? null : button.dataset.selectPcb!);
    }));
    close.addEventListener("click", () => {
      select(null);
      sourceButton?.focus({ preventScroll: true });
    });
    root.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !chosen) return;
      const restore = document.activeElement === close;
      select(null);
      if (restore) sourceButton?.focus({ preventScroll: true });
    });
  });
}
