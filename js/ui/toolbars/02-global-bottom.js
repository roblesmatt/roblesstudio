(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;
  const colorPanelModule = Toolbar.getPanel("3f-color");
  if (!colorPanelModule) throw new Error("O painel global de cor não foi registrado.");

  let bottomAdjustPopover = null;
  let bottomActionPopover = null;

  const BOTTOM_GLOBAL_ACTIONS = [
    {
      id: "1f-select",
      cmd: "select",
      label: "1f · Seleção",
      icon: Toolbar.getIcon("select", undefined, Toolbar.svg(`<path d="M4 4l7 17 2.5-6.5L20 12z"/>`)),
    },
    {
      id: "7f-bezier",
      cmd: "bezier",
      label: "7f · Bézier",
      icon: Toolbar.getIcon(
        "bezier",
        undefined,
        Toolbar.svg(`<path d="M4 18C6 6 18 6 20 18"/><line x1="4" y1="18" x2="9" y2="9"/><line x1="20" y1="18" x2="15" y2="9"/><circle cx="9" cy="9" r="2"/><circle cx="15" cy="9" r="2"/><circle cx="4" cy="18" r="1.5"/><circle cx="20" cy="18" r="1.5"/>`)
      ),
    },
    {
      id: "2f-stroke",
      cmd: "stroke",
      label: "2f · Traçado",
      icon: Toolbar.getIcon("stroke", undefined, Toolbar.svg(`<path d="M4 17h16"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M7 15V7h10v8"/>`)),
    },
    {
      id: "3f-color",
      cmd: "color",
      label: "3f · Cor",
      isColor: true,
      icon: Toolbar.getIcon("color", undefined, Toolbar.svg(`<circle cx="12" cy="12" r="7"/>`)),
    },
    {
      id: "4f-move",
      cmd: "move",
      label: "4f · Mover",
      icon: Toolbar.getIcon("move", undefined, Toolbar.svg(`<path d="M12 2v20M2 12h20"/><path d="M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>`)),
    },
    {
      id: "5f-typography",
      cmd: "typography",
      label: "5f · Tipografia",
      icon: Toolbar.getIcon("typography", undefined, Toolbar.svg(`<path d="M4 6h16M12 6v13M8 19h8"/>`)),
    },
    {
      id: "6f-adjust",
      cmd: "adjust",
      label: "6f · Ajuste e Transformação",
      isAdjust: true,
      icon: Toolbar.getIcon("adjust", undefined, Toolbar.svg(`<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/>`)),
    },
  ];

  function isStrokePinned() {
    return (
      bottomActionPopover?.dataset.action === "2f-stroke" &&
      Boolean(Core.state?.globalToolSettings?.strokePinned)
    );
  }

  function closeBottomActionPopover(force = false) {
    if (!bottomActionPopover) return;
    if (!force && isStrokePinned()) return;
    bottomActionPopover.dataset.open = "false";
    bottomActionPopover.style.display = "none";
  }

  function createBottomActionPopover() {
    if (bottomActionPopover) return bottomActionPopover;
    bottomActionPopover = document.createElement("section");
    bottomActionPopover.className = "hud-pill hud-bottom-popover global-bottom-popover";
    Toolbar.host().appendChild(bottomActionPopover);
    return bottomActionPopover;
  }

  function getPanelContext(actionId) {
    return {
      Core,
      getActiveColorSwatch: colorPanelModule.getActiveColorSwatch,
      getGlobalColor: colorPanelModule.getGlobalColor,
      normalizeHex: colorPanelModule.normalizeHex,
      refresh: () => refreshBottomActionPopover(actionId),
    };
  }

  function renderBottomActionPopover(actionId) {
    const panel = createBottomActionPopover();
    const module = Toolbar.getPanel(actionId);
    if (!module) {
      if (actionId === "7f-bezier") {
        panel.innerHTML = `<div class="global-action-status">Ferramenta Bézier (7f-bezier) em modo direto.</div>`;
        return panel;
      }
      throw new Error(`Painel global não registrado: ${actionId}`);
    }
    panel.innerHTML = `
      ${module.render(getPanelContext(actionId))}
    `;
    panel.classList.toggle("global-color-panel", actionId === "3f-color");
    module.mount?.(panel, getPanelContext(actionId));
    return panel;
  }

  function refreshBottomActionPopover(actionId) {
    const wasOpen = bottomActionPopover?.dataset.open === "true";
    const panel = renderBottomActionPopover(actionId);
    panel.dataset.action = actionId;
    panel.dataset.open = wasOpen ? "true" : "false";
    panel.style.display = wasOpen ? "flex" : "none";
  }

  function syncTransformInputs() {
    if (!bottomAdjustPopover) return;
    Toolbar.getPanel("6f-adjust")?.sync(bottomAdjustPopover, Core);
  }

  function closeBottomAdjustPopover() {
    if (!bottomAdjustPopover) return;
    bottomAdjustPopover.dataset.open = "false";
    bottomAdjustPopover.style.display = "none";
    const adjustButton = document.querySelector(".hud-bottom-center [data-bottom-action='6f-adjust']");
    adjustButton?.classList.remove("is-active");
  }

  function createBottomAdjustPopover() {
    if (bottomAdjustPopover) return bottomAdjustPopover;
    const module = Toolbar.getPanel("6f-adjust");
    if (!module) throw new Error("O painel global de ajuste não foi registrado.");

    bottomAdjustPopover = document.createElement("div");
    bottomAdjustPopover.className = "hud-pill hud-bottom-popover";
    bottomAdjustPopover.innerHTML = module.render({ Core });
    Toolbar.host().appendChild(bottomAdjustPopover);
    module.mount(bottomAdjustPopover, { Core, sync: syncTransformInputs });
    return bottomAdjustPopover;
  }

  function toggleBottomAdjustPopover(force) {
    if (bottomActionPopover?.dataset.open === "true") closeBottomActionPopover(true);
    const panel = createBottomAdjustPopover();
    const open = typeof force === "boolean" ? force : panel.dataset.open !== "true";
    panel.dataset.open = open ? "true" : "false";
    panel.style.display = open ? "flex" : "none";
    if (open) {
      Core.deactivateGlobalSelectionTool?.();
      syncTransformInputs();
      const widthInput = panel.querySelector("[data-tf='w']");
      const heightInput = panel.querySelector("[data-tf='h']");
      if (widthInput) widthInput.dataset.lastW = widthInput.value;
      if (heightInput) heightInput.dataset.lastH = heightInput.value;
    }
    document.querySelector(".hud-bottom-center [data-bottom-action='6f-adjust']")
      ?.classList.toggle("is-active", open);
  }

  function toggleBottomActionPopover(actionId, force) {
    if (bottomAdjustPopover?.dataset.open === "true") toggleBottomAdjustPopover(false);
    const previousAction = bottomActionPopover?.dataset.action;
    const wasOpen = bottomActionPopover?.dataset.open === "true";
    const panel = renderBottomActionPopover(actionId);
    const open = typeof force === "boolean" ? force : previousAction !== actionId || !wasOpen;
    panel.dataset.action = actionId;
    panel.dataset.open = open ? "true" : "false";
    panel.style.display = open ? "flex" : "none";

    if (actionId === "1f-select") {
      if (open) {
        Core.activateGlobalSelectionTool?.();
        Core.setGlobalSelection("object");
      } else {
        Core.deactivateGlobalSelectionTool?.();
      }
    } else if (open) {
      Core.deactivateGlobalSelectionTool?.();
      if (actionId === "7f-bezier") {
        if (Core.state) Core.state.activeTool = "bezier";
        Core.dispatchCommand?.("bezier", { type: "activate" });
      }
    }

    document.querySelectorAll(".hud-bottom-center [data-bottom-action]").forEach((button) => {
      const isSelectBtn = button.dataset.bottomAction === "1f-select";
      const activeBySelectionTool = isSelectBtn && Boolean(Core.state?._selectionToolActive);
      button.classList.toggle(
        "is-active",
        activeBySelectionTool ||
          (button.dataset.bottomAction === actionId && open && actionId !== "3f-color")
      );
    });
  }

  document.addEventListener("pointerdown", (event) => {
    const bar = document.querySelector(".hud-bottom-center");
    if (
      bar?.contains(event.target) ||
      bottomActionPopover?.contains(event.target) ||
      bottomAdjustPopover?.contains(event.target)
    ) return;

    if (bottomActionPopover?.dataset.open === "true") closeBottomActionPopover(false);
    if (bottomAdjustPopover?.dataset.open === "true") closeBottomAdjustPopover();
  }, true);

  function renderBottomCenterGlobalBar() {
    let bar = document.querySelector(".hud-bottom-center");
    if (!bar) {
      bar = document.createElement("nav");
      bar.className = "hud-pill hud-bottom-center";
      bar.setAttribute("aria-label", "Ferramentas globais inferiores");
      Toolbar.host().appendChild(bar);
    }

    const activeBottom = Core.state?._selectionToolActive
      ? "1f-select"
      : Core.state?.activeBottomAction || "1f-select";
    const adjustOpen = bottomAdjustPopover?.dataset.open === "true";
    const fillColor = colorPanelModule.normalizeHex(colorPanelModule.getGlobalColor("fill")) || "#3F3F37";
    const strokeColor = colorPanelModule.normalizeHex(colorPanelModule.getGlobalColor("stroke")) || "#3F3F37";
    bar.innerHTML = BOTTOM_GLOBAL_ACTIONS.map((action) => {
      const isActive = !action.isColor && (action.isAdjust ? adjustOpen : activeBottom === action.id);
      const content = action.isColor
        ? `<span class="global-color-indicator" style="--global-fill-color:${fillColor};--global-stroke-color:${strokeColor}" aria-hidden="true"><span></span></span>`
        : action.icon;
      return `<button type="button" class="tool-btn ${isActive ? "is-active" : ""}"
        data-bottom-action="${action.id}" data-global-cmd="${action.cmd}" title="${action.label}">${content}</button>`;
    }).join("");

    bar.querySelectorAll("[data-bottom-action]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        const actionId = button.dataset.bottomAction;
        if (actionId === "6f-adjust") {
          toggleBottomAdjustPopover();
          return;
        }
        if (Core.state) Core.state.activeBottomAction = actionId;
        toggleBottomActionPopover(actionId);
      });
    });
  }

  Core.on("ui:update", () => {
    renderBottomCenterGlobalBar();
    syncTransformInputs();
  });
  Core.on("selection:changed", syncTransformInputs);
  Core.on("selection:tool-state", renderBottomCenterGlobalBar);
  window.addEventListener("resize", () => {
    renderBottomCenterGlobalBar();
    Core.modules[Core.state.activeArea]?.renderBars?.();
  });
  renderBottomCenterGlobalBar();
})();
