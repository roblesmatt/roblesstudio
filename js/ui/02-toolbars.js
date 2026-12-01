(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  const panels = new Map();
  const toolbar = {
    Core,
    host: () => document.querySelector(".viewport, .studio-shell, body"),
    getIcon: (key, group, fallback) =>
      window.RoblesIcons?.get?.(key, group) || fallback,
    svg: (path) =>
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`,
    escapeHtml: (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]),
    registerPanel(id, panel) {
      if (panels.has(id)) throw new Error(`Painel de ferramenta duplicado: ${id}`);
      panels.set(id, panel);
    },
    getPanel: (id) => panels.get(id),
  };

  window.RoblesGlobalToolbar = toolbar;
})();
