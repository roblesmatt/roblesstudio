(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("3e-paste", {
    title: "Colar",
    render({ Core }) {
      const activeModule = Core.modules[Core.state.activeArea];
      const supported = typeof activeModule?.canPaste === "function";
      const canPaste = Boolean(activeModule?.canPaste?.());
      return `
        <p class="global-action-description">Escolha o deslocamento para posicionar a cópia no documento.</p>
        <label class="global-panel-range">
          <span>Deslocamento <output data-paste-offset-output>24 px</output></span>
          <input type="range" min="0" max="120" step="1" value="24" data-paste-offset>
        </label>
        <div class="global-panel-grid">
          <button type="button" class="tool-btn" data-top-paste ${canPaste ? "" : "disabled"}>Colar deslocado</button>
          <button type="button" class="tool-btn" data-top-paste-in-place ${canPaste ? "" : "disabled"}>Colar no lugar</button>
        </div>
        <div class="global-action-status" aria-live="polite">
          ${!supported ? "Colar ainda não está disponível neste módulo." :
            canPaste ? "Há conteúdo copiado disponível." : "Copie um objeto antes de colar."}
        </div>
      `;
    },
    mount(panel, { Core, refresh }) {
      const offsetInput = panel.querySelector("[data-paste-offset]");
      offsetInput?.addEventListener("input", () => {
        panel.querySelector("[data-paste-offset-output]").value = `${offsetInput.value} px`;
      });
      panel.querySelector("[data-top-paste]")?.addEventListener("click", () => {
        Core.dispatchCommand("paste", { offset: Number(offsetInput.value) });
        refresh();
      });
      panel.querySelector("[data-top-paste-in-place]")?.addEventListener("click", () => {
        Core.dispatchCommand("paste", { offset: 0 });
        refresh();
      });
    },
  });
})();
