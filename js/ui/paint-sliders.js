(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  const STACK_ID = "robles-paint-left-sliders";

  const SLIDERS = {
    size: {
      key: "size",
      label: "Tamanho",
      unit: "px",
      min: 2,
      max: 160,
      defaultValue: 28,
      stateKey: "paintSize",
      toolSliderKey: "brush-size",
    },
    opacity: {
      key: "opacity",
      label: "Opacidade",
      unit: "%",
      min: 5,
      max: 100,
      defaultValue: 100,
      stateKey: "paintOpacity",
      toolSliderKey: "brush-opacity",
    },
  };

  let domObserverBound = false;

  function clampVal(val, cfg) {
    const n = Number(val);
    if (!Number.isFinite(n)) return cfg.defaultValue;
    return Math.max(cfg.min, Math.min(cfg.max, Math.round(n)));
  }

  function getWs() {
    const ws = Core.state || {};
    if (!Number.isFinite(ws.paintSize)) {
      ws.paintSize = clampVal(ws.eraserSize ?? SLIDERS.size.defaultValue, SLIDERS.size);
    }
    if (!Number.isFinite(ws.paintOpacity)) {
      ws.paintOpacity = SLIDERS.opacity.defaultValue;
    }
    ws.eraserSize = ws.paintSize;
    return ws;
  }

  function isPaintStageActive() {
    const area = Core.state?.activeArea || "pixel";
    const stage =
      Core.state?.activeStageByArea?.pixel ||
      Core.state?.activeStage ||
      "pintura";
    return area === "pixel" && (stage === "pintura" || stage === "paint");
  }

  function getValue(key) {
    const cfg = SLIDERS[key];
    const ws = getWs();
    const toolCtx = Core.getToolContext?.("pixel", "pintura");
    const v = Number.isFinite(ws[cfg.stateKey])
      ? ws[cfg.stateKey]
      : toolCtx?.sliderValues?.[cfg.toolSliderKey];
    return clampVal(v, cfg);
  }

  function setValue(key, rawVal, record = false) {
    const cfg = SLIDERS[key];
    const ws = getWs();
    const val = clampVal(rawVal, cfg);

    ws[cfg.stateKey] = val;
    if (key === "size") ws.eraserSize = val;

    const toolCtx = Core.getToolContext?.("pixel", "pintura");
    if (toolCtx) {
      toolCtx.sliderValues = toolCtx.sliderValues || {};
      toolCtx.sliderValues[cfg.toolSliderKey] = val;
    }

    if (record && typeof Core.recordHistory === "function") {
      Core.recordHistory("pixel", `${cfg.label} · ${val}${cfg.unit}`, {
        layerId: "l-px-canvas",
        stage: "pintura",
        params: {
          paintSize: getValue("size"),
          paintOpacity: getValue("opacity"),
        },
      });
    }

    updateSlidersVisual();
    Core.emit?.("ui:update");
  }

  function createSliderItem(key) {
    const cfg = SLIDERS[key];
    const card = document.createElement("div");
    card.className = "rpro-seg-card";
    card.dataset.paintSlider = key;
    card.title = `${cfg.label} (Pincel, Borrar e Borracha)`;
    card.setAttribute("aria-label", cfg.label);

    card.innerHTML = `
      <div class="rsp-track rpro-seg-track" data-rail></div>
      <div class="rsp-val-wrap rpro-seg-chip"><span class="rsp-val" data-val></span></div>
      <span class="rsp-unit rpro-seg-unit">${cfg.unit}</span>
    `;

    const rail = card.querySelector("[data-rail]");

    const applyClientY = (clientY, record = false) => {
      const rect = rail.getBoundingClientRect();
      if (!rect.height) return;
      const ratio = Math.max(0, Math.min(1, (rect.bottom - clientY) / rect.height));
      const next = cfg.min + ratio * (cfg.max - cfg.min);
      setValue(key, next, record);
    };

    rail.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      card.classList.add("is-active");
      rail.setPointerCapture?.(e.pointerId);
      applyClientY(e.clientY, false);

      const onMove = (ev) => applyClientY(ev.clientY, false);
      const onUp = (ev) => {
        applyClientY(ev.clientY, true);
        card.classList.remove("is-active");
        rail.releasePointerCapture?.(ev.pointerId);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });

    return card;
  }

  function ensureStackInLeftHud() {
    const leftBar = document.querySelector(".hud-left");
    if (!leftBar) return null;

    let stack = document.getElementById(STACK_ID);
    if (!stack) {
      stack = document.createElement("div");
      stack.id = STACK_ID;
      stack.className = "rpro-left-sliders-stack";
      stack.appendChild(createSliderItem("size"));
      stack.appendChild(createSliderItem("opacity"));
    }

    const eraserAnchor = leftBar.querySelector(
      '[data-tool="borrachaGroup"], [data-px-tool="borrachaGroup"], [data-pixel-tool="borrachaGroup"], [data-eraser], [data-tool*="eraser" i], [data-tool*="borracha" i]'
    );

    if (eraserAnchor && eraserAnchor.parentElement === leftBar) {
      if (eraserAnchor.nextElementSibling !== stack) {
        eraserAnchor.insertAdjacentElement("afterend", stack);
      }
    } else if (stack.parentElement !== leftBar) {
      leftBar.appendChild(stack);
    }

    return stack;
  }

  function updateSlidersVisual() {
    const stack = ensureStackInLeftHud();
    if (!stack) return;

    if (!isPaintStageActive()) {
      stack.style.display = "none";
      return;
    }

    stack.style.display = "flex";

    ["size", "opacity"].forEach((key) => {
      const cfg = SLIDERS[key];
      const val = getValue(key);
      const ratio = Math.max(0, Math.min(1, (val - cfg.min) / (cfg.max - cfg.min)));
      const pct = ratio * 100;
      const el = stack.querySelector(`[data-paint-slider="${key}"]`);
      if (!el) return;
      const rail = el.querySelector("[data-rail]");
      if (rail) {
        rail.style.setProperty("--pct", `${pct.toFixed(1)}%`);
      }
      const valEl = el.querySelector("[data-val]");
      if (valEl) valEl.textContent = String(val);
    });
  }

  function bindObserver() {
    if (domObserverBound || !document.body) return;
    domObserverBound = true;
    let frame = 0;
    const obs = new MutationObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const leftBar = document.querySelector(".hud-left");
        const stack = document.getElementById(STACK_ID);
        if (leftBar && (!stack || stack.parentElement !== leftBar)) {
          updateSlidersVisual();
        }
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  getWs();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bindObserver();
      updateSlidersVisual();
    });
  } else {
    bindObserver();
    updateSlidersVisual();
  }

  Core.on?.("ui:update", updateSlidersVisual);
  Core.on?.("stage:changed", updateSlidersVisual);
  Core.on?.("area:changed", updateSlidersVisual);

  window.RoblesPaintSliders = {
    getSize: () => getValue("size"),
    getOpacity: () => getValue("opacity") / 100,
    getOpacityPercent: () => getValue("opacity"),
    setSize: (v, rec = false) => setValue("size", v, rec),
    setOpacityPercent: (v, rec = false) => setValue("opacity", v, rec),
    sync: updateSlidersVisual,
  };
})();