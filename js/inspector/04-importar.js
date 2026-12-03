(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  const LAYOUTS_STORAGE_KEY = "robles_import_layouts_v1";
  const EXPORT_FORMATS = ["PNG", "WEBP", "JPG", "SVG"];

  const CONTEXT_LAYOUTS = {
    "vector:normal": {
      title: "Vetor · Normal",
      items: [
        {
          id: "lay-vec-card",
          category: "Rótulos",
          name: "Layout Rótulo 70×84mm",
          meta: "Margem de segurança + Base · Vetor",
          insert: () => {
            Core.recordHistory("vector", "Layout importado inserido · Layout Rótulo 70×84mm");
            Core.emit("render:request");
          },
        },
        {
          id: "lay-vec-card-1080",
          category: "Social",
          name: "Grade Editorial 1080×1080",
          meta: "Moldura central + Respiro · Vetor",
          insert: () => {
            Core.recordHistory("vector", "Layout importado inserido · Grade Editorial 1080×1080");
            Core.emit("render:request");
          },
        },
      ],
    },

    "vector:typography": {
      title: "Vetor · Tipografia",
      items: [
        {
          id: "lay-typo-specimen",
          category: "Espécime",
          name: "Folha de Métricas & Baseline",
          meta: "Cap Height, X-Height e Descender",
          insert: () => {
            Core.recordHistory("vector", "Layout importado inserido · Folha de Métricas & Baseline");
            Core.emit("render:request");
          },
        },
      ],
    },

    "vector:layout": {
      title: "Vetor · Layout",
      items: [
        {
          id: "lay-pack-dieline",
          category: "Embalagens",
          name: "Dieline 73×87×23mm",
          meta: "Aba, vinco e sangria · Vetor",
          insert: () => {
            Core.recordHistory("vector", "Layout importado inserido · Dieline 73×87×23mm");
            Core.emit("render:request");
          },
        },
        {
          id: "lay-editorial-spread",
          category: "Páginas",
          name: "Página Dupla com Colunas",
          meta: "2 colunas + Margem externa",
          insert: () => {
            Core.recordHistory("vector", "Layout importado inserido · Página Dupla com Colunas");
            Core.emit("render:request");
          },
        },
      ],
    },
  };

  const exportState = {
    scales: [
      { id: "scale-1", scale: "1x", suffix: "@1x", format: "PNG", removable: false },
      { id: "scale-2", scale: "2x", suffix: "@2x", format: "WEBP", removable: true },
    ],
    quality: 85,
    bleed: 0,
  };

  let drawerEl = null;
  let isOpen = false;
  let activeCategory = "all";
  let queryText = "";
  let formVisible = false;

  function readSavedLayouts() {
    try {
      const raw = localStorage.getItem(LAYOUTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function writeSavedLayouts(map) {
    try {
      localStorage.setItem(LAYOUTS_STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function getContextKey() {
    const area = Core.state?.activeArea || "vector";
    const stage = Core.state?.activeStageByArea?.[area] || Core.getStageMeta?.(area)?.id || "default";
    return `${area}:${stage}`;
  }

  function makeInsertHandler(layoutName, layoutData = null) {
    return () => {
      const [area, stage] = getContextKey().split(":");
      if (layoutData && typeof layoutData === "object" && !Array.isArray(layoutData)) {
        window.RobliDocument?.setLayout?.(area, stage, layoutData);
      }
      Core.recordHistory(Core.state.activeArea, `Layout inserido · ${layoutName}`);
      Core.emit("render:request");
    };
  }

  function getContextBundle(overrideArea = null) {
    const baseKey = getContextKey();
    const [currentArea, stage] = baseKey.split(":");
    const area = overrideArea || currentArea || "vector";
    const key = overrideArea ? `${area}:${stage || "default"}` : baseKey;

    const savedMap = readSavedLayouts();
    const userItems = Array.isArray(savedMap[key])
      ? savedMap[key].map((item) => ({
          ...item,
          insert: typeof item.insert === "function"
            ? item.insert
            : makeInsertHandler(item.name, item.layout),
        }))
      : [];

    if (CONTEXT_LAYOUTS[key]) {
      return {
        key,
        title: CONTEXT_LAYOUTS[key].title,
        items: [...userItems, ...CONTEXT_LAYOUTS[key].items],
      };
    }

    const meta = Core.getAreaMeta?.(area);
    return {
      key,
      title: `${meta?.label || "Contexto"}`,
      items: [
        ...userItems,
        {
          id: `${key}-default-layout`,
          category: "Base",
          name: `Layout Base · ${meta?.label || "Área"}`,
          meta: "Estrutura inicial do contexto",
          insert: makeInsertHandler(`Layout Base · ${meta?.label || "Área"}`),
        },
      ],
    };
  }

  function refreshActiveView() {
    if (isOpen) renderDrawer();
    if (window.RoblesInspector?.getActiveTab?.() === "4g-import") {
      Core.emit?.("inspector:refresh");
    }
  }

  function createLayoutEntry(ctxKey, { name, category, meta }) {
    const cleanName = (name || "").trim();
    if (!cleanName) return;

    const map = readSavedLayouts();
    if (!Array.isArray(map[ctxKey])) map[ctxKey] = [];

    map[ctxKey].unshift({
      id: `layout-${Date.now().toString(36)}`,
      category: (category || "Importados").trim() || "Importados",
      name: cleanName,
      meta: (meta || "Layout salvo").trim() || "Layout salvo",
      layout: window.RobliDocument?.getLayout?.(...ctxKey.split(":")) || {},
    });

    writeSavedLayouts(map);
    refreshActiveView();
  }

  function importLayoutsFromFile(ctxKey, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        const list = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.layouts)
            ? parsed.layouts
            : Array.isArray(parsed.presets)
              ? parsed.presets
              : [];
        if (list.length === 0) return;

        const map = readSavedLayouts();
        if (!Array.isArray(map[ctxKey])) map[ctxKey] = [];

        list.forEach((entry, idx) => {
          const name = (entry.name || entry.title || `Layout ${idx + 1}`).trim();
          map[ctxKey].unshift({
            id: `imp-lay-${Date.now().toString(36)}-${idx}`,
            category: (entry.category || "Importados").trim() || "Importados",
            name,
            meta: (entry.meta || entry.desc || "Importado via JSON").trim(),
            layout: entry.layout && typeof entry.layout === "object" ? entry.layout : null,
            insert: makeInsertHandler(name, entry.layout),
          });
        });

        writeSavedLayouts(map);
        refreshActiveView();
      } catch (_) {}
    };
    reader.readAsText(file);
  }

  function renderSegmentedTicks(pct, totalTicks = 28) {
    const activeCount = Math.round((Math.max(0, Math.min(100, pct)) / 100) * totalTicks);
    let ticks = "";
    for (let i = 0; i < totalTicks; i++) {
      ticks += `<span class="rexp-tick ${i < activeCount ? "is-on" : ""}"></span>`;
    }
    return `<div class="rexp-ticks" aria-hidden="true">${ticks}</div>`;
  }

  function renderExportBlock() {
    const count = exportState.scales.length;
    const qualityPct = Math.max(0, Math.min(100, exportState.quality));
    const bleedPct = Math.max(0, Math.min(100, (exportState.bleed / 64) * 100));

    const scaleRows = exportState.scales
      .map((item) => {
        const fmtOptions = EXPORT_FORMATS.map(
          (f) => `<option value="${f}" ${item.format === f ? "selected" : ""}>${f}</option>`
        ).join("");

        return `
          <div class="rexp-scale-row" data-scale-id="${item.id}">
            <input type="text" class="rexp-scale-pill rexp-scale-val" value="${item.scale}" aria-label="Escala" />
            <input type="text" class="rexp-scale-pill rexp-suffix-val" value="${item.suffix}" aria-label="Sufixo" />
            <select class="rexp-scale-pill rexp-fmt-select" aria-label="Formato">${fmtOptions}</select>
            <button type="button" class="rexp-icon-btn" data-exp-opt="${item.id}" title="Opções da escala">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>
            </button>
            ${
              item.removable
                ? `<button type="button" class="rexp-icon-btn" data-exp-del="${item.id}" title="Remover escala">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                  </button>`
                : `<span class="rexp-icon-spacer"></span>`
            }
          </div>
        `;
      })
      .join("");

    return `
      <div class="rexp-inline-box">
        <div class="rexp-inline-head">
          <span class="rexp-inline-title">Exportação · Múltiplas Escalas</span>
          <button type="button" class="rexp-icon-btn" data-exp-popout title="Abrir modal de exportação">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </button>
        </div>

        <div class="rexp-section-label">ESCALAS E FORMATOS</div>
        <div class="rexp-scales-list">
          ${scaleRows}
        </div>
        <button type="button" class="rexp-add-scale-btn" data-exp-add>+ Adicionar Escala</button>

        <div class="rexp-section-label">QUALIDADE &amp; MARGEM</div>
        <div class="rexp-slider-block">
          <div class="rexp-slider-top">
            <span>Qualidade</span>
            <span class="rexp-slider-val" data-exp-q-label>${exportState.quality}%</span>
          </div>
          <div class="rexp-meter-wrap">
            ${renderSegmentedTicks(qualityPct)}
            <input type="range" class="rexp-meter-input" min="1" max="100" step="1" value="${exportState.quality}" data-exp-quality />
          </div>
        </div>

        <div class="rexp-slider-block">
          <div class="rexp-slider-top">
            <span>Margem / Sangria</span>
            <span class="rexp-slider-val" data-exp-b-label>${exportState.bleed}px</span>
          </div>
          <div class="rexp-meter-wrap">
            ${renderSegmentedTicks(bleedPct)}
            <input type="range" class="rexp-meter-input" min="0" max="64" step="1" value="${exportState.bleed}" data-exp-bleed />
          </div>
        </div>

        <button type="button" class="rexp-submit-btn" data-exp-run>
          Exportar ${count} ${count === 1 ? "Arquivo" : "Arquivos"}
        </button>
      </div>
    `;
  }

  function renderImportAndExportBody(
    ctx = {},
    { includeSearchAndTabs = true, wrapScroll = true } = {}
  ) {
    const bundle = getContextBundle(ctx.currentArea || ctx.areaId || null);
    const q = queryText.trim().toLowerCase();

    const categories = Array.from(
      new Set(bundle.items.map((item) => item.category).filter(Boolean))
    );
    const tabs = ["all", ...categories];
    if (!tabs.includes(activeCategory)) activeCategory = "all";

    const visibleItems = bundle.items.filter((item) => {
      const matchCat = q ? true : activeCategory === "all" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    const listAndExportHtml = `
      ${
        visibleItems.length === 0
          ? `<div class="rset-empty">Nenhum layout encontrado para este contexto.</div>`
          : `
            <div class="rset-group">
              <div class="rset-group-title">Layouts prontos para inserir</div>
              <div class="rset-group-box">
                ${visibleItems
                  .map(
                    (item, idx) => `
                  <div class="rset-row">
                    <div class="rset-row-text">
                      <div class="rset-row-label">${item.name}</div>
                      <div class="rset-row-note">${item.meta || ""}</div>
                    </div>
                    <button type="button" class="rset-action-btn" data-insert-idx="${idx}">
                      Inserir
                    </button>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
      }
      ${renderExportBlock()}
    `;

    return `
      ${
        includeSearchAndTabs
          ? `
            <div class="rset-search-wrap">
              <input
                type="search"
                class="rset-search"
                placeholder="Pesquisar layout..."
                value="${queryText.replace(/"/g, "&quot;")}"
              />
            </div>
          `
          : ""
      }

      <div class="rset-sub-tabs" style="justify-content: space-between;">
        <button type="button" class="rset-sub-tab ${formVisible ? "is-active" : ""}" data-toggle-new>
          + Novo layout
        </button>
        <label class="rset-sub-tab" style="cursor: pointer;">
          Importar .json
          <input type="file" accept=".json" data-file-input style="display: none;" />
        </label>
      </div>

      <div class="rset-group-box" data-new-form style="display: ${formVisible ? "block" : "none"}; padding: 8px; margin-bottom: 8px;">
        <div class="rset-row" style="padding: 4px 0; border: none;">
          <input
            type="text"
            class="rset-input"
            data-layout-name
            placeholder="Nome do layout"
            style="max-width: 100%; width: 100%;"
          />
        </div>
        <div class="rset-row" style="padding: 4px 0; border: none;">
          <input
            type="text"
            class="rset-input"
            data-layout-cat
            placeholder="Categoria"
            value="Importados"
            style="max-width: 56%;"
          />
          <button type="button" class="rset-action-btn" data-save-layout>Salvar</button>
        </div>
      </div>

      ${
        includeSearchAndTabs && !q && tabs.length > 1
          ? `
            <div class="rset-sub-tabs">
              ${tabs
                .map(
                  (tab) => `
                <button
                  type="button"
                  class="rset-sub-tab ${activeCategory === tab ? "is-active" : ""}"
                  data-cat-tab="${tab}"
                >
                  ${tab === "all" ? "Tudo" : tab}
                </button>
              `
                )
                .join("")}
            </div>
          `
          : ""
      }

      ${wrapScroll ? `<div class="rset-scroll">${listAndExportHtml}</div>` : listAndExportHtml}
    `;
  }

  function bindImportAndExportEvents(container, ctx = {}, onAfterMutation = null) {
    const bundle = getContextBundle(ctx.currentArea || ctx.areaId || null);
    const q = queryText.trim().toLowerCase();
    const visibleItems = bundle.items.filter((item) => {
      const matchCat = q ? true : activeCategory === "all" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    const refresh = () => {
      if (typeof onAfterMutation === "function") onAfterMutation();
      else refreshActiveView();
    };

    container.querySelector(".rset-search")?.addEventListener("input", (e) => {
      queryText = e.target.value;
      refresh();
      const inp = container.querySelector(".rset-search");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    container.querySelector("[data-toggle-new]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      formVisible = !formVisible;
      refresh();
      if (formVisible) container.querySelector("[data-layout-name]")?.focus();
    });

    container.querySelector("[data-save-layout]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const nameVal = container.querySelector("[data-layout-name]")?.value || "";
      const catVal = container.querySelector("[data-layout-cat]")?.value || "Importados";
      if (!nameVal.trim()) return;
      formVisible = false;
      createLayoutEntry(bundle.key, {
        name: nameVal,
        category: catVal,
        meta: `Contexto: ${bundle.title}`,
      });
    });

    container.querySelector("[data-file-input]")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) importLayoutsFromFile(bundle.key, file);
    });

    container.querySelectorAll("[data-cat-tab]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        activeCategory = btn.dataset.catTab;
        refresh();
      });
    });

    container.querySelectorAll("[data-insert-idx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const chosen = visibleItems[Number(btn.dataset.insertIdx)];
        if (typeof chosen?.insert === "function") chosen.insert();
      });
    });

    container.querySelectorAll("[data-scale-id]").forEach((row) => {
      const id = row.dataset.scaleId;
      const item = exportState.scales.find((s) => s.id === id);
      if (!item) return;

      row.querySelector(".rexp-scale-val")?.addEventListener("change", (e) => {
        item.scale = e.target.value.trim() || "1x";
      });
      row.querySelector(".rexp-suffix-val")?.addEventListener("change", (e) => {
        item.suffix = e.target.value.trim();
      });
      row.querySelector(".rexp-fmt-select")?.addEventListener("change", (e) => {
        item.format = e.target.value;
      });
    });

    container.querySelectorAll("[data-exp-del]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.expDel;
        exportState.scales = exportState.scales.filter((s) => s.id !== id);
        refresh();
      });
    });

    container.querySelector("[data-exp-add]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = exportState.scales.length + 1;
      exportState.scales.push({
        id: `scale-${Date.now()}-${idx}`,
        scale: `${idx}x`,
        suffix: `@${idx}x`,
        format: "PNG",
        removable: true,
      });
      refresh();
    });

    const qInput = container.querySelector("[data-exp-quality]");
    qInput?.addEventListener("input", () => {
      exportState.quality = parseInt(qInput.value, 10) || 85;
      const label = container.querySelector("[data-exp-q-label]");
      if (label) label.textContent = `${exportState.quality}%`;
      const meter = qInput.parentElement?.querySelector(".rexp-ticks");
      if (meter) meter.outerHTML = renderSegmentedTicks(exportState.quality);
    });

    const bInput = container.querySelector("[data-exp-bleed]");
    bInput?.addEventListener("input", () => {
      exportState.bleed = parseInt(bInput.value, 10) || 0;
      const label = container.querySelector("[data-exp-b-label]");
      if (label) label.textContent = `${exportState.bleed}px`;
      const meter = bInput.parentElement?.querySelector(".rexp-ticks");
      if (meter) meter.outerHTML = renderSegmentedTicks((exportState.bleed / 64) * 100);
    });

    container.querySelector("[data-exp-popout]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      window.RoblesExport?.openModal?.() || window.RoblesExport?.open?.();
    });

    container.querySelector("[data-exp-run]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const payload = {
        area: ctx.currentArea || Core.state?.activeArea || "vector",
        scales: exportState.scales.map((s) => ({ ...s })),
        quality: exportState.quality,
        bleed: exportState.bleed,
      };
      Core.emit?.("export:multi-scale", payload);
      if (typeof window.RoblesExport?.exportBatch === "function") {
        window.RoblesExport.exportBatch(payload);
      } else if (typeof window.RoblesExport?.openModal === "function") {
        window.RoblesExport.openModal(payload);
      }
    });
  }

  function ensureDrawer() {
    if (drawerEl) return;
    drawerEl = document.createElement("aside");
    drawerEl.id = "robles-importar-drawer";
    drawerEl.className = "rset-wrap rctx-wrap";
    drawerEl.style.display = "none";
    (document.querySelector(".viewport, .studio-shell, body") || document.body).appendChild(drawerEl);
  }

  function renderDrawer() {
    if (!drawerEl || !isOpen) return;
    const bundle = getContextBundle();

    drawerEl.innerHTML = `
      <div class="rset-card">
        <div class="rset-header">
          <span class="rset-title">Layouts &amp; Exportação · ${bundle.title}</span>
          <button type="button" class="rset-close" data-close title="Fechar">✕</button>
        </div>
        ${renderImportAndExportBody({ currentArea: Core.state?.activeArea || "vector" }, { wrapScroll: true })}
      </div>
    `;

    drawerEl.querySelector("[data-close]")?.addEventListener("click", close);
    bindImportAndExportEvents(drawerEl, { currentArea: Core.state?.activeArea || "vector" }, renderDrawer);
  }

  function open() {
    window.RoblesSettings?.close?.();
    window.RoblesExport?.close?.();
    ensureDrawer();
    isOpen = true;
    drawerEl.style.display = "flex";
    renderDrawer();
  }

  function close() {
    isOpen = false;
    formVisible = false;
    if (drawerEl) drawerEl.style.display = "none";
  }

  function toggle() {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }

  document.addEventListener("click", (e) => {
    if (!isOpen || !drawerEl) return;
    if (drawerEl.contains(e.target)) return;
    if (e.target.closest?.(".hud-bottom-right, #core-bottom-right-bar, [data-insp-bridge='import']")) return;
    close();
  });

  window.RoblesInspectorModules = window.RoblesInspectorModules || {};
  window.RoblesInspectorModules.importar = {
    getHeader: (ctx) => {
      const bundle = getContextBundle(ctx.currentArea || ctx.areaId || null);
      return {
        title: `Importar & Exportar · ${bundle.title}`,
        counter: "4g",
      };
    },
    render: (ctx) =>
      renderImportAndExportBody(ctx, { includeSearchAndTabs: true, wrapScroll: false }),
    bindEvents: (listEl, refreshFn, ctx) => bindImportAndExportEvents(listEl, ctx, refreshFn),
  };

  window.RoblesImportar = {
    open,
    close,
    toggle,
    registerContext: (contextKey, data) => {
      CONTEXT_LAYOUTS[contextKey] = { ...CONTEXT_LAYOUTS[contextKey], ...data };
      refreshActiveView();
    },
  };
})();
