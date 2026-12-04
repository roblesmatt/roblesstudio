(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  window.RoblesPixelTools = Array.isArray(window.RoblesPixelTools)
    ? window.RoblesPixelTools
    : [];

  const POPOVER_ID = "robles-smudge-side-popover";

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

  function hideSmudgePopover() {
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
      hideSmudgePopover();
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

  function getSmudgeWs(ctx) {
    const ws = ctx?.ws || Core.state || {};
    if (!Number.isFinite(ws.smudgeSize)) ws.smudgeSize = 28;
    if (!ws.smudgeCategoryId || !CATEGORY_MAP[ws.smudgeCategoryId]) {
      ws.smudgeCategoryId = ws.brushCategoryId || "catOil";
    }
    if (!ws.smudgeBrushIdByCategory || typeof ws.smudgeBrushIdByCategory !== "object") {
      ws.smudgeBrushIdByCategory = {};
    }
    CATEGORIES.forEach((cat) => {
      if (!ws.smudgeBrushIdByCategory[cat.id]) {
        ws.smudgeBrushIdByCategory[cat.id] = cat.brushes[0].id;
      }
    });
    if (!Array.isArray(ws.strokes)) ws.strokes = [];
    return ws;
  }

  function getActiveCategory(ctx) {
    const ws = getSmudgeWs(ctx);
    const saved = ctx?.ws?.activeVariantByFamily?.borrarGroup;
    if (CATEGORY_MAP[saved]) {
      ws.smudgeCategoryId = saved;
    }
    return CATEGORY_MAP[ws.smudgeCategoryId] || CATEGORIES[5];
  }

  function getActiveBrushSpec(ctx) {
    const ws = getSmudgeWs(ctx);
    const cat = getActiveCategory(ctx);
    const chosenId = ws.smudgeBrushIdByCategory[cat.id];
    const base = cat.brushes.find((b) => b.id === chosenId) || cat.brushes[0];
    return {
      ...base,
      id: `smudge-${base.id}`,
      name: `${base.name}`,
    };
  }

  function getEffectiveSmudgeBrush(ctx) {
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
      spacingPct: Number.isFinite(studioProps.spacing) ? studioProps.spacing : 6,
      spacingJitterPct: Number.isFinite(studioProps.spacingJitter) ? studioProps.spacingJitter : 0,
      lateralJitterPct: Number.isFinite(studioProps.lateralJitter) ? studioProps.lateralJitter : 6,
      linearJitterPct: Number.isFinite(studioProps.linearJitter) ? studioProps.linearJitter : 2,
      falloffPct: Number.isFinite(studioProps.falloff) ? studioProps.falloff : 0,
      streamlinePct: Number.isFinite(studioProps.streamline) ? studioProps.streamline : 20,
      stabilizationPct: Number.isFinite(studioProps.stabilization) ? studioProps.stabilization : 15,
      sizeJitterPct: Number.isFinite(studioProps.sizeJitter) ? studioProps.sizeJitter : 8,
      opacityJitterPct: Number.isFinite(studioProps.opacityJitter) ? studioProps.opacityJitter : 5,
      grainScalePct: Number.isFinite(studioProps.grainScale) ? studioProps.grainScale : 100,
      grainDepthPct: Number.isFinite(studioProps.grainDepth)
        ? studioProps.grainDepth
        : Math.round((spec.grain || 0.3) * 100),
      chargePct: Number.isFinite(studioProps.smudgeCharge) ? studioProps.smudgeCharge : 65,
      dilutionPct: Number.isFinite(studioProps.smudgeDilution) ? studioProps.smudgeDilution : 45,
      pullPct: Number.isFinite(studioProps.smudgePull) ? studioProps.smudgePull : 75,
    };
  }

  function isSmudgeActive(ctx) {
    const activeFamily =
      ctx?.ws?.activeFamilyId ||
      ctx?.ws?.activeFamilyByStage?.pintura ||
      Core.state?.activeFamilyId;
    return (
      Core.state?.activeArea === "pixel" &&
      (Core.state?.activeStageByArea?.pixel || "manipulacao") === "pintura" &&
      activeFamily === "borrarGroup"
    );
  }

  function getSmudgeSize(ctx) {
    const toolCtx = Core.getToolContext("pixel", "pintura");
    if (Number.isFinite(toolCtx?.sliderValues?.["brush-size"])) {
      const v = Math.max(2, Math.min(160, Math.round(toolCtx.sliderValues["brush-size"])));
      getSmudgeWs(ctx).smudgeSize = v;
      return v;
    }
    const ws = getSmudgeWs(ctx);
    return Math.max(2, Math.min(160, Math.round(ws.smudgeSize)));
  }

  function getStrokesList(ctx) {
    const ws = getSmudgeWs(ctx);
    const pxLayer = Core.findLayer("l-px-canvas");
    if (pxLayer) {
      pxLayer.payload = pxLayer.payload || {};
      if (!Array.isArray(pxLayer.payload.strokes)) {
        pxLayer.payload.strokes = Array.isArray(ws.strokes) ? ws.strokes : [];
      }
      return pxLayer.payload.strokes;
    }
    return ws.strokes;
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

  function openSmudgeStudioForSpec(ctx, cat, baseBrushObj) {
    const ws = getSmudgeWs(ctx);
    ws.smudgeCategoryId = cat.id;
    ws.smudgeBrushIdByCategory[cat.id] = baseBrushObj.id;
    const toolCtx = Core.getToolContext("pixel", "pintura");
    if (toolCtx) toolCtx.expandedSliderId = null;
    hideSmudgePopover();

    const spec = getActiveBrushSpec(ctx);
    window.RoblesBrushStudio?.open?.(
      ctx,
      spec,
      () => {
        renderSmudgePopover(ctx, true);
        ctx?.sync?.();
      },
      { mode: "smudge" }
    );
  }

  function renderSmudgePopover(ctx, forceRebuild = false) {
    latestCtx = ctx || latestCtx;
    const activeCtx = latestCtx || { ws: Core.state };
    const toolCtx = Core.getToolContext("pixel", "pintura");
    const expanded = toolCtx?.expandedSliderId === "brush-size";

    if (!isSmudgeActive(activeCtx) || !expanded) {
      hideSmudgePopover();
      return;
    }

    const cat = getActiveCategory(activeCtx);
    const activeSpec = getActiveBrushSpec(activeCtx);

    const pop = getPopoverElement();
    const rightBar = document.querySelector(".hud-right");
    const anchorBtn = rightBar?.querySelector(
      `[data-px-variant="${cat.id}"], [data-pixel-variant="${cat.id}"], [data-px-tool="borrarGroup"], [data-pixel-tool="borrarGroup"]`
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

    const renderKey = `${cat.id}:${activeSpec.id}`;
    if (!forceRebuild && pop._renderedKey === renderKey) return;
    pop._renderedKey = renderKey;

    pop.innerHTML = cat.brushes
      .map((b) => {
        const isCurrent = `smudge-${b.id}` === activeSpec.id;
        return `
        <button type="button" class="rsp-opt ${isCurrent ? "is-active" : ""}" data-smudge-brush-id="${b.id}" style="padding:7px 8px;">
          ${buildBrushCardContent(b)}
        </button>
      `;
      })
      .join("");

    pop.querySelectorAll("[data-smudge-brush-id]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const clickedId = btn.dataset.smudgeBrushId;
        const chosenBrush = cat.brushes.find((b) => b.id === clickedId) || cat.brushes[0];
        const wasAlreadyActive = `smudge-${chosenBrush.id}` === activeSpec.id;

        if (wasAlreadyActive && window.RoblesBrushStudio?.open) {
          openSmudgeStudioForSpec(activeCtx, cat, chosenBrush);
          return;
        }

        const ws = getSmudgeWs(activeCtx);
        ws.smudgeBrushIdByCategory[cat.id] = chosenBrush.id;
        Core.recordHistory("pixel", `Borrar · ${chosenBrush.name}`, {
          layerId: "l-px-canvas",
          stage: "pintura",
          params: { brushId: `smudge-${chosenBrush.id}`, smudgeSize: getSmudgeSize(activeCtx) },
        });
        renderSmudgePopover(activeCtx, true);
        activeCtx?.sync?.();
      };
    });
  }

  function parseColorToRgb(hexOrRgb) {
    if (!hexOrRgb || typeof hexOrRgb !== "string") {
      return { r: 61, g: 45, b: 45 };
    }
    const clean = hexOrRgb.trim();
    if (clean.startsWith("#")) {
      const hex = clean.slice(1);
      if (hex.length === 3) {
        return {
          r: parseInt(hex[0] + hex[0], 16),
          g: parseInt(hex[1] + hex[1], 16),
          b: parseInt(hex[2] + hex[2], 16),
        };
      }
      if (hex.length >= 6) {
        return {
          r: parseInt(hex.slice(0, 2), 16),
          g: parseInt(hex.slice(2, 4), 16),
          b: parseInt(hex.slice(4, 6), 16),
        };
      }
    }
    const match = clean.match(/rgba?\(([^)]+)\)/i);
    if (match) {
      const parts = match[1].split(",").map((v) => parseFloat(v.trim()));
      if (parts.length >= 3 && parts.every((n) => Number.isFinite(n))) {
        return { r: parts[0], g: parts[1], b: parts[2] };
      }
    }
    return { r: 61, g: 45, b: 45 };
  }

  function rgbToCss(r, g, b) {
    return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  }

  function sampleColorAt(strokes, x, y, radius) {
    const sampleR = Math.max(8, radius * 0.8);
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    let totalWeight = 0;

    for (let i = strokes.length - 1; i >= 0; i--) {
      const dab = strokes[i];
      if (!dab) continue;
      const dx = dab.x - x;
      const dy = dab.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist <= sampleR + (dab.size || 16) * 0.5) {
        const ghostPenalty = dab._isSmudgeGhost ? 0.35 : 1;
        const weight =
          Math.max(0.05, 1 - dist / (sampleR + 12)) * (dab.alpha ?? 1) * ghostPenalty;
        const rgb = parseColorToRgb(dab.color);
        sumR += rgb.r * weight;
        sumG += rgb.g * weight;
        sumB += rgb.b * weight;
        totalWeight += weight;
      }
    }

    if (totalWeight <= 0) return null;
    return rgbToCss(sumR / totalWeight, sumG / totalWeight, sumB / totalWeight);
  }

  function smoothPointer(ws, spec, x, y) {
    const smoothFactor = Math.max(
      0,
      Math.min(0.92, ((spec.streamlinePct || 0) * 0.6 + (spec.stabilizationPct || 0) * 0.4) / 115)
    );
    if (!ws._smudgeSmoothedPos || smoothFactor <= 0.01) {
      ws._smudgeSmoothedPos = { x, y };
      return { x, y };
    }
    const sx = ws._smudgeSmoothedPos.x + (x - ws._smudgeSmoothedPos.x) * (1 - smoothFactor);
    const sy = ws._smudgeSmoothedPos.y + (y - ws._smudgeSmoothedPos.y) * (1 - smoothFactor);
    ws._smudgeSmoothedPos = { x: sx, y: sy };
    return { x: sx, y: sy };
  }

  function pushSmudgeDab(ws, strokes, dab) {
    strokes.push(dab);
    if (ws.strokes !== strokes) {
      ws.strokes.push(dab);
    }
  }

  function appendSmudgeDab(ctx, x, y, pressure = 1, strokeProgress = 0.5) {
    const ws = getSmudgeWs(ctx);
    const strokes = getStrokesList(ctx);
    const spec = getEffectiveSmudgeBrush(ctx);

    const charge = Math.max(0.05, (spec.chargePct ?? 65) / 100);
    const dilution = Math.max(0, Math.min(1, (spec.dilutionPct ?? 45) / 100));
    const pull = Math.max(0.08, (spec.pullPct ?? 75) / 100);

    const falloffMult =
      spec.falloffPct > 0
        ? Math.max(0.2, 1 - (spec.falloffPct / 100) * strokeProgress * 0.75)
        : 1;
    const sizeJitterMult = 1 + ((Math.random() - 0.5) * 2 * (spec.sizeJitterPct || 0)) / 100;
    const size = Math.max(
      2,
      getSmudgeSize(ctx) *
        (0.45 + 0.55 * Math.min(1, Math.max(0.2, pressure))) *
        falloffMult *
        Math.max(0.25, sizeJitterMult)
    );

    const sampledColor = sampleColorAt(strokes, x, y, size);
    const activeColor = sampledColor || ws._smudgeCarryColor;
    if (!activeColor) return;

    const carryRgb = parseColorToRgb(activeColor);
    const nextRgb = parseColorToRgb(sampledColor || activeColor);
    const pickupRatio = sampledColor
      ? Math.max(0.15, Math.min(0.92, dilution * 0.7 + (1 - charge) * 0.35))
      : 0;
    const blendedColor = rgbToCss(
      carryRgb.r * (1 - pickupRatio) + nextRgb.r * pickupRatio,
      carryRgb.g * (1 - pickupRatio) + nextRgb.g * pickupRatio,
      carryRgb.b * (1 - pickupRatio) + nextRgb.b * pickupRatio
    );
    ws._smudgeCarryColor = blendedColor;

    const decayRate = Math.max(0.008, (1 - pull * 0.85) * (1.15 - charge * 0.75) * 0.09);
    ws._smudgeRemaining = Math.max(0, (ws._smudgeRemaining ?? 1) - decayRate);
    if (sampledColor) {
      ws._smudgeRemaining = Math.min(1, ws._smudgeRemaining + dilution * 0.18);
    }
    if (ws._smudgeRemaining <= 0.03) return;

    const grainAlphaFactor = 1 - ((spec.grainDepthPct || 0) / 100) * (Math.random() * 0.35);
    const opacityJitter = (Math.random() * (spec.opacityJitterPct || 0)) / 100;
    const alpha = Math.max(
      0.06,
      Math.min(
        0.95,
        pull * ws._smudgeRemaining * (0.72 - opacityJitter * 0.35) * grainAlphaFactor
      )
    );

    if (spec.shape === "spray") {
      const grainScale = Math.max(0.25, (spec.grainScalePct || 100) / 100);
      const grainDepth = Math.max(0.15, (spec.grainDepthPct || 35) / 100);
      const count = Math.max(6, Math.round(size * 0.5 * (0.4 + grainDepth) * grainScale));
      const radius = size * (0.4 + (spec.scatter || 0.4) * 0.45);
      for (let i = 0; i < count; i++) {
        const r = radius * Math.sqrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        pushSmudgeDab(ws, strokes, {
          x: x + Math.cos(theta) * r,
          y: y + Math.sin(theta) * r,
          size: Math.max(1.1, size * 0.065 * grainScale),
          shape: "round",
          color: blendedColor,
          alpha: alpha * (0.55 + Math.random() * 0.45),
          angle: 0,
          aspect: 1,
          _isSmudgeGhost: true,
        });
      }
      return;
    }

    const latOffset =
      (((Math.random() - 0.5) * 2 * (spec.lateralJitterPct || 0)) / 100) * size * 0.6 +
      (spec.scatter ? (Math.random() - 0.5) * size * spec.scatter * 0.35 : 0);
    const linOffset =
      (((Math.random() - 0.5) * 2 * (spec.linearJitterPct || 0)) / 100) * size * 0.6 +
      (spec.scatter ? (Math.random() - 0.5) * size * spec.scatter * 0.35 : 0);

    pushSmudgeDab(ws, strokes, {
      x: x + linOffset,
      y: y + latOffset,
      size,
      shape: spec.shape,
      color: blendedColor,
      alpha,
      angle: spec.angle,
      aspect: spec.aspect,
      _isSmudgeGhost: true,
    });
  }

  function smudgeBetween(ctx, x0, y0, x1, y1, pressure = 1) {
    const ws = getSmudgeWs(ctx);
    const spec = getEffectiveSmudgeBrush(ctx);
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const spacingJitterMult =
      1 + (((Math.random() - 0.5) * 2 * (spec.spacingJitterPct || 0)) / 100) * 0.8;
    const step = Math.max(
      1.5,
      getSmudgeSize(ctx) * Math.max(0.04, (spec.spacingPct || 6) * 0.03) * spacingJitterMult
    );
    const count = Math.max(1, Math.ceil(dist / step));

    ws._smudgeStepCount = (ws._smudgeStepCount || 0) + count;
    const estTotal = Math.max(ws._smudgeStepCount + count, 14);

    for (let i = 1; i <= count; i++) {
      const t = i / count;
      const prog = Math.min(1, (ws._smudgeStepCount - count + i) / estTotal);
      appendSmudgeDab(ctx, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, pressure, prog);
    }
  }

  function selectCategory(ctx, categoryId) {
    const ws = getSmudgeWs(ctx);
    const cat = CATEGORY_MAP[categoryId] || CATEGORIES[5];
    ws.smudgeCategoryId = cat.id;
    if (ctx?.ws) {
      ctx.ws.activeFamilyId = "borrarGroup";
      ctx.ws.activeVariantByFamily = {
        ...(ctx.ws.activeVariantByFamily || {}),
        borrarGroup: cat.id,
      };
    }
    renderSmudgePopover(ctx, true);
    ctx?.sync?.();
  }

  const smudgeTool = {
    id: "borrarGroup",
    submodes: ["pintura"],
    shortcut: "s",
    label: "Borrar",
    description: "Mescla e arrasta os traços existentes na arena com a biblioteca de pincéis e o Estúdio.",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11c0-2-1.3-3.5-2.8-3.5-.9 0-1.7.5-2.2 1.2-.3-1.6-1.5-2.7-3-2.7-1.7 0-3 1.4-3 3.2v1.2C5.7 10.8 5 11.8 5 13c0 4.4 3.1 7 7 7s7-2.6 7-7c0-.8-.4-1.5-1-2Z"/><path d="M9.5 11V8.5"/><path d="M13 11V8.7"/></svg>`,
    variants: CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      description: `Borragem com pontas de ${cat.label}.`,
      icon: cat.icon,
      onAction(ctx) {
        selectCategory(ctx, cat.id);
      },
    })),
    onInit(ctx) {
      getSmudgeWs(ctx);
      hideSmudgePopover();
    },
    onSelectFamily(ctx) {
      getSmudgeWs(ctx);
      renderSmudgePopover(ctx, true);
      ctx?.sync?.();
    },
    onPointerDown(x, y, ctx, meta = {}) {
      const ws = getSmudgeWs(ctx);
      const strokes = getStrokesList(ctx);
      ws._smudgeSmoothedPos = { x, y };
      ws._lastSmudgePos = { x, y };
      ws._smudgeStepCount = 0;
      ws._smudgeRemaining = 1;
      ws._smudgeCarryColor = sampleColorAt(strokes, x, y, getSmudgeSize(ctx));
      ws._hasSmudgeGesture = Boolean(ws._smudgeCarryColor);
      if (ws._smudgeCarryColor) {
        appendSmudgeDab(ctx, x, y, meta?.pressure ?? 1, 0);
      }
      ctx.sync?.();
    },
    onPointerMove(x, y, ctx, _delta, meta = {}) {
      const ws = getSmudgeWs(ctx);
      if (!ws._lastSmudgePos) return;
      const spec = getEffectiveSmudgeBrush(ctx);
      const smoothed = smoothPointer(ws, spec, x, y);
      const strokes = getStrokesList(ctx);

      if (!ws._smudgeCarryColor) {
        ws._smudgeCarryColor = sampleColorAt(strokes, smoothed.x, smoothed.y, getSmudgeSize(ctx));
        if (ws._smudgeCarryColor) {
          ws._hasSmudgeGesture = true;
          ws._smudgeRemaining = 1;
        }
      }
      if (ws._smudgeCarryColor) {
        smudgeBetween(
          ctx,
          ws._lastSmudgePos.x,
          ws._lastSmudgePos.y,
          smoothed.x,
          smoothed.y,
          meta?.pressure ?? 1
        );
      }
      ws._lastSmudgePos = smoothed;
      ctx.sync?.();
    },
    onPointerUp(_x, _y, ctx) {
      const ws = getSmudgeWs(ctx);
      const spec = getActiveBrushSpec(ctx);
      if (ws._hasSmudgeGesture) {
        Core.recordHistory("pixel", `Borrar (${spec.name}) · ${getSmudgeSize(ctx)}`, {
          layerId: "l-px-canvas",
          stage: "pintura",
          params: {
            brushId: spec.id,
            smudgeSize: getSmudgeSize(ctx),
          },
        });
      }
      ws._lastSmudgePos = null;
      ws._smudgeSmoothedPos = null;
      ws._smudgeCarryColor = null;
      ws._smudgeRemaining = 0;
      ws._smudgeStepCount = 0;
      ws._hasSmudgeGesture = false;
      ctx.sync?.();
    },
    renderOverlay(canvasCtx, ctx) {
      const ws = getSmudgeWs(ctx);
      const hover = ws._lastSmudgePos;
      if (!hover) return;

      const spec = getEffectiveSmudgeBrush(ctx);
      const size = getSmudgeSize(ctx);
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
    },
  };

  if (!window.RoblesPixelTools.some((t) => t && t.id === smudgeTool.id)) {
    window.RoblesPixelTools.push(smudgeTool);
  }

  Core.on("ui:update", () => renderSmudgePopover({ ws: Core.state }, false));
  Core.on("stage:changed", () => renderSmudgePopover({ ws: Core.state }, true));
  Core.on("area:changed", () => renderSmudgePopover({ ws: Core.state }, true));
})();
