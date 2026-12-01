// 0-ui-inspector.js — Inspetor Unificado (1g–6g): Camadas, Histórico, Configurações, Importação, Presets e Exportação

(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  window.RoblesInspectorModules = window.RoblesInspectorModules || {};

  const STORAGE_KEY_DEFAULT_STYLE = "robles_studio_default_vector_style_v1";

  const FALLBACK_DEFAULT_STYLE = {
    fill: "#3F3F37",
    stroke: "#3F3F37",
    strokeWidth: 2,
    cornerRadius: 0,
    opacity: 1,
  };

  const INSPECTOR_TABS = [
    {
      id: "1g-layers",
      code: "1g",
      iconKey: "inspector1g",
      label: "Camadas",
      shortLabel: "1g · Camadas",
      fallbackSvg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 3 7.2 12 11.9 21 7.2 12 2.5"/><polyline points="3 12 12 16.7 21 12"/><polyline points="3 16.8 12 21.5 21 16.8"/></svg>`,
    },
    {
      id: "2g-history",
      code: "2g",
      iconKey: "inspector2g",
      label: "Histórico",
      shortLabel: "2g · Histórico",
      fallbackSvg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.64-6.36L3 8"/><polyline points="3 3 3 8 8 8"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
    },
    {
      id: "3g-settings",
      code: "3g",
      iconKey: "inspector3g",
      label: "Configurações",
      shortLabel: "3g · Config",
      fallbackSvg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    },
    {
      id: "4g-import",
      code: "4g",
      iconKey: "inspector4g",
      label: "Importação",
      shortLabel: "4g · Importar",
      fallbackSvg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    },
    {
      id: "5g-presets",
      code: "5g",
      iconKey: "inspector5g",
      label: "Presets",
      shortLabel: "5g · Presets",
      fallbackSvg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    },
    {
      id: "6g-export",
      code: "6g",
      iconKey: "inspector6g",
      label: "Exportação",
      shortLabel: "6g · Exportar",
      fallbackSvg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    },
  ];

  function getInspectorTabIconHtml(tab, isActive = false) {
    if (tab.iconKey && typeof window.RoblesIcons?.get === "function") {
      const iconHtml = window.RoblesIcons.get(tab.iconKey, null, 16, tab.label, isActive);
      if (iconHtml) return iconHtml;
    }
    return tab.fallbackSvg;
  }

  function loadInitialDefaultStyle() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_DEFAULT_STYLE);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...FALLBACK_DEFAULT_STYLE,
          ...(parsed && typeof parsed === "object" ? parsed : {}),
        };
      }
    } catch (_) {}
    return {
      ...FALLBACK_DEFAULT_STYLE,
      ...(window.RoblesDefaultStyle && typeof window.RoblesDefaultStyle === "object"
        ? window.RoblesDefaultStyle
        : {}),
    };
  }

  window.RoblesDefaultStyle = loadInitialDefaultStyle();

  function getDocRef() {
    return (
      window.RobliDocument ||
      Core.state?.doc ||
      Core.state?.document ||
      null
    );
  }

  function getDefaultStyle() {
    return {
      ...FALLBACK_DEFAULT_STYLE,
      ...(window.RoblesDefaultStyle && typeof window.RoblesDefaultStyle === "object"
        ? window.RoblesDefaultStyle
        : {}),
    };
  }

  function setDefaultStyle(nextStyle = {}, { persist = true, emit = true } = {}) {
    const merged = {
      ...getDefaultStyle(),
      ...(nextStyle && typeof nextStyle === "object" ? nextStyle : {}),
    };
    window.RoblesDefaultStyle = merged;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY_DEFAULT_STYLE, JSON.stringify(merged));
      } catch (_) {}
    }

    if (emit) {
      Core.emit?.("default-style:change", { style: { ...merged } });
      Core.emit?.("style:change", { style: { ...merged }, isDefault: true });
    }

    return { ...merged };
  }

  function resetDefaultStyle() {
    return setDefaultStyle({ ...FALLBACK_DEFAULT_STYLE });
  }

  function applyStyleToTargets(targets, styleObj = getDefaultStyle()) {
    const list = Array.isArray(targets) ? targets : Array.from(targets || []);
    const style = { ...getDefaultStyle(), ...(styleObj || {}) };

    list.forEach((item) => {
      if (!item || typeof item !== "object") return;
      if ("fill" in item || typeof item.setFill === "function") {
        if (typeof item.setFill === "function") item.setFill(style.fill);
        else item.fill = style.fill;
      }
      if ("stroke" in item || typeof item.setStroke === "function") {
        if (typeof item.setStroke === "function") item.setStroke(style.stroke);
        else item.stroke = style.stroke;
      }
      if ("strokeWidth" in item) item.strokeWidth = style.strokeWidth;
      if ("cornerRadius" in item) item.cornerRadius = style.cornerRadius;
      if ("opacity" in item) item.opacity = style.opacity;
    });

    return list;
  }

  function applyDefaultStyleToAll(styleObj = getDefaultStyle()) {
    const style = setDefaultStyle(styleObj);
    const doc = getDocRef();
    const items =
      doc?.getLayers?.() ||
      doc?.layers ||
      Core.state?.objects ||
      Core.state?.items ||
      Core.state?.vectorObjects ||
      Core.state?.layers ||
      [];
    applyStyleToTargets(items, style);
    Core.emit?.("style:apply-all", { style: { ...style } });
    return style;
  }

  let drawerEl = null;
  let isOpen = false;

  function syncInspectorTrigger() {
    const trigger = document.querySelector("[data-inspector-trigger]");
    if (!trigger) return;
    trigger.classList.toggle("is-active", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
  }
  let isRendering = false;
  let ignoreCoreSyncUntil = 0;
  let activeAreaTab = "vector";
  let activeInspectorTab = "1g-layers";

  const AREA_TABS = [
    {
      id: "vector",
      label: "Vetor",
      iconKey: "pen",
      fallbackSvg: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2.5L15.5 11l-3.2 6.5H7.7L4.5 11 10 2.5z"/></svg>`,
    },
    {
      id: "pixel",
      label: "Pixel",
      iconKey: "brush",
      fallbackSvg: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="5.5" height="5.5"/><rect x="11.5" y="3" width="5.5" height="5.5"/><rect x="3" y="11.5" width="5.5" height="5.5"/><rect x="11.5" y="11.5" width="5.5" height="5.5"/></svg>`,
    },
    {
      id: "video",
      label: "Vídeo",
      iconKey: "timeline",
      fallbackSvg: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="15" height="12" rx="2"/><polygon points="8.5,7.2 13,10 8.5,12.8" fill="currentColor" stroke="none"/></svg>`,
    },
    {
      id: "3d",
      label: "3D",
      iconKey: "sub3dParametric",
      fallbackSvg: `<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><polygon points="10 2.2 17.5 6.4 10 10.6 2.5 6.4"/><polyline points="2.5 10.8 10 15 17.5 10.8"/><polyline points="2.5 14.8 10 19 17.5 14.8"/></svg>`,
    },
  ];

  function normalizeSvgClone(el) {
    const clone = el.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("width", "15");
    clone.setAttribute("height", "15");
    clone.style.width = "15px";
    clone.style.height = "15px";
    clone.style.maxWidth = "15px";
    clone.style.maxHeight = "15px";
    clone.style.pointerEvents = "none";
    return clone.outerHTML;
  }

  function getPersonaIconHtml(tab) {
    const aliases = tab.id === "3d" ? ["3d", "three"] : [tab.id];
    for (const idAlias of aliases) {
      const sourceBtn = document.querySelector(
        `.hud-top-left [data-area="${idAlias}"], .hud-top-left [data-persona="${idAlias}"], [data-area="${idAlias}"], [data-persona="${idAlias}"]`
      );
      const mediaEl = sourceBtn?.querySelector?.("svg, img, canvas");
      if (mediaEl) return normalizeSvgClone(mediaEl);
    }
    if (tab.iconKey && typeof window.RoblesIcons?.get === "function") {
      return window.RoblesIcons.get(tab.iconKey, null, 15, tab.label) || tab.fallbackSvg;
    }
    return tab.fallbackSvg;
  }

  function resolveCurrentArea() {
    const doc = getDocRef();
    const raw =
      doc?.activeArea ||
      Core.state?.activeArea ||
      Core.state?.area ||
      Core.state?.persona ||
      "vector";
    return raw === "sketch" ? "pixel" : raw;
  }

  function resolveCurrentSubMode() {
    return (
      Core.state?.subMode ||
      Core.state?.subPersona ||
      Core.state?.activeSubMode ||
      document.querySelector(".hud-top-right .is-active, [data-submode].is-active")?.dataset?.submode ||
      "normal"
    );
  }

  function syncAreaWithPages(areaId) {
    if (!areaId) return;
    ignoreCoreSyncUntil = Date.now() + 150;

    const doc = getDocRef();
    if (doc && typeof doc.setActiveArea === "function") {
      doc.setActiveArea(areaId);
    } else if (doc) {
      doc.activeArea = areaId;
    }

    if (typeof Core.setArea === "function") {
      Core.setArea(areaId);
    } else if (typeof Core.setPersona === "function") {
      Core.setPersona(areaId);
    } else if (Core.state) {
      Core.state.activeArea = areaId;
      Core.state.area = areaId;
    }

    document
      .querySelectorAll(".hud-top-left .tool-btn, [data-area], [data-persona]")
      .forEach((btn) => {
        const target = btn.dataset.area || btn.dataset.persona || btn.dataset.mode || "";
        if (!target) return;
        btn.classList.toggle("is-active", target === areaId);
      });

    Core.emit?.("area:change", { area: areaId });
  }

  function ensureDrawer() {
    if (drawerEl) return;
    drawerEl = document.createElement("aside");
    drawerEl.id = "robles-inspector-drawer";
    drawerEl.className = "rctx-wrap history-popover-wrap";
    drawerEl.style.display = "none";
    drawerEl.style.pointerEvents = "auto";
    (document.querySelector(".viewport, .studio-shell, body") || document.body).appendChild(drawerEl);
  }

  function resolveActiveModule() {
    const mods = window.RoblesInspectorModules || {};
    if (activeInspectorTab === "1g-layers") return mods.layers || null;
    if (activeInspectorTab === "2g-history") return mods.history || null;
    return null;
  }

  function renderBridgeTabContent(tabId, ctx) {
    const doc = getDocRef();
    const areaMeta = Core.getAreaMeta?.(ctx.currentArea) || { label: ctx.currentArea };
    const layerCount = Array.isArray(doc?.layers)
      ? doc.layers.length
      : Array.isArray(Core.state?.layers)
      ? Core.state.layers.length
      : 0;
    const historyCount = Array.isArray(doc?.history)
      ? doc.history.length
      : Array.isArray(Core.state?.historyEntries)
      ? Core.state.historyEntries.length
      : 0;

    if (tabId === "3g-settings") {
      const settings = Core.state?.settings || {};
      return `
        <div class="rset-group-box">
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Motor & Documento Ativo</div>
              <div class="rset-row-note">${areaMeta.label} · ${layerCount} camadas · ${historyCount} etapas</div>
            </div>
            <button type="button" class="rset-action-btn" data-insp-bridge="settings">Abrir Painel</button>
          </div>
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Ajuste Magnético (Snap)</div>
            </div>
            <label class="rset-switch">
              <input type="checkbox" data-insp-toggle="snapEnabled" ${settings.snapEnabled ? "checked" : ""} />
              <span class="rset-slider"></span>
            </label>
          </div>
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Grade no Viewport</div>
            </div>
            <label class="rset-switch">
              <input type="checkbox" data-insp-toggle="showGrid" ${settings.showGrid !== false ? "checked" : ""} />
              <span class="rset-slider"></span>
            </label>
          </div>
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Sincronia 2D ↔ 3D</div>
            </div>
            <label class="rset-switch">
              <input type="checkbox" data-insp-toggle="liveSync2Dto3D" ${settings.liveSync2Dto3D ? "checked" : ""} />
              <span class="rset-slider"></span>
            </label>
          </div>
        </div>
      `;
    }

    if (tabId === "4g-import") {
      return `
        <div class="rset-group-box">
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Importar para ${areaMeta.label}</div>
              <div class="rset-row-note">Insere layouts, vetores ou dados no documento ativo sem destruir camadas.</div>
            </div>
            <button type="button" class="rset-action-btn" data-insp-bridge="import">Importar</button>
          </div>
        </div>
      `;
    }

    if (tabId === "5g-presets") {
      return `
        <div class="rset-group-box">
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Presets · ${areaMeta.label} (${ctx.subMode})</div>
              <div class="rset-row-note">Aplica modificadores e configurações paramétricas no motor ativo.</div>
            </div>
            <button type="button" class="rset-action-btn" data-insp-bridge="presets">Presets</button>
          </div>
        </div>
      `;
    }

    if (tabId === "6g-export") {
      return `
        <div class="rset-group-box">
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Exportar RobliDocument / Cena</div>
              <div class="rset-row-note">PNG, JPEG, WebP, SVG ou JSON paramétrico (${layerCount} camadas).</div>
            </div>
            <button type="button" class="rset-action-btn" data-insp-bridge="export">Exportar</button>
          </div>
        </div>
      `;
    }

    return "";
  }

  function renderDrawer() {
    if (!drawerEl || !isOpen || isRendering) return;
    isRendering = true;

    try {
      const mod = resolveActiveModule();
      const doc = getDocRef();
      const ctx = {
        areaId: activeAreaTab,
        filterArea: activeAreaTab,
        currentArea: activeAreaTab,
        subMode: resolveCurrentSubMode(),
        doc,
        defaultStyle: getDefaultStyle(),
        setDefaultStyle,
        resetDefaultStyle,
        applyStyleToTargets,
        applyDefaultStyleToAll,
      };

      const activeTabMeta =
        INSPECTOR_TABS.find((t) => t.id === activeInspectorTab) || INSPECTOR_TABS[0];

      const header =
        mod && typeof mod.getHeader === "function"
          ? mod.getHeader(ctx)
          : {
              title: activeTabMeta.label,
              counter: activeTabMeta.code,
            };

      const bodyRows =
        mod && typeof mod.render === "function"
          ? mod.render(ctx)
          : renderBridgeTabContent(activeInspectorTab, ctx);

      drawerEl.innerHTML = `
        <div class="history-card">
          <div class="rset-top-tabs" role="tablist" aria-label="Abas do Inspetor" style="grid-template-columns: repeat(6, 1fr);">
            ${INSPECTOR_TABS.map((t) => {
              const isTabActive = activeInspectorTab === t.id;
              return `
              <button
                type="button"
                role="tab"
                aria-selected="${isTabActive}"
                aria-label="${t.label}"
                class="rset-main-tab ${isTabActive ? "is-active" : ""}"
                data-insp-tab="${t.id}"
                title="${t.label}"
                style="display:inline-flex;align-items:center;justify-content:center;color:${isTabActive ? "#CEC8B8" : "#3F3F37"};"
              >${getInspectorTabIconHtml(t, isTabActive)}</button>
            `;
            }).join("")}
          </div>

          <div class="history-tabs-bar" style="display:flex;flex-wrap:nowrap;align-items:center;">
            ${AREA_TABS.map(
              (tab) => `
              <button
                type="button"
                class="history-tab-btn ${activeAreaTab === tab.id ? "is-active" : ""}"
                data-area-tab="${tab.id}"
                title="${tab.label}"
                style="flex:1;min-width:0;"
              >
                <span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;pointer-events:none;">${getPersonaIconHtml(tab)}</span>
              </button>
            `
            ).join("")}
          </div>

          <div class="history-card-header">
            <span class="history-card-title">${header.title}</span>
            <span class="history-card-counter">
              <span>${header.counter}</span>
              <button type="button" class="hud-panel-close" data-close title="Fechar">✕</button>
            </span>
          </div>

          <div class="history-tree-list">
            ${bodyRows}
          </div>
        </div>
      `;

      drawerEl.querySelector("[data-close]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        close();
      });

      drawerEl.querySelectorAll("[data-insp-tab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const nextTab = btn.dataset.inspTab;
          if (!nextTab) return;
          activeInspectorTab = nextTab;
          Core.emit?.("inspector:tab", { tab: nextTab, area: activeAreaTab });
          renderDrawer();
        });
      });

      drawerEl.querySelectorAll("[data-area-tab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const nextTab = btn.dataset.areaTab;
          if (!nextTab) return;
          activeAreaTab = nextTab;
          syncAreaWithPages(nextTab);
          renderDrawer();
        });
      });

      const listEl = drawerEl.querySelector(".history-tree-list");
      if (listEl) {
        if (mod && typeof mod.bindEvents === "function") {
          mod.bindEvents(listEl, renderDrawer, ctx);
        }

        listEl.querySelectorAll("[data-insp-toggle]").forEach((chk) => {
          chk.addEventListener("change", (e) => {
            e.stopPropagation();
            const key = e.target.dataset.inspToggle;
            if (Core.state?.settings) {
              Core.state.settings[key] = e.target.checked;
              Core.emit?.("settings:change", { key, value: e.target.checked });
              Core.emit?.("render:request");
            }
          });
        });

        listEl.querySelectorAll("[data-insp-bridge]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const target = btn.dataset.inspBridge;
            if (target === "settings") window.RoblesSettings?.open?.();
            else if (target === "import") window.RoblesImportar?.open?.();
            else if (target === "presets") window.RoblesPresets?.open?.();
            else if (target === "export") window.RoblesExport?.openModal?.() || window.RoblesExport?.open?.();
          });
        });
      }
    } finally {
      isRendering = false;
    }
  }

  function mapToInspectorTab(modeOrTab = "1g-layers") {
    const val = String(modeOrTab || "").toLowerCase();
    if (INSPECTOR_TABS.some((t) => t.id === val)) return val;
    if (val.includes("hist") || val === "2g") return "2g-history";
    if (val.includes("set") || val.includes("config") || val === "3g") return "3g-settings";
    if (val.includes("imp") || val === "4g") return "4g-import";
    if (val.includes("pre") || val === "5g") return "5g-presets";
    if (val.includes("exp") || val === "6g") return "6g-export";
    return "1g-layers";
  }

  function open(modeOrTab = "1g-layers") {
    window.RoblesSettings?.close?.();
    window.RoblesExport?.close?.();
    window.RoblesImportar?.close?.();
    window.RoblesPresets?.close?.();
    window.RoblesContextPanels?.close?.();
    ensureDrawer();

    const current = resolveCurrentArea();
    activeAreaTab = AREA_TABS.some((t) => t.id === current) ? current : "vector";
    activeInspectorTab = mapToInspectorTab(modeOrTab);

    isOpen = true;
    drawerEl.style.display = "flex";
    renderDrawer();
    syncInspectorTrigger();
  }

  function close() {
    isOpen = false;
    if (drawerEl) drawerEl.style.display = "none";
    syncInspectorTrigger();
  }

  function toggle(modeOrTab = "1g-layers") {
    const targetTab = mapToInspectorTab(modeOrTab);
    if (isOpen && activeInspectorTab === targetTab) {
      close();
    } else {
      open(targetTab);
    }
  }

  [
    "area:change",
    "persona:change",
    "submode:change",
    "subpersona:change",
    "layers:update",
    "history:update",
    "doc:update",
  ].forEach((evtName) => {
    Core.on?.(evtName, () => {
      if (!isOpen || isRendering || Date.now() < ignoreCoreSyncUntil) return;
      const current = resolveCurrentArea();
      if (current && AREA_TABS.some((t) => t.id === current)) {
        activeAreaTab = current;
      }
      renderDrawer();
    });
  });

  document.addEventListener(
    "click",
    (e) => {
      const trigger = e.target.closest?.("[data-inspector-trigger], [data-insp-open]");
      if (trigger) {
        e.preventDefault();
        e.stopImmediatePropagation();
        toggle(trigger.dataset.inspOpen || "1g-layers");
        return;
      }

      const bottomRight = e.target.closest?.(".hud-bottom-right, #core-bottom-right-bar");
      if (!bottomRight) return;

      const btn = e.target.closest?.("button, .tool-btn");
      if (!btn) return;

      const actionAttr = (btn.dataset.drawer || btn.dataset.action || btn.dataset.footer || "").toLowerCase();
      if (actionAttr.includes("hist") || actionAttr === "2g") {
        e.preventDefault();
        e.stopImmediatePropagation();
        toggle("2g-history");
      } else {
        e.preventDefault();
        e.stopImmediatePropagation();
        toggle("1g-layers");
      }
    },
    true
  );

  window.RoblesInspector = {
    open,
    openLayers: () => open("1g-layers"),
    openHistory: () => open("2g-history"),
    openSettings: () => open("3g-settings"),
    openImport: () => open("4g-import"),
    openPresets: () => open("5g-presets"),
    openExport: () => open("6g-export"),
    close,
    toggle,
    getActiveTab: () => activeInspectorTab,
    getDefaultStyle,
    setDefaultStyle,
    resetDefaultStyle,
    applyStyleToTargets,
    applyDefaultStyleToAll,
  };
})();