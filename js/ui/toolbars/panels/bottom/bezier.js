(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;

  const BEZIER_MODES = [
    { id: "pen", label: "Caneta", title: "Criar pontos de ancoragem e curvas Bézier" },
    { id: "convert", label: "Converter", title: "Alternar entre canto angular e alça suave" },
    { id: "add", label: "Adicionar nó", title: "Inserir ponto de ancoragem no segmento" },
    { id: "remove", label: "Remover nó", title: "Remover ponto de ancoragem selecionado" },
  ];

  function getBezierState() {
    const s = Core.state?.globalToolSettings || {};
    return {
      mode: s.bezierMode || "pen",
      autoSmooth: s.bezierAutoSmooth ?? true,
      showHandles: s.bezierShowHandles ?? true,
      handleLength: Number.isFinite(Number(s.bezierHandleLength)) ? Number(s.bezierHandleLength) : 24,
      closedPath: Boolean(s.bezierClosedPath),
    };
  }

  function formatPx(val) {
    const num = Number(val) || 0;
    return `${Math.round(num * 10) / 10} px`;
  }

  Toolbar.registerPanel("7f-bezier", {
    render() {
      const st = getBezierState();

      return `
        <div class="rbezier-panel" data-bezier-panel>
          <div class="rbezier-header">
            <span class="rbezier-title">Bézier</span>
            <button
              type="button"
              class="rbezier-close-btn ${st.closedPath ? "is-active" : ""}"
              data-bezier-close-path
              title="Fechar caminho atual"
              aria-pressed="${st.closedPath}"
            >Fechar</button>
          </div>

          <div class="rbezier-mode-grid" role="group" aria-label="Modo da ferramenta Bézier">
            ${BEZIER_MODES.map((m) => `
              <button
                type="button"
                class="rbezier-mode-btn ${st.mode === m.id ? "is-active" : ""}"
                data-bezier-mode="${m.id}"
                title="${m.title}"
              >${m.label}</button>
            `).join("")}
          </div>

          <div class="rbezier-divider"></div>

          <div class="rbezier-slider-group">
            <div class="rbezier-slider-head">
              <span>Comprimento das alças</span>
              <output data-bezier-handle-output>${formatPx(st.handleLength)}</output>
            </div>
            <input
              type="range"
              class="rbezier-range"
              min="4"
              max="120"
              step="1"
              value="${st.handleLength}"
              data-bezier-handle-length
            />
          </div>

          <div class="rbezier-toggles">
            <label class="rbezier-toggle">
              <input type="checkbox" data-bezier-auto-smooth ${st.autoSmooth ? "checked" : ""} />
              <span>Suavização automática</span>
            </label>
            <label class="rbezier-toggle">
              <input type="checkbox" data-bezier-show-handles ${st.showHandles ? "checked" : ""} />
              <span>Mostrar alças de controle</span>
            </label>
          </div>

          <div class="rbezier-actions">
            <button type="button" class="global-panel-primary" data-bezier-action="smooth-selected">Suavizar nós</button>
            <button type="button" class="global-panel-primary" data-bezier-action="sharp-selected">Tornar angulares</button>
          </div>
        </div>
      `;
    },

    mount(panel, { Core: currentCore }) {
      const settings = currentCore.state.globalToolSettings || (currentCore.state.globalToolSettings = {});

      const emitBezier = (type, payload = {}) => {
        currentCore.dispatchCommand?.("bezier", { type, ...payload });
        currentCore.emit?.("bezier:update", { type, ...payload });
        currentCore.emit?.("render:request");
      };

      panel.querySelectorAll("[data-bezier-mode]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const mode = btn.dataset.bezierMode;
          settings.bezierMode = mode;
          currentCore.state.activeTool = "bezier";
          panel.querySelectorAll("[data-bezier-mode]").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.bezierMode === mode);
          });
          emitBezier("mode", { mode });
        });
      });

      const handleInput = panel.querySelector("[data-bezier-handle-length]");
      const handleOut = panel.querySelector("[data-bezier-handle-output]");
      handleInput?.addEventListener("input", () => {
        const val = Number(handleInput.value);
        settings.bezierHandleLength = val;
        if (handleOut) handleOut.value = formatPx(val);
        emitBezier("handle-length", { handleLength: val });
      });

      panel.querySelector("[data-bezier-auto-smooth]")?.addEventListener("change", (e) => {
        const checked = Boolean(e.target.checked);
        settings.bezierAutoSmooth = checked;
        emitBezier("auto-smooth", { autoSmooth: checked });
      });

      panel.querySelector("[data-bezier-show-handles]")?.addEventListener("change", (e) => {
        const checked = Boolean(e.target.checked);
        settings.bezierShowHandles = checked;
        emitBezier("show-handles", { showHandles: checked });
      });

      panel.querySelector("[data-bezier-close-path]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        settings.bezierClosedPath = !Boolean(settings.bezierClosedPath);
        e.currentTarget.classList.toggle("is-active", settings.bezierClosedPath);
        e.currentTarget.setAttribute("aria-pressed", String(settings.bezierClosedPath));
        emitBezier("close-path", { closedPath: settings.bezierClosedPath });
      });

      panel.querySelectorAll("[data-bezier-action]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          emitBezier("action", { action: btn.dataset.bezierAction });
        });
      });
    },
  });

  window.RoblesBezierTool = {
    panelId: "7f-bezier",
    getState: getBezierState,
  };
})();
