(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  function updateSetting(Core, key, value, label) {
    if (Core.state.settings[key] === value) return;
    Core.state.settings[key] = value;
    Core.recordHistory(Core.state.activeArea, label, { params: { [key]: value } });
    Core.emit("ui:update");
    Core.emit("render:request");
  }

  Toolbar.registerPanel("5e-snap", {
    title: "Ajuste magnético",
    render({ Core }) {
      const settings = Core.state.settings;
      return `
        <label class="global-panel-row">
          <span>Ativar ajuste magnético</span>
          <input type="checkbox" data-snap-enabled ${settings.snapEnabled ? "checked" : ""}>
        </label>
        <label class="global-panel-row">
          <span>Ajustar à grade</span>
          <input type="checkbox" data-snap-grid ${settings.snapToGrid !== false ? "checked" : ""}>
        </label>
        <label class="global-panel-row">
          <span>Ajustar ao centro da prancheta</span>
          <input type="checkbox" data-snap-center ${settings.snapToArtboardCenter !== false ? "checked" : ""}>
        </label>
        <label class="global-panel-range">
          <span>Passo da grade <output data-snap-step-output>${settings.snapStep ?? 10} px</output></span>
          <input type="range" min="2" max="100" step="1" value="${settings.snapStep ?? 10}" data-snap-step>
        </label>
      `;
    },
    mount(panel, { Core, refresh }) {
      panel.querySelector("[data-snap-enabled]")?.addEventListener("change", (event) => {
        const enabled = event.target.checked;
        if (Core.state.settings.snapEnabled !== enabled) Core.dispatchCommand("snap");
        refresh();
      });
      panel.querySelector("[data-snap-grid]")?.addEventListener("change", (event) => {
        updateSetting(Core, "snapToGrid", event.target.checked, "Ajuste à grade atualizado");
        refresh();
      });
      panel.querySelector("[data-snap-center]")?.addEventListener("change", (event) => {
        updateSetting(Core, "snapToArtboardCenter", event.target.checked, "Ajuste ao centro atualizado");
        refresh();
      });
      const stepInput = panel.querySelector("[data-snap-step]");
      stepInput?.addEventListener("input", () => {
        panel.querySelector("[data-snap-step-output]").value = `${stepInput.value} px`;
      });
      stepInput?.addEventListener("change", () => {
        updateSetting(Core, "snapStep", Number(stepInput.value), "Passo do ajuste atualizado");
        refresh();
      });
    },
  });
})();
