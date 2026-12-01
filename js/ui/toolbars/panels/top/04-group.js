(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("4e-group", {
    title: "Agrupar",
    render({ Core }) {
      const activeModule = Core.modules[Core.state.activeArea];
      const supported = typeof activeModule?.getGroupState === "function";
      const groupState = activeModule?.getGroupState?.() || { selectionCount: 0, groupCount: 0 };
      return `
        <p class="global-action-description">Organize vários objetos como um conjunto para selecioná-los e movê-los juntos.</p>
        <div class="global-action-status" aria-live="polite">
          ${supported
            ? `${groupState.selectionCount} objeto(s) selecionado(s) · ${groupState.groupCount} grupo(s) na seleção`
            : "Agrupamento ainda não está disponível neste módulo."}
        </div>
        <div class="global-panel-grid">
          <button type="button" class="tool-btn" data-top-group ${groupState.canGroup ? "" : "disabled"}>Agrupar seleção</button>
          <button type="button" class="tool-btn" data-top-ungroup ${groupState.canUngroup ? "" : "disabled"}>Desagrupar</button>
        </div>
      `;
    },
    mount(panel, { Core, refresh }) {
      panel.querySelector("[data-top-group]")?.addEventListener("click", () => {
        Core.dispatchCommand("group");
        refresh();
      });
      panel.querySelector("[data-top-ungroup]")?.addEventListener("click", () => {
        Core.dispatchCommand("ungroup");
        refresh();
      });
    },
  });
})();
