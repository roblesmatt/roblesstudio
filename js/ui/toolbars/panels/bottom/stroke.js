(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const MODE_ITEMS = [
    {
      id: "none",
      title: "Sem traçado",
      icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><line x1="9.2" y1="9.2" x2="14.8" y2="14.8"/><line x1="14.8" y1="9.2" x2="9.2" y2="14.8"/></svg>`,
    },
    {
      id: "solid",
      title: "Traçado contínuo",
      icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="19" x2="19" y2="5"/></svg>`,
    },
    {
      id: "dash",
      title: "Traçado tracejado",
      icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3.5"><line x1="5" y1="19" x2="19" y2="5"/></svg>`,
    },
    {
      id: "brush",
      title: "Traçado caligráfico / pincel",
      icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18.2 3.2 14 7.4l-1.5-1.5L8.2 10.2l5.6 5.6 4.3-4.3-1.5-1.5 4.2-4.2a1.8 1.8 0 0 0-2.6-2.6Z"/><path d="M9.5 11.5c-2 2-3.5 2.5-6 3l5.5 6.3c1.8-.8 4.8-3.8 5.5-5.5"/></svg>`,
    },
  ];

  const CAP_ITEMS = [
    {
      id: "round",
      title: "Tampa arredondada",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 4.5h9a4.5 4.5 0 0 1 0 9H3z"/><circle cx="11.5" cy="9" r="1.4" fill="currentColor" stroke="none"/><line x1="3" y1="9" x2="11.5" y2="9"/></svg>`,
    },
    {
      id: "butt",
      title: "Tampa reta",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4.5" width="11.5" height="9"/><circle cx="14.5" cy="9" r="1.4" fill="currentColor" stroke="none"/><line x1="3" y1="9" x2="14.5" y2="9"/></svg>`,
    },
    {
      id: "square",
      title: "Tampa quadrada / estendida",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4.5" width="14" height="9"/><circle cx="14.5" cy="9" r="1.4" fill="currentColor" stroke="none"/><line x1="3" y1="9" x2="14.5" y2="9"/></svg>`,
    },
  ];

  const JOIN_ITEMS = [
    {
      id: "round",
      title: "Unir arredondado",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 15V9.5A5.5 5.5 0 0 1 9.5 4H16v4h-6.5a1.5 1.5 0 0 0-1.5 1.5V15z"/></svg>`,
    },
    {
      id: "bevel",
      title: "Unir chanfrado",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 15V7.5L7.5 4H16v4H8.5L8 8.5V15z"/></svg>`,
    },
    {
      id: "miter",
      title: "Unir angular (mitra)",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="miter"><path d="M4 15V4h12v4H8v7z"/></svg>`,
    },
  ];

  const ALIGN_ITEMS = [
    {
      id: "center",
      title: "Alinhar ao centro",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 15V4h12v3.5H7.5V15z"/><rect x="6" y="6" width="2.2" height="2.2" fill="currentColor" stroke="none"/></svg>`,
    },
    {
      id: "inner",
      title: "Alinhar por dentro",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 15V4h12v3.5H7.5V15z"/><rect x="3" y="3" width="2.2" height="2.2" fill="currentColor" stroke="none"/></svg>`,
    },
    {
      id: "outer",
      title: "Alinhar por fora",
      icon: `<svg viewBox="0 0 20 18" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 15V4h12v3.5H7.5V15z"/><rect x="14.8" y="6.5" width="2.2" height="2.2" fill="currentColor" stroke="none"/></svg>`,
    },
  ];

  function formatPt(value) {
    const num = Number(value) || 0;
    return `${Number.isInteger(num) ? num : num.toFixed(2).replace(".", ",")} pt`;
  }

  function formatMiter(value) {
    const num = Number(value) || 1.5;
    return Number.isInteger(num) ? String(num) : String(Number(num.toFixed(1))).replace(".", ",");
  }

  function syncSliderFill(input, min, max) {
    if (!input) return;
    const pct = ((Number(input.value) - min) / (max - min)) * 100;
    input.style.setProperty("--pct", `${Math.max(0, Math.min(100, pct))}%`);
  }

  function getStrokeState(Core) {
    const s = Core.state?.globalToolSettings || {};
    const width = Number.isFinite(Number(s.strokeWidth)) ? Number(s.strokeWidth) : 0;
    const rawStyle = s.strokeStyle || "solid";
    const mode = width === 0 && !s.strokeEnabled ? "none" : rawStyle;
    return {
      mode,
      width,
      lineCap: s.lineCap || "butt",
      lineJoin: s.lineJoin || "miter",
      strokeAlign: s.strokeAlign || "outer",
      miterLimit: Number.isFinite(Number(s.miterLimit)) ? Number(s.miterLimit) : 1.5,
      pinned: Boolean(s.strokePinned),
    };
  }

  Toolbar.registerPanel("2f-stroke", {
    render({ Core }) {
      const st = getStrokeState(Core);

      return `
        <div class="rstr-panel" data-stroke-panel>
          <div class="rstr-header">
            <span class="rstr-title">Traçado</span>
            <button
              type="button"
              class="rstr-pin-btn ${st.pinned ? "is-active" : ""}"
              data-stroke-pin
              title="Fixar painel"
              aria-pressed="${st.pinned}"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="17" x2="12" y2="22"/>
                <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>
              </svg>
            </button>
          </div>

          <div class="rstr-seg-bar rstr-mode-bar" role="group" aria-label="Estilo de traçado">
            ${MODE_ITEMS.map((item) => `
              <button
                type="button"
                class="rstr-seg-btn ${st.mode === item.id ? "is-active" : ""}"
                data-stroke-mode="${item.id}"
                title="${item.title}"
              >${item.icon}</button>
            `).join("")}
          </div>

          <div class="rstr-divider"></div>

          <div class="rstr-slider-group">
            <div class="rstr-slider-head">
              <span>Largura</span>
              <output data-stroke-width-output>${formatPt(st.width)}</output>
            </div>
            <input
              type="range"
              class="rstr-range"
              min="0"
              max="40"
              step="0.5"
              value="${st.width}"
              data-stroke-width
            />
          </div>

          <div class="rstr-prop-row">
            <span class="rstr-prop-label">Tampa:</span>
            <div class="rstr-seg-bar rstr-three-bar" role="group" aria-label="Tampa do traçado">
              ${CAP_ITEMS.map((item) => `
                <button
                  type="button"
                  class="rstr-seg-btn ${st.lineCap === item.id ? "is-active" : ""}"
                  data-stroke-cap="${item.id}"
                  title="${item.title}"
                >${item.icon}</button>
              `).join("")}
            </div>
          </div>

          <div class="rstr-prop-row">
            <span class="rstr-prop-label">Unir</span>
            <div class="rstr-seg-bar rstr-three-bar" role="group" aria-label="União do traçado">
              ${JOIN_ITEMS.map((item) => `
                <button
                  type="button"
                  class="rstr-seg-btn ${st.lineJoin === item.id ? "is-active" : ""}"
                  data-stroke-join="${item.id}"
                  title="${item.title}"
                >${item.icon}</button>
              `).join("")}
            </div>
          </div>

          <div class="rstr-prop-row">
            <span class="rstr-prop-label">Alinhar</span>
            <div class="rstr-seg-bar rstr-three-bar" role="group" aria-label="Alinhamento do traçado">
              ${ALIGN_ITEMS.map((item) => `
                <button
                  type="button"
                  class="rstr-seg-btn ${st.strokeAlign === item.id ? "is-active" : ""}"
                  data-stroke-align="${item.id}"
                  title="${item.title}"
                >${item.icon}</button>
              `).join("")}
            </div>
          </div>

          <div class="rstr-slider-group">
            <div class="rstr-slider-head">
              <span>Limite de mitra</span>
              <output data-miter-limit-output>${formatMiter(st.miterLimit)}</output>
            </div>
            <input
              type="range"
              class="rstr-range"
              min="1"
              max="10"
              step="0.5"
              value="${st.miterLimit}"
              data-miter-limit
            />
          </div>
        </div>
      `;
    },

    mount(panel, { Core, refresh }) {
      const settings = Core.state.globalToolSettings || (Core.state.globalToolSettings = {});

      const setActiveInGroup = (selector, attr, activeVal) => {
        panel.querySelectorAll(selector).forEach((btn) => {
          btn.classList.toggle("is-active", btn.getAttribute(attr) === activeVal);
        });
      };

      const widthInput = panel.querySelector("[data-stroke-width]");
      const widthOut = panel.querySelector("[data-stroke-width-output]");
      const miterInput = panel.querySelector("[data-miter-limit]");
      const miterOut = panel.querySelector("[data-miter-limit-output]");

      syncSliderFill(widthInput, 0, 40);
      syncSliderFill(miterInput, 1, 10);

      panel.querySelector("[data-stroke-pin]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const nextPin = !Boolean(settings.strokePinned);
        settings.strokePinned = nextPin;
        panel.dataset.pinned = nextPin ? "true" : "false";
        refresh?.();
      });

      panel.querySelectorAll("[data-stroke-mode]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const mode = btn.dataset.strokeMode;
          setActiveInGroup("[data-stroke-mode]", "data-stroke-mode", mode);

          if (mode === "none") {
            settings.strokeEnabled = false;
            settings.strokeWidth = 0;
            if (widthInput) {
              widthInput.value = "0";
              syncSliderFill(widthInput, 0, 40);
            }
            if (widthOut) widthOut.value = formatPt(0);
            Core.applyGlobalStyle?.("strokeWidth", 0);
          } else {
            settings.strokeEnabled = true;
            settings.strokeStyle = mode;
            if ((Number(settings.strokeWidth) || 0) === 0) {
              settings.strokeWidth = 2;
              if (widthInput) {
                widthInput.value = "2";
                syncSliderFill(widthInput, 0, 40);
              }
              if (widthOut) widthOut.value = formatPt(2);
              Core.applyGlobalStyle?.("strokeWidth", 2);
            }
            Core.applyGlobalStyle?.("strokeStyle", mode);
          }
          Core.emit?.("ui:update");
          Core.emit?.("render:request");
        });
      });

      widthInput?.addEventListener("input", () => {
        const val = Number(widthInput.value);
        syncSliderFill(widthInput, 0, 40);
        if (widthOut) widthOut.value = formatPt(val);
        settings.strokeWidth = val;
        settings.strokeEnabled = val > 0;
        if (val === 0) {
          setActiveInGroup("[data-stroke-mode]", "data-stroke-mode", "none");
        } else if (!settings.strokeStyle || settings.strokeStyle === "none") {
          settings.strokeStyle = "solid";
          setActiveInGroup("[data-stroke-mode]", "data-stroke-mode", "solid");
        }
        Core.applyGlobalStyle?.("strokeWidth", val);
      });

      widthInput?.addEventListener("change", () => {
        const val = Number(widthInput.value);
        syncSliderFill(widthInput, 0, 40);
        Core.applyGlobalStyle?.("strokeWidth", val);
        Core.emit?.("render:request");
      });

      panel.querySelectorAll("[data-stroke-cap]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cap = btn.dataset.strokeCap;
          settings.lineCap = cap;
          setActiveInGroup("[data-stroke-cap]", "data-stroke-cap", cap);
          Core.applyGlobalStyle?.("lineCap", cap);
          Core.emit?.("render:request");
        });
      });

      panel.querySelectorAll("[data-stroke-join]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const join = btn.dataset.strokeJoin;
          settings.lineJoin = join;
          setActiveInGroup("[data-stroke-join]", "data-stroke-join", join);
          Core.applyGlobalStyle?.("lineJoin", join);
          Core.emit?.("render:request");
        });
      });

      panel.querySelectorAll("[data-stroke-align]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const align = btn.dataset.strokeAlign;
          settings.strokeAlign = align;
          setActiveInGroup("[data-stroke-align]", "data-stroke-align", align);
          Core.applyGlobalStyle?.("strokeAlign", align);
          Core.emit?.("render:request");
        });
      });

      miterInput?.addEventListener("input", () => {
        const val = Number(miterInput.value);
        syncSliderFill(miterInput, 1, 10);
        if (miterOut) miterOut.value = formatMiter(val);
        settings.miterLimit = val;
        Core.applyGlobalStyle?.("miterLimit", val);
      });

      miterInput?.addEventListener("change", () => {
        const val = Number(miterInput.value);
        syncSliderFill(miterInput, 1, 10);
        Core.applyGlobalStyle?.("miterLimit", val);
        Core.emit?.("render:request");
      });
    },
  });
})();
