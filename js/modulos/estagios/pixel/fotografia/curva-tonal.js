(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  window.RoblesPixelTools = Array.isArray(window.RoblesPixelTools)
    ? window.RoblesPixelTools
    : [];

  const POPOVER_ID = "robles-curve-side-popover";

  const CHANNELS = {
    curveHighlights: {
      id: "curve-highlights",
      label: "Altas Luzes",
      short: "alt",
      key: "highlights",
      min: -100,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
    curveMidtones: {
      id: "curve-midtones",
      label: "Médios Tons",
      short: "med",
      key: "midtones",
      min: -100,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
    curveShadows: {
      id: "curve-shadows",
      label: "Sombras",
      short: "som",
      key: "shadows",
      min: -100,
      max: 100,
      step: 1,
      defaultValue: 0,
    },
  };

  let outsidePointerBound = false;
  let latestCtx = null;

  function hideCurvePopover() {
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

      const toolCtx = Core.getToolContext("pixel", "fotografia");
      if (toolCtx) {
        toolCtx.expandedSliderId = null;
      }
      hideCurvePopover();
      latestCtx?.sync?.();
    });
  }

  function getPopoverElement() {
    bindOutsideDismiss();
    let pop = document.getElementById(POPOVER_ID);
    if (!pop) {
      pop = document.createElement("div");
      pop.id = POPOVER_ID;
      pop.className = "robles-side-popover";
      pop.addEventListener("pointerdown", (e) => e.stopPropagation());
      pop.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
      document.body.appendChild(pop);
    }
    return pop;
  }

  function getCurveState(ctx) {
    const ws = ctx?.ws || Core.state || {};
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
    if (Number.isFinite(toolCtx?.sliderValues?.[spec.id])) {
      return toolCtx.sliderValues[spec.id];
    }
    const curve = getCurveState(ctx);
    return Number.isFinite(curve[spec.key]) ? curve[spec.key] : spec.defaultValue;
  }

  function isCurveActive(ctx) {
    const activeFamily =
      ctx?.ws?.activeFamilyId ||
      ctx?.ws?.activeFamilyByStage?.fotografia ||
      Core.state?.activeFamilyId;
    return (
      Core.state?.activeArea === "pixel" &&
      (Core.state?.activeStageByArea?.pixel || "manipulacao") === "fotografia" &&
      activeFamily === "toneCurveGroup"
    );
  }

  function applyCurveValue(ctx, rawValue, recordStep = false) {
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

    if (recordStep) {
      Core.recordHistory("pixel", `Curva Tonal · ${spec.label} ${value > 0 ? `+${value}` : value}`, {
        layerId: "l-px-canvas",
        stage: "fotografia",
        params: { ...curve },
      });
    }

    ctx?.sync?.();
    renderCurveSlider(ctx, false);
  }

  function renderCurveSlider(ctx, forceRebuild = false) {
    latestCtx = ctx || latestCtx;
    const activeCtx = latestCtx || { ws: Core.state };
    const toolCtx = Core.getToolContext("pixel", "fotografia");
    const spec = getSpec(activeCtx);
    const expanded = toolCtx?.expandedSliderId === spec.id;

    if (!isCurveActive(activeCtx) || !expanded) {
      hideCurvePopover();
      return;
    }

    const pop = getPopoverElement();
    const rightBar = document.querySelector(".hud-right");
    const anchorBtn = rightBar?.querySelector(
      `[data-px-variant="${getActiveVariant(activeCtx)}"], [data-pixel-variant="${getActiveVariant(activeCtx)}"]`
    );

    if (anchorBtn) {
      const rect = anchorBtn.getBoundingClientRect();
      const clampedTop = Math.max(
        135,
        Math.min(window.innerHeight - 145, rect.top + rect.height / 2)
      );
      pop.style.top = `${clampedTop}px`;
    } else {
      pop.style.top = "50%";
    }

    pop.style.display = "flex";
    pop.classList.remove("is-wide");

    const val = Math.round(getValue(activeCtx));
    const pct = Math.max(0, Math.min(100, ((val - spec.min) / (spec.max - spec.min)) * 100));
    const renderKey = `${spec.id}:${spec.short}`;

    if (!forceRebuild && pop._renderedKey === renderKey) {
      const track = pop.querySelector("#rsp-track");
      const valEl = pop.querySelector("#rsp-val-num");
      if (track && !pop._isDraggingTrack) {
        track.style.setProperty("--pct", `${pct}%`);
      }
      if (valEl && document.activeElement !== valEl && !pop._isDraggingTrack) {
        valEl.value = String(val);
      }
      return;
    }

    pop._renderedKey = renderKey;
    pop.innerHTML = `
      <div class="rsp-track" id="rsp-track" style="--pct:${pct}%"></div>
      <input type="number" class="rsp-val" id="rsp-val-num" min="${spec.min}" max="${spec.max}" step="${spec.step}" value="${val}" aria-label="${spec.label}">
      <span class="rsp-unit">${spec.short}</span>
    `;

    const track = pop.querySelector("#rsp-track");
    const valEl = pop.querySelector("#rsp-val-num");

    const applyRatio = (ratio, recordStep = false) => {
      const clamped = Math.max(0, Math.min(1, ratio));
      const nextVal = Math.round(spec.min + clamped * (spec.max - spec.min));
      const normPct = ((nextVal - spec.min) / (spec.max - spec.min)) * 100;
      track.style.setProperty("--pct", `${normPct}%`);
      valEl.value = String(nextVal);
      applyCurveValue(activeCtx, nextVal, recordStep);
    };

    const handlePointerY = (clientY) => {
      const rect = track.getBoundingClientRect();
      if (!rect.height) return;
      applyRatio((rect.bottom - clientY) / rect.height, false);
    };

    track.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      pop._isDraggingTrack = true;
      valEl?.classList.add("is-active");
      track.setPointerCapture(e.pointerId);
      handlePointerY(e.clientY);

      const onMove = (ev) => handlePointerY(ev.clientY);
      const onUp = (ev) => {
        pop._isDraggingTrack = false;
        valEl?.classList.remove("is-active");
        track.removeEventListener("pointermove", onMove);
        track.removeEventListener("pointerup", onUp);
        track.removeEventListener("pointercancel", onUp);
        const rect = track.getBoundingClientRect();
        if (rect.height) {
          const ratio = Math.max(0, Math.min(1, (rect.bottom - ev.clientY) / rect.height));
          const finalVal = Math.round(spec.min + ratio * (spec.max - spec.min));
          applyCurveValue(activeCtx, finalVal, true);
        }
      };

      track.addEventListener("pointermove", onMove);
      track.addEventListener("pointerup", onUp);
      track.addEventListener("pointercancel", onUp);
    };

    valEl.onchange = () => {
      const num = Number(valEl.value);
      if (!Number.isFinite(num)) {
        valEl.value = String(getValue(activeCtx));
        return;
      }
      const clamped = Math.max(spec.min, Math.min(spec.max, Math.round(num)));
      const pctNow = ((clamped - spec.min) / (spec.max - spec.min)) * 100;
      track.style.setProperty("--pct", `${pctNow}%`);
      valEl.value = String(clamped);
      applyCurveValue(activeCtx, clamped, true);
    };
  }

  function openChannelSlider(ctx, channelKey) {
    if (ctx?.ws) {
      ctx.ws.activeFamilyId = "toneCurveGroup";
      ctx.ws.activeVariantByFamily = {
        ...(ctx.ws.activeVariantByFamily || {}),
        toneCurveGroup: channelKey,
      };
    }
    const spec = CHANNELS[channelKey] || CHANNELS.curveHighlights;
    const toolCtx = Core.getToolContext("pixel", "fotografia");
    const alreadyOpen = toolCtx?.expandedSliderId === spec.id && isCurveActive(ctx);
    Core.setExpandedSlider("pixel", "fotografia", alreadyOpen ? null : spec.id);
    applyCurveValue(ctx, getValue(ctx), false);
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
          openChannelSlider(ctx, "curveHighlights");
        },
      },
      {
        id: "curveMidtones",
        label: "Médios Tons",
        description: "Desloca o ponto central da curva tonal.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M4 19L12 12L20 5"/></svg>`,
        onAction(ctx) {
          openChannelSlider(ctx, "curveMidtones");
        },
      },
      {
        id: "curveShadows",
        label: "Sombras",
        description: "Controla a base da curva tonal.",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7" cy="17" r="3"/><path d="M7 17C11 14 14 6 20 5"/></svg>`,
        onAction(ctx) {
          openChannelSlider(ctx, "curveShadows");
        },
      },
    ],
    onInit(ctx) {
      getCurveState(ctx);
      renderCurveSlider(ctx, true);
    },
    onSelectFamily(ctx) {
      getCurveState(ctx);
      renderCurveSlider(ctx, true);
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

  Core.on("ui:update", () => renderCurveSlider({ ws: Core.state }, false));
  Core.on("stage:changed", () => renderCurveSlider({ ws: Core.state }, true));
  Core.on("area:changed", () => renderCurveSlider({ ws: Core.state }, true));
})();