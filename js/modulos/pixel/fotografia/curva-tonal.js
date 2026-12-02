(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  window.RoblesPixelTools = Array.isArray(window.RoblesPixelTools)
    ? window.RoblesPixelTools
    : [];

  const CHANNELS = {
    curveHighlights: {
      id: "curve-highlights",
      label: "Altas Luzes",
      short: "ALT",
      key: "highlights",
      min: -100,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
    curveMidtones: {
      id: "curve-midtones",
      label: "Médios Tons",
      short: "MED",
      key: "midtones",
      min: -100,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
    curveShadows: {
      id: "curve-shadows",
      label: "Sombras",
      short: "SOM",
      key: "shadows",
      min: -100,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
  };

  function getCurveState(ctx) {
    const ws = ctx?.ws || {};
    if (!ws.toneCurve) {
      ws.toneCurve = {
        highlights: 0,
        midtones: 0,
        shadows: 0,
      };
    }
    return ws.toneCurve;
  }

  function getActiveVariant(ctx) {
    const saved = ctx?.ws?.activeVariantByFamily?.toneCurveGroup;
    return CHANNELS[saved] ? saved : "curveHighlights";
  }

  function getSpec(ctx) {
    return CHANNELS[getActiveVariant(ctx)] || CHANNELS.curveHighlights;
  }

  function getValue(ctx) {
    const spec = getSpec(ctx);
    const toolCtx = Core.getToolContext("pixel", "fotografia");
    if (Number.isFinite(toolCtx.sliderValues?.[spec.id])) {
      return toolCtx.sliderValues[spec.id];
    }
    const curve = getCurveState(ctx);
    return Number.isFinite(curve[spec.key]) ? curve[spec.key] : spec.defaultValue;
  }

  function applyCurveValue(ctx, rawValue) {
    const spec = getSpec(ctx);
    const value = Math.max(spec.min, Math.min(spec.max, Number(rawValue) || 0));
    const curve = getCurveState(ctx);
    curve[spec.key] = value;

    Core.setSliderValue("pixel", "fotografia", spec.id, value);

    const pxLayer = Core.findLayer("l-px-canvas");
    if (pxLayer) {
      pxLayer.payload = {
        ...(pxLayer.payload || {}),
        toneCurve: { ...curve },
      };
      pxLayer.dirty = true;
    }

    ctx?.sync?.();
    renderCurveSlider(ctx);
  }

  function renderCurveSlider(ctx) {
    const rightBar = document.querySelector(".hud-right");
    const isActiveStage =
      Core.state.activeArea === "pixel" &&
      (Core.state.activeStageByArea?.pixel || "manipulacao") === "fotografia";

    let panel = document.getElementById("robles-tone-curve-slider");

    if (!rightBar || !isActiveStage) {
      if (panel) panel.remove();
      return;
    }

    if (!panel) {
      panel = document.createElement("div");
      panel.id = "robles-tone-curve-slider";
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

    const spec = getSpec(ctx);
    const val = getValue(ctx);
    const toolCtx = Core.getToolContext("pixel", "fotografia");
    const expanded = toolCtx.expandedSliderId === spec.id;

    panel.innerHTML = `
      <button type="button" class="tool-btn ${expanded ? "is-active" : ""}" data-curve-slider-toggle title="${spec.label}">
        <span style="font-size:10px;font-weight:700;">${spec.short}</span>
      </button>
      ${
        expanded
          ? `<div style="display:flex;align-items:center;gap:8px;padding-right:8px;">
              <span style="font-size:11px;font-weight:600;white-space:nowrap;">${spec.label}</span>
              <input type="range" min="${spec.min}" max="${spec.max}" step="${spec.step}" value="${val}" data-curve-range style="width:124px;accent-color:currentColor;cursor:pointer;" />
              <span data-curve-readout style="font-size:11px;font-variant-numeric:tabular-nums;min-width:34px;text-align:right;">${val > 0 ? `+${val}` : val}</span>
            </div>`
          : ""
      }
    `;

    panel.querySelector("[data-curve-slider-toggle]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      Core.setExpandedSlider("pixel", "fotografia", spec.id);
      renderCurveSlider(ctx);
    });

    const input = panel.querySelector("[data-curve-range]");
    if (input) {
      input.addEventListener("input", (e) => {
        e.stopPropagation();
        const next = Number(e.target.value);
        const readout = panel.querySelector("[data-curve-readout]");
        if (readout) readout.textContent = `${next > 0 ? `+${next}` : next}`;
        applyCurveValue(ctx, next);
      });

      input.addEventListener("change", (e) => {
        e.stopPropagation();
        const next = Number(e.target.value);
        applyCurveValue(ctx, next);
        Core.recordHistory("pixel", `Curva Tonal · ${spec.label} ${next > 0 ? `+${next}` : next}`, {
          layerId: "l-px-canvas",
          stage: "fotografia",
          params: { ...getCurveState(ctx) },
        });
      });
    }
  }

  const toneCurveTool = {
    id: "toneCurveGroup",
    submodes: ["fotografia"],
    shortcut: "c",
    label: "Curva Tonal",
    description: "Ajuste fino de altas luzes, médios tons e sombras.",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M4 19C9 18 11 7 20 5"/></svg>`,
    variants: [
      {
        id: "curveHighlights",
        label: "Altas Luzes",
        description: "Controla o topo da curva tonal.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="17" cy="7" r="3"/><path d="M4 19C10 18 13 10 17 7"/></svg>`,
        onAction(ctx) {
          Core.setExpandedSlider("pixel", "fotografia", CHANNELS.curveHighlights.id);
          applyCurveValue(ctx, getValue(ctx));
        },
      },
      {
        id: "curveMidtones",
        label: "Médios Tons",
        description: "Desloca o ponto central da curva tonal.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M4 19L12 12L20 5"/></svg>`,
        onAction(ctx) {
          Core.setExpandedSlider("pixel", "fotografia", CHANNELS.curveMidtones.id);
          applyCurveValue(ctx, getValue(ctx));
        },
      },
      {
        id: "curveShadows",
        label: "Sombras",
        description: "Controla a base da curva tonal.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7" cy="17" r="3"/><path d="M7 17C11 14 14 6 20 5"/></svg>`,
        onAction(ctx) {
          Core.setExpandedSlider("pixel", "fotografia", CHANNELS.curveShadows.id);
          applyCurveValue(ctx, getValue(ctx));
        },
      },
    ],
    onInit(ctx) {
      getCurveState(ctx);
      renderCurveSlider(ctx);
    },
    onSelectFamily(ctx) {
      getCurveState(ctx);
      renderCurveSlider(ctx);
    },
    renderOverlay(canvasCtx, ctx) {
      const curve = getCurveState(ctx);
      const pxLayer = Core.findLayer("l-px-canvas");
      const strokes = Array.isArray(pxLayer?.payload?.strokes) ? pxLayer.payload.strokes : [];
      const cellSize = pxLayer?.payload?.cellSize || 16;

      const brightness = 1 + (curve.highlights * 0.45 + curve.midtones * 0.55) / 140;
      const contrast = 1 + (curve.highlights - curve.shadows) / 160;

      canvasCtx.save();
      canvasCtx.filter = `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})`;
      strokes.forEach((st) => {
        canvasCtx.fillStyle = st.color || "#22c55e";
        canvasCtx.fillRect(st.x, st.y, cellSize, cellSize);
      });
      canvasCtx.restore();
    },
  };

  if (!window.RoblesPixelTools.some((t) => t && t.id === toneCurveTool.id)) {
    window.RoblesPixelTools.push(toneCurveTool);
  }

  Core.on("ui:update", () => renderCurveSlider({ ws: Core.state }));
  Core.on("stage:changed", () => renderCurveSlider({ ws: Core.state }));
  Core.on("area:changed", () => renderCurveSlider({ ws: Core.state }));
})();
