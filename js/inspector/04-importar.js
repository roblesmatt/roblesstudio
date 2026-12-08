(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  const LAYOUTS_STORAGE_KEY = "robles_import_layouts_v1";
  const EXPORT_FORMATS = ["PNG", "WEBP", "JPG", "SVG"];

  const SEND_TARGETS = [
    { area: "vector", stage: "normal", label: "Vetor · Padrão" },
    { area: "vector", stage: "typography", label: "Vetor · Tipografia" },
    { area: "vector", stage: "layout", label: "Vetor · Layout" },
    { area: "pixel", stage: "manipulacao", label: "Pixel · Manipulação" },
    { area: "pixel", stage: "fotografia", label: "Pixel · Tratamento" },
    { area: "pixel", stage: "pintura", label: "Pixel · Pintura" },
    { area: "video", stage: "clipe", label: "Vídeo · Clipe" },
    { area: "video", stage: "animation", label: "Vídeo · Animação" },
    { area: "video", stage: "audio", label: "Vídeo · Som" },
    { area: "3d", stage: "parametricos", label: "3D · Paramétrico" },
    { area: "3d", stage: "escultura", label: "3D · Escultura" },
    { area: "3d", stage: "renderizacao", label: "3D · Renderização" },
  ];

  function applyLayoutToContext(area, stage, layoutName, layoutData = {}) {
    const cleanData =
      layoutData && typeof layoutData === "object" && !Array.isArray(layoutData)
        ? { ...layoutData, activeLayoutName: layoutName }
        : { activeLayoutName: layoutName };

    window.RobliDocument?.setLayout?.(area, stage, cleanData);
    Core.setStageLayout?.(area, stage, cleanData);
    Core.recordHistory?.(area, `Layout inserido · ${layoutName}`, { stage });
    Core.emit?.("layout:applied", { area, stage, name: layoutName, layout: cleanData });
    Core.emit?.("render:request");
  }

  const CONTEXT_LAYOUTS = {
    "vector:normal": {
      title: "Vetor · Padrão",
      items: [
        {
          id: "lay-vec-card",
          category: "Rótulos",
          name: "Layout Rótulo 70×84mm",
          meta: "Margem de segurança + Base · Vetor",
          layout: { width: 70, height: 84, unit: "mm", bleed: 3, margin: 4 },
          insert: () =>
            applyLayoutToContext("vector", "normal", "Layout Rótulo 70×84mm", {
              width: 70,
              height: 84,
              unit: "mm",
              bleed: 3,
              margin: 4,
            }),
        },
        {
          id: "lay-vec-card-1080",
          category: "Social",
          name: "Grade Editorial 1080×1080",
          meta: "Moldura central + Respiro · Vetor",
          layout: { width: 1080, height: 1080, unit: "px", margin: 64, columns: 3 },
          insert: () =>
            applyLayoutToContext("vector", "normal", "Grade Editorial 1080×1080", {
              width: 1080,
              height: 1080,
              unit: "px",
              margin: 64,
              columns: 3,
            }),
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
          layout: { baseline: 8, capHeight: 72, xHeight: 52, descender: -20 },
          insert: () =>
            applyLayoutToContext("vector", "typography", "Folha de Métricas & Baseline", {
              baseline: 8,
              capHeight: 72,
              xHeight: 52,
              descender: -20,
            }),
        },
        {
          id: "lay-typo-hierarchy",
          category: "Editorial",
          name: "Escala Tipográfica Modular (1.25)",
          meta: "Título, subtítulo, corpo e legenda",
          layout: { scaleRatio: 1.25, baseSize: 16, lineHeight: 1.4 },
          insert: () =>
            applyLayoutToContext("vector", "typography", "Escala Tipográfica Modular (1.25)", {
              scaleRatio: 1.25,
              baseSize: 16,
              lineHeight: 1.4,
            }),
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
          layout: { page: { width: 73, height: 87, depth: 23, bleed: 3, gutter: 12 } },
          insert: () =>
            applyLayoutToContext("vector", "layout", "Dieline 73×87×23mm", {
              page: { width: 73, height: 87, depth: 23, bleed: 3, gutter: 12 },
            }),
        },
        {
          id: "lay-editorial-spread",
          category: "Páginas",
          name: "Página Dupla com Colunas",
          meta: "2 colunas + Margem externa",
          layout: { page: { columns: 2, gutter: 16, margin: 24, facingPages: true } },
          insert: () =>
            applyLayoutToContext("vector", "layout", "Página Dupla com Colunas", {
              page: { columns: 2, gutter: 16, margin: 24, facingPages: true },
            }),
        },
      ],
    },

    "pixel:manipulacao": {
      title: "Pixel · Manipulação",
      items: [
        {
          id: "lay-px-comp-1080",
          category: "Composição",
          name: "Grade de Recorte & Regra dos Terços",
          meta: "Guias 3×3 + Área segura central · Pixel",
          layout: { width: 1080, height: 1080, grid: "thirds", safeMargin: 54 },
          insert: () =>
            applyLayoutToContext("pixel", "manipulacao", "Grade de Recorte & Regra dos Terços", {
              width: 1080,
              height: 1080,
              grid: "thirds",
              safeMargin: 54,
            }),
        },
        {
          id: "lay-px-mockup-pack",
          category: "Mockup",
          name: "Enquadramento de Produto 4:5",
          meta: "Proporção 1080×1350 + Ponto focal",
          layout: { width: 1080, height: 1350, aspectRatio: "4:5", centerGuide: true },
          insert: () =>
            applyLayoutToContext("pixel", "manipulacao", "Enquadramento de Produto 4:5", {
              width: 1080,
              height: 1350,
              aspectRatio: "4:5",
              centerGuide: true,
            }),
        },
      ],
    },

    "pixel:fotografia": {
      title: "Pixel · Tratamento",
      items: [
        {
          id: "lay-px-photo-studio",
          category: "Estúdio",
          name: "Gabarito de Luz & Balanço Neutro",
          meta: "Faixa de referência tonal + Recorte 3:2",
          layout: { aspectRatio: "3:2", toneReference: true, safeBorder: 40 },
          insert: () =>
            applyLayoutToContext("pixel", "fotografia", "Gabarito de Luz & Balanço Neutro", {
              aspectRatio: "3:2",
              toneReference: true,
              safeBorder: 40,
            }),
        },
        {
          id: "lay-px-photo-story",
          category: "Social",
          name: "Corte Vertical 9:16 (1080×1920)",
          meta: "Zonas livres superior/inferior para interface",
          layout: { width: 1080, height: 1920, topSafe: 220, bottomSafe: 260 },
          insert: () =>
            applyLayoutToContext("pixel", "fotografia", "Corte Vertical 9:16 (1080×1920)", {
              width: 1080,
              height: 1920,
              topSafe: 220,
              bottomSafe: 260,
            }),
        },
      ],
    },

    "pixel:pintura": {
      title: "Pixel · Pintura",
      items: [
        {
          id: "lay-px-paint-a4",
          category: "Ilustração",
          name: "Prancha Ilustração A4 (300 DPI)",
          meta: "2480×3508px + Margem de sangria",
          layout: { width: 2480, height: 3508, dpi: 300, margin: 120 },
          insert: () =>
            applyLayoutToContext("pixel", "pintura", "Prancha Ilustração A4 (300 DPI)", {
              width: 2480,
              height: 3508,
              dpi: 300,
              margin: 120,
            }),
        },
        {
          id: "lay-px-paint-pattern",
          category: "Superfície",
          name: "Rapport Seamless 1024×1024",
          meta: "Eixos de repetição contínua + Guias centrais",
          layout: { width: 1024, height: 1024, seamless: true, tileAxis: "xy" },
          insert: () =>
            applyLayoutToContext("pixel", "pintura", "Rapport Seamless 1024×1024", {
              width: 1024,
              height: 1024,
              seamless: true,
              tileAxis: "xy",
            }),
        },
      ],
    },

    "video:clipe": {
      title: "Vídeo · Clipe",
      items: [
        {
          id: "lay-vid-16x9",
          category: "Cinema & Web",
          name: "Safe Zone 16:9 Full HD (1920×1080)",
          meta: "Action Safe 93% + Title Safe 90% · 30fps",
          layout: { width: 1920, height: 1080, fps: 30, actionSafe: 0.93, titleSafe: 0.9 },
          insert: () =>
            applyLayoutToContext("video", "clipe", "Safe Zone 16:9 Full HD (1920×1080)", {
              width: 1920,
              height: 1080,
              fps: 30,
              actionSafe: 0.93,
              titleSafe: 0.9,
            }),
        },
        {
          id: "lay-vid-reels",
          category: "Vertical",
          name: "Grade Reels / Shorts 9:16",
          meta: "1080×1920 + Zona livre de legendas e botões",
          layout: { width: 1080, height: 1920, fps: 30, bottomHudSafe: 320, rightHudSafe: 140 },
          insert: () =>
            applyLayoutToContext("video", "clipe", "Grade Reels / Shorts 9:16", {
              width: 1080,
              height: 1920,
              fps: 30,
              bottomHudSafe: 320,
              rightHudSafe: 140,
            }),
        },
      ],
    },

    "video:animation": {
      title: "Vídeo · Animação",
      items: [
        {
          id: "lay-anim-storyboard",
          category: "Storyboard",
          name: "Grade Storyboard 2×2 + Timecode",
          meta: "4 quadros sequenciais com marcação de ação",
          layout: { frames: 4, grid: "2x2", fps: 24, showTimecode: true },
          insert: () =>
            applyLayoutToContext("video", "animation", "Grade Storyboard 2×2 + Timecode", {
              frames: 4,
              grid: "2x2",
              fps: 24,
              showTimecode: true,
            }),
        },
        {
          id: "lay-anim-loop",
          category: "Motion",
          name: "Loop 3s · 24fps (72 Quadros)",
          meta: "Marcadores de entrada, ápice e retorno",
          layout: { duration: 3, fps: 24, totalFrames: 72, loopMarkers: [0, 36, 72] },
          insert: () =>
            applyLayoutToContext("video", "animation", "Loop 3s · 24fps (72 Quadros)", {
              duration: 3,
              fps: 24,
              totalFrames: 72,
              loopMarkers: [0, 36, 72],
            }),
        },
      ],
    },

    "video:audio": {
      title: "Vídeo · Som",
      items: [
        {
          id: "lay-aud-stems",
          category: "Mixagem",
          name: "Layout 4 Pistas (Voz, Foley, Ambiência, Música)",
          meta: "Roteamento padrão para cena audiovisual",
          layout: { tracks: ["Voz", "Foley", "Ambiência", "Música"], sampleRate: 48000 },
          insert: () =>
            applyLayoutToContext(
              "video",
              "audio",
              "Layout 4 Pistas (Voz, Foley, Ambiência, Música)",
              {
                tracks: ["Voz", "Foley", "Ambiência", "Música"],
                sampleRate: 48000,
              }
            ),
        },
        {
          id: "lay-aud-sync",
          category: "Sincronia",
          name: "Marcação de Batidas 120 BPM",
          meta: "Grade rítmica de compasso 4/4 na timeline",
          layout: { bpm: 120, timeSignature: "4/4", snapToBeat: true },
          insert: () =>
            applyLayoutToContext("video", "audio", "Marcação de Batidas 120 BPM", {
              bpm: 120,
              timeSignature: "4/4",
              snapToBeat: true,
            }),
        },
      ],
    },

    "3d:parametricos": {
      title: "3D · Paramétrico",
      items: [
        {
          id: "lay-3d-orthographic",
          category: "CAD & Produto",
          name: "Plano Técnico Ortográfico (Topo / Frente / Lado)",
          meta: "Grade milimétrica + Eixos XYZ travados",
          layout: { unit: "mm", gridStep: 10, viewMode: "orthographic", snapAxes: true },
          insert: () =>
            applyLayoutToContext(
              "3d",
              "parametricos",
              "Plano Técnico Ortográfico (Topo / Frente / Lado)",
              {
                unit: "mm",
                gridStep: 10,
                viewMode: "orthographic",
                snapAxes: true,
              }
            ),
        },
        {
          id: "lay-3d-mold-base",
          category: "Embalagens & Moldes",
          name: "Base Paramétrica 70×84×25mm",
          meta: "Volume delimitador para molde de sabonete/frasco",
          layout: { dimensions: { w: 70, h: 84, d: 25 }, unit: "mm", wallThickness: 2 },
          insert: () =>
            applyLayoutToContext("3d", "parametricos", "Base Paramétrica 70×84×25mm", {
              dimensions: { w: 70, h: 84, d: 25 },
              unit: "mm",
              wallThickness: 2,
            }),
        },
      ],
    },

    "3d:escultura": {
      title: "3D · Escultura",
      items: [
        {
          id: "lay-3d-sculpt-sym",
          category: "Modelagem Orgânica",
          name: "Palco Simétrico Eixo X + Pedestal",
          meta: "Plano de espelhamento ativo + Guia de proporção",
          layout: { symmetryAxis: "X", turntable: true, floorGrid: true },
          insert: () =>
            applyLayoutToContext("3d", "escultura", "Palco Simétrico Eixo X + Pedestal", {
              symmetryAxis: "X",
              turntable: true,
              floorGrid: true,
            }),
        },
        {
          id: "lay-3d-sculpt-relief",
          category: "Baixo-Relevo",
          name: "Placa de Relevo 70×84mm",
          meta: "Profundidade máxima controlada para gravação",
          layout: { width: 70, height: 84, maxReliefDepth: 3.5, unit: "mm" },
          insert: () =>
            applyLayoutToContext("3d", "escultura", "Placa de Relevo 70×84mm", {
              width: 70,
              height: 84,
              maxReliefDepth: 3.5,
              unit: "mm",
            }),
        },
      ],
    },

    "3d:renderizacao": {
      title: "3D · Renderização",
      items: [
        {
          id: "lay-3d-studio-3pt",
          category: "Iluminação",
          name: "Estúdio 3 Pontos + Ciclorama Infinito",
          meta: "Key, Fill, Rim Light + Câmera 50mm",
          layout: { lighting: "3-point", backdrop: "cyclorama", focalLength: 50 },
          insert: () =>
            applyLayoutToContext(
              "3d",
              "renderizacao",
              "Estúdio 3 Pontos + Ciclorama Infinito",
              {
                lighting: "3-point",
                backdrop: "cyclorama",
                focalLength: 50,
              }
            ),
        },
        {
          id: "lay-3d-packshot",
          category: "Packshot",
          name: "Enquadramento Packshot 4:5 (85mm)",
          meta: "Lente teleobjetiva sem distorção + Sombra suave",
          layout: { aspectRatio: "4:5", focalLength: 85, softShadow: true },
          insert: () =>
            applyLayoutToContext("3d", "renderizacao", "Enquadramento Packshot 4:5 (85mm)", {
              aspectRatio: "4:5",
              focalLength: 85,
              softShadow: true,
            }),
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

  function resolveAreaAndStage(ctx = null) {
    const area =
      ctx?.currentArea ||
      ctx?.areaId ||
      ctx?.area ||
      Core.state?.activeArea ||
      "vector";

    const rawStage =
      ctx?.currentStage ||
      ctx?.stageId ||
      ctx?.stage ||
      Core.state?.activeStageByArea?.[area] ||
      Core.getStageMeta?.(area)?.id ||
      "default";

    const normalizedStage = Core.getStageMeta?.(area, rawStage)?.id || rawStage;
    return { area, stage: normalizedStage, key: `${area}:${normalizedStage}` };
  }

  function getContextKey(ctx = null) {
    return resolveAreaAndStage(ctx).key;
  }

  function makeInsertHandler(layoutName, layoutData = null, targetCtx = null) {
    return () => {
      const { area, stage } = resolveAreaAndStage(targetCtx);
      applyLayoutToContext(area, stage, layoutName, layoutData);
    };
  }

  function getContextBundle(ctxOrArea = null) {
    const ctxObj =
      typeof ctxOrArea === "string" ? { currentArea: ctxOrArea } : ctxOrArea || {};
    const { area, stage, key } = resolveAreaAndStage(ctxObj);

    const savedMap = readSavedLayouts();
    const userItems = Array.isArray(savedMap[key])
      ? savedMap[key].map((item) => ({
          ...item,
          insert:
            typeof item.insert === "function"
              ? item.insert
              : makeInsertHandler(item.name, item.layout, { area, stage }),
        }))
      : [];

    if (CONTEXT_LAYOUTS[key]) {
      return {
        key,
        area,
        stage,
        title: CONTEXT_LAYOUTS[key].title,
        items: [...userItems, ...CONTEXT_LAYOUTS[key].items],
      };
    }

    const areaMeta = Core.getAreaMeta?.(area);
    const stageMeta = Core.getStageMeta?.(area, stage);
    const title = stageMeta?.label
      ? `${areaMeta?.label || area} · ${stageMeta.label}`
      : `${areaMeta?.label || "Contexto"}`;

    return {
      key,
      area,
      stage,
      title,
      items: [
        ...userItems,
        {
          id: `${key}-default-layout`,
          category: "Base",
          name: `Layout Base · ${title}`,
          meta: "Estrutura inicial do contexto",
          insert: makeInsertHandler(`Layout Base · ${title}`, {}, { area, stage }),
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

    const [area, stage] = ctxKey.split(":");
    const currentDocLayout = window.RobliDocument?.getLayout?.(area, stage) || {};
    const currentCoreLayout = Core.getStageLayout?.(area, stage) || {};

    const map = readSavedLayouts();
    if (!Array.isArray(map[ctxKey])) map[ctxKey] = [];

    map[ctxKey].unshift({
      id: `layout-${Date.now().toString(36)}`,
      category: (category || "Importados").trim() || "Importados",
      name: cleanName,
      meta: (meta || "Layout salvo").trim() || "Layout salvo",
      layout: { ...currentCoreLayout, ...currentDocLayout },
    });

    writeSavedLayouts(map);
    refreshActiveView();
  }

  function importLayoutsFromFile(ctxKey, file) {
    if (!file) return;
    const [area, stage] = ctxKey.split(":");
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
            insert: makeInsertHandler(name, entry.layout, { area, stage }),
          });
        });

        writeSavedLayouts(map);
        refreshActiveView();
      } catch (_) {}
    };
    reader.readAsText(file);
  }

  function renderTrayBlock(ctx = {}) {
    const tray = Core.getAssetTray?.() || [];
    const currentCtx = getContextKey(ctx);

    const targetOptions = SEND_TARGETS.map((t) => {
      const val = `${t.area}:${t.stage}`;
      return `<option value="${val}" ${val === currentCtx ? "selected" : ""}>${t.label}</option>`;
    }).join("");

    return `
      <div class="rset-group">
        <div class="rset-group-title">Bandeja Interna de Ativos</div>
        <div class="rset-group-box">
          <div class="rset-row">
            <div class="rset-row-text">
              <div class="rset-row-label">Guardar resultado atual na bandeja</div>
              <div class="rset-row-note">Isolado · sem sincronia automática entre módulos</div>
            </div>
            <button type="button" class="rset-action-btn" data-tray-capture>Capturar</button>
          </div>
          ${
            tray.length === 0
              ? `<div class="rset-empty" style="padding:10px;">Nenhum ativo guardado na bandeja ainda.</div>`
              : tray
                  .map((asset) => {
                    const srcMeta = Core.getAreaMeta?.(asset.sourceModule);
                    return `
                      <div class="rset-row" style="flex-wrap: wrap; gap: 6px;">
                        <div class="rset-row-text" style="flex: 1 1 100%;">
                          <div class="rset-row-label">${asset.name}</div>
                          <div class="rset-row-note">Origem: ${srcMeta?.label || asset.sourceModule}</div>
                        </div>
                        <select class="rexp-scale-pill rexp-fmt-select" data-tray-target="${asset.id}" style="flex: 1;">
                          ${targetOptions}
                        </select>
                        <button type="button" class="rset-action-btn" data-tray-send="${asset.id}">
                          Enviar
                        </button>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>
      </div>
    `;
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
    const bundle = getContextBundle(ctx);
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
      ${renderTrayBlock(ctx)}
      ${
        visibleItems.length === 0
          ? `<div class="rset-empty">Nenhum layout encontrado para este contexto.</div>`
          : `
            <div class="rset-group">
              <div class="rset-group-title">Layouts prontos para inserir · ${bundle.title}</div>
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
    const bundle = getContextBundle(ctx);
    const activeModule = bundle.area;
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

    container.querySelector("[data-tray-capture]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      Core.captureCurrentModuleAsset?.();
      refresh();
    });

    container.querySelectorAll("[data-tray-send]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const assetId = btn.dataset.traySend;
        const selectEl = container.querySelector(`[data-tray-target="${assetId}"]`);
        const [targetArea, targetStage] = (selectEl?.value || `${activeModule}:default`).split(":");

        if (typeof Core.sendAssetTo === "function") {
          Core.sendAssetTo(targetArea, {
            assetId,
            targetArea,
            targetStage,
            stage: targetStage,
          });
        }

        Core.emit?.("asset:sent", { assetId, targetArea, targetStage });
        Core.emit?.("render:request");
        refresh();
      });
    });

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
        area: activeModule,
        stage: bundle.stage,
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
          <span class="rset-title">Ativos, Layouts &amp; Exportação · ${bundle.title}</span>
          <button type="button" class="rset-close" data-close title="Fechar">✕</button>
        </div>
        ${renderImportAndExportBody({}, { wrapScroll: true })}
      </div>
    `;

    drawerEl.querySelector("[data-close]")?.addEventListener("click", close);
    bindImportAndExportEvents(drawerEl, {}, renderDrawer);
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

  // Atualiza automaticamente o drawer e a aba do Inspector ao trocar de módulo ou estágio
  Core.on?.("stage:changed", () => {
    activeCategory = "all";
    refreshActiveView();
  });

  Core.on?.("area:changed", () => {
    activeCategory = "all";
    refreshActiveView();
  });

  window.RoblesInspectorModules = window.RoblesInspectorModules || {};
  window.RoblesInspectorModules.importar = {
    getHeader: (ctx) => {
      const bundle = getContextBundle(ctx);
      return {
        title: `Ativos & Exportação · ${bundle.title}`,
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
      const existing = CONTEXT_LAYOUTS[contextKey] || { title: contextKey, items: [] };
      CONTEXT_LAYOUTS[contextKey] = {
        ...existing,
        ...data,
        items: Array.isArray(data.items)
          ? [...data.items, ...(data.append ? existing.items : [])]
          : existing.items,
      };
      refreshActiveView();
    },
  };
})();
