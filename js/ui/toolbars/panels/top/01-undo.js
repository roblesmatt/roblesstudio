(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;
  const historyList = () => {
    const entries = Core.state.historyEntries || [];
    if (!entries.length) return '<li class="global-action-empty">Ainda não há ações no histórico.</li>';
    return entries.slice(0, 5).map((entry) => `
      <li><span>${Toolbar.escapeHtml(entry.label || entry.text || "Operação")}</span>
        <small>${Toolbar.escapeHtml(entry.time || "")}</small></li>
    `).join("");
  };

  Toolbar.registerPanel("1e-undo", {
    title: "Desfazer",
    render() {
      const activeModule = Core.modules[Core.state.activeArea];
      const canUndo = Boolean(window.RobliDocument?.undoStack?.length || activeModule?.canUndo?.());
      return `
        <p class="global-action-description">Volte uma etapa sem sair do documento atual.</p>
        <button type="button" class="tool-btn global-panel-primary" data-top-undo ${canUndo ? "" : "disabled"}>
          Desfazer última ação
        </button>
        <div class="global-action-section">
          <strong>Ações recentes</strong>
          <ol class="global-action-history">${historyList()}</ol>
        </div>
      `;
    },
    mount(panel, { Core: currentCore, refresh }) {
      panel.querySelector("[data-top-undo]")?.addEventListener("click", () => {
        currentCore.dispatchCommand("undo");
        refresh();
      });
    },
  });
})();
