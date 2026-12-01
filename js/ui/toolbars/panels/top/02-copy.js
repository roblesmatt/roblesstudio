(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("2e-copy", {
    title: "Copiar",
    render({ Core }) {
      const activeModule = Core.modules[Core.state.activeArea];
      const supported = typeof activeModule?.canCopy === "function";
      const selection = activeModule?.getClipboardSelectionInfo?.();
      const count = selection?.count ?? 0;
      return `
        <p class="global-action-description">Copie a seleção atual para a área de transferência do documento.</p>
        <div class="global-action-status" aria-live="polite">
          ${supported
            ? `${count} objeto(s) selecionado(s)${selection?.groupCount ? ` · ${selection.groupCount} grupo(s)` : ""}`
            : "Copiar ainda não está disponível neste módulo."}
        </div>
        <div class="global-panel-grid">
          <button type="button" class="tool-btn" data-top-copy ${supported && count ? "" : "disabled"}>Copiar seleção</button>
          <button type="button" class="tool-btn" data-top-duplicate ${supported && count ? "" : "disabled"}>Duplicar seleção</button>
        </div>
      `;
    },
    mount(panel, { Core, refresh }) {
      panel.querySelector("[data-top-copy]")?.addEventListener("click", () => {
        Core.dispatchCommand("copy");
        refresh();
      });
      panel.querySelector("[data-top-duplicate]")?.addEventListener("click", () => {
        Core.dispatchCommand("duplicate");
        refresh();
      });
    },
  });
})();
