(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  Toolbar.registerPanel("4f-move", {
    render({ Core }) {
      const settings = Core.state.globalToolSettings || {};
      return `
        <label class="global-panel-range">
          <span>Passo <output data-move-step-output>${settings.moveStep ?? 10}px</output></span>
          <input type="range" min="1" max="100" step="1" value="${settings.moveStep ?? 10}" data-move-step>
        </label>
        <div class="global-nudge-grid" aria-label="Mover seleção">
          <span></span><button type="button" class="tool-btn" data-nudge="0,-1">↑</button><span></span>
          <button type="button" class="tool-btn" data-nudge="-1,0">←</button>
          <button type="button" class="tool-btn" data-nudge="0,0">•</button>
          <button type="button" class="tool-btn" data-nudge="1,0">→</button>
          <span></span><button type="button" class="tool-btn" data-nudge="0,1">↓</button><span></span>
        </div>
      `;
    },
    mount(panel, { Core }) {
      const moveStep = panel.querySelector("[data-move-step]");
      moveStep?.addEventListener("input", () => {
        Core.state.globalToolSettings.moveStep = Number(moveStep.value);
        panel.querySelector("[data-move-step-output]").value = `${moveStep.value}px`;
      });
      panel.querySelectorAll("[data-nudge]").forEach((button) => {
        button.addEventListener("click", () => {
          const [dx, dy] = button.dataset.nudge.split(",").map(Number);
          if (dx || dy) {
            const step = Number(Core.state.globalToolSettings.moveStep) || 1;
            Core.applyGlobalNudge(dx * step, dy * step);
          }
        });
      });
    },
  });
})();
