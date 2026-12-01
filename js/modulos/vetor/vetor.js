(() => {
  const CORE = () => window.RoblesCore || window.RoblesStudio || null;
  const iconOrFallback = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  // 1. Sub-Personas no canto superior direito ao ativar "Vetor"
  const VECTOR_SUBMODES = [
    {
      id: "normal",
      label: "Normal · Prancheta Vetorial",
      description: "Edição vetorial livre com prancheta e camadas.",
      icon: iconOrFallback(
        "pen",
        "vector",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>`
      ),
    },
    {
      id: "typography",
      label: "Tipografia · Estúdio de Fontes",
      description: "Desenho de glifos com guias métricas tipográficas.",
      icon: iconOrFallback(
        "text",
        "vector",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 6h14M12 6v13M8 19h8"/><line x1="3" y1="10" x2="21" y2="10" stroke-dasharray="2 2" opacity="0.65"/></svg>`
      ),
    },
    {
      id: "layout",
      label: "Layout · Diagramação & Páginas",
      description: "Composição editorial com colunas, margens e sangria.",
      icon: iconOrFallback(
        "artboard",
        "vector",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="1.5"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="4" y1="9" x2="20" y2="9"/></svg>`
      ),
    },
  ];

  const GLYPHS = ["A", "B", "C", "G", "N", "R", "S", "&", "7"];

  // 2. Workspaces isolados para cada sub-modo
  const workspaces = {
    normal: {
      activeFamilyId: "moveGroup",
      activeVariantByFamily: {},
      artboard: { visible: true, width: 340, height: 340, label: "Prancheta Vetorial · 1080×1080" },
      pivot: { x: 0, y: 0 },
      selectedIndex: 0,
      paths: [
        {
          id: "norm-apothecary-card",
          type: "shape",
          closed: true,
          opacity: 1,
          fill: "rgba(132, 152, 126, 0.24)",
          stroke: "#3d2d2d",
          strokeWidth: 2.2,
          dash: [],
          cornerRadius: 12,
          gradient: "none",
          points: [
            { x: -105, y: -85 },
            { x: 105, y: -85 },
            { x: 105, y: 85 },
            { x: -105, y: 85 },
          ],
        },
        {
          id: "norm-brand-text",
          type: "text",
          text: "ATELIER N° 07",
          fontSize: 20,
          opacity: 1,
          x: 0,
          y: 5,
          fill: "#3d2d2d",
          stroke: "#3d2d2d",
          points: [{ x: 0, y: 5 }],
        },
      ],
    },
    typography: {
      activeFamilyId: "moveGroup",
      activeVariantByFamily: {},
      glyphIndex: 0,
      advanceWidth: 220,
      previewWord: "ATELIER",
      showWordBar: false,
      selectedIndex: 0,
      paths: [
        {
          id: "glyph-demo-stem",
          type: "shape",
          closed: true,
          opacity: 1,
          fill: "rgba(61, 45, 45, 0.85)",
          stroke: "#3d2d2d",
          strokeWidth: 1.5,
          dash: [],
          cornerRadius: 0,
          gradient: "none",
          points: [
            { x: -12, y: -110 },
            { x: 12, y: -110 },
            { x: 75, y: 70 },
            { x: 48, y: 70 },
            { x: 0, y: -74 },
            { x: -48, y: 70 },
            { x: -75, y: 70 },
          ],
        },
      ],
    },
    layout: {
      activeFamilyId: "moveGroup",
      activeVariantByFamily: {},
      page: { width: 290, height: 390, columns: 2, margin: 22, showBleed: true, label: "Página 1 · A4 Editorial" },
      selectedIndex: 0,
      paths: [
        {
          id: "lay-header",
          type: "textFrame",
          title: "CABEÇALHO EDITORIAL",
          body: "Formulação botânica & design industrial minimalista.",
          opacity: 1,
          fill: "rgba(255,255,255,0.65)",
          stroke: "#3d2d2d",
          points: [
            { x: -122, y: -165 },
            { x: 122, y: -165 },
            { x: 122, y: -95 },
            { x: -122, y: -95 },
          ],
        },
        {
          id: "lay-photo",
          type: "imageFrame",
          opacity: 1,
          fill: "rgba(132, 152, 126, 0.18)",
          stroke: "#3d2d2d",
          points: [
            { x: -122, y: -78 },
            { x: -6, y: -78 },
            { x: -6, y: 95 },
            { x: -122, y: 95 },
          ],
        },
      ],
    },
  };

  // 3. Estado compartilhado entre todas as ferramentas modulares
  const state = {
    submode: "normal",
    activeFill: "rgba(132, 152, 126, 0.28)",
    activeStroke: "#3d2d2d",
    activeStrokeWidth: 2.2,
    activeLineJoin: "round",
    globalSelectedIndices: [0],
    activeCornerRadius: 0,
    polygonSides: 6,
    activeDash: [],
    gradientMode: "none",
    rulerLine: null,
    draftPoints: [],
    dragStart: null,
    dragLast: null,
    draggedNodeIdx: -1,
    showNodeHandles: false,
    showOriginPivot: false,
    undoStack: [],
    redoStack: [],
  };

  function ws() {
    return workspaces[state.submode];
  }

  // Lê apenas as ferramentas registradas externamente em js/modulos/vetor/estagios/padrao/*.js
  function getFamilies() {
    const registered = window.RoblesVectorTools || [];
    return registered
      .filter((t) => !t.submodes || t.submodes.includes(state.submode))
      .slice()
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  }

  function getActiveFamily() {
    const list = getFamilies();
    if (list.length === 0) return null;
    return list.find((f) => f.id === ws().activeFamilyId) || list[0];
  }

  function getActiveVariantForFamily(family) {
    if (!family || !Array.isArray(family.variants) || family.variants.length === 0) return null;
    const chosenId = ws().activeVariantByFamily[family.id] || family.variants[0].id;
    return family.variants.find((v) => v.id === chosenId) || family.variants[0];
  }

  function getControlsForTool(toolId) {
    return (window.RoblesStageControls?.vector?.[state.submode] || []).filter(
      (control) => !control.toolIds || control.toolIds.includes(toolId)
    );
  }

  function syncToolDefaultsFromSelection(variant) {
    const path = ws().paths[ws().selectedIndex];
    if (!path || !variant) return;
    const controlIds = new Set(getControlsForTool(variant.id).map((control) => control.id));
    if (controlIds.has("strokeWidth") && Number.isFinite(path.strokeWidth)) {
      state.activeStrokeWidth = path.strokeWidth;
    }
    if (controlIds.has("cornerRadius") && Number.isFinite(path.cornerRadius)) {
      state.activeCornerRadius = path.cornerRadius;
    }
    if (
      controlIds.has("polygonSides") &&
      path._shapeToolId === variant.id &&
      Number.isFinite(path._shapeSides)
    ) {
      state.polygonSides = path._shapeSides;
    }
  }

  function getCurrentToolId() {
    const fam = getActiveFamily();
    return getActiveVariantForFamily(fam)?.id || null;
  }

  function snapshot() {
    state.undoStack.push(JSON.stringify(ws().paths));
    if (state.undoStack.length > 40) state.undoStack.shift();
    state.redoStack = [];
  }

  function syncWithCore() {
    const core = CORE();
    if (!core) return;
    if (typeof core.invalidateNode === "function") core.invalidateNode("l-vec-path");
    if (typeof core.emit === "function") core.emit("render:request");
    if (typeof core.render === "function") core.render();
  }

  function getPathBounds(path) {
    if (!path?.points?.length) return { minX: 0, maxX: 0, minY: 0, maxY: 0, cx: 0, cy: 0 };
    if (path.type === "text" || path.type === "arcText") {
      const hw = (path.text?.length || 4) * (path.fontSize || 20) * 0.34;
      const hh = (path.fontSize || 20) * 0.7;
      return { minX: path.x - hw, maxX: path.x + hw, minY: path.y - hh, maxY: path.y + hh, cx: path.x, cy: path.y };
    }
    const xs = path.points.map((p) => p.x);
    const ys = path.points.map((p) => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    return { minX, maxX, minY, maxY, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 };
  }

  function hitTestPath(x, y) {
    const list = ws().paths;
    for (let i = list.length - 1; i >= 0; i--) {
      const b = getPathBounds(list[i]);
      if (x >= b.minX - 12 && x <= b.maxX + 12 && y >= b.minY - 12 && y <= b.maxY + 12) return i;
    }
    return -1;
  }

  function buildPolygonPoints(x0, y0, x1, y1, toolId, sides = 6) {
    if (toolId === "shapeRect" || toolId === "layoutTextFrame" || toolId === "layoutImageFrame") {
      return [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
    }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const rx = Math.abs(x1 - x0) / 2 || 4, ry = Math.abs(y1 - y0) / 2 || 4;
    if (toolId === "shapeEllipse") {
      return Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
      });
    }
    if (toolId === "shapeTriangle") {
      return [{ x: cx, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
    }
    if (toolId === "shapePoly") {
      const count = Math.max(3, Math.min(12, Math.round(sides)));
      return Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 - Math.PI / 2;
        return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
      });
    }
    const count = Math.max(3, Math.min(12, Math.round(sides)));
    return Array.from({ length: count * 2 }, (_, i) => {
      const a = (i / (count * 2)) * Math.PI * 2 - Math.PI / 2;
      const mult = i % 2 === 0 ? 1 : 0.45;
      return { x: cx + Math.cos(a) * rx * mult, y: cy + Math.sin(a) * ry * mult };
    });
  }

  function renderTooltipMarkup(item) {
    return `
      <span class="tool-tip">
        <img src="${item?.preview || ""}" alt="" />
        <span class="tool-tip-body">
          <strong class="tool-tip-title">${item?.label || ""}</strong>
          <span class="tool-tip-desc">${item?.description || ""}</span>
        </span>
      </span>
    `;
  }

  // Contexto injetado em cada ferramenta modular
  function createToolContext() {
    return {
      core: CORE(),
      state,
      ws: ws(),
      workspaces,
      glyphs: GLYPHS,
      toolId: getCurrentToolId(),
      getSelectedPath: () => ws().paths[ws().selectedIndex] || null,
      snapshot,
      sync: syncWithCore,
      renderBars: renderAllVectorBars,
      getPathBounds,
      hitTestPath,
      buildPolygonPoints,
    };
  }

  function setVectorSubmode(submodeId) {
    if (!workspaces[submodeId]) return;
    state.submode = submodeId;
    CORE()?.setActiveStage?.("vector", submodeId);
    const activeFamily = getActiveFamily();
    const activeVariant = activeFamily && getActiveVariantForFamily(activeFamily);
    if (activeFamily) {
      CORE()?.setToolSelection?.("vector", submodeId, "primary", activeFamily.id);
      if (activeVariant) CORE()?.setToolSelection?.("vector", submodeId, "secondary", activeVariant.id);
    }
    if (submodeId === "layout") {
      const savedLayout = CORE()?.getStageLayout?.("vector", "layout");
      if (savedLayout?.page) {
        workspaces.layout.page = { ...workspaces.layout.page, ...savedLayout.page };
      } else {
        CORE()?.setStageLayout?.("vector", "layout", { page: { ...workspaces.layout.page } });
      }
    }
    state.draftPoints = [];
    state.dragStart = null;
    state.draggedNodeIdx = -1;
    state.rulerLine = null;

    const meta = VECTOR_SUBMODES.find((m) => m.id === submodeId);
    CORE()?.recordHistory?.("vector", meta ? meta.label : submodeId);
    renderAllVectorBars();
    syncWithCore();
  }

  function selectFamily(familyId) {
    const fam = getFamilies().find((f) => f.id === familyId);
    if (!fam) return;
    ws().activeFamilyId = fam.id;
    CORE()?.setToolSelection?.("vector", state.submode, "primary", fam.id);
    const activeVariant = getActiveVariantForFamily(fam);
    if (activeVariant) {
      CORE()?.setToolSelection?.("vector", state.submode, "secondary", activeVariant.id);
      syncToolDefaultsFromSelection(activeVariant);
    }
    state.draftPoints = [];
    state.dragStart = null;
    state.draggedNodeIdx = -1;
    fam.onSelectFamily?.(createToolContext());
    renderAllVectorBars();
    syncWithCore();
  }

  function selectVariant(variantId) {
    const fam = getActiveFamily();
    if (!fam) return;
    const variant = fam.variants.find((v) => v.id === variantId);
    if (!variant) return;

    ws().activeVariantByFamily[fam.id] = variant.id;
    const currentContext = CORE()?.getToolContext?.("vector", state.submode);
    if (currentContext?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("vector", state.submode, "primary", fam.id);
    }
    CORE()?.setToolSelection?.("vector", state.submode, "secondary", variant.id);
    syncToolDefaultsFromSelection(variant);
    if (typeof variant.onAction === "function") {
      variant.onAction(createToolContext());
    }
    renderAllVectorBars();
    syncWithCore();
  }

  // Barra Superior Direita: Normal > Tipografia > Layout
  function renderTopRightSubmodes() {
    let topRightBar = document.querySelector(".hud-top-right");
    if (!topRightBar) {
      topRightBar = document.createElement("nav");
      topRightBar.className = "hud-pill hud-top-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(topRightBar);
    }

    const isVectorActive = CORE()?.state?.activeArea === "vector";
    if (!isVectorActive) {
      topRightBar.style.display = "none";
      return;
    }

    const mobile = CORE()?.isMobile?.() || window.innerWidth <= 768;
    topRightBar.style.cssText = `
      position: fixed;
      display: inline-flex;
      flex-direction: row;
      align-items: center;
      top: ${mobile ? "10px" : "14px"};
      right: ${mobile ? "10px" : "14px"};
      gap: ${mobile ? "2px" : "4px"};
      padding: ${mobile ? "3px" : "4px"};
      z-index: 32;
    `;

    topRightBar.innerHTML = VECTOR_SUBMODES.map(
      (mode) => `
        <button
          type="button"
          class="tool-btn hud-persona-btn ${state.submode === mode.id ? "is-active" : ""}"
          data-vec-submode="${mode.id}"
        >
          ${mode.icon}
          ${renderTooltipMarkup(mode)}
        </button>
      `
    ).join("");

    topRightBar.querySelectorAll("[data-vec-submode]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setVectorSubmode(btn.dataset.vecSubmode);
      });
    });
  }

  // Barra Esquerda: Ferramentas primárias carregadas (dados lidos dos módulos)
  function renderLeftPrimaryBar() {
    const leftBar = document.querySelector(".hud-left");
    if (!leftBar) return;

    const mobile = CORE()?.isMobile?.() || window.innerWidth <= 768;
    const families = getFamilies();
    const activeFam = getActiveFamily();
    const needsScroll = families.length > 8;

    leftBar.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 6px 4px;
      top: ${mobile ? "56px" : "68px"};
      left: ${mobile ? "10px" : "14px"};
      max-height: ${mobile ? "calc(100vh - 130px)" : "min(460px, calc(100vh - 150px))"};
      overflow-y: ${needsScroll ? "auto" : "visible"};
      overflow-x: visible;
      scroll-snap-type: y mandatory;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    `;

    if (!document.getElementById("hud-left-carousel-style")) {
      const styleEl = document.createElement("style");
      styleEl.id = "hud-left-carousel-style";
      styleEl.textContent = `.hud-left::-webkit-scrollbar { display: none; }`;
      document.head.appendChild(styleEl);
    }

    leftBar.innerHTML = families
      .map((fam) => {
        const activeVar = getActiveVariantForFamily(fam);
        const isSelected = activeFam?.id === fam.id;
        return `
          <button
            type="button"
            class="tool-btn ${isSelected ? "is-active" : ""}"
            data-vec-family="${fam.id}"
            style="position:relative; flex-shrink:0; scroll-snap-align:center;"
          >
            ${fam.icon || fam.variants[0]?.icon || activeVar?.icon || ""}
            ${renderTooltipMarkup(fam)}
          </button>
        `;
      })
      .join("");

    if (!leftBar.dataset.carouselBound) {
      leftBar.dataset.carouselBound = "true";
      let isDown = false, startY = 0, startScrollTop = 0, moved = false;
      leftBar.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch") return;
        isDown = true; moved = false; startY = e.clientY; startScrollTop = leftBar.scrollTop;
        leftBar.style.scrollBehavior = "auto";
      });
      window.addEventListener("pointermove", (e) => {
        if (!isDown) return;
        const dy = e.clientY - startY;
        if (Math.abs(dy) > 4) moved = true;
        leftBar.scrollTop = startScrollTop - dy;
      });
      window.addEventListener("pointerup", () => {
        if (!isDown) return;
        isDown = false; leftBar.style.scrollBehavior = "smooth";
        if (moved) {
          leftBar.dataset.justDragged = "true";
          setTimeout(() => { leftBar.dataset.justDragged = "false"; }, 60);
        }
      });
    }

    leftBar.querySelectorAll("[data-vec-family]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (leftBar.dataset.justDragged === "true") return;
        selectFamily(btn.dataset.vecFamily);
        if (needsScroll) btn.scrollIntoView({ block: "center", behavior: "smooth" });
      });
    });
  }

  // Barra Direita: Ferramentas secundárias da família selecionada
  function renderSecondaryRightBar() {
    let rightBar = document.querySelector(".hud-right");
    if (!rightBar) {
      rightBar = document.createElement("aside");
      rightBar.className = "hud-pill hud-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(rightBar);
    }

    const fam = getActiveFamily();
    if (!fam) {
      rightBar.innerHTML = "";
      return;
    }

    const activeVar = getActiveVariantForFamily(fam);
    rightBar.innerHTML = fam.variants
      .map(
        (v) => `
          <button
            type="button"
            class="tool-btn ${activeVar?.id === v.id ? "is-active" : ""}"
            data-vec-variant="${v.id}"
          >
            ${v.icon}
            ${renderTooltipMarkup(v)}
          </button>
        `
      )
      .join("");

    rightBar.querySelectorAll("[data-vec-variant]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const variantId = btn.dataset.vecVariant;
        selectVariant(variantId);
        const controls = window.RoblesStageControls?.vector?.[state.submode] || [];
        if (controls.some((control) => !control.toolIds || control.toolIds.includes(variantId))) {
          CORE()?.setExpandedSlider?.("vector", state.submode, variantId);
          renderSecondaryRightBar();
        }
      });
    });
    const toolContext = CORE()?.getToolContext?.("vector", state.submode);
    if (fam && toolContext?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("vector", state.submode, "primary", fam.id);
    }
    if (activeVar && CORE()?.getToolContext?.("vector", state.submode)?.secondaryToolId !== activeVar.id) {
      CORE()?.setToolSelection?.("vector", state.submode, "secondary", activeVar.id);
    }
    window.RoblesEngineRegistry?.renderControls?.(
      rightBar,
      "vector",
      state.submode,
      activeVar?.id
    );
  }

  function renderAllVectorBars() {
    renderTopRightSubmodes();
    renderLeftPrimaryBar();
    renderSecondaryRightBar();
  }

  function traceRoundedPolygon(ctx, points, radius) {
    if (!points || points.length < 2) return;
    if (!radius || radius <= 0 || points.length < 3) {
      ctx.beginPath();
      points.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      return;
    }
    ctx.beginPath();
    for (let i = 0; i < points.length; i++) {
      const prev = points[(i - 1 + points.length) % points.length];
      const curr = points[i];
      const next = points[(i + 1) % points.length];
      const v1x = prev.x - curr.x, v1y = prev.y - curr.y;
      const v2x = next.x - curr.x, v2y = next.y - curr.y;
      const len1 = Math.hypot(v1x, v1y) || 1, len2 = Math.hypot(v2x, v2y) || 1;
      const r = Math.min(radius, len1 * 0.4, len2 * 0.4);
      const p1x = curr.x + (v1x / len1) * r, p1y = curr.y + (v1y / len1) * r;
      const p2x = curr.x + (v2x / len2) * r, p2y = curr.y + (v2y / len2) * r;
      if (i === 0) ctx.moveTo(p1x, p1y);
      else ctx.lineTo(p1x, p1y);
      ctx.quadraticCurveTo(curr.x, curr.y, p2x, p2y);
    }
  }

  function renderWorkspaceBackdrop(ctx) {
    if (state.submode === "normal") {
      const ab = workspaces.normal.artboard;
      if (!ab.visible) return;
      ctx.save();
      ctx.strokeStyle = "rgba(61, 45, 45, 0.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(-ab.width / 2, -ab.height / 2, ab.width, ab.height);
      ctx.restore();
    } else if (state.submode === "typography") {
      const tWs = workspaces.typography;
      const hw = tWs.advanceWidth / 2;
      const glyphChar = GLYPHS[tWs.glyphIndex];

      ctx.save();
      ctx.strokeStyle = "rgba(61, 45, 45, 0.42)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-hw, -145, tWs.advanceWidth, 270);

      ctx.fillStyle = "rgba(61, 45, 45, 0.08)";
      ctx.font = "700 220px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(glyphChar, 0, 70);

      const metrics = [
        { y: -125, label: "ASCENDER", color: "rgba(59, 130, 246, 0.55)", dash: [4, 3] },
        { y: -110, label: "CAP HEIGHT", color: "rgba(16, 185, 129, 0.65)", dash: [] },
        { y: -42, label: "X-HEIGHT", color: "rgba(245, 158, 11, 0.65)", dash: [3, 3] },
        { y: 70, label: "BASELINE", color: "rgba(239, 68, 68, 0.8)", dash: [] },
        { y: 112, label: "DESCENDER", color: "rgba(59, 130, 246, 0.55)", dash: [4, 3] },
      ];

      ctx.font = "600 8.5px monospace";
      ctx.textAlign = "left";
      metrics.forEach((m) => {
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 1;
        ctx.setLineDash(m.dash);
        ctx.beginPath();
        ctx.moveTo(-hw - 18, m.y);
        ctx.lineTo(hw + 18, m.y);
        ctx.stroke();
        ctx.fillStyle = m.color;
        ctx.fillText(m.label, hw + 22, m.y + 3);
      });
      ctx.setLineDash([]);

      ctx.fillStyle = "#3d2d2d";
      ctx.font = "700 10px monospace";
      ctx.fillText(`AFFONT · GLIFO '${glyphChar}' · LARGURA ${tWs.advanceWidth}u`, -hw, -153);

      if (tWs.showWordBar) {
        ctx.fillStyle = "rgba(61, 45, 45, 0.9)";
        ctx.fillRect(-hw, 135, tWs.advanceWidth, 28);
        ctx.fillStyle = "#f5f0e6";
        ctx.font = "600 13px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(`${tWs.previewWord} · ${glyphChar}${glyphChar.toLowerCase()}`, 0, 153);
      }
      ctx.restore();
    } else if (state.submode === "layout") {
      const pg = workspaces.layout.page;
      const hw = pg.width / 2, hh = pg.height / 2;

      ctx.save();
      if (pg.showBleed) {
        ctx.strokeStyle = "rgba(239, 68, 68, 0.55)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(-hw - 10, -hh - 10, pg.width + 20, pg.height + 20);
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = "rgba(61, 45, 45, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-hw, -hh, pg.width, pg.height);

      const m = pg.margin;
      const innerW = pg.width - m * 2;
      const innerH = pg.height - m * 2;
      const gutter = pg.gutter ?? 12;
      const colW = (innerW - gutter * (pg.columns - 1)) / pg.columns;

      ctx.strokeStyle = "rgba(14, 165, 233, 0.45)";
      ctx.lineWidth = 0.9;
      for (let c = 0; c < pg.columns; c++) {
        const cx = -hw + m + c * (colW + gutter);
        ctx.strokeRect(cx, -hh + m, colW, innerH);
      }

      ctx.restore();
    }
  }

  function renderScene(ctx) {
    renderWorkspaceBackdrop(ctx);

    const list = ws().paths;
    list.forEach((path, idx) => {
      const isSel = idx === ws().selectedIndex || state.globalSelectedIndices.includes(idx);
      const b = getPathBounds(path);
      ctx.save();
      ctx.globalAlpha = path.opacity ?? 1;

      if (path.type === "imageFrame") {
        if (path.imgEl) {
          ctx.drawImage(path.imgEl, b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
        } else {
          ctx.fillStyle = path.fill || "rgba(132, 152, 126, 0.16)";
          ctx.strokeStyle = path.stroke || "#3d2d2d";
          ctx.lineWidth = 1.4;
          ctx.fillRect(b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
          ctx.strokeRect(b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
          ctx.beginPath();
          ctx.moveTo(b.minX, b.minY); ctx.lineTo(b.maxX, b.maxY);
          ctx.moveTo(b.maxX, b.minY); ctx.lineTo(b.minX, b.maxY);
          ctx.stroke();
        }
      } else if (path.type === "textFrame") {
        ctx.fillStyle = path.fill || "rgba(255,255,255,0.6)";
        ctx.strokeStyle = path.stroke || "#3d2d2d";
        ctx.lineWidth = 1.2;
        ctx.fillRect(b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
        ctx.strokeRect(b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
        ctx.fillStyle = "#3d2d2d";
        ctx.font = "700 11px system-ui, sans-serif";
        ctx.fillText(path.title || "QUADRO DE TEXTO", b.minX + 8, b.minY + 18);
        ctx.font = "400 10px system-ui, sans-serif";
        ctx.fillText(path.body || "Texto editorial diagramado...", b.minX + 8, b.minY + 34);
      } else if (path.type === "text") {
        ctx.font = `700 ${path.fontSize || 20}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = path.fill || state.activeStroke;
        ctx.fillText(path.text || "TEXTO", path.x, path.y);
      } else if (path.type === "arcText") {
        const chars = [...(path.text || "BOTANICAL")];
        const radius = 68;
        ctx.font = `700 ${path.fontSize || 14}px system-ui, sans-serif`;
        ctx.fillStyle = path.fill || state.activeStroke;
        ctx.textAlign = "center";
        chars.forEach((ch, i) => {
          const ang = -Math.PI / 2 + (i - (chars.length - 1) / 2) * 0.22;
          ctx.save();
          ctx.translate(path.x + Math.cos(ang) * radius, path.y + Math.sin(ang) * radius);
          ctx.rotate(ang + Math.PI / 2);
          ctx.fillText(ch, 0, 0);
          ctx.restore();
        });
      } else {
        traceRoundedPolygon(ctx, path.points, path.cornerRadius || 0);
        if (path.closed) ctx.closePath();

        if (path.closed) {
          if (path.gradient === "linear") {
            const grad = ctx.createLinearGradient(b.minX, b.minY, b.maxX, b.maxY);
            grad.addColorStop(0, path.fill || state.activeFill);
            grad.addColorStop(1, "rgba(245, 158, 11, 0.38)");
            ctx.fillStyle = grad;
          } else if (path.gradient === "radial") {
            const r = Math.max(20, (b.maxX - b.minX) * 0.6);
            const grad = ctx.createRadialGradient(b.cx, b.cy, 4, b.cx, b.cy, r);
            grad.addColorStop(0, "rgba(255,255,255,0.65)");
            grad.addColorStop(1, path.fill || state.activeFill);
            ctx.fillStyle = grad;
          } else {
            ctx.fillStyle = path.fill || state.activeFill;
          }
          ctx.fill();
        }

        ctx.strokeStyle = path.stroke || state.activeStroke;
        ctx.lineWidth = path.strokeWidth ?? state.activeStrokeWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = path.lineJoin || state.activeLineJoin || "round";
        ctx.setLineDash(path.dash || []);
        if (ctx.lineWidth > 0) ctx.stroke();
      }

      ctx.globalAlpha = 1;
      if (isSel) {
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(b.minX - 5, b.minY - 5, b.maxX - b.minX + 10, b.maxY - b.minY + 10);
        ctx.setLineDash([]);
      }
      ctx.restore();
    });

    getActiveFamily()?.renderOverlay?.(ctx, createToolContext());
  }

  function handlePointerDown(x, y, meta) {
    state.dragStart = { x, y };
    state.dragLast = { x, y };
    getActiveFamily()?.onPointerDown?.(x, y, createToolContext(), meta);
  }

  function handlePointerMove(x, y, meta) {
    if (!state.dragStart) return;
    const dx = x - state.dragLast.x;
    const dy = y - state.dragLast.y;
    state.dragLast = { x, y };
    getActiveFamily()?.onPointerMove?.(x, y, createToolContext(), { dx, dy }, meta);
  }

  function handlePointerUp() {
    if (!state.dragStart) return;
    getActiveFamily()?.onPointerUp?.(state.dragLast?.x || 0, state.dragLast?.y || 0, createToolContext());
    state.dragStart = null;
    state.draggedNodeIdx = -1;
    syncWithCore();
  }

  let vectorClipboard = null;

  function cloneVectorItem(source, offset = 0) {
    if (!source) return null;
    const imgRef = source.imgEl || null;
    const copy = JSON.parse(
      JSON.stringify(source, (key, val) => (key === "imgEl" ? undefined : val))
    );
    if (imgRef) copy.imgEl = imgRef;
    copy.id = `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    if (offset !== 0) {
      if (copy.type === "text" || copy.type === "arcText") {
        copy.x = (copy.x || 0) + offset;
        copy.y = (copy.y || 0) + offset;
      }
      if (Array.isArray(copy.points)) {
        copy.points = copy.points.map((p) => ({ x: p.x + offset, y: p.y + offset }));
      }
    }
    return copy;
  }

  function cloneVectorItems(sources, offset = 0) {
    const copies = sources.map((source) => cloneVectorItem(source, offset)).filter(Boolean);
    const groupIds = new Map();
    copies.forEach((copy) => {
      if (!copy.groupId) return;
      if (!groupIds.has(copy.groupId)) {
        groupIds.set(copy.groupId, `vector-group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`);
      }
      copy.groupId = groupIds.get(copy.groupId);
    });
    return copies;
  }

  function restoreVectorPaths(serialized) {
    const parsed = JSON.parse(serialized);
    const oldMap = new Map((ws().paths || []).filter((p) => p.imgEl).map((p) => [p.id, p.imgEl]));
    parsed.forEach((p) => {
      if (oldMap.has(p.id)) p.imgEl = oldMap.get(p.id);
    });
    ws().paths = parsed;
    ws().selectedIndex = Math.min(ws().selectedIndex, Math.max(0, parsed.length - 1));
    state.globalSelectedIndices = state.globalSelectedIndices
      .filter((index) => Number.isInteger(index) && parsed[index]);
    if (!state.globalSelectedIndices.length && parsed.length) state.globalSelectedIndices = [ws().selectedIndex];
  }

  function getGlobalSelectionIndices() {
    const paths = ws().paths;
    return (Array.isArray(state.globalSelectedIndices) ? state.globalSelectedIndices : [ws().selectedIndex])
      .filter((index) => Number.isInteger(index) && paths[index]);
  }

  function getSelectedVectorIndices() {
    const paths = ws().paths;
    const selection = Array.isArray(state._lassoSelected) && state._lassoSelected.length
      ? state._lassoSelected
      : getGlobalSelectionIndices();
    const indices = [...new Set(selection)].filter((index) => Number.isInteger(index) && paths[index]);
    return indices.length || !paths[ws().selectedIndex] ? indices : [ws().selectedIndex];
  }

  function getGroupState() {
    const indices = getSelectedVectorIndices();
    const selected = indices.map((index) => ws().paths[index]);
    const groupIds = new Set(selected.map((path) => path.groupId).filter(Boolean));
    return {
      selectionCount: selected.length,
      groupCount: groupIds.size,
      canGroup: selected.length > 1 && selected.every((path) => !path.groupId),
      canUngroup: groupIds.size > 0,
    };
  }

  function getGlobalSelectionBounds() {
    const paths = ws().paths;
    const selected = getGlobalSelectionIndices().map((index) => paths[index]).filter(Boolean);
    if (!selected.length) return null;
    const bounds = selected.map(getPathBounds);
    const minX = Math.min(...bounds.map((bound) => bound.minX));
    const maxX = Math.max(...bounds.map((bound) => bound.maxX));
    const minY = Math.min(...bounds.map((bound) => bound.minY));
    const maxY = Math.max(...bounds.map((bound) => bound.maxY));
    return {
      x: (minX + maxX) / 2,
      y: (minY + maxY) / 2,
      width: maxX - minX,
      height: maxY - minY,
      rotation: selected.length === 1 ? selected[0].rotation || 0 : 0,
      skew: selected.length === 1 ? selected[0].skew || 0 : 0,
    };
  }

  function moveVectorPath(path, dx, dy) {
    if (Array.isArray(path.points)) {
      path.points = path.points.map((point) => ({ x: point.x + dx, y: point.y + dy }));
    }
    if (path.type === "text" || path.type === "arcText") {
      path.x = (path.x || 0) + dx;
      path.y = (path.y || 0) + dy;
    }
  }

  function transformGlobalSelection(transformPoint) {
    const paths = ws().paths;
    getGlobalSelectionIndices().forEach((index) => {
      const path = paths[index];
      if (Array.isArray(path.points)) path.points = path.points.map(transformPoint);
      if (path.type === "text" || path.type === "arcText") {
        const point = transformPoint({ x: path.x || 0, y: path.y || 0 });
        path.x = point.x;
        path.y = point.y;
      }
    });
  }

  function applyGlobalAdjust(operation) {
    const paths = ws().paths;
    const indices = getGlobalSelectionIndices();
    const bounds = getGlobalSelectionBounds();
    if (!indices.length || !bounds) return false;
    const selected = indices.map((index) => paths[index]);
    if (operation === "rotate-cw" || operation === "rotate-ccw") {
      const angle = (operation === "rotate-cw" ? 90 : -90) * Math.PI / 180;
      transformGlobalSelection((point) => {
        const x = point.x - bounds.x;
        const y = point.y - bounds.y;
        return {
          x: bounds.x + x * Math.cos(angle) - y * Math.sin(angle),
          y: bounds.y + x * Math.sin(angle) + y * Math.cos(angle),
        };
      });
    } else if (operation === "flip-h" || operation === "flip-v") {
      transformGlobalSelection((point) => ({
        x: operation === "flip-h" ? 2 * bounds.x - point.x : point.x,
        y: operation === "flip-v" ? 2 * bounds.y - point.y : point.y,
      }));
    } else if (operation === "align-left" || operation === "align-right") {
      const target = operation === "align-left" ? -150 : 150;
      selected.forEach((path) => {
        const pathBounds = getPathBounds(path);
        moveVectorPath(path, target - (operation === "align-left" ? pathBounds.minX : pathBounds.maxX), 0);
      });
    } else if (operation === "align-top" || operation === "align-bottom") {
      const target = operation === "align-top" ? -150 : 150;
      selected.forEach((path) => {
        const pathBounds = getPathBounds(path);
        moveVectorPath(path, 0, target - (operation === "align-top" ? pathBounds.minY : pathBounds.maxY));
      });
    } else if (operation === "align-center-h") {
      selected.forEach((path) => moveVectorPath(path, -getPathBounds(path).cx, 0));
    } else if (operation === "align-center-v") {
      selected.forEach((path) => moveVectorPath(path, 0, -getPathBounds(path).cy));
    } else if (operation === "flip-center") {
      transformGlobalSelection((point) => ({ x: point.x - bounds.x, y: point.y - bounds.y }));
    } else if ((operation === "distribute-h" || operation === "distribute-v") && selected.length >= 3) {
      const horizontal = operation === "distribute-h";
      const ordered = selected.slice().sort((a, b) => horizontal
        ? getPathBounds(a).cx - getPathBounds(b).cx
        : getPathBounds(a).cy - getPathBounds(b).cy);
      const first = getPathBounds(ordered[0]);
      const last = getPathBounds(ordered[ordered.length - 1]);
      ordered.slice(1, -1).forEach((path, index) => {
        const current = getPathBounds(path);
        const ratio = (index + 1) / (ordered.length - 1);
        if (horizontal) moveVectorPath(path, first.cx + (last.cx - first.cx) * ratio - current.cx, 0);
        else moveVectorPath(path, 0, first.cy + (last.cy - first.cy) * ratio - current.cy);
      });
    } else {
      return false;
    }
    syncWithCore();
    return true;
  }

  function addVectorText(textValue, sizeValue) {
    const text = String(textValue || "Texto").trim().slice(0, 120) || "Texto";
    const fontSize = Math.max(8, Math.min(240, Number(sizeValue) || state.activeTextSize || 24));
    ws().paths.push({
      id: `text-${Date.now().toString(36)}`,
      type: "text",
      text,
      fontSize,
      opacity: 1,
      x: 0,
      y: 0,
      fill: state.activeFill,
      stroke: state.activeStroke,
      strokeWidth: state.activeStrokeWidth,
      points: [{ x: 0, y: 0 }],
    });
    ws().selectedIndex = ws().paths.length - 1;
    state.globalSelectedIndices = [ws().selectedIndex];
    state.activeTextSize = fontSize;
    return true;
  }

  function handleVectorCommand(cmd, payload = {}) {
    if (cmd === "undo" && state.undoStack.length > 0) {
      state.redoStack.push(JSON.stringify(ws().paths));
      restoreVectorPaths(state.undoStack.pop());
      CORE()?.recordHistory?.("vector", "Desfazer");
    } else if (cmd === "redo" && state.redoStack.length > 0) {
      state.undoStack.push(JSON.stringify(ws().paths));
      restoreVectorPaths(state.redoStack.pop());
      CORE()?.recordHistory?.("vector", "Refazer");
    } else if (cmd === "copy" && getSelectedVectorIndices().length) {
      vectorClipboard = cloneVectorItems(
        getSelectedVectorIndices().map((index) => ws().paths[index])
      );
      CORE()?.recordHistory?.("vector", `Copiado · ${vectorClipboard.length} objeto(s)`);
    } else if (cmd === "paste" && Array.isArray(vectorClipboard) && vectorClipboard.length) {
      snapshot();
      const requestedOffset = Number(payload.offset);
      const offset = Number.isFinite(requestedOffset) ? Math.max(-10000, Math.min(10000, requestedOffset)) : 24;
      const pasted = cloneVectorItems(vectorClipboard, offset);
      const firstIndex = ws().paths.length;
      ws().paths.push(...pasted);
      const selectedIndices = pasted.map((_, index) => firstIndex + index);
      ws().selectedIndex = selectedIndices[selectedIndices.length - 1];
      state.globalSelectedIndices = selectedIndices;
      state._lassoSelected = selectedIndices.length > 1 ? selectedIndices : null;
      vectorClipboard = cloneVectorItems(pasted);
      CORE()?.recordHistory?.("vector", offset ? `Colado · deslocamento ${offset}` : "Colado no lugar");
    } else if (cmd === "duplicate" && getSelectedVectorIndices().length) {
      snapshot();
      const duplicates = cloneVectorItems(
        getSelectedVectorIndices().map((index) => ws().paths[index]),
        20
      );
      const firstIndex = ws().paths.length;
      ws().paths.push(...duplicates);
      const selectedIndices = duplicates.map((_, index) => firstIndex + index);
      ws().selectedIndex = selectedIndices[selectedIndices.length - 1];
      state.globalSelectedIndices = selectedIndices;
      state._lassoSelected = selectedIndices.length > 1 ? selectedIndices : null;
      CORE()?.recordHistory?.("vector", `Duplicado · ${duplicates.length} objeto(s)`);
    } else if (cmd === "group") {
      const selection = getSelectedVectorIndices();
      const selected = selection.map((index) => ws().paths[index]);
      if (selected.length > 1 && selected.every((path) => !path.groupId)) {
        snapshot();
        const groupId = `vector-group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        selected.forEach((path) => { path.groupId = groupId; });
        state.globalSelectedIndices = selection;
        state._lassoSelected = selection;
        CORE()?.recordHistory?.("vector", `Agrupado · ${selected.length} objeto(s)`);
      }
    } else if (cmd === "ungroup") {
      const selected = getSelectedVectorIndices().map((index) => ws().paths[index]);
      const selectedGroupIds = new Set(selected.map((path) => path.groupId).filter(Boolean));
      if (selectedGroupIds.size) {
        const memberIndices = ws().paths
          .map((path, index) => selectedGroupIds.has(path.groupId) ? index : -1)
          .filter((index) => index >= 0);
        snapshot();
        memberIndices.forEach((index) => { delete ws().paths[index].groupId; });
        state.globalSelectedIndices = memberIndices;
        state._lassoSelected = null;
        CORE()?.recordHistory?.("vector", `Desagrupado · ${memberIndices.length} objeto(s)`);
      }
    } else if (cmd === "typography") {
      snapshot();
      addVectorText(payload.text, payload.fontSize);
      CORE()?.recordHistory?.("vector", `Texto adicionado · ${payload.text || "Texto"}`, { params: { fontSize: payload.fontSize } });
    }
    syncWithCore();
  }

  const moduleApi = {
    onCommand: handleVectorCommand,
    onGlobalText(text, fontSize) {
      addVectorText(text, fontSize);
      syncWithCore();
      return true;
    },
    onGlobalSelection(mode, color) {
      const paths = ws().paths;
      const matching = paths.map((path, index) => ({ path, index })).filter(({ path, index }) => {
        if (mode === "object") {
          const currentPath = paths[ws().selectedIndex];
          return currentPath?.groupId
            ? path.groupId === currentPath.groupId
            : index === ws().selectedIndex;
        }
        if (mode === "locked") return path.locked === true;
        if (path.locked === true) return false;
        if (mode === "color") {
          return [path.fill, path.stroke].some((value) =>
            typeof value === "string" && value.toLowerCase() === String(color).toLowerCase()
          );
        }
        if (mode === "text") return path.type === "text" || path.type === "arcText";
        if (mode === "shapes") return path.type !== "text" && path.type !== "arcText";
        return mode === "all" || mode === "unlocked";
      }).map(({ index }) => index);
      state.globalSelectedIndices = matching;
      if (matching.length) ws().selectedIndex = matching[matching.length - 1];
      syncWithCore();
      return matching.length > 0;
    },
    canUndo() {
      return state.undoStack.length > 0;
    },
    canRedo() {
      return state.redoStack.length > 0;
    },
    canCopy() {
      return getSelectedVectorIndices().length > 0;
    },
    canPaste() {
      return Array.isArray(vectorClipboard) && vectorClipboard.length > 0;
    },
    getClipboardSelectionInfo() {
      const indices = getSelectedVectorIndices();
      const groups = new Set(indices.map((index) => ws().paths[index]?.groupId).filter(Boolean));
      return { count: indices.length, groupCount: groups.size };
    },
    getGroupState,
    getGlobalSelectionBounds,
    onGlobalToolStyleChange(property, value, context = {}) {
      const paths = ws().paths;
      const indices = getGlobalSelectionIndices();
      if (!indices.length) return false;
      indices.forEach((index) => {
        const path = paths[index];
        if (property === "strokeWidth") {
          path.strokeWidth = value;
          state.activeStrokeWidth = value;
        } else if (property === "strokeStyle") {
          const dash = value === "dash" ? [6, 4] : value === "dot" ? [1.5, 4.5] : [];
          path.dash = dash;
          state.activeDash = dash;
        } else if (property === "lineJoin") {
          path.lineJoin = value;
          state.activeLineJoin = value;
        } else if (property === "fontSize" && path.type === "text") {
          path.fontSize = value;
          state.activeTextSize = value;
        } else if (property === "color") {
          if (context.target === "stroke") {
            path.stroke = value;
            state.activeStroke = value;
          } else {
            path.fill = value;
            state.activeFill = value;
          }
        }
      });
      syncWithCore();
      return true;
    },
    onGlobalAdjust: applyGlobalAdjust,
    onGlobalTransform(next, previous) {
      const bounds = getGlobalSelectionBounds();
      if (!bounds) return false;
      const scaleX = next.width / Math.max(1, bounds.width);
      const scaleY = next.height / Math.max(1, bounds.height);
      const rotation = ((next.rotation - (previous.rotation || 0)) * Math.PI) / 180;
      const skew = Math.tan(((next.skew - (previous.skew || 0)) * Math.PI) / 180);
      transformGlobalSelection((point) => {
        let x = next.x + (point.x - bounds.x) * scaleX;
        const y = next.y + (point.y - bounds.y) * scaleY;
        x += skew * (y - next.y);
        const offsetX = x - next.x;
        const offsetY = y - next.y;
        return {
          x: next.x + offsetX * Math.cos(rotation) - offsetY * Math.sin(rotation),
          y: next.y + offsetX * Math.sin(rotation) + offsetY * Math.cos(rotation),
        };
      });
      const scale = Math.sqrt(Math.abs(scaleX * scaleY));
      getGlobalSelectionIndices().forEach((index) => {
        const path = ws().paths[index];
        if (path.type === "text") path.fontSize = Math.max(1, path.fontSize * scale);
        path.rotation = next.rotation;
        path.skew = next.skew;
      });
      syncWithCore();
      return true;
    },
    onActivate() {
      state.submode = CORE()?.state?.activeStageByArea?.vector || "normal";
      renderAllVectorBars();
      syncWithCore();
    },
    onDeactivate() {
      state.draftPoints = [];
      state.dragStart = null;
      const topRight = document.querySelector(".hud-top-right");
      if (topRight) topRight.style.display = "none";
    },
    renderBars: renderAllVectorBars,
    serializeDocument() {
      return JSON.parse(JSON.stringify({ workspaces, state }));
    },
    loadDocument(snapshot) {
      if (!snapshot || typeof snapshot !== "object") return;
      if (snapshot.workspaces && typeof snapshot.workspaces === "object") {
        Object.keys(workspaces).forEach((stage) => {
          const saved = snapshot.workspaces[stage];
          if (saved && typeof saved === "object") {
            Object.assign(workspaces[stage], JSON.parse(JSON.stringify(saved)));
          }
        });
      }
      if (snapshot.state && typeof snapshot.state === "object") {
        Object.assign(state, JSON.parse(JSON.stringify(snapshot.state)));
      }
      state.submode = CORE()?.state?.activeStageByArea?.vector || "normal";
      renderAllVectorBars();
      syncWithCore();
    },
    onToolParameterChange(parameter, value, { stage }) {
      const workspace = workspaces[stage];
      if (!workspace) return;
      const path = workspace.paths[workspace.selectedIndex];
      if (parameter === "strokeWidth") {
        if (path) path.strokeWidth = value;
        state.activeStrokeWidth = value;
      } else if (parameter === "cornerRadius") {
        if (path) path.cornerRadius = value;
        state.activeCornerRadius = value;
      } else if (parameter === "polygonSides") {
        state.polygonSides = Math.round(value);
        if (path?._shapeToolId === "shapePoly" || path?._shapeToolId === "shapeStar") {
          const bounds = getPathBounds(path);
          path._shapeSides = state.polygonSides;
          path.points = buildPolygonPoints(
            bounds.minX,
            bounds.minY,
            bounds.maxX,
            bounds.maxY,
            path._shapeToolId,
            state.polygonSides
          );
        }
      } else if (parameter === "artboardWidth" || parameter === "artboardHeight") {
        const surface = stage === "layout" ? workspace.page : workspace.artboard;
        surface[parameter === "artboardWidth" ? "width" : "height"] = value;
        surface.visible = true;
        if (stage === "normal") {
          surface.label = `Prancheta Vetorial · ${surface.width}×${surface.height}`;
        }
      } else if (parameter === "fontSize") {
        if (path) path.fontSize = value;
      } else if (parameter === "gridColumns" || parameter === "gridGap") {
        if (parameter === "gridColumns") workspace.page.columns = value;
        else workspace.page.gutter = value;
        CORE()?.setStageLayout?.("vector", "layout", { page: { ...workspace.page } });
      }
      syncWithCore();
    },
    getToolParameter(parameter, { stage }) {
      const workspace = workspaces[stage];
      if (!workspace) return undefined;
      const path = workspace.paths[workspace.selectedIndex];
      if (parameter === "strokeWidth") return path?.strokeWidth ?? state.activeStrokeWidth;
      if (parameter === "cornerRadius") return path?.cornerRadius ?? state.activeCornerRadius;
      if (parameter === "polygonSides") return path?._shapeSides ?? state.polygonSides;
      if (parameter === "artboardWidth") return workspace.artboard?.width;
      if (parameter === "artboardHeight") return workspace.artboard?.height;
      return undefined;
    },
    renderNode(node, bCtx) {
      const w = bCtx.canvas.width, h = bCtx.canvas.height;
      bCtx.clearRect(0, 0, w, h);
      bCtx.save();
      bCtx.translate(w / 2, h / 2);
      const m = CORE()?.state?.measuresByArea?.vector || { scale: 100, rotation: 0 };
      bCtx.rotate((m.rotation * Math.PI) / 180);
      const sc = (m.scale || 100) / 100;
      bCtx.scale(sc, sc);
      renderScene(bCtx);
      bCtx.restore();
    },
    onPointerDraw: handlePointerDown,
    render(ctx, width, height) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      renderScene(ctx);
      ctx.restore();
    },
    onMouseDown: handlePointerDown,
    onMouseMove: handlePointerMove,
    onMouseUp: handlePointerUp,
  };

  window.RoblesCore?.registerModule?.("vector", moduleApi);
  window.RoblesStudio?.registerModule?.("vector", moduleApi);

  window.RoblesCore?.on?.("area:changed", (area) => {
    if (area === "vector") {
      state.submode = window.RoblesCore?.state?.activeStageByArea?.vector || "normal";
      renderAllVectorBars();
    } else {
      const topRight = document.querySelector(".hud-top-right");
      if (topRight) topRight.style.display = "none";
    }
  });

  window.RoblesCore?.on?.("stage:changed", ({ area, stage }) => {
    if (area !== "vector" || !workspaces[stage]) return;
    state.submode = stage;
    renderAllVectorBars();
  });

  window.addEventListener("keydown", (e) => {
    if (CORE()?.state?.activeArea !== "vector") return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;

    const key = e.key.toLowerCase();
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      const byShortcut = getFamilies().find((f) => f.shortcut?.toLowerCase() === key);
      if (byShortcut) {
        e.preventDefault();
        selectFamily(byShortcut.id);
        return;
      }
    }

    getActiveFamily()?.onKeyDown?.(e, createToolContext());
  });

  if (window.RoblesCore?.state?.activeArea === "vector") {
    state.submode = window.RoblesCore?.state?.activeStageByArea?.vector || "normal";
    renderAllVectorBars();
  }
})();