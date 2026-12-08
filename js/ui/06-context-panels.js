(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  // Catálogo individual por contexto: "area:submode"
  const CONTEXT_DATA = {
    "vector:normal": {
      title: "Vetor · Padrão",
      extras: [
        {
          id: "vec-norm-align-center",
          group: "Portas & Utilitários",
          name: "Centralizar na Prancheta",
          desc: "Alinha seleção ao centro da prancheta ativa",
          action: () => Core.dispatchCommand("snap"),
        },
      ],
    },

    "vector:typography": {
      title: "Vetor · Tipografia",
      extras: [
        {
          id: "vec-typo-guides",
          group: "Guias & Glifos",
          name: "Alternar Barra de Palavra",
          desc: "Exibe ou oculta a faixa de teste tipográfico",
          action: () => Core.recordHistory("vector", "Barra de palavra alternada"),
        },
      ],
    },

    "vector:layout": {
      title: "Vetor · Layout",
      extras: [
        {
          id: "vec-lay-bleed",
          group: "Impressão & Grade",
          name: "Inspecionar Sangria (Bleed)",
          desc: "Verifica limites de margem e corte da página",
          action: () => Core.recordHistory("vector", "Inspeção de sangria executada"),
        },
      ],
    },
  };

  function getContextKey() {
    const area = Core.state.activeArea || "vector";
    const stage = Core.state.activeStageByArea?.[area] || Core.getStageMeta?.(area)?.id || "default";
    return `${area}:${stage}`;
  }

  function buildSendToActions(currentArea, currentStage) {
    const actions = [];
    const areas = Core.AREAS || [];
    const stagesMap = Core.STAGES_BY_AREA || {};

    areas.forEach((targetArea) => {
      const targetStages = Array.isArray(stagesMap[targetArea.id]) ? stagesMap[targetArea.id] : [];

      if (targetArea.id !== currentArea) {
        // Ação rápida para o estágio padrão do módulo destino
        actions.push({
          id: `send-to-${targetArea.id}-default`,
          group: "Enviar para Módulo",
          name: `Enviar para ${targetArea.label}`,
          desc: `Transfere o layout e todos os elementos ativos para ${targetArea.label}`,
          buttonLabel: "Enviar",
          action: () => {
            Core.sendAssetTo?.(targetArea.id);
            close();
          },
        });
      }

      // Opções granulares para cada estágio específico (inclusive dentro do mesmo módulo)
      targetStages.forEach((st) => {
        if (targetArea.id === currentArea && st.id === currentStage) return;
        actions.push({
          id: `send-to-${targetArea.id}-${st.id}`,
          group: `Enviar · ${targetArea.label}`,
          name: `${targetArea.label} → ${st.label}`,
          desc: `Envia o layout estrutural e os objetos diretamente para ${targetArea.label} (${st.label})`,
          buttonLabel: "Enviar",
          action: () => {
            Core.sendAssetTo?.(targetArea.id, { targetStage: st.id });
            close();
          },
        });
      });
    });

    return actions;
  }

  function getContextData() {
    const key = getContextKey();
    const currentArea = Core.state.activeArea || "vector";
    const currentStage =
      Core.state.activeStageByArea?.[currentArea] || Core.getStageMeta?.(currentArea)?.id || "normal";
    const sendActions = buildSendToActions(currentArea, currentStage);

    if (CONTEXT_DATA[key]) {
      return {
        key,
        title: CONTEXT_DATA[key].title,
        extras: [...sendActions, ...(CONTEXT_DATA[key].extras || [])],
      };
    }

    const meta = Core.getAreaMeta(currentArea);
    const stage = Core.getStageMeta?.(currentArea);
    return {
      key,
      title: `${meta?.label || "Contexto"} · ${stage?.label || "Local"}`,
      extras: [
        ...sendActions,
        {
          id: `${key}-base-extra`,
          group: "Ferramentas Avulsas",
          name: "Centralizar Vista",
          desc: "Ajusta o enquadramento atual",
          action: () => Core.view?.resetView?.(),
        },
      ],
    };
  }

  let panelEl = null;
  let activeMode = null;
  let activeSubTab = "all";
  let searchQuery = "";

  function ensurePanel() {
    if (panelEl) return;
    panelEl = document.createElement("aside");
    panelEl.id = "robles-context-drawer";
    panelEl.className = "rset-wrap rctx-wrap";
    panelEl.style.display = "none";
    (document.querySelector(".viewport, .studio-shell, body") || document.body).appendChild(panelEl);
  }

  function renderPanel() {
    if (!panelEl || !activeMode) return;
    const ctx = getContextData();
    const q = searchQuery.trim().toLowerCase();

    const sourceList = ctx.extras || [];
    const subCategories = Array.from(
      new Set(sourceList.map((item) => item.group).filter(Boolean))
    );
    const tabs = ["all", ...subCategories];
    if (!tabs.includes(activeSubTab)) activeSubTab = "all";

    const filtered = sourceList.filter((item) => {
      const matchTab = q ? true : activeSubTab === "all" || item.group === activeSubTab;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.group && item.group.toLowerCase().includes(q));
      return matchTab && matchSearch;
    });

    panelEl.innerHTML = `
      <div class="rset-card">
        <div class="rset-header">
          <span class="rset-title">Contexto &amp; Enviar para · ${ctx.title}</span>
          <button type="button" class="rset-close" data-close title="Fechar">✕</button>
        </div>

        <div class="rset-search-wrap">
          <input type="search" class="rset-search" placeholder="Pesquisar ação, módulo ou estágio..." value="${searchQuery.replace(/"/g, "&quot;")}" />
        </div>

        ${
          !q && tabs.length > 1
            ? `<div class="rset-sub-tabs">
                ${tabs
                  .map(
                    (t) => `
                  <button type="button" class="rset-sub-tab ${activeSubTab === t ? "is-active" : ""}" data-ctx-sub="${t}">
                    ${t === "all" ? "Tudo" : t}
                  </button>
                `
                  )
                  .join("")}
              </div>`
            : ""
        }

        <div class="rset-scroll">
          ${
            filtered.length === 0
              ? `<div class="rset-empty">Nada encontrado neste contexto.</div>`
              : `
                <div class="rset-group">
                  <div class="rset-group-title">Enviar para outros módulos/estágios &amp; ações locais</div>
                  <div class="rset-group-box">
                    ${filtered
                      .map(
                        (item, i) => `
                      <div class="rset-row">
                        <div class="rset-row-text">
                          <div class="rset-row-label">${item.name}</div>
                          <div class="rset-row-note">${item.desc || ""}</div>
                        </div>
                        <button type="button" class="rset-action-btn" data-run-ctx="${i}">
                          ${item.buttonLabel || "Abrir"}
                        </button>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              `
          }
        </div>
      </div>
    `;

    panelEl.querySelector("[data-close]")?.addEventListener("click", close);

    panelEl.querySelector(".rset-search")?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderPanel();
      const inp = panelEl.querySelector(".rset-search");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    panelEl.querySelectorAll("[data-ctx-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubTab = btn.dataset.ctxSub;
        renderPanel();
      });
    });

    panelEl.querySelectorAll("[data-run-ctx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = filtered[Number(btn.dataset.runCtx)];
        if (typeof item?.action === "function") item.action();
      });
    });
  }

  function openMode(mode = "extras") {
    window.RoblesSettings?.close?.();
    window.RoblesExport?.close?.();
    ensurePanel();

    if (activeMode === mode && panelEl.style.display !== "none") {
      close();
      return;
    }

    activeMode = mode;
    activeSubTab = "all";
    panelEl.style.display = "flex";
    renderPanel();
  }

  function close() {
    activeMode = null;
    if (panelEl) panelEl.style.display = "none";
  }

  document.addEventListener("click", (e) => {
    if (!panelEl || panelEl.style.display === "none") return;
    if (panelEl.contains(e.target)) return;
    close();
  });

  window.RoblesContextPanels = {
    openPresets: () => window.RoblesInspector?.openPresets?.(),
    openExtras: () => openMode("extras"),
    close,
    registerContext: (contextKey, data) => {
      CONTEXT_DATA[contextKey] = { ...CONTEXT_DATA[contextKey], ...data };
      if (panelEl && panelEl.style.display !== "none") renderPanel();
    },
  };
})();
