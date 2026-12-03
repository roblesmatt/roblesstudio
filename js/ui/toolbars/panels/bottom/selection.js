(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("1f-select", {
    render({ getActiveColorSwatch }) {
      return `
        <div class="global-panel-grid">
          <button type="button" class="tool-btn" data-selection-mode="object">Atual</button>
          <button type="button" class="tool-btn" data-selection-mode="all">Tudo</button>
          <button type="button" class="tool-btn" data-selection-mode="text">Texto</button>
          <button type="button" class="tool-btn" data-selection-mode="shapes">Formas</button>
          <button type="button" class="tool-btn" data-selection-mode="locked">Travados</button>
        </div>
        <div class="global-panel-row">
          <label for="global-select-color">Selecionar por cor</label>
          <input type="color" id="global-select-color" value="${getActiveColorSwatch()}" data-select-color-input>
          <button type="button" class="tool-btn" data-select-color>Aplicar</button>
        </div>
      `;
    },
    mount(panel, { Core }) {
      panel.querySelectorAll("[data-selection-mode]").forEach((button) => {
        button.addEventListener("click", () => Core.setGlobalSelection(button.dataset.selectionMode));
      });
      panel.querySelector("[data-select-color]")?.addEventListener("click", () => {
        const color = panel.querySelector("[data-select-color-input]").value;
        Core.setGlobalSelection("color", color);
      });
    },
  });
})();
