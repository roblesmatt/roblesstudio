(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  window.RoblesPixelTools = Array.isArray(window.RoblesPixelTools)
    ? window.RoblesPixelTools
    : [];

  const POPOVER_ID = "robles-brush-side-popover";

  const CATEGORIES = [
    {
      id: "catPencil",
      label: "Lápis",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
      brushes: [
        { id: "hb2", name: "HB 2B", shape: "pencil", grain: 0.25, aspect: 0.85, angle: -20, taper: 0.25, scatter: 0 },
        { id: "graphite", name: "Grafite", shape: "pencil", grain: 0.45, aspect: 0.7, angle: -30, taper: 0.4, scatter: 0.08 },
      ],
    },
    {
      id: "catPen",
      label: "Caneta",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h3l6-6"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>`,
      brushes: [
        { id: "fineliner", name: "Fine Liner", shape: "round", grain: 0, aspect: 1, angle: 0, taper: 0.1, scatter: 0 },
        { id: "technical", name: "Nanquin", shape: "round", grain: 0, aspect: 1, angle: 0, taper: 0, scatter: 0 },
      ],
    },
    {
      id: "catInk",
      label: "Tinteiro",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
      brushes: [
        { id: "goshawk", name: "Goshawk", shape: "calligraphy", grain: 0.1, aspect: 0.36, angle: -32, taper: 0.55, scatter: 0 },
        { id: "swift", name: "Swift", shape: "calligraphy", grain: 0.05, aspect: 0.28, angle: -25, taper: 0.75, scatter: 0 },
        { id: "nightjar", name: "Nightjar", shape: "spray", grain: 0.6, aspect: 0.35, angle: -20, taper: 0.5, scatter: 1.1 },
        { id: "wapping", name: "Wapping", shape: "rough", grain: 0.75, aspect: 0.42, angle: -18, taper: 0.65, scatter: 0.35 },
      ],
    },
    {
      id: "catMarker",
      label: "Marca-texto",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h3l6-6"/><path d="M14 4 20 10l-7 7-6-6Z"/></svg>`,
      brushes: [
        { id: "chisel", name: "Chanfrado", shape: "calligraphy", grain: 0.15, aspect: 0.35, angle: -15, taper: 0.15, scatter: 0 },
        { id: "flat", name: "Chato", shape: "square", grain: 0.1, aspect: 0.5, angle: 0, taper: 0, scatter: 0 },
      ],
    },
    {
      id: "catPastel",
      label: "Pastel",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2 22 6 8 20H4v-4Z"/><path d="m14 6 4 4"/></svg>`,
      brushes: [
        { id: "chalk", name: "Giz Seco", shape: "rough", grain: 0.85, aspect: 0.75, angle: -12, taper: 0.3, scatter: 0.4 },
        { id: "oilPastel", name: "Pastel Oleoso", shape: "rough", grain: 0.65, aspect: 0.85, angle: -20, taper: 0.25, scatter: 0.18 },
      ],
    },
    {
      id: "catOil",
      label: "Óleo",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0Z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.584 2.92a1 1 0 0 0-.833.328l-.217.242a1.99 1.99 0 0 0 .128 2.92l4.112 3.584a1.99 1.99 0 0 0 2.92-.128l.217-.242a1 1 0 0 0 .255-.86c-.5-2.616.25-4.78 2.96-6.584"/></svg>`,
      brushes: [
        { id: "lichen", name: "Lichen", shape: "bristle", grain: 0.7, aspect: 0.55, angle: -16, taper: 0.45, scatter: 0.25 },
        { id: "agrarian", name: "Agrarian", shape: "bristle", grain: 0.55, aspect: 0.65, angle: -10, taper: 0.5, scatter: 0.15 },
      ],
    },
    {
      id: "catPaint",
      label: "Pintura",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0Z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.584 2.92a1 1 0 0 0-.833.328l-.217.242a1.99 1.99 0 0 0 .128 2.92l4.112 3.584a1.99 1.99 0 0 0 2.92-.128l.217-.242a1 1 0 0 0 .255-.86c-.5-2.616.25-4.78 2.96-6.584"/></svg>`,
      brushes: [
        { id: "whistler", name: "Whistler", shape: "bristle", grain: 0.4, aspect: 0.5, angle: -14, taper: 0.55, scatter: 0.12 },
        { id: "silvereye", name: "Silvereye", shape: "rough", grain: 0.5, aspect: 0.45, angle: -22, taper: 0.6, scatter: 0.2 },
      ],
    },
    {
      id: "catGouache",
      label: "Guache",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m11 10 3 3"/><path d="M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.79A1.1 1.1 0 0 0 3 21Z"/><path d="M9.9 17.1 21 6l-3-3L6.9 14.1Z"/></svg>`,
      brushes: [
        { id: "gouacheSoft", name: "Guache Fosco", shape: "round", grain: 0.35, aspect: 0.8, angle: -15, taper: 0.35, scatter: 0.08 },
        { id: "gouacheFlat", name: "Espátula", shape: "square", grain: 0.5, aspect: 0.45, angle: -28, taper: 0.25, scatter: 0.1 },
      ],
    },
    {
      id: "catWatercolor",
      label: "Aquarela",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8.5" cy="8.5" r="2.2"/><circle cx="15.5" cy="8.5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="8.5" cy="15.5" r="2.2"/><circle cx="15.5" cy="15.5" r="2.2"/></svg>`,
      brushes: [
        { id: "wetWash", name: "Lavagem Úmida", shape: "round", grain: 0.65, aspect: 0.9, angle: 0, taper: 0.4, scatter: 0.3 },
        { id: "bloom", name: "Borda Úmida", shape: "rough", grain: 0.8, aspect: 0.85, angle: 0, taper: 0.2, scatter: 0.45 },
      ],
    },
    {
      id: "catCharcoal",
      label: "Carvão",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="2"/><circle cx="12" cy="6.5" r="1.4"/><circle cx="12" cy="17.5" r="1.4"/><circle cx="6.5" cy="12" r="1.4"/><circle cx="17.5" cy="12" r="1.4"/><circle cx="8" cy="8" r="1.1"/><circle cx="16" cy="8" r="1.1"/><circle cx="8" cy="16" r="1.1"/><circle cx="16" cy="16" r="1.1"/></svg>`,
      brushes: [
        { id: "vineCharcoal", name: "Carvão Vinha", shape: "spray", grain: 0.9, aspect: 0.7, angle: -18, taper: 0.35, scatter: 0.95 },
        { id: "compressed", name: "Carvão Compacto", shape: "rough", grain: 0.75, aspect: 0.6, angle: -25, taper: 0.3, scatter: 0.4 },
      ],
    },
  ];

  const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  let outsidePointerBound = false;
  let latestCtx = null;

  function hideBrushPopover() {
    const pop = document.getElementById(POPOVER_ID);
    if (pop) {
      pop.style.display = "none";
      pop._renderedKey = "";
      pop._isDraggingTrack = false;
    }
  }

  function isInsideProtectedElement(event, pop) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    for (const node of path) {
      if (node === pop) return true;
      if (
        node instanceof Element &&
        node.matches(".hud-right, .hud-right [data-px-variant], .hud-right [data-pixel-variant]")
      ) {
        return true;
      }
    }
    const target = event.target;
    if (!target || !(target instanceof Element)) return false;
    return Boolean(
      (pop && pop.contains(target)) ||
        target.closest(".hud-right, .hud-right [data-px-variant], .hud-right [data-pixel-variant]")
    );
  }

  function bindOutsideDismiss() {
    if (outsidePointerBound) return;
    outsidePointerBound = true;

    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const pop = document.getElementById(POPOVER_ID);
      if (!pop || pop.style.display === "none") return;
      if (pop._isDraggingTrack) return;
      if (isInsideProtectedElement(e, pop)) return;

      const toolCtx = Core.getToolContext("pixel", "pintura");
      if (toolCtx) {
        toolCtx.expandedSliderId = null;
      }
      hideBrushPopover();
      latestCtx?.sync?.();
    });
  }

  function getPopoverElement() {
    bindOutsideDismiss();
    let pop = document.getElementById(POPOVER_ID);
    if (!pop) {
      pop = document.createElement("div");
      pop.id = POPOVER_ID;
      pop.className = "robles-side-popover is-wide";
      pop.addEventListener("pointerdown", (e) => e.stopPropagation());
      pop.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
      document.body.appendChild(pop);
    }
    return pop;
  }

  function getPaintWs(ctx) {
    const ws = ctx?.ws || Core.state || {};
    if (!Number.isFinite(ws.brushSize)) ws.brushSize = 24;
    if (!ws.brushCategoryId || !CATEGORY_MAP[ws.brushCategoryId]) {
      ws.brushCategoryId = "catInk";
    }
    if (!ws.brushIdByCategory || typeof ws.brushIdByCategory !== "object") {
      ws.brushIdByCategory = {};
    }
    CATEGORIES.forEach((cat) => {
      if (!ws.brushIdByCategory[cat.id]) {
        ws.brushIdByCategory[cat.id] = cat.brushes[0].id;
      }
    });
    if (!Array.isArray(ws.strokes)) ws.strokes = [];
    return ws;
  }

  function getActiveCategory(ctx) {
    const ws = getPaintWs(ctx);
    const saved = ctx?.ws?.activeVariantByFamily?.pincelGroup;
    if (CATEGORY_MAP[saved]) {
      ws.brushCategoryId = saved;
    }
    return CATEGORY_MAP[ws.brushCategoryId] || CATEGORIES[2];
  }

  function getActiveBrushSpec(ctx) {
    const ws = getPaintWs(ctx);
    const cat = getActiveCategory(ctx);
    const chosenId = ws.brushIdByCategory[cat.id];
    return cat.brushes.find((b) => b.id === chosenId) || cat.brushes[0];
  }

  function getEffectiveBrush(ctx) {
    const spec = getActiveBrushSpec(ctx);
    const studioProps = window.RoblesBrushStudio?.getSettings?.(ctx, spec) || {};
    return {
      ...spec,
      angle: Number.isFinite(studioProps.angle) ? studioProps.angle : spec.angle,
      aspect: Number.isFinite(studioProps.roundness)
        ? Math.max(0.1, studioProps.roundness / 100)
        : spec.aspect,
      taperStartPct: Number.isFinite(studioProps.taperStart)
        ? studioProps.taperStart
        : Math.round((spec.taper || 0) * 80),
      taperEndPct: Number.isFinite(studioProps.taperEnd)
        ? studioProps.taperEnd
        : Math.round((spec.taper || 0) * 90),
      spacingPct: Number.isFinite(studioProps.spacing) ? studioProps.spacing : 5,
      spacingJitterPct: Number.isFinite(studioProps.spacingJitter) ? studioProps.spacingJitter : 0,
      lateralJitterPct: Number.isFinite(studioProps.lateralJitter) ? studioProps.lateralJitter : 0,
      linearJitterPct: Number.isFinite(studioProps.linearJitter) ? studioProps.linearJitter : 0,
      falloffPct: Number.isFinite(studioProps.falloff) ? studioProps.falloff : 0,
      streamlinePct: Number.isFinite(studioProps.streamline) ? studioProps.streamline : 20,
      stabilizationPct: Number.isFinite(studioProps.stabilization) ? studioProps.stabilization : 15,
      sizeJitterPct: Number.isFinite(studioProps.sizeJitter) ? studioProps.sizeJitter : 0,
      opacityJitterPct: Number.isFinite(studioProps.opacityJitter) ? studioProps.opacityJitter : 0,
      grainScalePct: Number.isFinite(studioProps.grainScale) ? studioProps.grainScale : 100,
      grainDepthPct: Number.isFinite(studioProps.grainDepth)
        ? studioProps.grainDepth
        : Math.round((spec.grain || 0) * 100),
    };
  }

  function getBrushSize(ctx) {
    const toolCtx = Core.getToolContext("pixel", "pintura");
    if (Number.isFinite(toolCtx?.sliderValues?.["brush-size"])) {
      return Math.max(1, Math.min(128, Math.round(toolCtx.sliderValues["brush-size"])));
    }
    const ws = getPaintWs(ctx);
    return Math.max(1, Math.min(128, Math.round(ws.brushSize)));
  }

  function isPaintBrushActive(ctx) {
    const activeFamily =
      ctx?.ws?.activeFamilyId ||
      ctx?.ws?.activeFamilyByStage?.pintura ||
      Core.state?.activeFamilyId;
    return (
      Core.state?.activeArea === "pixel" &&
      (Core.state?.activeStageByArea?.pixel || "manipulacao") === "pintura" &&
      activeFamily === "pincelGroup"
    );
  }

  function getColor(ctx) {
    return ctx?.state?.activeColor || Core.state?.activeColor || "#3d2d2d";
  }

  function buildBrushCardContent(brush) {
    const strokePath =
      brush.shape === "spray"
        ? `<path d="M8 15 Q36 12 64 13 M32 12 L36 6 M44 12 L49 5 M38 14 L50 18 M28 14 L23 19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`
        : brush.shape === "bristle"
        ? `<path d="M8 16 Q36 11 64 12 M8 12 Q36 8 64 9 M8 8 Q36 5 64 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`
        : `<path d="M8 16 C24 14 42 8 64 11 C44 13 26 16 8 16 Z" fill="currentColor" opacity="0.9"/>`;

    return `
      <span style="display:block;font-size:10px;font-weight:700;line-height:1.2;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${brush.name}</span>
      <svg width="72" height="22" viewBox="0 0 72 22" style="display:block;width:100%;height:22px;margin-top:4px;" aria-hidden="true">
        ${strokePath}
      </svg>
    `;
  }

  function openBrushStudioForSpec(ctx, cat, brushObj) {
    const ws = getPaintWs(ctx);
    ws.brushCategoryId = cat.id;
    ws.brushIdByCategory[cat.id] = brushObj.id;
    const toolCtx = Core.getToolContext("pixel", "pintura");
    if (toolCtx) toolCtx.expandedSliderId = null;
    hideBrushPopover();
    window.RoblesBrushStudio?.open?.(ctx, brushObj, () => {
      renderBrushPopover(ctx, true);
      ctx?.sync?.();
    });
  }

  function renderBrushPopover(ctx, forceRebuild = false) {
    latestCtx = ctx || latestCtx;
    const activeCtx = latestCtx || { ws: Core.state };
    const toolCtx = Core.getToolContext("pixel", "pintura");
    const expanded = toolCtx?.expandedSliderId === "brush-size";

    if (!isPaintBrushActive(activeCtx) || !expanded) {
      hideBrushPopover();
      return;
    }

    const cat = getActiveCategory(activeCtx);
    const spec = getActiveBrushSpec(activeCtx);

    const pop = getPopoverElement();
    const rightBar = document.querySelector(".hud-right");
    const anchorBtn = rightBar?.querySelector(
      `[data-px-variant="${cat.id}"], [data-pixel-variant="${cat.id}"]`
    );

    if (anchorBtn) {
      const rect = anchorBtn.getBoundingClientRect();
      const clampedTop = Math.max(
        130,
        Math.min(window.innerHeight - 140, rect.top + rect.height / 2)
      );
      pop.style.top = `${clampedTop}px`;
    } else {
      pop.style.top = "50%";
    }

    pop.style.display = "flex";
    pop.classList.add("is-wide");
    pop.style.width = "104px";

    const renderKey = `${cat.id}:${spec.id}`;
    if (!forceRebuild && pop._renderedKey === renderKey) return;
    pop._renderedKey = renderKey;

    pop.innerHTML = cat.brushes
      .map(
        (b) => `
        <button type="button" class="rsp-opt ${b.id === spec.id ? "is-active" : ""}" data-brush-id="${b.id}" style="padding:7px 8px;">
          ${buildBrushCardContent(b)}
        </button>
      `
      )
      .join("");

    pop.querySelectorAll("[data-brush-id]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const clickedId = btn.dataset.brushId;
        const chosenBrush = cat.brushes.find((b) => b.id === clickedId) || cat.brushes[0];
        const wasAlreadyActive = chosenBrush.id === spec.id;

        if (wasAlreadyActive && window.RoblesBrushStudio?.open) {
          openBrushStudioForSpec(activeCtx, cat, chosenBrush);
          return;
        }

        const ws = getPaintWs(activeCtx);
        ws.brushIdByCategory[cat.id] = chosenBrush.id;
        Core.recordHistory("pixel", `${chosenBrush.name}`, {
          layerId: "l-px-canvas",
          stage: "pintura",
          params: { brushId: chosenBrush.id, brushSize: getBrushSize(activeCtx) },
        });
        renderBrushPopover(activeCtx, true);
        activeCtx?.sync?.();
      };
    });
  }

  function smoothPointer(ws, spec, x, y) {
    const smoothFactor = Math.max(
      0,
      Math.min(0.92, ((spec.streamlinePct || 0) * 0.6 + (spec.stabilizationPct || 0) * 0.4) / 115)
    );
    if (!ws._smoothedPos || smoothFactor <= 0.01) {
      ws._smoothedPos = { x, y };
      return { x, y };
    }
    const sx = ws._smoothedPos.x + (x - ws._smoothedPos.x) * (1 - smoothFactor);
    const sy = ws._smoothedPos.y + (y - ws._smoothedPos.y) * (1 - smoothFactor);
    ws._smoothedPos = { x: sx, y: sy };
    return { x: sx, y: sy };
  }

  function computeTaperScale(spec, strokeProgress, isStart, isEnd) {
    let scale = 1;
    if (isStart && spec.taperStartPct > 0) {
      const startFactor = Math.min(1, Math.max(0.15, strokeProgress * 4));
      scale *= 1 - (spec.taperStartPct / 100) * (1 - startFactor) * 0.85;
    }
    if (isEnd && spec.taperEndPct > 0) {
      const endFactor = Math.min(1, Math.max(0.15, (1 - strokeProgress) * 4));
      scale *= 1 - (spec.taperEndPct / 100) * (1 - endFactor) * 0.85;
    }
    return Math.max(0.15, scale);
  }

  function pushDab(ws, pxLayer, dab) {
    ws.strokes.push(dab);
    if (pxLayer) {
      pxLayer.payload = pxLayer.payload || {};
      pxLayer.payload.strokes = Array.isArray(pxLayer.payload.strokes) ? pxLayer.payload.strokes : [];
      pxLayer.payload.strokes.push(dab);
    }
  }

  function stampDab(ctx, x, y, pressure = 1, strokeProgress = 0.5, isStart = false, isEnd = false) {
    const ws = getPaintWs(ctx);
    const spec = getEffectiveBrush(ctx);
    const pxLayer = Core.findLayer("l-px-canvas");

    const falloffMult =
      spec.falloffPct > 0
        ? Math.max(0.2, 1 - (spec.falloffPct / 100) * strokeProgress * 0.75)
        : 1;
    const baseSize = Math.max(
      1,
      getBrushSize(ctx) * (0.4 + 0.6 * Math.min(1, Math.max(0.2, pressure))) * falloffMult
    );
    const taperFactor = computeTaperScale(spec, strokeProgress, isStart, isEnd);
    const jitterMult = 1 + ((Math.random() - 0.5) * 2 * (spec.sizeJitterPct || 0)) / 100;
    const size = Math.max(1, baseSize * taperFactor * jitterMult);

    const grainAlphaFactor = 1 - ((spec.grainDepthPct || 0) / 100) * (Math.random() * 0.35);
    const alpha = Math.max(
      0.12,
      Math.min(1, (1 - (Math.random() * (spec.opacityJitterPct || 0)) / 100) * grainAlphaFactor)
    );
    const color = getColor(ctx);

    if (spec.shape === "spray") {
      const grainScale = Math.max(0.25, (spec.grainScalePct || 100) / 100);
      const grainDepth = Math.max(0.15, (spec.grainDepthPct || 35) / 100);
      const count = Math.max(6, Math.round(size * 0.55 * (0.4 + grainDepth) * grainScale));
      const radius = size * (0.4 + (spec.scatter || 0.4) * 0.45);
      for (let i = 0; i < count; i++) {
        const r = radius * Math.sqrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        pushDab(ws, pxLayer, {
          x: x + Math.cos(theta) * r,
          y: y + Math.sin(theta) * r,
          size: Math.max(1.1, size * 0.065 * grainScale),
          shape: "round",
          color,
          alpha: alpha * (0.55 + Math.random() * 0.45),
          angle: 0,
          aspect: 1,
        });
      }
      return;
    }

    const latOffset =
      (((Math.random() - 0.5) * 2 * (spec.lateralJitterPct || 0)) / 100) * size * 0.65 +
      (spec.scatter ? (Math.random() - 0.5) * size * spec.scatter * 0.35 : 0);
    const linOffset =
      (((Math.random() - 0.5) * 2 * (spec.linearJitterPct || 0)) / 100) * size * 0.65 +
      (spec.scatter ? (Math.random() - 0.5) * size * spec.scatter * 0.35 : 0);

    pushDab(ws, pxLayer, {
      x: x + linOffset,
      y: y + latOffset,
      size,
      shape: spec.shape,
      color,
      alpha,
      angle: spec.angle,
      aspect: spec.aspect,
      grainDepthPct: spec.grainDepthPct,
    });
  }

  function stampStrokeLine(ctx, x0, y0, x1, y1, pressure = 1) {
    const ws = getPaintWs(ctx);
    const spec = getEffectiveBrush(ctx);
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const spacingJitterMult =
      1 + (((Math.random() - 0.5) * 2 * (spec.spacingJitterPct || 0)) / 100) * 0.8;
    const spacing = Math.max(
      1.5,
      getBrushSize(ctx) * Math.max(0.04, (spec.spacingPct || 5) * 0.032) * spacingJitterMult
    );
    const steps = Math.max(1, Math.ceil(dist / spacing));

    ws._strokeStepCount = (ws._strokeStepCount || 0) + steps;
    const estimatedTotal = Math.max(ws._strokeStepCount + steps, 12);

    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const globalProg = Math.min(1, (ws._strokeStepCount - steps + i) / estimatedTotal);
      stampDab(
        ctx,
        x0 + (x1 - x0) * t,
        y0 + (y1 - y0) * t,
        pressure,
        globalProg,
        globalProg < 0.2,
        globalProg > 0.8
      );
    }
  }

  function drawDabOnCanvas(canvasCtx, dab) {
    const size = dab.size || dab.cellSize || 16;
    const half = size / 2;
    canvasCtx.save();
    canvasCtx.translate(dab.x, dab.y);
    if (Number.isFinite(dab.alpha)) {
      canvasCtx.globalAlpha = dab.alpha;
    }
    if (dab.angle) {
      canvasCtx.rotate((dab.angle * Math.PI) / 180);
    }
    canvasCtx.fillStyle = dab.color || "#3d2d2d";

    if (dab.shape === "square") {
      canvasCtx.fillRect(-half, -half, size, size);
    } else if (dab.shape === "bristle") {
      const ry = Math.max(1, half * (dab.aspect || 0.5));
      const bristles = 4;
      for (let b = 0; b < bristles; b++) {
        const offsetY = ((b / (bristles - 1)) - 0.5) * ry * 1.4;
        canvasCtx.beginPath();
        canvasCtx.ellipse(0, offsetY, half, Math.max(0.9, ry * 0.24), 0, 0, Math.PI * 2);
        canvasCtx.fill();
      }
    } else if (dab.shape === "calligraphy" || dab.shape === "pencil" || dab.shape === "rough") {
      const ry = Math.max(1, half * (dab.aspect || 0.45));
      canvasCtx.beginPath();
      canvasCtx.ellipse(0, 0, half, ry, 0, 0, Math.PI * 2);
      canvasCtx.fill();
    } else {
      canvasCtx.beginPath();
      canvasCtx.arc(0, 0, half, 0, Math.PI * 2);
      canvasCtx.fill();
    }
    canvasCtx.restore();
  }

  function openCategoryPopover(ctx, categoryId) {
    const ws = getPaintWs(ctx);
    const cat = CATEGORY_MAP[categoryId] || CATEGORIES[2];
    ws.brushCategoryId = cat.id;
    if (ctx?.ws) {
      ctx.ws.activeFamilyId = "pincelGroup";
      ctx.ws.activeVariantByFamily = {
        ...(ctx.ws.activeVariantByFamily || {}),
        pincelGroup: cat.id,
      };
    }
    const toolCtx = Core.getToolContext("pixel", "pintura");
    const alreadyOpen = toolCtx?.expandedSliderId === "brush-size" && isPaintBrushActive(ctx);
    Core.setExpandedSlider("pixel", "pintura", alreadyOpen ? null : "brush-size");
    renderBrushPopover(ctx, true);
    ctx?.sync?.();
  }

  const brushTool = {
    id: "pincelGroup",
    submodes: ["pintura"],
    shortcut: "b",
    label: "Pincel",
    description: "Estúdio de pincéis por categoria com nome e desenho do traço.",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0Z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.584 2.92a1 1 0 0 0-.833.328l-.217.242a1.99 1.99 0 0 0 .128 2.92l4.112 3.584a1.99 1.99 0 0 0 2.92-.128l.217-.242a1 1 0 0 0 .255-.86c-.5-2.616.25-4.78 2.96-6.584"/></svg>`,
    variants: CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      description: `Pincéis da categoria ${cat.label}.`,
      icon: cat.icon,
      onAction(ctx) {
        openCategoryPopover(ctx, cat.id);
      },
    })),
    onInit(ctx) {
      getPaintWs(ctx);
      renderBrushPopover(ctx, true);
    },
    onSelectFamily(ctx) {
      getPaintWs(ctx);
      renderBrushPopover(ctx, true);
    },
    onPointerDown(x, y, ctx, meta = {}) {
      const ws = getPaintWs(ctx);
      const spec = getEffectiveBrush(ctx);
      ws._smoothedPos = { x, y };
      ws._lastPaintPos = { x, y };
      ws._strokeStepCount = 0;
      ws._hasStrokeInGesture = true;
      stampDab(ctx, x, y, meta?.pressure ?? 1, 0, true, false);
      ctx.sync?.();
    },
    onPointerMove(x, y, ctx, _delta, meta = {}) {
      const ws = getPaintWs(ctx);
      if (!ws._lastPaintPos) return;
      const spec = getEffectiveBrush(ctx);
      const smoothed = smoothPointer(ws, spec, x, y);
      stampStrokeLine(ctx, ws._lastPaintPos.x, ws._lastPaintPos.y, smoothed.x, smoothed.y, meta?.pressure ?? 1);
      ws._lastPaintPos = smoothed;
      ctx.sync?.();
    },
    onPointerUp(x, y, ctx, meta = {}) {
      const ws = getPaintWs(ctx);
      const spec = getActiveBrushSpec(ctx);
      if (ws._hasStrokeInGesture) {
        if (ws._lastPaintPos && Number.isFinite(x) && Number.isFinite(y)) {
          stampDab(ctx, x, y, meta?.pressure ?? 1, 1, false, true);
        }
        Core.recordHistory("pixel", `${spec.name} · ${getBrushSize(ctx)}`, {
          layerId: "l-px-canvas",
          stage: "pintura",
          params: { brushSize: getBrushSize(ctx), brushId: spec.id },
        });
      }
      ws._lastPaintPos = null;
      ws._smoothedPos = null;
      ws._strokeStepCount = 0;
      ws._hasStrokeInGesture = false;
      ctx.sync?.();
    },
    renderOverlay(canvasCtx, ctx) {
      const ws = getPaintWs(ctx);
      const pxLayer = Core.findLayer("l-px-canvas");
      const layerStrokes = Array.isArray(pxLayer?.payload?.strokes) ? pxLayer.payload.strokes : [];
      const strokes = layerStrokes.length ? layerStrokes : ws.strokes;

      strokes.forEach((dab) => drawDabOnCanvas(canvasCtx, dab));

      const hover = ws._lastPaintPos;
      if (hover) {
        const spec = getEffectiveBrush(ctx);
        const size = getBrushSize(ctx);
        const half = size / 2;
        canvasCtx.save();
        canvasCtx.translate(hover.x, hover.y);
        if (spec.angle) {
          canvasCtx.rotate((spec.angle * Math.PI) / 180);
        }
        canvasCtx.strokeStyle = "rgba(61, 45, 45, 0.7)";
        canvasCtx.lineWidth = 1;
        canvasCtx.setLineDash([2, 2]);
        if (spec.shape === "square") {
          canvasCtx.strokeRect(-half, -half, size, size);
        } else if (spec.aspect < 0.95) {
          canvasCtx.beginPath();
          canvasCtx.ellipse(0, 0, half, Math.max(1, half * spec.aspect), 0, 0, Math.PI * 2);
          canvasCtx.stroke();
        } else {
          canvasCtx.beginPath();
          canvasCtx.arc(0, 0, half, 0, Math.PI * 2);
          canvasCtx.stroke();
        }
        canvasCtx.restore();
      }
    },
  };

  if (!window.RoblesPixelTools.some((t) => t && t.id === brushTool.id)) {
    window.RoblesPixelTools.push(brushTool);
  }

  Core.on("ui:update", () => renderBrushPopover({ ws: Core.state }, false));
  Core.on("stage:changed", () => renderBrushPopover({ ws: Core.state }, true));
  Core.on("area:changed", () => renderBrushPopover({ ws: Core.state }, true));
})();
