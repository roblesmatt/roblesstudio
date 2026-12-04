(() => {
  window.RoblesPixelTools = window.RoblesPixelTools || [];

  const getIcon = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  const POPOVER_ID = "robles-pixel-side-popover";
  const MANIP_STAGES = new Set(["manipulation", "manipulacao"]);

  let outsideClickBound = false;
  let latestToolCtx = null;

  function isManipulationStage(ctx) {
    const area = ctx?.core?.state?.activeArea || window.RoblesCore?.state?.activeArea;
    const stage =
      ctx?.state?.submode ||
      window.RoblesCore?.state?.activeStageByArea?.pixel ||
      "manipulacao";
    return area === "pixel" && MANIP_STAGES.has(stage);
  }

  function hidePopover() {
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
        node.matches(".hud-right, .hud-right [data-px-variant], .hud-right [data-pixel-variant], .hud-right [data-area-variant]")
      ) {
        return true;
      }
    }
    const target = event.target;
    if (!target || !(target instanceof Element)) return false;
    return Boolean(
      (pop && pop.contains(target)) ||
        target.closest(".hud-right, .hud-right [data-px-variant], .hud-right [data-pixel-variant], .hud-right [data-area-variant]")
    );
  }

  function bindOutsideClickDismiss() {
    if (outsideClickBound) return;
    outsideClickBound = true;

    document.addEventListener("click", (e) => {
      const pop = document.getElementById(POPOVER_ID);
      if (!pop || pop.style.display === "none") return;
      if (pop._isDraggingTrack || pop._ignoreNextOutsideClick) {
        pop._ignoreNextOutsideClick = false;
        return;
      }
      if (isInsideProtectedElement(e, pop)) return;

      if (latestToolCtx?.state) {
        latestToolCtx.state._pxLiquifyPopoverMode = null;
      }
      hidePopover();
      latestToolCtx?.sync?.();
    });
  }

  function ensurePopover() {
    bindOutsideClickDismiss();
    let pop = document.getElementById(POPOVER_ID);
    if (!pop) {
      pop = document.createElement("div");
      pop.id = POPOVER_ID;
      pop.className = "robles-pixel-side-popover";
      pop.addEventListener("pointerdown", (e) => e.stopPropagation());
      pop.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
      document.body.appendChild(pop);
    }
    return pop;
  }

  function ensureLiquifyState(ctx) {
    const pWs = ctx.workspaces?.manipulacao || ctx.workspaces?.manipulation || ctx.ws;
    if (!pWs) return null;
    if (!Number.isFinite(pWs.liquifyBrushSize)) pWs.liquifyBrushSize = 48;
    if (!Number.isFinite(pWs.liquifyPressure)) pWs.liquifyPressure = 55;
    if (!Number.isFinite(pWs.liquifyDensity)) pWs.liquifyDensity = 60;
    if (!pWs.liquifyMode) pWs.liquifyMode = "forward";
    return pWs;
  }

  function isLiquifyInManipulation(ctx) {
    return isManipulationStage(ctx) && ctx?.ws?.activeFamilyId === "pxLiquifyGroup";
  }

  function syncLiquifyPopover(ctx, forceRebuild = false) {
    latestToolCtx = ctx;
    const mode = ctx?.state?._pxLiquifyPopoverMode;

    if (!mode || !isLiquifyInManipulation(ctx)) {
      if (ctx?.state) ctx.state._pxLiquifyPopoverMode = null;
      hidePopover();
      return;
    }

    const pWs = ensureLiquifyState(ctx);
    if (!pWs) return;

    const pop = ensurePopover();
    const rightBar = document.querySelector(".hud-right");
    const variantMap = {
      size: "pxLiquifyBrush",
      pressure: "pxLiquifyPressure",
    };

    const anchor = rightBar?.querySelector(
      `[data-px-variant="${variantMap[mode] || ""}"], [data-pixel-variant="${variantMap[mode] || ""}"], [data-area-variant="${variantMap[mode] || ""}"]`
    );
    if (anchor) {
      const rect = anchor.getBoundingClientRect();
      const clampedTop = Math.max(135, Math.min(window.innerHeight - 145, rect.top + rect.height / 2));
      pop.style.top = `${clampedTop}px`;
    } else {
      pop.style.top = "50%";
    }
    pop.style.display = "flex";

    const sliderConfigs = {
      size: {
        unit: "PX",
        min: 8,
        max: 220,
        step: 1,
        val: Math.round(pWs.liquifyBrushSize),
        apply: (ratio) => {
          const next = Math.round(8 + ratio * 212);
          pWs.liquifyBrushSize = next;
          return next;
        },
      },
      pressure: {
        unit: "%",
        min: 1,
        max: 100,
        step: 1,
        val: Math.round(pWs.liquifyPressure),
        apply: (ratio) => {
          const next = Math.round(1 + ratio * 99);
          pWs.liquifyPressure = next;
          return next;
        },
      },
    };

    const cfg = sliderConfigs[mode];
    if (!cfg) return;

    const renderKey = `${mode}:${pWs.liquifyMode}:${Math.round(pWs.liquifyDensity)}`;
    const pct = Math.max(0, Math.min(100, ((cfg.val - cfg.min) / (cfg.max - cfg.min)) * 100));

    if (!forceRebuild && pop._renderedKey === renderKey && !pop.classList.contains("is-wide")) {
      const track = pop.querySelector("#rsp-track");
      const valEl = pop.querySelector("#rsp-val-num");
      if (track && !pop._isDraggingTrack) track.style.setProperty("--pct", `${pct}%`);
      if (valEl && document.activeElement !== valEl && !pop._isDraggingTrack) {
        valEl.value = String(cfg.val);
      }
      return;
    }

    pop._renderedKey = renderKey;
    pop.classList.remove("is-wide");

    const modeLabels = {
      forward: "EMP",
      bloat: "INF",
      pucker: "ENC",
    };

    const actionChip =
      mode === "size"
        ? `<button type="button" class="rsp-chip" id="rsp-liq-mode">${modeLabels[pWs.liquifyMode] || "EMP"}</button>`
        : `<button type="button" class="rsp-chip" id="rsp-liq-density">D:${Math.round(pWs.liquifyDensity)}</button>`;

    pop.innerHTML = `
      <input type="number" class="rsp-val" id="rsp-val-num" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${cfg.val}" aria-label="Valor ${cfg.unit}">
      <div class="rsp-unit">${cfg.unit}</div>
      <div class="rsp-track" id="rsp-track" style="--pct:${pct}%"></div>
      ${actionChip}
    `;

    const track = pop.querySelector("#rsp-track");
    const valEl = pop.querySelector("#rsp-val-num");

    const applyRatio = (ratio) => {
      const clamped = Math.max(0, Math.min(1, ratio));
      track.style.setProperty("--pct", `${clamped * 100}%`);
      valEl.value = String(cfg.apply(clamped));
      ctx.sync?.();
    };

    const updateFromClientY = (clientY) => {
      const rect = track.getBoundingClientRect();
      if (!rect.height) return;
      applyRatio((rect.bottom - clientY) / rect.height);
    };

    track.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      pop._isDraggingTrack = true;
      pop._ignoreNextOutsideClick = true;
      ctx.snapshot?.();
      track.setPointerCapture(e.pointerId);
      updateFromClientY(e.clientY);

      const onMove = (ev) => updateFromClientY(ev.clientY);
      const onUp = () => {
        pop._isDraggingTrack = false;
        track.removeEventListener("pointermove", onMove);
        track.removeEventListener("pointerup", onUp);
        track.removeEventListener("pointercancel", onUp);
        setTimeout(() => {
          pop._ignoreNextOutsideClick = false;
        }, 0);
      };

      track.addEventListener("pointermove", onMove);
      track.addEventListener("pointerup", onUp);
      track.addEventListener("pointercancel", onUp);
    };

    valEl.onchange = () => {
      const num = Number(valEl.value);
      if (!Number.isFinite(num)) {
        valEl.value = String(cfg.val);
        return;
      }
      ctx.snapshot?.();
      applyRatio((num - cfg.min) / (cfg.max - cfg.min));
    };

    const modeBtn = pop.querySelector("#rsp-liq-mode");
    if (modeBtn) {
      modeBtn.onclick = (e) => {
        e.stopPropagation();
        const order = ["forward", "bloat", "pucker"];
        pWs.liquifyMode = order[(order.indexOf(pWs.liquifyMode) + 1) % order.length];
        syncLiquifyPopover(ctx, true);
        ctx.sync?.();
      };
    }

    const densityBtn = pop.querySelector("#rsp-liq-density");
    if (densityBtn) {
      densityBtn.onclick = (e) => {
        e.stopPropagation();
        const steps = [25, 50, 75, 100];
        pWs.liquifyDensity = steps[(steps.indexOf(pWs.liquifyDensity) + 1) % steps.length];
        syncLiquifyPopover(ctx, true);
        ctx.sync?.();
      };
    }
  }

  function toggleLiquifyMode(ctx, nextMode) {
    if (!isManipulationStage(ctx)) {
      if (ctx?.state) ctx.state._pxLiquifyPopoverMode = null;
      hidePopover();
      return;
    }
    if (ctx.ws) ctx.ws.activeFamilyId = "pxLiquifyGroup";
    ctx.state._pxLiquifyPopoverMode = ctx.state._pxLiquifyPopoverMode === nextMode ? null : nextMode;
    syncLiquifyPopover(ctx, true);
    ctx.sync?.();
  }

  const pxLiquifyFamily = {
    id: "pxLiquifyGroup",
    shortcut: "w",
    submodes: ["manipulacao", "manipulation"],
    order: 2,
    label: "Liquefazer",
    description: "Deformação orgânica de pixels no estilo Liquify do Photoshop (Empurrar, Inflar e Encolher).",
    preview: "",

    onSelectFamily(ctx) {
      ensureLiquifyState(ctx);
      if (ctx.state) ctx.state._pxLiquifyPopoverMode = null;
      hidePopover();
    },

    variants: [
      {
        id: "pxLiquifyBrush",
        label: "Pincel Liquefazer · Slider Diâmetro (PX)",
        description: "Ajusta o diâmetro do pincel e alterna entre Empurrar, Inflar e Encolher.",
        preview: "",
        icon: getIcon(
          "pxLiquifyBrush",
          "pixel",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8" stroke-dasharray="3 2"/><path d="M9 12c1.5-2 4.5-2 6 0"/></svg>`
        ),
        onAction(ctx) {
          toggleLiquifyMode(ctx, "size");
        },
      },
      {
        id: "pxLiquifyPressure",
        label: "Pressão do Pincel · Slider Avançado (%)",
        description: "Controla a força da deformação e a densidade da malha na régua lateral.",
        preview: "",
        icon: getIcon(
          "pxLiquifyPressure",
          "pixel",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v18M6 9l6-6 6 6M6 15l6 6 6-6"/></svg>`
        ),
        onAction(ctx) {
          toggleLiquifyMode(ctx, "pressure");
        },
      },
    ],

    onPointerDown(x, y, ctx) {
      if (!isManipulationStage(ctx)) return;
      const pWs = ensureLiquifyState(ctx);
      if (!pWs) return;
      ctx.snapshot?.();
      ctx.state._pxLiquifyDrag = {
        x,
        y,
        lastX: x,
        lastY: y,
        active: true,
      };
      ctx.sync?.();
    },

    onPointerMove(x, y, ctx) {
      if (!isManipulationStage(ctx)) return;
      const drag = ctx.state._pxLiquifyDrag;
      const pWs = ensureLiquifyState(ctx);
      if (!drag || !pWs) return;
      const dx = x - drag.lastX;
      const dy = y - drag.lastY;
      drag.x = x;
      drag.y = y;
      drag.lastX = x;
      drag.lastY = y;

      ctx.applyLiquifyStroke?.({
        x,
        y,
        dx,
        dy,
        radius: pWs.liquifyBrushSize / 2,
        pressure: pWs.liquifyPressure / 100,
        density: pWs.liquifyDensity / 100,
        mode: pWs.liquifyMode,
      });
      ctx.sync?.();
    },

    onPointerUp(_x, _y, ctx) {
      if (!ctx.state?._pxLiquifyDrag) return;
      ctx.state._pxLiquifyDrag = null;
      ctx.sync?.();
    },

    renderOverlay(ctx, toolCtx) {
      if (!isLiquifyInManipulation(toolCtx)) {
        if (toolCtx?.state) toolCtx.state._pxLiquifyPopoverMode = null;
        hidePopover();
        return;
      }

      syncLiquifyPopover(toolCtx, false);
      const pWs = ensureLiquifyState(toolCtx);
      const drag = toolCtx.state?._pxLiquifyDrag;
      if (!pWs || !drag) return;

      const r = pWs.liquifyBrushSize / 2;
      ctx.save();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.8)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(drag.x, drag.y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(drag.x, drag.y, r * (pWs.liquifyPressure / 100), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    },
  };

  window.RoblesPixelTools = window.RoblesPixelTools.filter((t) => t && t.id !== "pxLiquifyGroup");
  window.RoblesPixelTools.push(pxLiquifyFamily);

  window.RoblesCore?.on?.("stage:changed", () => {
    if (!isManipulationStage({ core: window.RoblesCore })) {
      hidePopover();
    }
  });
  window.RoblesCore?.on?.("area:changed", () => {
    if (!isManipulationStage({ core: window.RoblesCore })) {
      hidePopover();
    }
  });
})();
