(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("5f-typography", {
    render({ Core }) {
      const settings = Core.state.globalToolSettings || {};
      return `
        <label class="global-panel-range">
          <span>Tamanho <output data-text-size-output>${settings.textSize ?? 24}px</output></span>
          <input type="range" min="8" max="240" step="1" value="${settings.textSize ?? 24}" data-text-size>
        </label>
        <label class="global-panel-row">
          <span>Texto</span>
          <input type="text" value="Texto" maxlength="120" data-text-value>
        </label>
        <button type="button" class="tool-btn global-panel-primary" data-add-text>Adicionar texto</button>
      `;
    },
    mount(panel, { Core }) {
      const textSize = panel.querySelector("[data-text-size]");
      textSize?.addEventListener("input", () => {
        Core.state.globalToolSettings.textSize = Number(textSize.value);
        panel.querySelector("[data-text-size-output]").value = `${textSize.value}px`;
      });
      textSize?.addEventListener("change", () => {
        Core.applyGlobalStyle("fontSize", Number(textSize.value));
      });
      panel.querySelector("[data-add-text]")?.addEventListener("click", () => {
        const text = panel.querySelector("[data-text-value]").value.trim() || "Texto";
        Core.dispatchCommand("typography", {
          text,
          fontSize: Number(Core.state.globalToolSettings.textSize) || 24,
        });
      });
    },
  });
})();
