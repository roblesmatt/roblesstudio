(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  let isMobileExpanded = false;

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 480px)").matches;

  function ensureTopLeftNav() {
    let nav = document.querySelector(".hud-top-left");
    if (!nav) {
      const host = document.querySelector(".viewport, .studio-shell, body");
      if (!host) return null;
      nav = document.createElement("nav");
      nav.className = "hud-pill hud-top-left";
      nav.setAttribute("aria-label", "Áreas do estúdio");
      host.appendChild(nav);
    }
    return nav;
  }

  function syncExpandedClass(nav) {
    if (!nav) return;
    const active = isMobileViewport() && isMobileExpanded;
    nav.classList.toggle("is-mobile-expanded", active);
    nav.classList.toggle("is-open", active);
  }

  function renderPersonasPanel() {
    const nav = ensureTopLeftNav();
    if (!nav) return;

    nav.innerHTML = Core.AREAS.map(
      (a) => `
      <button type="button" class="tool-btn hud-persona-btn ${Core.state.activeArea === a.id ? "is-active" : ""}" data-area="${a.id}" title="${a.title}">
        ${a.icon}
      </button>`
    ).join("");

    syncExpandedClass(nav);

    nav.querySelectorAll("[data-area]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();

        if (isMobileViewport() && !isMobileExpanded) {
          isMobileExpanded = true;
          syncExpandedClass(nav);
          return;
        }

        const nextArea = btn.dataset.area;
        if (nextArea) {
          Core.setActiveArea(nextArea);
        }

        if (isMobileViewport()) {
          isMobileExpanded = false;
          syncExpandedClass(nav);
        }
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (!isMobileExpanded) return;
    const nav = document.querySelector(".hud-top-left");
    if (nav && nav.contains(e.target)) return;
    isMobileExpanded = false;
    syncExpandedClass(nav);
  });

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) {
      isMobileExpanded = false;
    }
    syncExpandedClass(document.querySelector(".hud-top-left"));
  });

  Core.on("ui:update", renderPersonasPanel);
  renderPersonasPanel();
})();
