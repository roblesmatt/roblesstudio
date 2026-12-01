(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("2f-stroke", {
    render({ Core }) {
      const settings = Core.state.globalToolSettings || {};
      return `
        <label class="global-panel-range">
          <span>Espessura <output data-stroke-width-output>${settings.strokeWidth ?? 3}px</output></span>
          <input type="range" min="0" max="40" step="0.25" value="${settings.strokeWidth ?? 3}" data-stroke-width>
        </label>
        <div class="global-panel-row">
          <span>Estilo</span>
          <button type="button" class="tool-btn" data-stroke-style="solid">Sólido</button>
          <button type="button" class="tool-btn" data-stroke-style="dash">Tracejado</button>
          <button type="button" class="tool-btn" data-stroke-style="dot">Pontilhado</button>
        </div>
        <label class="global-panel-row">
          <span>Junção</span>
          <select data-line-join>
            <option value="round">Arredondada</option>
            <option value="miter">Angular</option>
            <option value="bevel">Chanfrada</option>
          </select>
        </label>
      `;
    },
    mount(panel, { Core }) {
      const strokeWidth = panel.querySelector("[data-stroke-width]");
      strokeWidth?.addEventListener("input", () => {
        panel.querySelector("[data-stroke-width-output]").value = `${strokeWidth.value}px`;
      });
      strokeWidth?.addEventListener("change", () => {
        Core.applyGlobalStyle("strokeWidth", Number(strokeWidth.value));
      });
      panel.querySelectorAll("[data-stroke-style]").forEach((button) => {
        button.addEventListener("click", () => {
          Core.applyGlobalStyle("strokeStyle", button.dataset.strokeStyle);
        });
      });
      panel.querySelector("[data-line-join]")?.addEventListener("change", (event) => {
        Core.applyGlobalStyle("lineJoin", event.target.value);
      });
    },
  });
})();
