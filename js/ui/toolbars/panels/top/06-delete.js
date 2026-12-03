// 06-delete.js — Ação de Excluir item/camada selecionada na barra central superior

(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const { Core } = Toolbar;

  function getSelectedIds() {
    const state = Core.state || {};
    if (Array.isArray(state.selectedLayerIds) && state.selectedLayerIds.length > 0) {
      return state.selectedLayerIds.slice();
    }
    if (state.selectedLayerId) {
      return [state.selectedLayerId];
    }
    return [];
  }

  function deleteSelection() {
    const ids = getSelectedIds();
    if (!ids.length) return false;

    const doc = window.RobliDocument;
    let removed = false;

    for (const id of ids) {
      if (doc?.removeLayer) {
        doc.removeLayer(id);
        removed = true;
      } else if (Array.isArray(Core.state?.layers)) {
        const idx = Core.state.layers.findIndex((l) => l.id === id);
        if (idx !== -1 && Core.state.layers.length > 1) {
          Core.state.layers.splice(idx, 1);
          removed = true;
        }
      }
    }

    if (removed) {
      if (Core.state) {
        const remaining = doc?.getLayers?.() || Core.state.layers || [];
        const nextLayer = remaining[0] || null;
        Core.state.selectedLayerId = nextLayer ? nextLayer.id : null;
        Core.state.selectedLayerIds = nextLayer ? [nextLayer.id] : [];
      }
      Core.recordHistory?.(Core.state?.activeArea || "vector", "Excluir seleção");
      Core.emit?.("selection:delete", { ids });
      Core.emit?.("layers:update");
      Core.emit?.("render:request");
    }

    return removed;
  }

  Toolbar.registerPanel("6e-delete", {
    title: "Excluir",
    render() {
      const count = getSelectedIds().length;
      return `
        <p class="global-action-description">Remova o item ou camada selecionada do documento atual.</p>
        <div class="global-action-status" aria-live="polite">
          ${count ? `${count} item(ns) selecionado(s) para excluir.` : "Nenhum item selecionado."}
        </div>
        <button type="button" class="tool-btn global-panel-primary" data-top-delete ${count ? "" : "disabled"}>
          Excluir seleção
        </button>
      `;
    },
    mount(panel, { refresh }) {
      panel.querySelector("[data-top-delete]")?.addEventListener("click", () => {
        deleteSelection();
        refresh();
      });
    },
  });

  window.RoblesDelete = {
    deleteSelection,
  };
})();
