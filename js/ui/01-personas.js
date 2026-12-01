// 2-ui-personas.js — Barra Superior Esquerda (Módulos) com Gaveta Expansível no Mobile

(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  const nav = document.querySelector(".hud-top-left");
  if (!nav) return;

  let isMobileExpanded = false;

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;

  function syncExpandedClass() {
    const active = isMobileViewport() && isMobileExpanded;
    nav.classList.toggle("is-mobile-expanded", active);
    nav.classList.toggle("is-open", active);
  }

  function renderPersonasPanel() {
    nav.innerHTML = Core.AREAS.map(
      (a) => `
      <button type="button" class="tool-btn hud-persona-btn ${Core.state.activeArea === a.id ? "is-active" : ""}" data-area="${a.id}" title="${a.title}">
        ${a.icon}
      </button>`
    ).join("");

    syncExpandedClass();

    nav.querySelectorAll("[data-area]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();

        if (isMobileViewport() && !isMobileExpanded) {
          isMobileExpanded = true;
          syncExpandedClass();
          return;
        }

        const nextArea = btn.dataset.area;
        if (nextArea) {
          Core.setActiveArea(nextArea);
        }

        if (isMobileViewport()) {
          isMobileExpanded = false;
          syncExpandedClass();
        }
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (!isMobileExpanded) return;
    if (nav.contains(e.target)) return;
    isMobileExpanded = false;
    syncExpandedClass();
  });

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) {
      isMobileExpanded = false;
    }
    syncExpandedClass();
  });

  Core.on("ui:update", renderPersonasPanel);
  renderPersonasPanel();
})();