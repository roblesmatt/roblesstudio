(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("6e-redo", {
    title: "Refazer",
    render({ Core }) {
      const activeModule = Core.modules[Core.state.activeArea];
      const canRedo = Boolean(window.RobliDocument?.redoStack?.length || activeModule?.canRedo?.());
      const nextOperation = window.RobliDocument?.redoStack?.at?.(-1);
      const operation = window.RobliDocument?.operations?.find?.((item) => item.id === nextOperation);
      return `
        <p class="global-action-description">Restaure a próxima ação desfeita no documento.</p>
        <div class="global-action-status" aria-live="polite">
          ${canRedo
            ? `Próxima ação: ${Toolbar.escapeHtml(operation?.label || "ação desfeita")}`
            : "Não há ação disponível para refazer."}
        </div>
        <button type="button" class="tool-btn global-panel-primary" data-top-redo ${canRedo ? "" : "disabled"}>
          Refazer próxima ação
        </button>
      `;
    },
    mount(panel, { Core, refresh }) {
      panel.querySelector("[data-top-redo]")?.addEventListener("click", () => {
        Core.dispatchCommand("redo");
        refresh();
      });
    },
  });
})();
