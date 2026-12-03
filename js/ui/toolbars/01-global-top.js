(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;
  const GLOBAL_EDIT_ACTIONS = [
    {
      id: "undo",
      panelId: "1e-undo",
      label: "1e · Voltar (Ctrl+Z)",
      icon: Toolbar.getIcon("undo", undefined, Toolbar.svg(`<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`)),
    },
    {
      id: "copy",
      panelId: "2e-copy",
      label: "2e · Copiar (Ctrl+C)",
      icon: Toolbar.getIcon("copy", undefined, Toolbar.svg(`<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`)),
    },
    {
      id: "paste",
      panelId: "3e-paste",
      label: "3e · Colar (Ctrl+V)",
      icon: Toolbar.getIcon("paste", undefined, Toolbar.svg(`<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>`)),
    },
    {
      id: "group",
      panelId: "4e-group",
      label: "4e · Agrupar (Ctrl+G)",
      icon: Toolbar.getIcon("group", undefined, Toolbar.svg(`<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4a3.5 3.5 0 0 1 3.5 3.5v4"/><path d="M14 17.5h-4A3.5 3.5 0 0 1 6.5 14v-4"/>`)),
    },
    {
      id: "snap",
      panelId: "5e-snap",
      label: "5e · Ativar Magnético (Snap)",
      icon: Toolbar.getIcon("snap", undefined, Toolbar.svg(`<path d="M6 15V9a6 6 0 1 1 12 0v6"/><path d="M6 15h4v4H6z"/><path d="M14 15h4v4h-4z"/>`)),
    },
    {
      id: "delete",
      panelId: "6e-delete",
      label: "6e · Excluir (Del / Backspace)",
      icon: Toolbar.getIcon(
        "delete",
        undefined,
        Toolbar.svg(`<polyline points="3.5 5.5 16.5 5.5"/><path d="M7.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5"/><path d="M6 5.5l.8 11a1.5 1.5 0 0 0 1.5 1.4h3.4a1.5 1.5 0 0 0 1.5-1.4l.8-11"/>`)
      ),
    },
    {
      id: "redo",
      panelId: "7e-redo",
      label: "7e · Refazer (Ctrl+Y)",
      icon: Toolbar.getIcon("redo", undefined, Toolbar.svg(`<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>`)),
    },
  ];

  let topActionPopover = null;
  let activeTopAction = null;

  function closeTopActionPopover() {
    if (!topActionPopover) return;
    topActionPopover.dataset.open = "false";
    topActionPopover.style.display = "none";
    activeTopAction = null;
    renderTopCenterGlobalBar();
  }

  function createTopActionPopover() {
    if (topActionPopover) return topActionPopover;
    topActionPopover = document.createElement("section");
    topActionPopover.className = "hud-pill hud-top-popover global-top-popover";
    topActionPopover.setAttribute("role", "dialog");
    topActionPopover.setAttribute("aria-label", "Painel de ferramenta superior");
    Toolbar.host().appendChild(topActionPopover);
    return topActionPopover;
  }

  function getPanelContext(action) {
    return {
      Core,
      close: closeTopActionPopover,
      refresh: () => renderTopActionPopover(action),
    };
  }

  function renderTopActionPopover(actionId) {
    const action = GLOBAL_EDIT_ACTIONS.find((item) => item.id === actionId);
    if (!action) throw new Error(`Ação da barra superior desconhecida: ${actionId}`);
    const module = Toolbar.getPanel(action.panelId);
    if (!module) throw new Error(`Painel da barra superior não registrado: ${action.panelId}`);
    const panel = createTopActionPopover();
    panel.innerHTML = `
      ${module.render(getPanelContext(action.id))}
    `;
    panel.dataset.action = actionId;
    module.mount?.(panel, getPanelContext(action.id));
    panel.dataset.open = "true";
    panel.style.display = "flex";
  }

  function toggleTopActionPopover(actionId) {
    const alreadyOpen = activeTopAction === actionId && topActionPopover?.dataset.open === "true";
    if (alreadyOpen) {
      closeTopActionPopover();
      return;
    }
    activeTopAction = actionId;
    renderTopActionPopover(actionId);
    renderTopCenterGlobalBar();
  }

  function renderTopCenterGlobalBar() {
    let bar = document.querySelector(".hud-top-center");
    if (!bar) {
      bar = document.createElement("nav");
      bar.className = "hud-pill hud-top-center";
      bar.setAttribute("aria-label", "Ações globais de edição");
      Toolbar.host().appendChild(bar);
    }

    const snapActive = Boolean(Core.state?.settings?.snapEnabled);
    bar.innerHTML = GLOBAL_EDIT_ACTIONS.map((action) => {
      const classes = [
        "tool-btn",
        action.id === "snap" && snapActive ? "is-active" : "",
        action.id === activeTopAction ? "is-open" : "",
      ].filter(Boolean).join(" ");
      return `<button type="button" class="${classes}" data-global-cmd="${action.id}"
        aria-expanded="${action.id === activeTopAction}" title="${action.label}">${action.icon}</button>`;
    }).join("");
    bar.querySelectorAll("[data-global-cmd]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleTopActionPopover(button.dataset.globalCmd);
      });
    });
  }

  window.addEventListener("keydown", (event) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

    if (!(event.ctrlKey || event.metaKey) && (event.key === "Delete" || event.key === "Backspace")) {
      if (typeof window.RoblesDelete?.deleteSelection === "function") {
        event.preventDefault();
        window.RoblesDelete.deleteSelection();
        Core.emit?.("ui:update");
      }
      return;
    }

    if (!(event.ctrlKey || event.metaKey)) return;
    const key = event.key.toLowerCase();
    const commands = { z: event.shiftKey ? "redo" : "undo", y: "redo", c: "copy", v: "paste", g: "group" };
    if (commands[key]) {
      event.preventDefault();
      Core.dispatchCommand(commands[key]);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!activeTopAction) return;
    const bar = document.querySelector(".hud-top-center");
    if (bar?.contains(event.target) || topActionPopover?.contains(event.target)) return;
    closeTopActionPopover();
  }, true);

  Core.on("ui:update", renderTopCenterGlobalBar);
  window.addEventListener("resize", () => {
    renderTopCenterGlobalBar();
    Core.modules[Core.state.activeArea]?.renderBars?.();
  });
  renderTopCenterGlobalBar();
})();
