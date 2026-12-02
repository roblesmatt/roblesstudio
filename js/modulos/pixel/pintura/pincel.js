(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  window.RoblesPixelTools = Array.isArray(window.RoblesPixelTools)
    ? window.RoblesPixelTools
    : [];

  const BRUSH_SHAPES = {
    brushRound: {
      id: "brush-size",
      shape: "round",
      label: "Pincel Redondo",
      short: "RND",
      min: 1,
      max: 128,
      step: 1,
      unit: "px",
      defaultSize: 24,
      angle: 0,
      aspect: 1,
    },
    brushSquare: {
      id: "brush-size",
      shape: "square",
      label: "Pincel Quadrado",
      short: "SQR",
      min: 1,
      max: 128,
      step: 1,
      unit: "px",
      defaultSize: 24,
      angle: 0,
      aspect: 1,
    },
    brushCalligraphy: {
      id: "brush-size",
      shape: "calligraphy",
      label: "Pincel Caligráfico",
      short: "CAL",
      min: 2,
      max: 128,
      step: 1,
      unit: "px",
      defaultSize: 28,
      angle: -35,
      aspect: 0.32,
    },
    brushSpray: {
      id: "brush-size",
      shape: "spray",
      label: "Borrifador / Grão",
      short: "SPR",
      min: 4,
      max: 128,
      step: 1,
      unit: "px",
      defaultSize: 36,
      angle: 0,
      aspect: 1,
    },
  };

  function getPaintWs(ctx) {
    const ws = ctx?.ws || {};
    if (!Number.isFinite(ws.brushSize)) ws.brushSize = 24;
    if (!Number.isFinite(ws.flow)) ws.flow = 100;
    if (!Array.isArray(ws.strokes)) ws.strokes = [];
    return ws;
  }

  function getActiveVariantId(ctx) {
    const saved = ctx?.ws?.activeVariantByFamily?.pincelGroup;
    return BRUSH_SHAPES[saved] ? saved : "brushRound";
  }

  function getBrushSpec(ctx) {
    return BRUSH_SHAPES[getActiveVariantId(ctx)] || BRUSH_SHAPES.brushRound;
  }

  function getBrushSize(ctx) {
    const spec = getBrushSpec(ctx);
    const toolCtx = Core.getToolContext("pixel", "pintura");
    if (Number.isFinite(toolCtx.sliderValues?.[spec.id])) {
      return Math.max(spec.min, Math.min(spec.max, toolCtx.sliderValues[spec.id]));
    }
    const ws = getPaintWs(ctx);
    return Number.isFinite(ws.brushSize) ? ws.brushSize : spec.defaultSize;
  }

  function applyBrushSize(ctx, rawSize) {
    const spec = getBrushSpec(ctx);
    const size = Math.max(spec.min, Math.min(spec.max, Number(rawSize) || spec.defaultSize));
    const ws = getPaintWs(ctx);
    ws.brushSize = size;
    Core.setSliderValue("pixel", "pintura", spec.id, size);
    renderBrushSlider(ctx);
    ctx?.sync?.();
  }

  function getColor(ctx) {
    return ctx?.state?.activeColor || Core.state.activeColor || "#3d2d2d";
  }

  function stampDab(ctx, x, y, pressure = 1) {
    const ws = getPaintWs(ctx);
    const spec = getBrushSpec(ctx);
    const size = Math.max(1, getBrushSize(ctx) * (0.4 + 0.6 * Math.min(1, Math.max(0.2, pressure))));
    const color = getColor(ctx);

    const pxLayer = Core.findLayer("l-px-canvas");
    if (pxLayer) {
      pxLayer.payload = pxLayer.payload || {};
      pxLayer.payload.strokes = Array.isArray(pxLayer.payload.strokes) ? pxLayer.payload.strokes : [];
    }

    if (spec.shape === "spray") {
      const count = Math.max(8, Math.round(size * 0.65));
      const radius = size * 0.5;
      for (let i = 0; i < count; i++) {
        const r = radius * Math.sqrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        const dx = x + Math.cos(theta) * r;
        const dy = y + Math.sin(theta) * r;
        const dotSize = Math.max(1.2, size * 0.06);
        const dab = {
          x: dx,
          y: dy,
          size: dotSize,
          shape: "round",
          color,
          angle: 0,
          aspect: 1,
        };
        ws.strokes.push(dab);
        pxLayer?.payload?.strokes?.push(dab);
      }
      return;
    }

    const dab = {
      x,
      y,
      size,
      shape: spec.shape,
      color,
      angle: spec.angle,
      aspect: spec.aspect,
    };
    ws.strokes.push(dab);
    pxLayer?.payload?.strokes?.push(dab);
  }

  function stampStrokeLine(ctx, x0, y0, x1, y1, pressure = 1) {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const spacing = Math.max(1.5, getBrushSize(ctx) * 0.16);
    const steps = Math.max(1, Math.ceil(dist / spacing));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      stampDab(ctx, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, pressure);
    }
  }

  function drawDabOnCanvas(canvasCtx, dab) {
    const size = dab.size || dab.cellSize || 16;
    const half = size / 2;
    canvasCtx.save();
    canvasCtx.translate(dab.x, dab.y);
    if (dab.angle) {
      canvasCtx.rotate((dab.angle * Math.PI) / 180);
    }
    canvasCtx.fillStyle = dab.color || "#3d2d2d";

    if (dab.shape === "square") {
      canvasCtx.fillRect(-half, -half, size, size);
    } else if (dab.shape === "calligraphy") {
      const ry = Math.max(1, half * (dab.aspect || 0.32));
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

  function renderBrushSlider(ctx) {
    const rightBar = document.querySelector(".hud-right");
    const isPaintStage =
      Core.state.activeArea === "pixel" &&
      (Core.state.activeStageByArea?.pixel || "manipulacao") === "pintura";

    let panel = document.getElementById("robles-paint-brush-slider");

    if (!rightBar || !isPaintStage) {
      if (panel) panel.remove();
      return;
    }

    if (!panel) {
      panel = document.createElement("div");
      panel.id = "robles-paint-brush-slider";
      panel.className = "hud-pill";
      Object.assign(panel.style, {
        position: "fixed",
        right: "76px",
        top: "50%",
        transform: "translateY(-50%)",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        zIndex: "45",
      });
      rightBar.insertAdjacentElement("afterend", panel);
    }

    const spec = getBrushSpec(ctx);
    const size = getBrushSize(ctx);
    const toolCtx = Core.getToolContext("pixel", "pintura");
    const expanded = toolCtx.expandedSliderId === spec.id;

    panel.innerHTML = `
      <button type="button" class="tool-btn ${expanded ? "is-active" : ""}" data-paint-slider-toggle title="Tamanho do Pincel">
        <span style="font-size:10px;font-weight:700;">${spec.short}</span>
      </button>
      ${
        expanded
          ? `<div style="display:flex;align-items:center;gap:8px;padding-right:8px;">
              <span style="font-size:11px;font-weight:600;white-space:nowrap;">Tamanho</span>
              <input
                type="range"
                min="${spec.min}"
                max="${spec.max}"
                step="${spec.step}"
                value="${size}"
                data-paint-range
                style="width:128px;accent-color:currentColor;cursor:pointer;"
              />
              <span data-paint-readout style="font-size:11px;font-variant-numeric:tabular-nums;min-width:38px;text-align:right;">${size}${spec.unit}</span>
            </div>`
          : ""
      }
    `;

    panel.querySelector("[data-paint-slider-toggle]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      Core.setExpandedSlider("pixel", "pintura", spec.id);
      renderBrushSlider(ctx);
    });

    const range = panel.querySelector("[data-paint-range]");
    if (range) {
      range.addEventListener("input", (e) => {
        e.stopPropagation();
        const nextSize = Number(e.target.value);
        const readout = panel.querySelector("[data-paint-readout]");
        if (readout) readout.textContent = `${nextSize}${spec.unit}`;
        applyBrushSize(ctx, nextSize);
      });

      range.addEventListener("change", (e) => {
        e.stopPropagation();
        const nextSize = Number(e.target.value);
        applyBrushSize(ctx, nextSize);
        Core.recordHistory("pixel", `Pincel · ${nextSize}${spec.unit}`, {
          layerId: "l-px-canvas",
          stage: "pintura",
          params: { brushSize: nextSize },
        });
      });
    }
  }

  const brushTool = {
    id: "pincelGroup",
    submodes: ["pintura"],
    shortcut: "b",
    label: "Pincel · Formatos & Traço",
    description: "Pintura com pontas redonda, quadrada, caligráfica e borrifador.",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/><path d="M14.5 17.5 4.5 15"/></svg>`,
    variants: [
      {
        id: "brushRound",
        label: "Redondo",
        description: "Ponta circular clássica para preenchimento e traço uniforme.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7"/></svg>`,
        onAction(ctx) {
          getPaintWs(ctx);
          Core.setExpandedSlider("pixel", "pintura", BRUSH_SHAPES.brushRound.id);
          renderBrushSlider(ctx);
          ctx.sync?.();
        },
      },
      {
        id: "brushSquare",
        label: "Quadrado",
        description: "Ponta quadrada de arestas definidas para pixel e blocos.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5.5" y="5.5" width="13" height="13"/></svg>`,
        onAction(ctx) {
          getPaintWs(ctx);
          Core.setExpandedSlider("pixel", "pintura", BRUSH_SHAPES.brushSquare.id);
          renderBrushSlider(ctx);
          ctx.sync?.();
        },
      },
      {
        id: "brushCalligraphy",
        label: "Caligráfico",
        description: "Ponta elíptica chanfrada (-35°) para variação de espessura.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="8.5" ry="3.2" transform="rotate(-35 12 12)"/></svg>`,
        onAction(ctx) {
          getPaintWs(ctx);
          Core.setExpandedSlider("pixel", "pintura", BRUSH_SHAPES.brushCalligraphy.id);
          renderBrushSlider(ctx);
          ctx.sync?.();
        },
      },
      {
        id: "brushSpray",
        label: "Borrifador",
        description: "Jato pulverizado de micro-partículas ao redor do cursor.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="8" cy="9" r="1.2" fill="currentColor"/><circle cx="16" cy="9" r="1.2" fill="currentColor"/><circle cx="8" cy="15" r="1.2" fill="currentColor"/><circle cx="16" cy="15" r="1.2" fill="currentColor"/><circle cx="12" cy="6" r="1" fill="currentColor"/><circle cx="12" cy="18" r="1" fill="currentColor"/></svg>`,
        onAction(ctx) {
          getPaintWs(ctx);
          Core.setExpandedSlider("pixel", "pintura", BRUSH_SHAPES.brushSpray.id);
          renderBrushSlider(ctx);
          ctx.sync?.();
        },
      },
    ],
    onInit(ctx) {
      getPaintWs(ctx);
      renderBrushSlider(ctx);
    },
    onSelectFamily(ctx) {
      getPaintWs(ctx);
      renderBrushSlider(ctx);
    },
    onPointerDown(x, y, ctx, meta = {}) {
      const ws = getPaintWs(ctx);
      ws._lastPaintPos = { x, y };
      ws._hasStrokeInGesture = true;
      stampDab(ctx, x, y, meta?.pressure ?? 1);
      ctx.sync?.();
    },
    onPointerMove(x, y, ctx, _delta, meta = {}) {
      const ws = getPaintWs(ctx);
      if (!ws._lastPaintPos) return;
      stampStrokeLine(ctx, ws._lastPaintPos.x, ws._lastPaintPos.y, x, y, meta?.pressure ?? 1);
      ws._lastPaintPos = { x, y };
      ctx.sync?.();
    },
    onPointerUp(_x, _y, ctx) {
      const ws = getPaintWs(ctx);
      const spec = getBrushSpec(ctx);
      if (ws._hasStrokeInGesture) {
        Core.recordHistory("pixel", `${spec.label} · ${getBrushSize(ctx)}px`, {
          layerId: "l-px-canvas",
          stage: "pintura",
          params: { brushSize: getBrushSize(ctx) },
        });
      }
      ws._lastPaintPos = null;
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
        const spec = getBrushSpec(ctx);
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
        } else if (spec.shape === "calligraphy") {
          canvasCtx.beginPath();
          canvasCtx.ellipse(0, 0, half, Math.max(1, half * (spec.aspect || 0.32)), 0, 0, Math.PI * 2);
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

  Core.on("ui:update", () => renderBrushSlider({ ws: Core.state }));
  Core.on("stage:changed", () => renderBrushSlider({ ws: Core.state }));
  Core.on("area:changed", () => renderBrushSlider({ ws: Core.state }));
})();
