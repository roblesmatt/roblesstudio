(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;
  let bottomLeftBar = document.getElementById("core-bottom-left-bar");
  let bottomRightBar = document.getElementById("core-bottom-right-bar");
  let isRightDrawerExpanded = false;
  let rightDrawerObserver = null;

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 480px)").matches;

  function syncHomeButton(visible = Boolean(window.RoblesHome?.isOpen?.())) {
    const button = bottomLeftBar?.querySelector("[data-home-trigger]");
    if (!button) return;
    button.classList.toggle("is-active", visible);
    button.setAttribute("aria-pressed", String(visible));
  }

  function getVisibleRightStageBars() {
    return Array.from(document.querySelectorAll(".hud-top-right")).filter((element) => {
      const style = window.getComputedStyle(element);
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
      bar.querySelectorAll(".tool-btn").forEach((button) => {
        button.style.display = "inline-flex";
      });
      return;
    }

    const buttons = Array.from(bar.querySelectorAll(".tool-btn"));
    const activeButton = bar.querySelector(".tool-btn.is-active") || buttons[0];
    if (!expanded) {
      bar.style.maxWidth = "44px";
      bar.style.overflow = "hidden";
      bar.style.gap = "0px";
      buttons.forEach((button) => {
        button.style.display = button === activeButton ? "inline-flex" : "none";
      });
    } else {
      bar.style.maxWidth = "calc(100vw - 20px)";
      bar.style.overflow = "visible";
      bar.style.gap = "4px";
      buttons.forEach((button) => {
        button.style.display = "inline-flex";
      });
    }
  }

  function syncRightStageDrawer() {
    const bars = getVisibleRightStageBars();
    if (!bars.length) return;
    if (!isMobileViewport()) isRightDrawerExpanded = false;

    const expanded = isMobileViewport() && isRightDrawerExpanded;
    bars.forEach((bar) => {
      applyRightDrawerStateToBar(bar, expanded);
      if (bar.dataset.stageDrawerBound) return;
      bar.dataset.stageDrawerBound = "1";
      bar.addEventListener("click", (event) => {
        if (!isMobileViewport()) return;
        if (!isRightDrawerExpanded) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation?.();
          isRightDrawerExpanded = true;
          syncRightStageDrawer();
          return;
        }

        const clickedButton = event.target.closest?.("button, .tool-btn");
        if (clickedButton && bar.contains(clickedButton)) {
          setTimeout(() => {
            isRightDrawerExpanded = false;
            syncRightStageDrawer();
          }, 80);
        }
      }, true);
    });

    if (!rightDrawerObserver && typeof MutationObserver !== "undefined") {
      const root = document.querySelector(".viewport, .studio-shell, body") || document.body;
      rightDrawerObserver = new MutationObserver(() => {
        requestAnimationFrame(syncRightStageDrawer);
      });
      rightDrawerObserver.observe(root, { childList: true, subtree: true });
    }
  }

  function renderBottomLeftHomeButton() {
    if (!bottomLeftBar) {
      bottomLeftBar = document.createElement("div");
      bottomLeftBar.id = "core-bottom-left-bar";
      bottomLeftBar.className = "hud-pill hud-bottom-left";
      Toolbar.host().appendChild(bottomLeftBar);
    }
    const homeIcon = Toolbar.getIcon(
      "home",
      undefined,
      Toolbar.svg(`<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>`)
    );
    bottomLeftBar.innerHTML = `
      <button type="button" class="tool-btn" data-home-trigger title="Ecrã Inicial">${homeIcon}</button>
    `;
    syncHomeButton();
    bottomLeftBar.querySelector("[data-home-trigger]").addEventListener("click", (event) => {
      event.stopPropagation();
      if (window.RoblesHome?.saveCurrentProject) window.RoblesHome.saveCurrentProject();
      window.RoblesHome?.show?.();
    });
  }

  function renderBottomRightInspectorButton() {
    if (!bottomRightBar) {
      bottomRightBar = document.getElementById("core-bottom-right-bar") ||
        document.querySelector(".hud-bottom-right");
    }
    if (!bottomRightBar) {
      bottomRightBar = document.createElement("div");
      bottomRightBar.id = "core-bottom-right-bar";
      bottomRightBar.className = "hud-pill hud-bottom-right";
      Toolbar.host().appendChild(bottomRightBar);
    }

    const inspectorIcon = Toolbar.getIcon(
      "inspector",
      undefined,
      Toolbar.svg(`<rect x="3" y="3" width="18" height="18" rx="3"/><line x1="15" y1="3" x2="15" y2="21"/>`)
    );
    const enforceSingleInspectorButton = () => {
      const buttons = bottomRightBar.querySelectorAll("button, .tool-btn");
      if (buttons.length === 1 && buttons[0].hasAttribute("data-inspector-trigger")) return;
      bottomRightBar.innerHTML = `
        <button type="button" class="tool-btn" data-inspector-trigger aria-expanded="false" title="Inspetor (Camadas, Histórico, Configurações, Importar, Presets e Exportar)">${inspectorIcon}</button>
      `;
      bottomRightBar.querySelector("[data-inspector-trigger]").addEventListener("click", (event) => {
        event.stopPropagation();
        if (window.RoblesInspector?.toggle) window.RoblesInspector.toggle();
        else Core.emit("inspector:toggle");
      });
    };

    enforceSingleInspectorButton();
    if (!bottomRightBar.dataset.lockedObserver) {
      bottomRightBar.dataset.lockedObserver = "1";
      new MutationObserver(enforceSingleInspectorButton).observe(bottomRightBar, {
        childList: true,
        subtree: true,
      });
    }
  }

  document.addEventListener("click", (event) => {
    if (!isRightDrawerExpanded) return;
    const rightBar = document.querySelector(".hud-top-right");
    if (rightBar && rightBar.contains(event.target)) return;
    isRightDrawerExpanded = false;
    syncRightStageDrawer();
  });

  Core.on("ui:update", syncRightStageDrawer);
  Core.on("home:visibility", ({ visible } = {}) => syncHomeButton(Boolean(visible)));
  window.addEventListener("resize", () => {
    if (!isMobileViewport()) isRightDrawerExpanded = false;
    syncRightStageDrawer();
  });
  renderBottomLeftHomeButton();
  renderBottomRightInspectorButton();
  syncRightStageDrawer();
})();
