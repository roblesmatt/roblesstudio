(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;
  const COLOR_COLLECTIONS_STORAGE_KEY = "roblesstudio.global-color-collections.v1";
  const DEFAULT_PINNED_COLORS = ["#3d2d2d", "#38bdf8", "#22c55e", "#f59e0b", "#ef4444", "#CEC8B8"];
  const MAX_RECENT_COLORS = 8;
  const MAX_PINNED_COLORS = 12;

  function getGlobalColor(target) {
    const settings = Core.state?.globalToolSettings || {};
    return (
      settings[target === "stroke" ? "strokeColor" : "fillColor"] ||
      Core.state?.activeColor ||
      Core.state?.style?.fill ||
      Core.state?.settings?.activeColor ||
      "#3F3F37"
    );
  }

  function getActiveColorSwatch() {
    const target = Core.state?.globalToolSettings?.colorTarget === "stroke" ? "stroke" : "fill";
    return getGlobalColor(target);
  }

  function normalizeHex(value) {
    let hex = String(value || "").trim().replace(/^#/, "");
    if (/^[\da-f]{3}$/i.test(hex)) hex = hex.split("").map((digit) => digit + digit).join("");
    return /^[\da-f]{6}$/i.test(hex) ? `#${hex.toUpperCase()}` : null;
  }

  function hexToRgb(hex) {
    const normalized = normalizeHex(hex);
    if (!normalized) return null;
    const value = Number.parseInt(normalized.slice(1), 16);
    return { r: value >> 16, g: (value >> 8) & 255, b: value & 255 };
  }

  function rgbToHex({ r, g, b }) {
    return `#${[r, g, b].map((value) => Math.round(value).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  }

  function rgbToHsv({ r, g, b }) {
    const red = r / 255, green = g / 255, blue = b / 255;
    const max = Math.max(red, green, blue), min = Math.min(red, green, blue);
    const delta = max - min;
    let h = 0;
    if (delta) {
      if (max === red) h = 60 * (((green - blue) / delta) % 6);
      else if (max === green) h = 60 * ((blue - red) / delta + 2);
      else h = 60 * ((red - green) / delta + 4);
    }
    return { h: (h + 360) % 360, s: max ? (delta / max) * 100 : 0, v: max * 100 };
  }

  function hsvToRgb({ h, s, v }) {
    const hue = ((Number(h) % 360) + 360) % 360;
    const saturation = Number(s) / 100, brightness = Number(v) / 100;
    const channel = (offset) => {
      const k = (offset + hue / 60) % 6;
      return 255 * (brightness - brightness * saturation * Math.max(0, Math.min(k, 4 - k, 1)));
    };
    return { r: channel(5), g: channel(3), b: channel(1) };
  }

  function normalizeColorList(values, limit) {
    if (!Array.isArray(values)) return [];
    return [...new Set(values.map(normalizeHex).filter(Boolean))].slice(0, limit);
  }

  function readColorCollections() {
    try {
      const raw = window.localStorage.getItem(COLOR_COLLECTIONS_STORAGE_KEY);
      const stored = raw ? JSON.parse(raw) : {};
      const data = stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
      return {
        recent: normalizeColorList(data.recent, MAX_RECENT_COLORS),
        pinned: raw === null
          ? normalizeColorList(DEFAULT_PINNED_COLORS, MAX_PINNED_COLORS)
          : normalizeColorList(data.pinned, MAX_PINNED_COLORS),
        storageError: false,
      };
    } catch (error) {
      console.error("Não foi possível carregar as cores salvas.", error);
      return { recent: [], pinned: [], storageError: true };
    }
  }

  function writeColorCollections(collections) {
    try {
      window.localStorage.setItem(COLOR_COLLECTIONS_STORAGE_KEY, JSON.stringify({
        recent: normalizeColorList(collections.recent, MAX_RECENT_COLORS),
        pinned: normalizeColorList(collections.pinned, MAX_PINNED_COLORS),
      }));
      return true;
    } catch (error) {
      console.error("Não foi possível salvar as cores.", error);
      return false;
    }
  }

  function setColorCollectionMessage(panel, message, isError = false) {
    const status = panel.querySelector("[data-color-collection-status]");
    if (!status) return;
    status.textContent = message;
    status.hidden = !message;
    status.classList.toggle("is-error", isError);
  }

  function renderColorCollections(panel, selectColor) {
    const collections = readColorCollections();
    const pinnedContainer = panel.querySelector("[data-pinned-colors]");
    const recentContainer = panel.querySelector("[data-recent-colors]");
    const pinButton = panel.querySelector("[data-pin-current]");
    const activeHex = normalizeHex(getActiveColorSwatch());
    const isPinned = collections.pinned.includes(activeHex);

    const renderSwatches = (colors, removable) => colors.length
      ? colors.map((color) => `
          <span class="global-palette-item">
            <button type="button" class="global-palette-swatch" data-palette-color="${color}" title="Usar ${color}" aria-label="Usar cor ${color}" style="--swatch-color:${color}"></button>
            ${removable ? `<button type="button" class="global-palette-remove" data-unpin-color="${color}" title="Desafixar ${color}" aria-label="Desafixar cor ${color}">×</button>` : ""}
          </span>
        `).join("")
      : '<span class="global-color-empty">Nenhuma cor salva</span>';

    if (pinnedContainer) pinnedContainer.innerHTML = renderSwatches(collections.pinned, true);
    if (recentContainer) recentContainer.innerHTML = renderSwatches(collections.recent, false);
    if (pinButton) {
      pinButton.disabled = isPinned || collections.pinned.length >= MAX_PINNED_COLORS;
      pinButton.textContent = isPinned ? "Cor fixada" : "Fixar cor atual";
    }
    if (collections.storageError) {
      setColorCollectionMessage(panel, "O armazenamento de cores não está disponível.", true);
    } else if (collections.pinned.length >= MAX_PINNED_COLORS && !isPinned) {
      setColorCollectionMessage(panel, "Limite de 12 cores fixas atingido.", true);
    } else {
      setColorCollectionMessage(panel, "");
    }

    panel.querySelectorAll("[data-palette-color]").forEach((button) => {
      button.addEventListener("click", () => selectColor(button.dataset.paletteColor));
    });
    panel.querySelectorAll("[data-unpin-color]").forEach((button) => {
      button.addEventListener("click", () => {
        const latest = readColorCollections();
        latest.pinned = latest.pinned.filter((color) => color !== button.dataset.unpinColor);
        const saved = writeColorCollections(latest);
        renderColorCollections(panel, selectColor);
        if (!saved) setColorCollectionMessage(panel, "Não foi possível salvar as cores fixas.", true);
      });
    });
  }

  function saveRecentColor(panel, color, selectColor) {
    const collections = readColorCollections();
    collections.recent = [color, ...collections.recent.filter((recent) => recent !== color)]
      .slice(0, MAX_RECENT_COLORS);
    const saved = writeColorCollections(collections);
    renderColorCollections(panel, selectColor);
    if (!saved) setColorCollectionMessage(panel, "Não foi possível salvar as cores recentes.", true);
  }

  function getTriangleWeights(x, y, clampToTriangle = true) {
    const white = { x: 62, y: 51 };
    const hue = { x: 184, y: 110 };
    const black = { x: 62, y: 169 };
    const denominator =
      (hue.y - black.y) * (white.x - black.x) +
      (black.x - hue.x) * (white.y - black.y);
    const whiteWeight =
      ((hue.y - black.y) * (x - black.x) + (black.x - hue.x) * (y - black.y)) /
      denominator;
    const hueWeight =
      ((black.y - white.y) * (x - black.x) + (white.x - black.x) * (y - black.y)) /
      denominator;
    const blackWeight = 1 - whiteWeight - hueWeight;
    if (!clampToTriangle) return [whiteWeight, hueWeight, blackWeight];
    const weights = [whiteWeight, hueWeight, blackWeight].map((weight) => Math.max(0, weight));
    const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
    return weights.map((weight) => weight / total);
  }

  function drawColorWheel(panel, hsv) {
    const canvas = panel.querySelector("[data-color-wheel]");
    const context = canvas?.getContext("2d");
    if (!context) return;
    const size = 220;
    const center = size / 2;
    const hueRadius = 99;
    const hue = ((Number(hsv.h) % 360) + 360) % 360;

    context.clearRect(0, 0, size, size);
    const triangleWidth = 123, triangleHeight = 119;
    const image = context.createImageData(triangleWidth, triangleHeight);
    for (let y = 51; y <= 169; y += 1) {
      for (let x = 62; x <= 184; x += 1) {
        const [whiteWeight, hueWeight, blackWeight] = getTriangleWeights(x, y, false);
        if (whiteWeight < 0 || hueWeight < 0 || blackWeight < 0) continue;
        const value = (whiteWeight + hueWeight) * 100;
        const saturation = value ? (hueWeight / (whiteWeight + hueWeight)) * 100 : 0;
        const { r, g, b } = hsvToRgb({ h: hue, s: saturation, v: value });
        const offset = ((y - 51) * triangleWidth + (x - 62)) * 4;
        image.data[offset] = r;
        image.data[offset + 1] = g;
        image.data[offset + 2] = b;
        image.data[offset + 3] = 255;
      }
    }
    context.putImageData(image, 62, 51);

    context.lineWidth = 18;
    for (let degree = 0; degree < 360; degree += 1.5) {
      context.beginPath();
      context.strokeStyle = `hsl(${degree}, 100%, 50%)`;
      context.arc(center, center, hueRadius, (degree * Math.PI) / 180, ((degree + 1.7) * Math.PI) / 180);
      context.stroke();
    }

    const [whiteWeight, hueWeight, blackWeight] = [
      Number(hsv.v) * (1 - Number(hsv.s)) / 10000,
      Number(hsv.v) * Number(hsv.s) / 10000,
      1 - Number(hsv.v) / 100,
    ];
    const markerX = whiteWeight * 62 + hueWeight * 184 + blackWeight * 62;
    const markerY = whiteWeight * 51 + hueWeight * 110 + blackWeight * 169;
    const hueRadians = (hue * Math.PI) / 180;
    const hueX = center + Math.cos(hueRadians) * hueRadius;
    const hueY = center + Math.sin(hueRadians) * hueRadius;
    const color = rgbToHex(hsvToRgb(hsv));
    for (const [x, y, radius] of [[hueX, hueY, 9], [markerX, markerY, 6]]) {
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
      context.lineWidth = 2.5;
      context.strokeStyle = "#fff";
      context.stroke();
    }
  }

  function getColorTrack(component, rgb, hsv) {
    if (component === "r") return `linear-gradient(90deg, rgb(0 ${rgb.g} ${rgb.b}), rgb(255 ${rgb.g} ${rgb.b}))`;
    if (component === "g") return `linear-gradient(90deg, rgb(${rgb.r} 0 ${rgb.b}), rgb(${rgb.r} 255 ${rgb.b}))`;
    if (component === "b") return `linear-gradient(90deg, rgb(${rgb.r} ${rgb.g} 0), rgb(${rgb.r} ${rgb.g} 255))`;
    if (component === "h") return "linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)";
    if (component === "s") {
      const start = rgbToHex(hsvToRgb({ ...hsv, s: 0 }));
      const end = rgbToHex(hsvToRgb({ ...hsv, s: 100 }));
      return `linear-gradient(90deg, ${start}, ${end})`;
    }
    const end = rgbToHex(hsvToRgb({ ...hsv, v: 100 }));
    return `linear-gradient(90deg, #000, ${end})`;
  }

  function setColorPreview(hex) {
    const settings = Core.state.globalToolSettings;
    const target = settings.colorTarget === "stroke" ? "stroke" : "fill";
    settings[target === "stroke" ? "strokeColor" : "fillColor"] = hex;
    Core.state.activeColor = hex;
    const indicator = document.querySelector(".hud-bottom-center .global-color-indicator");
    indicator?.style.setProperty("--global-fill-color", getGlobalColor("fill"));
    indicator?.style.setProperty("--global-stroke-color", getGlobalColor("stroke"));
  }

  function syncColorPicker(panel, hex, preserveHex = false, hsvOverride = null) {
    const rgb = hexToRgb(hex);
    if (!rgb) return;
    const calculatedHsv = rgbToHsv(rgb);
    const currentHue = Number(panel.querySelector('[data-color-component="h"]')?.value) || 0;
    const currentSaturation = Number(panel.querySelector('[data-color-component="s"]')?.value) || 0;
    const hsv = hsvOverride || {
      ...calculatedHsv,
      h: calculatedHsv.s === 0 ? currentHue : calculatedHsv.h,
      s: calculatedHsv.v === 0 ? currentSaturation : calculatedHsv.s,
    };
    const values = {
      r: rgb.r, g: rgb.g, b: rgb.b,
      h: Math.round(hsv.h), s: Math.round(hsv.s), v: Math.round(hsv.v),
    };
    for (const [component, value] of Object.entries(values)) {
      const input = panel.querySelector(`[data-color-component="${component}"]`);
      const output = panel.querySelector(`[data-color-output="${component}"]`);
      if (input) {
        input.value = value;
        input.style.setProperty("--color-track", getColorTrack(component, rgb, hsv));
      }
      if (output) {
        output.value = component === "h" ? `${value}°` :
          component === "s" || component === "v" ? `${value}%` : String(value);
      }
    }
    if (!preserveHex) {
      const hexInput = panel.querySelector("[data-color-hex]");
      if (hexInput) hexInput.value = normalizeHex(hex);
    }
    panel.querySelectorAll("[data-color-target]").forEach((button) => {
      button.querySelector(".global-color-target-swatch")?.style.setProperty(
        "--target-color",
        getGlobalColor(button.dataset.colorTarget)
      );
    });
    drawColorWheel(panel, hsv);
  }

  function render({ Core: currentCore }) {
    const settings = currentCore.state.globalToolSettings || {};
    const activeHex = normalizeHex(getActiveColorSwatch()) || "#3F3F37";
    const activeRgb = hexToRgb(activeHex);
    const activeHsv = rgbToHsv(activeRgb);
    const fillColor = normalizeHex(getGlobalColor("fill")) || "#3F3F37";
    const strokeColor = normalizeHex(getGlobalColor("stroke")) || "#3F3F37";

    return `
      <div class="global-color-top">
        <div class="global-color-targets" role="group" aria-label="Cores ativas">
          <button type="button" class="tool-btn ${settings.colorTarget !== "stroke" ? "is-active" : ""}" data-color-target="fill" aria-label="Selecionar cor de base" aria-pressed="${settings.colorTarget !== "stroke"}" title="Cor de base">
            <span class="global-color-target-swatch" style="--target-color:${fillColor}"></span>
          </button>
          <button type="button" class="tool-btn ${settings.colorTarget === "stroke" ? "is-active" : ""}" data-color-target="stroke" aria-label="Selecionar cor de contorno" aria-pressed="${settings.colorTarget === "stroke"}" title="Cor de contorno">
            <span class="global-color-target-swatch" style="--target-color:${strokeColor}"></span>
          </button>
          <button type="button" class="tool-btn global-color-swap" data-swap-colors aria-label="Alternar cores de base e contorno" title="Alternar base e contorno">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M42 22C39 10 25 4 12 8 8 9 5 12 3 16" />
              <path d="m11 13-8 3 5 7M6 26c3 12 17 18 30 14 4-1 7-4 9-8" />
              <path d="m37 30 8 2-4 8" />
            </svg>
          </button>
        </div>
        <div class="global-color-fixed">
          <div class="global-color-collection-heading">
            <strong>Fixas</strong>
            <button type="button" class="tool-btn global-pin-current" data-pin-current>Fixar cor atual</button>
          </div>
          <div class="global-palette-swatches" data-pinned-colors></div>
        </div>
      </div>
      <section class="global-color-collection" aria-label="Cores recentes">
        <div class="global-color-collection-heading"><strong>Recentes</strong></div>
        <div class="global-palette-swatches" data-recent-colors></div>
      </section>
      <div class="global-color-wheel-wrap">
        <canvas class="global-color-wheel" width="220" height="220" data-color-wheel tabindex="0" role="img"
          aria-label="Roda de cores com anel de matiz e triângulo de saturação e brilho"></canvas>
      </div>
      <div class="global-color-collection-status" data-color-collection-status aria-live="polite" hidden></div>
      <div class="global-color-picker">
        ${[
          ["r", "Vermelho", 255, activeRgb.r],
          ["g", "Verde", 255, activeRgb.g],
          ["b", "Azul", 255, activeRgb.b],
        ].map(([component, label, max, value]) => `
          <label class="global-color-range">
            <span>${label}<output data-color-output="${component}">${value}</output></span>
            <input type="range" min="0" max="${max}" step="1" value="${value}" data-color-component="${component}" aria-label="${label}">
          </label>
        `).join("")}
        <div class="global-color-hex-field">
          <label class="global-color-hex">
            <span>Hexadecimal</span>
            <input type="text" maxlength="7" value="${activeHex}" data-color-hex aria-label="Cor hexadecimal">
          </label>
          <small class="global-color-error" data-color-hex-error aria-live="polite" hidden>Use um código de cor válido, como #A1B2C3.</small>
        </div>
        ${[
          ["h", "Matiz", 360, Math.round(activeHsv.h), "°"],
          ["s", "Saturação", 100, Math.round(activeHsv.s), "%"],
          ["v", "Brilho", 100, Math.round(activeHsv.v), "%"],
        ].map(([component, label, max, value]) => `
          <label class="global-color-range">
            <span>${label}<output data-color-output="${component}">${value}${component === "h" ? "°" : "%"}</output></span>
            <input type="range" min="0" max="${max}" step="1" value="${value}" data-color-component="${component}" aria-label="${label}">
          </label>
        `).join("")}
      </div>
    `;
  }

  function mount(panel, { Core: currentCore, refresh }) {
    const activeHex = normalizeHex(getActiveColorSwatch()) || "#3F3F37";
    const activeRgb = hexToRgb(activeHex);
    const activeHsv = rgbToHsv(activeRgb);
    syncColorPicker(panel, activeHex);

    panel.querySelectorAll("[data-color-target]").forEach((button) => {
      button.addEventListener("click", () => {
        currentCore.state.globalToolSettings.colorTarget = button.dataset.colorTarget;
        refresh();
      });
    });
    panel.querySelector("[data-swap-colors]")?.addEventListener("click", () => {
      const settings = currentCore.state.globalToolSettings;
      const previousTarget = settings.colorTarget === "stroke" ? "stroke" : "fill";
      const fillColor = getGlobalColor("fill");
      const strokeColor = getGlobalColor("stroke");
      if (fillColor !== strokeColor) {
        settings.colorTarget = "fill";
        currentCore.applyGlobalStyle("color", strokeColor);
        settings.colorTarget = "stroke";
        currentCore.applyGlobalStyle("color", fillColor);
      }
      settings.colorTarget = previousTarget === "fill" ? "stroke" : "fill";
      currentCore.state.activeColor = getGlobalColor(settings.colorTarget);
      refresh();
    });

    const commitColor = (color, hsvOverride = null) => {
      const normalized = normalizeHex(color);
      if (!normalized) return;
      setColorPreview(normalized);
      syncColorPicker(panel, normalized, false, hsvOverride);
      currentCore.applyGlobalStyle("color", normalized);
      saveRecentColor(panel, normalized, commitColor);
    };
    renderColorCollections(panel, commitColor);
    panel.querySelector("[data-pin-current]")?.addEventListener("click", () => {
      const current = normalizeHex(getActiveColorSwatch());
      if (!current) return;
      const collections = readColorCollections();
      if (collections.pinned.includes(current)) return;
      if (collections.pinned.length >= MAX_PINNED_COLORS) {
        setColorCollectionMessage(panel, "Limite de 12 cores fixas atingido.", true);
        return;
      }
      collections.pinned.unshift(current);
      const saved = writeColorCollections(collections);
      renderColorCollections(panel, commitColor);
      if (!saved) setColorCollectionMessage(panel, "Não foi possível salvar as cores fixas.", true);
    });

    const wheel = panel.querySelector("[data-color-wheel]");
    let activeWheelPointer = null;
    let wheelDraft = { color: activeHex, hsv: activeHsv };
    const updateWheelFromPointer = (event) => {
      const rect = wheel.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 220;
      const y = ((event.clientY - rect.top) / rect.height) * 220;
      const dx = x - 110, dy = y - 110;
      if (Math.hypot(dx, dy) > 110) return false;
      let hsv;
      if (Math.hypot(dx, dy) >= 85) {
        hsv = { ...wheelDraft.hsv, h: (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360 };
      } else {
        const [whiteWeight, hueWeight] = getTriangleWeights(x, y);
        const value = (whiteWeight + hueWeight) * 100;
        hsv = {
          ...wheelDraft.hsv,
          s: value ? (hueWeight / (whiteWeight + hueWeight)) * 100 : 0,
          v: value,
        };
      }
      wheelDraft = { color: rgbToHex(hsvToRgb(hsv)), hsv };
      setColorPreview(wheelDraft.color);
      syncColorPicker(panel, wheelDraft.color, false, hsv);
      return true;
    };
    wheel?.addEventListener("pointerdown", (event) => {
      wheelDraft = {
        color: normalizeHex(getActiveColorSwatch()) || activeHex,
        hsv: {
          h: Number(panel.querySelector('[data-color-component="h"]').value),
          s: Number(panel.querySelector('[data-color-component="s"]').value),
          v: Number(panel.querySelector('[data-color-component="v"]').value),
        },
      };
      if (!updateWheelFromPointer(event)) return;
      activeWheelPointer = event.pointerId;
      wheel.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    wheel?.addEventListener("pointermove", (event) => {
      if (event.pointerId === activeWheelPointer) updateWheelFromPointer(event);
    });
    const finishWheelSelection = (event) => {
      if (event.pointerId !== activeWheelPointer) return;
      activeWheelPointer = null;
      if (wheel.hasPointerCapture(event.pointerId)) wheel.releasePointerCapture(event.pointerId);
      commitColor(wheelDraft.color, wheelDraft.hsv);
    };
    wheel?.addEventListener("pointerup", finishWheelSelection);
    wheel?.addEventListener("pointercancel", finishWheelSelection);

    panel.querySelectorAll("[data-color-component]").forEach((input) => {
      const update = (commit) => {
        const component = input.dataset.colorComponent;
        const usesRgb = ["r", "g", "b"].includes(component);
        const hsv = {
          h: Number(panel.querySelector('[data-color-component="h"]').value),
          s: Number(panel.querySelector('[data-color-component="s"]').value),
          v: Number(panel.querySelector('[data-color-component="v"]').value),
        };
        const color = usesRgb
          ? rgbToHex({
              r: Number(panel.querySelector('[data-color-component="r"]').value),
              g: Number(panel.querySelector('[data-color-component="g"]').value),
              b: Number(panel.querySelector('[data-color-component="b"]').value),
            })
          : rgbToHex(hsvToRgb(hsv));
        if (commit) commitColor(color, usesRgb ? null : hsv);
        else {
          setColorPreview(color);
          syncColorPicker(panel, color, false, usesRgb ? null : hsv);
        }
      };
      input.addEventListener("input", () => update(false));
      input.addEventListener("change", () => update(true));
    });

    const hexInput = panel.querySelector("[data-color-hex]");
    const hexError = panel.querySelector("[data-color-hex-error]");
    hexInput?.addEventListener("input", () => {
      const color = normalizeHex(hexInput.value);
      if (!color) {
        hexInput.removeAttribute("aria-invalid");
        if (hexError) hexError.hidden = true;
        return;
      }
      hexInput.removeAttribute("aria-invalid");
      if (hexError) hexError.hidden = true;
      setColorPreview(color);
      syncColorPicker(panel, color, true);
    });
    hexInput?.addEventListener("change", () => {
      if (!normalizeHex(hexInput.value)) {
        hexInput.setAttribute("aria-invalid", "true");
        if (hexError) hexError.hidden = false;
        return;
      }
      hexInput.removeAttribute("aria-invalid");
      if (hexError) hexError.hidden = true;
      commitColor(hexInput.value);
    });
  }

  Toolbar.registerPanel("3f-color", {
    render,
    mount,
    getGlobalColor,
    getActiveColorSwatch,
    normalizeHex,
  });
})();
