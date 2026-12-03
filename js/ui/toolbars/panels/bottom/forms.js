(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const SHAPES = [
    {
      id: "rect",
      label: "Ferramenta Retângulo",
      icon: `<rect x="4" y="6" width="16" height="12" rx="1"/>`,
    },
    {
      id: "ellipse",
      label: "Ferramenta Elipse",
      icon: `<ellipse cx="12" cy="12" rx="8" ry="6"/>`,
    },
    {
      id: "round-rect",
      label: "Ferramenta Retângulo arredondado",
      icon: `<rect x="4" y="6" width="16" height="12" rx="4.5"/>`,
    },
    {
      id: "triangle",
      label: "Ferramenta Triângulo",
      icon: `<polygon points="12,5 20,19 4,19"/>`,
    },
    {
      id: "diamond",
      label: "Ferramenta Diamante",
      icon: `<polygon points="12,4 20,12 12,20 4,12"/>`,
    },
    {
      id: "trapezoid",
      label: "Ferramenta Trapezoide",
      icon: `<polygon points="7,6 17,6 21,18 3,18"/>`,
    },
    {
      id: "polygon",
      label: "Ferramenta Polígono",
      icon: `<polygon points="12,4 19.6,9.5 16.7,18.5 7.3,18.5 4.4,9.5"/>`,
    },
    {
      id: "star",
      label: "Ferramenta Estrela",
      icon: `<polygon points="12,3.5 14.6,9 20.6,9.7 16.1,13.8 17.3,19.8 12,16.8 6.7,19.8 7.9,13.8 3.4,9.7 9.4,9"/>`,
    },
    {
      id: "double-star",
      label: "Ferramenta Estrela dupla",
      icon: `<polygon points="12,3 14.3,7.3 19.2,6.5 17.8,11.2 21.5,14.5 16.8,15.8 16.5,20.7 12,18.5 7.5,20.7 7.2,15.8 2.5,14.5 6.2,11.2 4.8,6.5 9.7,7.3"/>`,
    },
    {
      id: "quad-star",
      label: "Ferramenta Estrela quadrada",
      icon: `<path d="M12 3l2.4 4.2L19 6l-.8 4.6L21.5 13l-4.2 2.4L18.5 20l-4.6-.8L11.5 22l-2.4-4.2L4.5 19l.8-4.6L2 12l4.2-2.4L5 5l4.6.8z"/>`,
    },
    {
      id: "arrow",
      label: "Ferramenta Seta",
      icon: `<path d="M3 12h18M7.5 7.5 3 12l4.5 4.5M16.5 7.5 21 12l-4.5 4.5"/>`,
    },
    {
      id: "donut",
      label: "Ferramenta Rosca",
      icon: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>`,
    },
    {
      id: "pie",
      label: "Ferramenta Pizza",
      icon: `<path d="M12 12V4a8 8 0 1 0 8 8z"/>`,
    },
    {
      id: "segment",
      label: "Ferramenta Segmentar",
      icon: `<path d="M4 16a8 8 0 0 1 16 0z"/>`,
    },
    {
      id: "crescent",
      label: "Ferramenta Crescente",
      icon: `<path d="M16.5 4.5A8 8 0 1 0 19.5 17a6.5 6.5 0 0 1-3-12.5z"/>`,
    },
    {
      id: "gear",
      label: "Ferramenta Engrenagem",
      icon: `<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>`,
    },
    {
      id: "cloud",
      label: "Ferramenta Nuvem",
      icon: `<path d="M6.5 18.5h11a3.5 3.5 0 0 0 .5-6.96A4.5 4.5 0 0 0 9.1 9.4 3.5 3.5 0 0 0 6.5 18.5z"/>`,
    },
    {
      id: "callout-rect",
      label: "Ferramenta Retângulo arredondado de texto explicativo",
      icon: `<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>`,
    },
    {
      id: "callout-ellipse",
      label: "Ferramenta Elipse de texto explicativo",
      icon: `<path d="M12 4.5c-4.7 0-8.5 3-8.5 6.8 0 2.1 1.2 4 3.1 5.2L5.5 20l4.1-2.1c.8.2 1.6.3 2.4.3 4.7 0 8.5-3 8.5-6.8s-3.8-6.9-8.5-6.9z"/>`,
    },
    {
      id: "teardrop",
      label: "Ferramenta Lágrima",
      icon: `<path d="M12 3.5C7.5 9.5 5.5 12.6 5.5 15.2a6.5 6.5 0 0 0 13 0c0-2.6-2-5.7-6.5-11.7z"/>`,
    },
    {
      id: "heart",
      label: "Ferramenta Coração",
      icon: `<path d="M12 20s-8-4.8-8-10.6A4.4 4.4 0 0 1 8.4 5c1.5 0 2.8.7 3.6 1.8A4.4 4.4 0 0 1 15.6 5 4.4 4.4 0 0 1 20 9.4C20 15.2 12 20 12 20z"/>`,
    },
    {
      id: "spiral",
      label: "Ferramenta Espiral",
      icon: `<path d="M12 12c0-1.1.9-2 2-2s2 .9 2 2a3.5 3.5 0 0 1-3.5 3.5A5 5 0 0 1 7.5 10.5 6.5 6.5 0 0 1 14 4a8 8 0 0 1 8 8"/>`,
    },
    {
      id: "qr",
      label: "Ferramenta QR Code",
      icon: `<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zm4 0h2v2h-2zm-4 4h2v2h-2zm4 2h2v2h-2z"/>`,
    },
    {
      id: "cat",
      label: "Ferramenta Gato",
      icon: `<path d="M5 10 4 4.5 9 7.5a8.5 8.5 0 0 1 6 0l5-3-1 5.5a6.5 6.5 0 0 1 1 3.5c0 3.6-3.6 6-8 6s-8-2.4-8-6c0-1.3.4-2.5 1-3.5z"/><circle cx="9.2" cy="12.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.8" cy="12.5" r="1" fill="currentColor" stroke="none"/><path d="M10.5 15.5c.8.7 2.2.7 3 0"/>`,
    },
  ];

  function renderShapeSvg(icon) {
    return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;
  }

  const panelSpec = {
    render({ Core }) {
      const settings = Core.state?.globalToolSettings || {};
      const activeShape = settings.activeShape || "rect";
      const currentItem = SHAPES.find((s) => s.id === activeShape) || SHAPES[0];

      return `
        <div class="rforms-panel" data-forms-panel>
          <div class="rforms-header">
            <span class="rforms-title">Formas</span>
            <span class="rforms-count" data-forms-active-name>${currentItem.label.replace("Ferramenta ", "")}</span>
          </div>
          <div class="rforms-list" role="listbox" aria-label="Lista de formas">
            ${SHAPES.map((shape) => {
              const selected = shape.id === activeShape;
              return `
                <button
                  type="button"
                  class="rforms-item ${selected ? "is-active" : ""}"
                  data-shape-id="${shape.id}"
                  role="option"
                  aria-selected="${selected}"
                  title="${shape.label}"
                >
                  <span class="rforms-item-icon">${renderShapeSvg(shape.icon)}</span>
                  <span class="rforms-item-label">${shape.label}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    },

    mount(panel, { Core }) {
      const settings = Core.state.globalToolSettings || (Core.state.globalToolSettings = {});
      const nameOut = panel.querySelector("[data-forms-active-name]");

      panel.querySelectorAll("[data-shape-id]").forEach((button) => {
        button.addEventListener("click", (event) => {
          event.stopPropagation();
          const shapeId = button.dataset.shapeId;
          const shapeMeta = SHAPES.find((s) => s.id === shapeId);
          if (!shapeMeta) return;

          settings.activeShape = shapeId;
          if (Core.state) {
            Core.state.activeTool = "forms";
            Core.state.activeShape = shapeId;
          }

          panel.querySelectorAll("[data-shape-id]").forEach((btn) => {
            const isSelected = btn.dataset.shapeId === shapeId;
            btn.classList.toggle("is-active", isSelected);
            btn.setAttribute("aria-selected", String(isSelected));
          });

          if (nameOut) {
            nameOut.textContent = shapeMeta.label.replace("Ferramenta ", "");
          }

          Core.dispatchCommand?.("forms", { shape: shapeId, label: shapeMeta.label });
          Core.emit?.("forms:select", { shape: shapeId, label: shapeMeta.label });
          Core.emit?.("render:request");
        });
      });
    },
  };

  Toolbar.registerPanel("4f-forms", panelSpec);
  Toolbar.registerPanel("4f-move", panelSpec);

  window.RoblesFormsTool = {
    panelId: "4f-forms",
    shapes: SHAPES,
  };
})();
