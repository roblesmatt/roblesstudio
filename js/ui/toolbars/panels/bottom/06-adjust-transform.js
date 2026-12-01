(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const ADJUST_OPS = [
    { op: "align-left", label: "Alinhar à Esquerda", icon: "⇤" },
    { op: "align-center-h", label: "Centralizar Horizontal", icon: "↔" },
    { op: "align-right", label: "Alinhar à Direita", icon: "⇥" },
    { op: "align-top", label: "Alinhar ao Topo", icon: "⇡" },
    { op: "align-center-v", label: "Centralizar Vertical", icon: "↕" },
    { op: "align-bottom", label: "Alinhar à Base", icon: "⇣" },
    { op: "distribute-h", label: "Distribuir Horizontal", icon: "⫴" },
    { op: "distribute-v", label: "Distribuir Vertical", icon: "⫶" },
    { op: "rotate-cw", label: "Girar Horário", icon: "↻" },
    { op: "rotate-ccw", label: "Girar Anti-horário", icon: "↺" },
    { op: "flip-h", label: "Espelhar Horizontal", icon: "⇆" },
    { op: "flip-v", label: "Espelhar Vertical", icon: "⇅" },
    { op: "flip-center", label: "Centralizar no documento", icon: "⊙" },
  ];

  let ratioLocked = true;

  Toolbar.registerPanel("6f-adjust", {
    render() {
      return `
        <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;">
          ${ADJUST_OPS.map((item) => `
            <button type="button" class="tool-btn" data-adjust-op="${item.op}" title="${item.label}" style="width:100%;height:28px;font-size:13px;">${item.icon}</button>
          `).join("")}
        </div>
        <div style="border-top:1px solid rgba(0,0,0,0.12);padding-top:6px;display:grid;grid-template-columns:1fr 1fr auto;gap:5px;align-items:center;">
          <label style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span>X</span>
            <input type="number" data-tf="x" step="1" style="width:52px;padding:2px 4px;border-radius:5px;font-size:11px;" />
          </label>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span>Y</span>
            <input type="number" data-tf="y" step="1" style="width:52px;padding:2px 4px;border-radius:5px;font-size:11px;" />
          </label>
          <button type="button" data-tf-lock title="Bloquear Proporção (L/A)" class="tool-btn is-active" style="width:26px;height:24px;font-size:11px;">⛓</button>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span>L</span>
            <input type="number" data-tf="w" step="1" min="1" style="width:52px;padding:2px 4px;border-radius:5px;font-size:11px;" />
          </label>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span>A</span>
            <input type="number" data-tf="h" step="1" min="1" style="width:52px;padding:2px 4px;border-radius:5px;font-size:11px;" />
          </label>
          <span></span>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span>R°</span>
            <input type="number" data-tf="r" step="1" style="width:52px;padding:2px 4px;border-radius:5px;font-size:11px;" />
          </label>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span>S°</span>
            <input type="number" data-tf="s" step="1" style="width:52px;padding:2px 4px;border-radius:5px;font-size:11px;" />
          </label>
          <span></span>
        </div>
      `;
    },
    mount(panel, { Core, sync }) {
      ratioLocked = true;
      const lockBtn = panel.querySelector("[data-tf-lock]");
      lockBtn.addEventListener("click", () => {
        ratioLocked = !ratioLocked;
        lockBtn.classList.toggle("is-active", ratioLocked);
      });
      panel.querySelectorAll("[data-adjust-op]").forEach((button) => {
        button.addEventListener("click", (event) => {
          event.stopPropagation();
          Core.dispatchCommand("adjust", { operation: button.dataset.adjustOp });
          sync();
        });
      });

      const widthInput = panel.querySelector("[data-tf='w']");
      const heightInput = panel.querySelector("[data-tf='h']");
      panel.querySelectorAll("[data-tf]").forEach((input) => {
        input.addEventListener("change", () => {
          const previousWidth = Math.max(1, Number(widthInput.value) || 1);
          const previousHeight = Math.max(1, Number(heightInput.value) || 1);
          if (ratioLocked && input.dataset.tf === "w") {
            const ratio = previousWidth / (Number(input.dataset.lastW) || previousWidth);
            heightInput.value = Math.max(1, Math.round(previousHeight * ratio));
          } else if (ratioLocked && input.dataset.tf === "h") {
            const ratio = previousHeight / (Number(input.dataset.lastH) || previousHeight);
            widthInput.value = Math.max(1, Math.round(previousWidth * ratio));
          }
          widthInput.dataset.lastW = widthInput.value;
          heightInput.dataset.lastH = heightInput.value;

          Core.dispatchCommand("transform", {
            x: Number(panel.querySelector("[data-tf='x']").value) || 0,
            y: Number(panel.querySelector("[data-tf='y']").value) || 0,
            width: Number(widthInput.value) || 1,
            height: Number(heightInput.value) || 1,
            rotation: Number(panel.querySelector("[data-tf='r']").value) || 0,
            skew: Number(panel.querySelector("[data-tf='s']").value) || 0,
          });
        });
      });
    },
    sync(panel, Core) {
      const bounds =
        Core.getActiveSelectionBounds?.() ||
        Core.state?.selectionBounds || { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0 };
      const setValue = (selector, value) => {
        const element = panel.querySelector(selector);
        if (element && document.activeElement !== element) {
          element.value = Math.round(Number(value) || 0);
        }
      };
      setValue("[data-tf='x']", bounds.x);
      setValue("[data-tf='y']", bounds.y);
      setValue("[data-tf='w']", bounds.width);
      setValue("[data-tf='h']", bounds.height);
      setValue("[data-tf='r']", bounds.rotation);
      setValue("[data-tf='s']", bounds.skew);
    },
  });
})();
