// 3-ui-toolbars.js — Barras Globais e Gaveta Expansível de Estágios (.hud-top-right) no Mobile

(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  let topCenterBar = document.querySelector(".hud-top-center");
  let bottomCenterBar = document.querySelector(".hud-bottom-center");
  let bottomAdjustPopover = null;
  let bottomLeftBar = document.getElementById("core-bottom-left-bar");
  let bottomRightBar = document.getElementById("core-bottom-right-bar");

  let isRightDrawerExpanded = false;
  let rightDrawerBoundEl = null;
  let rightDrawerObserver = null;

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;

  const getIcon = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  const SVG = (d) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

  function getVisibleRightStageBars() {
    return Array.from(document.querySelectorAll(".hud-top-right")).filter((el) => {
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    });
  }

  function applyRightDrawerStateToBar(bar, expanded) {
    if (!bar) return;
    bar.classList.toggle("is-mobile-expanded", expanded);
    bar.classList.toggle("is-open", expanded);

    if (!isMobileViewport()) {
      bar.style.maxWidth = "";
      bar.style.overflow = "";
      bar.style.gap = "4px";
      bar.querySelectorAll(".tool-btn").forEach((btn) => {
        btn.style.display = "inline-flex";
      });
      return;
    }

    const buttons = Array.from(bar.querySelectorAll(".tool-btn"));
    const activeBtn = bar.querySelector(".tool-btn.is-active") || buttons[0];

    if (!expanded) {
      bar.style.maxWidth = "44px";
      bar.style.overflow = "hidden";
      bar.style.gap = "0px";
      buttons.forEach((btn) => {
        btn.style.display = btn === activeBtn ? "inline-flex" : "none";
      });
    } else {
      bar.style.maxWidth = "calc(100vw - 20px)";
      bar.style.overflow = "visible";
      bar.style.gap = "4px";
      buttons.forEach((btn) => {
        btn.style.display = "inline-flex";
      });
    }
  }

  function syncRightStageDrawer() {
    const bars = getVisibleRightStageBars();
    if (!bars.length) return;

    if (!isMobileViewport()) {
      isRightDrawerExpanded = false;
    }

    const expanded = isMobileViewport() && isRightDrawerExpanded;

    bars.forEach((bar) => {
      applyRightDrawerStateToBar(bar, expanded);

      if (!bar.dataset.stageDrawerBound) {
        bar.dataset.stageDrawerBound = "1";
        bar.addEventListener(
          "click",
          (e) => {
            if (!isMobileViewport()) return;

            if (!isRightDrawerExpanded) {
              e.preventDefault();
              e.stopPropagation();
              e.stopImmediatePropagation?.();
              isRightDrawerExpanded = true;
              syncRightStageDrawer();
              return;
            }

            const clickedBtn = e.target.closest?.("button, .tool-btn");
            if (clickedBtn && bar.contains(clickedBtn)) {
              setTimeout(() => {
                isRightDrawerExpanded = false;
                syncRightStageDrawer();
              }, 80);
            }
          },
          true
        );
      }
    });

    if (!rightDrawerObserver && typeof MutationObserver !== "undefined") {
      const targetRoot = document.querySelector(".viewport, .studio-shell, body") || document.body;
      rightDrawerObserver = new MutationObserver(() => {
        requestAnimationFrame(() => syncRightStageDrawer());
      });
      rightDrawerObserver.observe(targetRoot, { childList: true, subtree: true });
    }
  }

  // Barra Central Superior (1e a 6e)
  const GLOBAL_EDIT_ACTIONS = [
    {
      id: "undo",
      label: "1e · Voltar (Ctrl+Z)",
      icon: getIcon("undo", undefined, SVG(`<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`)),
    },
    {
      id: "copy",
      label: "2e · Copiar (Ctrl+C)",
      icon: getIcon("copy", undefined, SVG(`<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`)),
    },
    {
      id: "paste",
      label: "3e · Colar (Ctrl+V)",
      icon: getIcon("paste", undefined, SVG(`<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>`)),
    },
    {
      id: "group",
      label: "4e · Agrupar (Ctrl+G)",
      icon: getIcon("group", undefined, SVG(`<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4a3.5 3.5 0 0 1 3.5 3.5v4"/><path d="M14 17.5h-4A3.5 3.5 0 0 1 6.5 14v-4"/>`)),
    },
    {
      id: "snap",
      label: "5e · Ativar Magnético (Snap)",
      icon: getIcon("snap", undefined, SVG(`<path d="M6 15V9a6 6 0 1 1 12 0v6"/><path d="M6 15h4v4H6z"/><path d="M14 15h4v4h-4z"/>`)),
    },
    {
      id: "redo",
      label: "6e · Refazer (Ctrl+Y)",
      icon: getIcon("redo", undefined, SVG(`<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>`)),
    },
  ];

  // Barra Central Inferior (1f a 6f): Seleção, Traçado, Cor, Mover, Tipografia, Ajuste
  const BOTTOM_GLOBAL_ACTIONS = [
    {
      id: "1f-select",
      cmd: "select",
      label: "1f · Seleção",
      icon: getIcon("select", undefined, SVG(`<path d="M4 4l7 17 2.5-6.5L20 12z"/>`)),
    },
    {
      id: "2f-stroke",
      cmd: "stroke",
      label: "2f · Traçado",
      icon: getIcon("stroke", undefined, SVG(`<path d="M4 17h16"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M7 15V7h10v8"/>`)),
    },
    {
      id: "3f-color",
      cmd: "color",
      label: "3f · Cor",
      isColor: true,
      icon: getIcon("color", undefined, SVG(`<circle cx="12" cy="12" r="7"/>`)),
    },
    {
      id: "4f-move",
      cmd: "move",
      label: "4f · Mover",
      icon: getIcon("move", undefined, SVG(`<path d="M12 2v20M2 12h20"/><path d="M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>`)),
    },
    {
      id: "5f-typography",
      cmd: "typography",
      label: "5f · Tipografia",
      icon: getIcon("typography", undefined, SVG(`<path d="M4 6h16M12 6v13M8 19h8"/>`)),
    },
    {
      id: "6f-adjust",
      cmd: "adjust",
      label: "6f · Ajuste e Transformação",
      isAdjust: true,
      icon: getIcon("adjust", undefined, SVG(`<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/>`)),
    },
  ];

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
  ];

  const host = () => document.querySelector(".viewport, .studio-shell, body");

  function renderTopCenterGlobalBar() {
    if (!topCenterBar) {
      topCenterBar = document.createElement("nav");
      topCenterBar.className = "hud-pill hud-top-center";
      topCenterBar.setAttribute("aria-label", "Ações globais de edição");
      host().appendChild(topCenterBar);
    }
    const snapActive = Boolean(Core.state.settings.snapEnabled);

    topCenterBar.innerHTML = GLOBAL_EDIT_ACTIONS.map((act) => `
      <button type="button" class="tool-btn ${act.id === "snap" && snapActive ? "is-active" : ""}"
        data-global-cmd="${act.id}" title="${act.label}">${act.icon}</button>`).join("");

    topCenterBar.querySelectorAll("[data-global-cmd]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        Core.dispatchCommand(btn.dataset.globalCmd);
      });
    });
  }

  function getActiveColorSwatch() {
    return (
      Core.state?.activeColor ||
      Core.state?.style?.fill ||
      Core.state?.settings?.activeColor ||
      "#3F3F37"
    );
  }

  function syncTransformInputs() {
    if (!bottomAdjustPopover) return;
    const bounds =
      Core.getActiveSelectionBounds?.() ||
      Core.state?.selectionBounds || { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0 };

    const setVal = (sel, val) => {
      const el = bottomAdjustPopover.querySelector(sel);
      if (el && document.activeElement !== el) el.value = Math.round(Number(val) || 0);
    };
    setVal("[data-tf='x']", bounds.x);
    setVal("[data-tf='y']", bounds.y);
    setVal("[data-tf='w']", bounds.width);
    setVal("[data-tf='h']", bounds.height);
    setVal("[data-tf='r']", bounds.rotation);
    setVal("[data-tf='s']", bounds.skew);
  }

  function toggleBottomAdjustPopover(force) {
    if (!bottomAdjustPopover) {
      bottomAdjustPopover = document.createElement("div");
      bottomAdjustPopover.className = "hud-pill hud-bottom-popover";

      bottomAdjustPopover.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(0,0,0,0.14);padding-bottom:5px;font-weight:700;">
          <span>Ajuste & Transformar</span>
          <button type="button" data-close-adjust style="background:none;border:none;color:inherit;cursor:pointer;font-size:12px;">✕</button>
        </div>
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

      host().appendChild(bottomAdjustPopover);

      let ratioLocked = true;
      const lockBtn = bottomAdjustPopover.querySelector("[data-tf-lock]");
      lockBtn.addEventListener("click", () => {
        ratioLocked = !ratioLocked;
        lockBtn.classList.toggle("is-active", ratioLocked);
      });

      bottomAdjustPopover.querySelector("[data-close-adjust]").addEventListener("click", () => {
        toggleBottomAdjustPopover(false);
      });

      bottomAdjustPopover.querySelectorAll("[data-adjust-op]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          Core.dispatchCommand("adjust", { operation: btn.dataset.adjustOp });
          syncTransformInputs();
        });
      });

      const wInput = bottomAdjustPopover.querySelector("[data-tf='w']");
      const hInput = bottomAdjustPopover.querySelector("[data-tf='h']");

      bottomAdjustPopover.querySelectorAll("[data-tf]").forEach((inp) => {
        inp.addEventListener("change", () => {
          const prevW = Math.max(1, Number(wInput.value) || 1);
          const prevH = Math.max(1, Number(hInput.value) || 1);
          if (ratioLocked && inp.dataset.tf === "w") {
            const ratio = prevW / (Number(inp.dataset.lastW) || prevW);
            hInput.value = Math.max(1, Math.round(prevH * ratio));
          } else if (ratioLocked && inp.dataset.tf === "h") {
            const ratio = prevH / (Number(inp.dataset.lastH) || prevH);
            wInput.value = Math.max(1, Math.round(prevW * ratio));
          }
          wInput.dataset.lastW = wInput.value;
          hInput.dataset.lastH = hInput.value;

          Core.dispatchCommand("transform", {
            x: Number(bottomAdjustPopover.querySelector("[data-tf='x']").value) || 0,
            y: Number(bottomAdjustPopover.querySelector("[data-tf='y']").value) || 0,
            width: Number(wInput.value) || 1,
            height: Number(hInput.value) || 1,
            rotation: Number(bottomAdjustPopover.querySelector("[data-tf='r']").value) || 0,
            skew: Number(bottomAdjustPopover.querySelector("[data-tf='s']").value) || 0,
          });
        });
      });
    }

    const open = typeof force === "boolean" ? force : bottomAdjustPopover.dataset.open !== "true";
    bottomAdjustPopover.dataset.open = open ? "true" : "false";
    bottomAdjustPopover.style.display = open ? "flex" : "none";
    if (open) {
      syncTransformInputs();
      const wEl = bottomAdjustPopover.querySelector("[data-tf='w']");
      const hEl = bottomAdjustPopover.querySelector("[data-tf='h']");
      if (wEl) wEl.dataset.lastW = wEl.value;
      if (hEl) hEl.dataset.lastH = hEl.value;
    }
    const adjBtn = bottomCenterBar?.querySelector("[data-bottom-action='6f-adjust']");
    if (adjBtn) adjBtn.classList.toggle("is-active", open);
  }

  // Barra Central Inferior (1f a 6f) — sem carrossel, alinhada aos cantos
  function renderBottomCenterGlobalBar() {
    if (!bottomCenterBar) {
      bottomCenterBar = document.createElement("nav");
      bottomCenterBar.className = "hud-pill hud-bottom-center";
      bottomCenterBar.setAttribute("aria-label", "Ferramentas globais inferiores");
      host().appendChild(bottomCenterBar);
    }

    const activeBottom = Core.state?.activeBottomAction || "1f-select";
    const adjustOpen = bottomAdjustPopover?.dataset.open === "true";
    const swatchColor = getActiveColorSwatch();

    bottomCenterBar.innerHTML = BOTTOM_GLOBAL_ACTIONS.map((act) => {
      const isActive = act.isAdjust ? adjustOpen : activeBottom === act.id;
      const content = act.isColor
        ? `<span style="width:15px;height:15px;border-radius:50%;background:${swatchColor};border:1.5px solid currentColor;display:inline-block;"></span>`
        : act.icon;
      return `<button type="button" class="tool-btn ${isActive ? "is-active" : ""}"
        data-bottom-action="${act.id}" data-global-cmd="${act.cmd}" title="${act.label}">${content}</button>`;
    }).join("");

    bottomCenterBar.querySelectorAll("[data-bottom-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const actionId = btn.dataset.bottomAction;
        const cmd = btn.dataset.globalCmd;

        if (actionId === "6f-adjust") {
          toggleBottomAdjustPopover();
          return;
        }

        if (Core.state) Core.state.activeBottomAction = actionId;
        bottomCenterBar.querySelectorAll("[data-bottom-action]").forEach((b) => {
          if (b.dataset.bottomAction !== "6f-adjust") {
            b.classList.toggle("is-active", b.dataset.bottomAction === actionId);
          }
        });

        Core.dispatchCommand(cmd, { actionId });
      });
    });
  }

  // Canto Inferior Esquerdo: APENAS 1 ícone (Tela Inicial)
  function renderBottomLeftHomeButton() {
    if (!bottomLeftBar) {
      bottomLeftBar = document.createElement("div");
      bottomLeftBar.id = "core-bottom-left-bar";
      bottomLeftBar.className = "hud-pill hud-bottom-left";
      host().appendChild(bottomLeftBar);
    }

    const homeIcon = getIcon(
      "home",
      undefined,
      SVG(`<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>`)
    );

    bottomLeftBar.innerHTML = `
      <button type="button" class="tool-btn" data-home-trigger title="Ecrã Inicial">${homeIcon}</button>
    `;

    bottomLeftBar.querySelector("[data-home-trigger]").addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.RoblesHome?.saveCurrentProject) {
        window.RoblesHome.saveCurrentProject();
      }
      window.RoblesHome?.show?.();
    });
  }

  // Canto Inferior Direito: APENAS 1 ícone (Inspetor unificado)
  function renderBottomRightInspectorButton() {
    if (!bottomRightBar) {
      bottomRightBar = document.getElementById("core-bottom-right-bar") || document.querySelector(".hud-bottom-right");
    }
    if (!bottomRightBar) {
      bottomRightBar = document.createElement("div");
      bottomRightBar.id = "core-bottom-right-bar";
      bottomRightBar.className = "hud-pill hud-bottom-right";
      host().appendChild(bottomRightBar);
    }

    const inspectorIcon = getIcon(
      "inspector",
      undefined,
      SVG(`<rect x="3" y="3" width="18" height="18" rx="3"/><line x1="15" y1="3" x2="15" y2="21"/>`)
    );

    const enforceSingleInspectorBtn = () => {
      const buttons = bottomRightBar.querySelectorAll("button, .tool-btn");
      if (buttons.length === 1 && buttons[0].hasAttribute("data-inspector-trigger")) return;

      bottomRightBar.innerHTML = `
        <button type="button" class="tool-btn" data-inspector-trigger title="Inspetor (Camadas, Histórico, Configurações, Importar, Presets e Exportar)">${inspectorIcon}</button>
      `;

      bottomRightBar.querySelector("[data-inspector-trigger]").addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.RoblesInspector?.toggle) {
          window.RoblesInspector.toggle();
        } else {
          Core.emit("inspector:toggle");
        }
      });
    };

    enforceSingleInspectorBtn();

    if (!bottomRightBar.dataset.lockedObserver) {
      bottomRightBar.dataset.lockedObserver = "1";
      new MutationObserver(() => enforceSingleInspectorBtn()).observe(bottomRightBar, {
        childList: true,
        subtree: true,
      });
    }
  }

  document.addEventListener("click", (e) => {
    if (!isRightDrawerExpanded) return;
    const rightBar = document.querySelector(".hud-top-right");
    if (rightBar && rightBar.contains(e.target)) return;
    isRightDrawerExpanded = false;
    syncRightStageDrawer();
  });

  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (!(e.ctrlKey || e.metaKey)) return;
    const k = e.key.toLowerCase();
    const map = { z: e.shiftKey ? "redo" : "undo", y: "redo", c: "copy", v: "paste", g: "group" };
    if (map[k]) {
      e.preventDefault();
      Core.dispatchCommand(map[k]);
    }
  });

  Core.on("ui:update", () => {
    renderTopCenterGlobalBar();
    renderBottomCenterGlobalBar();
    syncTransformInputs();
    syncRightStageDrawer();
  });
  Core.on("selection:changed", syncTransformInputs);

  renderTopCenterGlobalBar();
  renderBottomCenterGlobalBar();
  renderBottomLeftHomeButton();
  renderBottomRightInspectorButton();
  syncRightStageDrawer();

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) {
      isRightDrawerExpanded = false;
    }
    renderTopCenterGlobalBar();
    renderBottomCenterGlobalBar();
    syncRightStageDrawer();
    Core.modules[Core.state.activeArea]?.renderBars?.();
  });
})();