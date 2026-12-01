(() => {
  const getIcon = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  const ICONS = {
    vector: getIcon(
      "pen",
      "vector",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>`
    ),
    pixel: getIcon(
      "brush",
      "pixel",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="6" height="6"/><rect x="15" y="3" width="6" height="6"/><rect x="9" y="9" width="6" height="6"/><rect x="3" y="15" width="6" height="6"/><rect x="15" y="15" width="6" height="6"/></svg>`
    ),
    video: getIcon(
      "timeline",
      "video",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor"/></svg>`
    ),
    cube3d: getIcon(
      "sub3dHardSurface",
      undefined,
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`
    ),
    hand: getIcon(
      "pan",
      "vector",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`
    ),
    select: getIcon(
      "selectPointer",
      undefined,
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4l7.07 17 2.51-7.39L21 11.07z"/></svg>`
    ),
    layers: getIcon(
      "layers",
      undefined,
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
    ),
    measures: getIcon(
      "measures",
      undefined,
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 6H3M21 18H3M6 6v12M18 6v12"/><path d="M9 12h6"/></svg>`
    ),
    historyTab: getIcon(
      "history",
      undefined,
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`
    ),
    eye: getIcon(
      "eye",
      undefined,
      `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`
    ),
    eyeOff: getIcon(
      "eyeOff",
      undefined,
      `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.4 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 5c6.4 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
    ),
    trash: getIcon(
      "trash",
      undefined,
      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>`
    ),
    plus: getIcon(
      "plus",
      undefined,
      `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
    ),
    save: getIcon(
      "save",
      undefined,
      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`
    ),
    gear: getIcon(
      "gear",
      undefined,
      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
    ),
    exportIcon: getIcon(
      "exportIcon",
      undefined,
      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`
    ),
    bridge: getIcon(
      "bridge",
      undefined,
      `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>`
    ),
  };

  const AREAS = [
    { id: "vector", label: "Vetor", unit: "px", icon: ICONS.vector, title: "Área de Vetor" },
    { id: "pixel", label: "Pixel", unit: "cel", icon: ICONS.pixel, title: "Área de Pixel" },
    { id: "video", label: "Vídeo", unit: "px", icon: ICONS.video, title: "Área de Vídeo" },
    { id: "3d", label: "3D", unit: "u", icon: ICONS.cube3d, title: "Área 3D" },
  ];

  const PRESETS_BY_AREA = {
    vector: ["Traço Limpo", "Curva Bezier", "Grade Vetor"],
    pixel: ["Pixel 1px", "Dither Suave", "Grade Cel"],
    video: ["1080p 30fps", "4K 60fps", "Corte Rápido"],
    "3d": ["Paramétrico", "Escultura", "Hard Surface"],
  };

  const STAGES_BY_AREA = {
    vector: [
      { id: "normal", label: "Normal" },
      { id: "typography", label: "Tipografia" },
      { id: "layout", label: "Layout" },
    ],
    pixel: [
      { id: "manipulacao", label: "Manipulação" },
      { id: "fotografia", label: "Fotografia" },
      { id: "pintura", label: "Pintura" },
    ],
    video: [
      { id: "clipe", label: "Clipe" },
      { id: "motion", label: "Motion" },
      { id: "3d", label: "3D" },
    ],
    "3d": [
      { id: "parametricos", label: "Paramétricos" },
      { id: "hardsurface", label: "Hard Surface" },
      { id: "escultura", label: "Escultura" },
      { id: "renderizacao", label: "Renderização" },
    ],
  };

  const DEFAULT_STAGE_BY_AREA = {
    vector: "normal",
    pixel: "manipulacao",
    video: "clipe",
    "3d": "parametricos",
  };

  const isValidStageContext = (area, stage) =>
    AREAS.some((item) => item.id === area) &&
    STAGES_BY_AREA[area].some((item) => item.id === stage);

  const DEFAULT_LAYER_BY_AREA = {
    vector: "l-vec-path",
    pixel: "l-px-canvas",
    video: "l-video-track",
    "3d": "l-param-base",
  };

  const DEFAULT_PARAMS_BY_AREA = {
    vector: { strokeWidth: 3, scale: 100 },
    pixel: { cellSize: 16, scale: 100 },
    video: { fps: 30, duration: 10 },
    "3d": { w: 4.0, h: 2.2, d: 3.0 },
  };

  const COLOR_SWATCHES = ["#3d2d2d", "#38bdf8", "#22c55e", "#f59e0b", "#ef4444", "#CEC8B8"];

  function normalizeAreaId(areaOrTab) {
    if (!areaOrTab) return state?.activeArea || "vector";
    if (areaOrTab === "sketch") return "pixel";
    return AREAS.some((a) => a.id === areaOrTab) ? areaOrTab : "vector";
  }

  function createCacheCanvas(w = 512, h = 512) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  function hydrateSceneNode(raw) {
    const node = {
      opacity: 100,
      blendMode: "Normal",
      dirty: true,
      cacheCanvas: createCacheCanvas(512, 512),
      transform: { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0, flipH: false, flipV: false },
      payload: {},
      ...raw,
    };

    if (!node.transform) {
      node.transform = { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0, flipH: false, flipV: false };
    }

    if (!node.payload || Object.keys(node.payload).length === 0) {
      if (node.area === "vector") {
        node.payload = {
          paths: [
            {
              closed: true,
              fill: "rgba(56, 189, 248, 0.25)",
              stroke: "#38bdf8",
              strokeWidth: 3,
              points: [
                { x: -110, y: -70 },
                { x: 110, y: -70 },
                { x: 140, y: 0 },
                { x: 110, y: 70 },
                { x: -110, y: 70 },
                { x: -140, y: 0 },
              ],
            },
          ],
        };
      } else if (node.area === "pixel") {
        node.payload = {
          cellSize: 16,
          strokes: [
            { x: -64, y: -32, color: "#22c55e" },
            { x: -48, y: -32, color: "#22c55e" },
            { x: -32, y: -16, color: "#eab308" },
            { x: -16, y: 0, color: "#eab308" },
            { x: 0, y: 16, color: "#22c55e" },
            { x: 16, y: 16, color: "#22c55e" },
          ],
        };
      } else if (node.area === "video") {
        node.payload = { duration: 10, fps: 30, playing: true, videoEl: null };
      } else if (node.area === "3d") {
        node.payload = {
          shape: "box",
          dimensions: { w: 4.0, h: 2.2, d: 3.0 },
          color: "#f59e0b",
          textureLayerId: "l-vec-path",
        };
      }
    }

    if (Array.isArray(node.children)) node.children = node.children.map(hydrateSceneNode);
    if (Array.isArray(node.sublayers)) node.sublayers = node.sublayers.map(hydrateSceneNode);
    return node;
  }

  const state = {
    activeArea: "vector",
    activeStageByArea: { ...DEFAULT_STAGE_BY_AREA },
    toolContextByStage: {},
    layoutContextByStage: {},
    selectedLayerByArea: { ...DEFAULT_LAYER_BY_AREA },
    documentOperations: [],
    activePreset: "Traço Limpo",
    activeLeftAction: "transform",
    activeSecondaryAction: "tf-move",
    activeBottomAction: "1f-select",
    activeBottomDrawer: null,
    activeHistoryTab: "vector",
    selectedLayerId: "l-vec-path",
    selectedLayerIds: ["l-vec-path"],
    globalSelectionMode: "object",
    globalToolSettings: {
      strokeWidth: 3,
      strokeStyle: "solid",
      lineJoin: "round",
      colorTarget: "fill",
      fillColor: "#3d2d2d",
      strokeColor: "#3d2d2d",
      moveStep: 10,
      textSize: 24,
    },
    selectionBounds: { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0 },
    activeColor: "#3d2d2d",
    historyEntries: [],
    settings: {
      showGrid: true,
      snapEnabled: true,
      snapToGrid: true,
      snapToArtboardCenter: true,
      snapStep: 10,
      exportScale: 1,
      liveSync2Dto3D: true,
    },
    timeline: { currentTime: 0, fps: 30, playing: true, lastTick: performance.now() },
    defaultCamera: { yaw: -0.62, pitch: 0.48, zoom: 42, panX: 0, panY: 0 },
    camera: { yaw: -0.62, pitch: 0.48, zoom: 42, panX: 0, panY: 0 },
    camera2D: { zoom: 1, panX: 0, panY: 0 },
    measuresByArea: {
      vector: { scale: 100, offsetX: 0, offsetY: 0, rotation: 0 },
      pixel: { scale: 100, offsetX: 0, offsetY: 0, rotation: 0 },
      video: { scale: 100, offsetX: 0, offsetY: 0, rotation: 0 },
      "3d": { scale: 100, offsetX: 0, offsetY: 0, rotation: 0 },
    },
    layersTree: [
      {
        id: "grp-3d",
        name: "3D · Modelo Principal",
        meta: "3 Layers",
        kind: "group",
        area: "3d",
        expanded: true,
        visible: true,
        swatch: "linear-gradient(135deg,#f59e0b,#ef4444)",
        children: [
          {
            id: "l-param-base",
            name: "Cubo Paramétrico",
            meta: "Textura: Vetor Vivo",
            kind: "item",
            area: "3d",
            visible: true,
            swatch: "linear-gradient(135deg,#f59e0b,#d97706)",
            payload: {
              shape: "box",
              dimensions: { w: 4.0, h: 2.2, d: 3.0 },
              color: "#f59e0b",
              textureLayerId: "l-vec-path",
            },
          },
          {
            id: "l-sculpt-mesh",
            name: "Volume Escultura",
            meta: "Malha Orgânica",
            kind: "item",
            area: "3d",
            visible: true,
            swatch: "linear-gradient(135deg,#fb923c,#f59e0b)",
            payload: {
              shape: "prism",
              dimensions: { w: 2.2, h: 2.8, d: 2.2 },
              color: "#fb923c",
              textureLayerId: "l-px-canvas",
            },
          },
          {
            id: "l-hard-part",
            name: "Peça Hard Surface",
            meta: "Chanfro & Encaixe",
            kind: "item",
            area: "3d",
            visible: true,
            swatch: "linear-gradient(135deg,#60a5fa,#3b82f6)",
            payload: {
              shape: "plate",
              dimensions: { w: 4.6, h: 0.45, d: 3.6 },
              color: "#3b82f6",
              textureLayerId: null,
            },
          },
        ],
      },
      {
        id: "grp-2d",
        name: "Vetor, Pixel & Vídeo",
        meta: "3 Layers",
        kind: "group",
        area: "vector",
        expanded: true,
        visible: true,
        swatch: "linear-gradient(135deg,#ec4899,#6366f1)",
        children: [
          {
            id: "l-vec-path",
            name: "Traçado Vetorial",
            meta: "Curvas Editáveis",
            kind: "item",
            area: "vector",
            visible: true,
            swatch: "linear-gradient(135deg,#38bdf8,#818cf8)",
          },
          {
            id: "l-px-canvas",
            name: "Grade de Pixels",
            meta: "64 × 40 cel",
            kind: "item",
            area: "pixel",
            visible: true,
            swatch: "linear-gradient(135deg,#22c55e,#eab308)",
          },
          {
            id: "l-video-track",
            name: "Faixa de Vídeo",
            meta: "1920 × 1080 · 30fps",
            kind: "item",
            area: "video",
            visible: true,
            swatch: "linear-gradient(135deg,#ef4444,#f97316)",
          },
        ],
      },
    ].map(hydrateSceneNode),
  };

  const modules = {};
  const listeners = new Map();

  const RoblesCore = {
    ICONS,
    AREAS,
    PRESETS_BY_AREA,
    STAGES_BY_AREA,
    state,
    modules,
    hydrateSceneNode,

    registerModule(areaId, moduleApi) {
      modules[areaId] = moduleApi;
      this.emit("module:registered", { area: areaId, module: moduleApi });
      this.invalidateAll();
    },

    getSelectedLayers(area = state.activeArea, includeLocked = false) {
      const ids = Array.isArray(state.selectedLayerIds) ? state.selectedLayerIds : [];
      let selected = ids
        .map((id) => this.findLayer(id))
        .filter((node) => node?.kind === "item" && node.area === area);
      if (state.globalSelectionMode === "object" && state.selectedLayerId && ids[0] !== state.selectedLayerId) {
        const current = this.findLayer(state.selectedLayerId);
        if (current?.kind === "item" && current.area === area) selected = [current];
      }
      if (!Array.isArray(state.selectedLayerIds) || (!ids.length && state.globalSelectionMode === "object")) {
        const fallback = this.findLayer(state.selectedLayerByArea[area] || state.selectedLayerId);
        if (fallback?.kind === "item" && fallback.area === area) selected = [fallback];
      }
      return includeLocked ? selected : selected.filter((node) => node.locked !== true);
    },

    getActiveSelectionBounds() {
      const moduleBounds = modules[state.activeArea]?.getGlobalSelectionBounds?.();
      if (moduleBounds && Number.isFinite(moduleBounds.x) && Number.isFinite(moduleBounds.y)) {
        return { rotation: 0, skew: 0, ...moduleBounds };
      }
      const nodes = this.getSelectedLayers(state.activeArea, state.globalSelectionMode === "locked");
      if (!nodes.length) return { ...state.selectionBounds };
      const transforms = nodes.map((node) => node.transform || { x: 0, y: 0, width: 100, height: 100 });
      const minX = Math.min(...transforms.map((tf) => tf.x - tf.width / 2));
      const maxX = Math.max(...transforms.map((tf) => tf.x + tf.width / 2));
      const minY = Math.min(...transforms.map((tf) => tf.y - tf.height / 2));
      const maxY = Math.max(...transforms.map((tf) => tf.y + tf.height / 2));
      return {
        x: (minX + maxX) / 2,
        y: (minY + maxY) / 2,
        width: maxX - minX,
        height: maxY - minY,
        rotation: transforms.length === 1 ? transforms[0].rotation || 0 : 0,
        skew: transforms.length === 1 ? transforms[0].skew || 0 : 0,
      };
    },

    setGlobalSelection(mode, color = state.activeColor) {
      const area = state.activeArea;
      const candidates = this.getLayersForArea(area);
      const colorMatches = (node) => {
        const payload = node.payload || {};
        const paths = Array.isArray(payload.paths) ? payload.paths : [];
        return [node.fill, node.stroke, node.color, payload.color, ...paths.flatMap((path) => [path.fill, path.stroke])]
          .some((value) => typeof value === "string" && value.toLowerCase() === color.toLowerCase());
      };
      const currentSelection = mode === "object" ? this.getSelectedLayers(area, true) : [];
      const selected = mode === "object"
        ? (currentSelection.length
          ? currentSelection
          : [this.findLayer(state.selectedLayerByArea[area] || state.selectedLayerId)].filter((node) => node?.kind === "item" && node.area === area))
        : candidates.filter((node) => {
            if (mode === "locked") return node.locked === true;
            if (node.locked === true) return false;
            if (mode === "color") return colorMatches(node);
            if (mode === "text") return node.kind === "text" || node.type === "text" || /text|título|titulo/i.test(node.name || "");
            if (mode === "shapes") return node.kind !== "text" && node.type !== "text";
            return mode === "all" || mode === "unlocked";
          });
      state.globalSelectionMode = mode;
      state.selectedLayerIds = selected.map((node) => node.id);
      if (selected.length) {
        state.selectedLayerId = selected[0].id;
        state.selectedLayerByArea[area] = selected[0].id;
      }
      const moduleHasSelection = Boolean(modules[area]?.onGlobalSelection?.(mode, color));
      if (!selected.length && !moduleHasSelection) {
        state.selectionBounds = { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0 };
      } else {
        state.selectionBounds = this.getActiveSelectionBounds();
      }
      this.emit("selection:changed", state.selectionBounds);
      this.emit("ui:update");
      this.emit("render:request");
      return selected.length;
    },

    commitLayerPatches(changes, label) {
      const valid = changes.filter(({ id, patch }) => this.findLayer(id) && patch);
      if (!valid.length) return false;
      const documentModel = window.RobliDocument;
      if (valid.length === 1 && typeof documentModel?.updateLayer === "function") {
        return documentModel.updateLayer(valid[0].id, valid[0].patch, label);
      }
      if (typeof documentModel?.updateLayers === "function") {
        return documentModel.updateLayers(valid, label);
      }
      valid.forEach(({ id, patch }) => {
        const node = this.findLayer(id);
        Object.assign(node, patch);
        node.dirty = true;
      });
      this.recordHistory(state.activeArea, label, { params: valid[0].patch });
      return true;
    },

    applyGlobalStyle(property, value) {
      const settings = state.globalToolSettings;
      settings[property] = value;
      const changes = this.getSelectedLayers().map((node) => {
        const parameters = { ...(node.parameters || {}), [property]: value };
        const patch = { parameters };
        if (property === "strokeWidth") patch.strokeWidth = value;
        else if (property === "strokeStyle") {
          parameters.dash = value === "dash" ? [6, 4] : value === "dot" ? [1.5, 4.5] : [];
        }
        else if (property === "color") {
          const target = settings.colorTarget === "stroke" ? "stroke" : "fill";
          settings[target === "stroke" ? "strokeColor" : "fillColor"] = value;
          patch[target] = value;
          patch.color = value;
          if (node.area === "3d") patch.payload = { ...(node.payload || {}), color: value };
        }
        return { id: node.id, patch };
      });
      if (property === "color") state.activeColor = value;
      const label = property === "color"
        ? `Cor · ${value}`
        : property === "strokeWidth"
          ? `Traçado · ${value}px`
          : property === "fontSize"
            ? `Tipografia · ${value}px`
            : `Traçado · ${property} ${value}`;
      const activeModule = modules[state.activeArea];
      const moduleUpdated = typeof activeModule?.onGlobalToolStyleChange === "function" &&
        window.RobliDocument?.applyModuleMutation?.(
          state.activeArea,
          label,
          () => activeModule.onGlobalToolStyleChange(property, value, {
            target: settings.colorTarget,
            area: state.activeArea,
            stage: state.activeStageByArea[state.activeArea],
          }),
          { [property]: value, target: settings.colorTarget }
        );
      if (!moduleUpdated && !this.commitLayerPatches(changes, label)) {
        this.recordHistory(state.activeArea, label, { params: { [property]: value } });
      }
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    applyGlobalNudge(dx, dy) {
      const bounds = this.getActiveSelectionBounds();
      return this.applyTransformValues({ ...bounds, x: bounds.x + dx, y: bounds.y + dy }, `Mover · ${dx}, ${dy}`);
    },

    applyAdjustOperation(operation) {
      const nodes = this.getSelectedLayers();
      const activeModule = modules[state.activeArea];
      if (!nodes.length && typeof activeModule?.onGlobalAdjust === "function") {
        const label = `Ajuste · ${operation}`;
        const moduleUpdated = window.RobliDocument?.applyModuleMutation?.(
          state.activeArea,
          label,
          () => activeModule.onGlobalAdjust(operation),
          { operation }
        );
        if (!moduleUpdated) return false;
        state.selectionBounds = this.getActiveSelectionBounds();
        this.emit("selection:changed", state.selectionBounds);
        this.emit("ui:update");
        this.emit("render:request");
        return true;
      }
      if (!nodes.length) return false;
      const transforms = nodes.map((node) => ({
        node,
        transform: { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0, flipH: false, flipV: false, ...node.transform },
      }));
      const minX = Math.min(...transforms.map(({ transform: tf }) => tf.x - tf.width / 2));
      const maxX = Math.max(...transforms.map(({ transform: tf }) => tf.x + tf.width / 2));
      const minY = Math.min(...transforms.map(({ transform: tf }) => tf.y - tf.height / 2));
      const maxY = Math.max(...transforms.map(({ transform: tf }) => tf.y + tf.height / 2));

      if (operation === "align-left") {
        const target = nodes.length === 1 ? -120 : minX;
        transforms.forEach(({ transform: tf }) => { tf.x = target + tf.width / 2; });
      } else if (operation === "align-center-h") {
        const target = nodes.length === 1 ? 0 : (minX + maxX) / 2;
        transforms.forEach(({ transform: tf }) => { tf.x = target; });
      } else if (operation === "align-right") {
        const target = nodes.length === 1 ? 120 : maxX;
        transforms.forEach(({ transform: tf }) => { tf.x = target - tf.width / 2; });
      } else if (operation === "align-top") {
        const target = nodes.length === 1 ? -90 : minY;
        transforms.forEach(({ transform: tf }) => { tf.y = target + tf.height / 2; });
      } else if (operation === "align-center-v") {
        const target = nodes.length === 1 ? 0 : (minY + maxY) / 2;
        transforms.forEach(({ transform: tf }) => { tf.y = target; });
      } else if (operation === "align-bottom") {
        const target = nodes.length === 1 ? 90 : maxY;
        transforms.forEach(({ transform: tf }) => { tf.y = target - tf.height / 2; });
      } else if (operation === "distribute-h" || operation === "distribute-v") {
        if (nodes.length < 3) return false;
        const horizontal = operation === "distribute-h";
        const sorted = transforms.slice().sort((a, b) => horizontal
          ? a.transform.x - b.transform.x
          : a.transform.y - b.transform.y);
        const first = sorted[0].transform;
        const last = sorted[sorted.length - 1].transform;
        const span = horizontal ? last.x - first.x : last.y - first.y;
        sorted.slice(1, -1).forEach(({ transform: tf }, index) => {
          const ratio = (index + 1) / (sorted.length - 1);
          if (horizontal) tf.x = first.x + span * ratio;
          else tf.y = first.y + span * ratio;
        });
      } else if (operation === "rotate-cw" || operation === "rotate-ccw") {
        const step = operation === "rotate-cw" ? 90 : -90;
        transforms.forEach(({ transform: tf }) => { tf.rotation = ((tf.rotation + step) % 360 + 360) % 360; });
      } else if (operation === "flip-h" || operation === "flip-v") {
        const key = operation === "flip-h" ? "flipH" : "flipV";
        transforms.forEach(({ transform: tf }) => { tf[key] = !tf[key]; });
      } else if (operation === "flip-center") {
        transforms.forEach(({ transform: tf }) => { tf.x = 0; tf.y = 0; });
      } else {
        return false;
      }

      const label = `Ajuste · ${operation}`;
      const moduleUpdated = typeof activeModule?.onGlobalAdjust === "function" &&
        window.RobliDocument?.applyModuleMutation?.(
          state.activeArea,
          label,
          () => activeModule.onGlobalAdjust(operation),
          { operation }
        );
      const updated = moduleUpdated || this.commitLayerPatches(
        transforms.map(({ node, transform }) => ({ id: node.id, patch: { transform } })),
        label
      );
      if (!updated) return false;
      state.selectionBounds = this.getActiveSelectionBounds();
      this.emit("selection:changed", state.selectionBounds);
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    applyTransformValues(payload = {}, label = "Transformar") {
      const nodes = this.getSelectedLayers();
      const prev = this.getActiveSelectionBounds();
      const next = {
        x: Number.isFinite(Number(payload.x)) ? Number(payload.x) : prev.x,
        y: Number.isFinite(Number(payload.y)) ? Number(payload.y) : prev.y,
        width: Math.max(1, Number.isFinite(Number(payload.width)) ? Number(payload.width) : prev.width),
        height: Math.max(1, Number.isFinite(Number(payload.height)) ? Number(payload.height) : prev.height),
        rotation: Number.isFinite(Number(payload.rotation)) ? Number(payload.rotation) : prev.rotation,
        skew: Number.isFinite(Number(payload.skew)) ? Number(payload.skew) : prev.skew,
      };
      const scaleX = next.width / Math.max(1, prev.width);
      const scaleY = next.height / Math.max(1, prev.height);
      const rotationDelta = next.rotation - (prev.rotation || 0);
      const skewDelta = next.skew - (prev.skew || 0);
      const changes = nodes.map((node) => {
        const current = { x: 0, y: 0, width: 100, height: 100, rotation: 0, skew: 0, flipH: false, flipV: false, ...node.transform };
        return {
          id: node.id,
          patch: {
            transform: {
              ...current,
              x: next.x + (current.x - prev.x) * scaleX,
              y: next.y + (current.y - prev.y) * scaleY,
              width: Math.max(1, current.width * scaleX),
              height: Math.max(1, current.height * scaleY),
              rotation: current.rotation + rotationDelta,
              skew: current.skew + skewDelta,
              flipH: typeof payload.flipH === "boolean" ? payload.flipH : current.flipH,
              flipV: typeof payload.flipV === "boolean" ? payload.flipV : current.flipV,
            },
          },
        };
      });
      const activeModule = modules[state.activeArea];
      const moduleUpdated = typeof activeModule?.onGlobalTransform === "function" &&
        window.RobliDocument?.applyModuleMutation?.(
          state.activeArea,
          label,
          () => activeModule.onGlobalTransform(next, prev),
          { before: prev, after: next }
        );
      const updated = moduleUpdated || this.commitLayerPatches(changes, label);
      if (!updated) return false;
      state.selectionBounds = { ...next };
      this.emit("selection:changed", next);
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    dispatchCommand(command, payload = {}) {
      const area = state.activeArea;

      if (command === "undo" || command === "redo") {
        const handled = window.RobliDocument?.[command]?.();
        if (handled) return;
      }

      if (command === "snap") {
        state.settings.snapEnabled = !state.settings.snapEnabled;
        this.recordHistory(
          area,
          state.settings.snapEnabled ? "Ajuste ativado" : "Ajuste desativado",
          { params: { snap: state.settings.snapEnabled ? 1 : 0 } }
        );
        this.emit("ui:update");
        this.emit("render:request");
        return;
      }

      if (command === "color") {
        const idx = COLOR_SWATCHES.indexOf(state.activeColor);
        const nextColor = payload.color || COLOR_SWATCHES[(idx + 1) % COLOR_SWATCHES.length];
        this.applyGlobalStyle("color", nextColor);
        return;
      }

      if (command === "typography") {
        const activeModule = modules[area];
        const text = String(payload.text || "Texto").trim().slice(0, 120) || "Texto";
        const fontSize = Math.max(8, Math.min(240, Number(payload.fontSize) || state.globalToolSettings.textSize || 24));
        const moduleUpdated = typeof activeModule?.onGlobalText === "function" &&
          window.RobliDocument?.applyModuleMutation?.(
            area,
            `Texto adicionado · ${text}`,
            () => activeModule.onGlobalText(text, fontSize),
            { text, fontSize }
          );
        if (moduleUpdated) {
          this.emit("ui:update");
          this.emit("render:request");
          return;
        }
        return;
      }

      if (command === "adjust" && payload?.operation) {
        this.applyAdjustOperation(payload.operation);
        return;
      }

      if (command === "transform") {
        const boundsBefore = this.getActiveSelectionBounds();
        const label = payload.label || `Transformar (${payload.width ?? boundsBefore.width}×${payload.height ?? boundsBefore.height})`;
        const updated = this.applyTransformValues(payload, label);
        if (!updated) return;
        return;
      }

      const prevCount = state.historyEntries.length;
      const activeMod = modules[area];

      if (activeMod && typeof activeMod.onCommand === "function") {
        activeMod.onCommand(command, payload);
      }

      // Garante registo paramétrico mesmo se o módulo não chamou recordHistory internamente
      if (state.historyEntries.length === prevCount) {
        this.recordHistory(area, `Ação · ${command}`, {
          layerId: DEFAULT_LAYER_BY_AREA[area] || state.selectedLayerId,
          params: { ...(DEFAULT_PARAMS_BY_AREA[area] || { passo: 1 }) },
        });
      }

      this.emit("ui:update");
      this.emit("render:request");
    },

    on(event, fn) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(fn);
      return () => listeners.get(event)?.delete(fn);
    },

    emit(event, payload) {
      listeners.get(event)?.forEach((fn) => fn(payload));
    },

    isMobile() {
      return window.innerWidth <= 768;
    },

    getAreaMeta(id = state.activeArea) {
      return AREAS.find((a) => a.id === id) || AREAS[0];
    },

    getStageContext(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area)]) {
      const normalizedArea = normalizeAreaId(area);
      const normalizedStage = stage || DEFAULT_STAGE_BY_AREA[normalizedArea];
      return `${normalizedArea}:${normalizedStage}`;
    },

    getStageMeta(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area)]) {
      const normalizedArea = normalizeAreaId(area);
      return STAGES_BY_AREA[normalizedArea].find((item) => item.id === stage) || null;
    },

    getStageLayout(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area)]) {
      const contextId = this.getStageContext(area, stage);
      return state.layoutContextByStage[contextId] || {};
    },

    setActiveStage(area, stage) {
      if (!isValidStageContext(area, stage)) return false;
      const normalizedArea = area;
      if (state.activeStageByArea[normalizedArea] === stage) return true;

      state.activeStageByArea[normalizedArea] = stage;
      const payload = {
        area: normalizedArea,
        stage,
        contextId: this.getStageContext(normalizedArea, stage),
      };
      this.emit("stage:changed", payload);
      if (state.activeArea === normalizedArea) this.emit("ui:update");
      return true;
    },

    getToolContext(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area)]) {
      const contextId = this.getStageContext(area, stage);
      if (!state.toolContextByStage[contextId]) {
        state.toolContextByStage[contextId] = {
          primaryToolId: null,
          secondaryToolId: null,
          expandedSliderId: null,
          sliderValues: {},
        };
      }
      return state.toolContextByStage[contextId];
    },

    setToolSelection(area, stage, role, toolId) {
      if (role !== "primary" && role !== "secondary") return false;
      if (typeof toolId !== "string" || !toolId) return false;
      if (!isValidStageContext(area, stage)) return false;

      const context = this.getToolContext(area, stage);
      context[role === "primary" ? "primaryToolId" : "secondaryToolId"] = toolId;
      if (role === "primary") {
        context.secondaryToolId = null;
        context.expandedSliderId = null;
      } else {
        const areaId = normalizeAreaId(area);
        const controls = window.RoblesStageControls?.[areaId]?.[stage] || [];
        const hasControls = controls.some(
          (control) => !control.toolIds || control.toolIds.includes(toolId)
        );
        const sliderId = hasControls ? toolId : null;
        if (context.expandedSliderId !== sliderId) {
          context.expandedSliderId = sliderId;
          this.emit("slider:expanded", { area: areaId, stage, sliderId });
        }
      }
      this.emit("tool:changed", { area, stage, role, toolId });
      return true;
    },

    setExpandedSlider(area, stage, sliderId) {
      if (!isValidStageContext(area, stage)) return false;
      if (sliderId !== null && (typeof sliderId !== "string" || !sliderId)) return false;

      const context = this.getToolContext(area, stage);
      context.expandedSliderId = context.expandedSliderId === sliderId ? null : sliderId;
      this.emit("slider:expanded", {
        area,
        stage,
        sliderId: context.expandedSliderId,
      });
      return true;
    },

    setSliderValue(area, stage, sliderId, value) {
      if (!isValidStageContext(area, stage)) return false;
      if (typeof sliderId !== "string" || !sliderId || !Number.isFinite(value)) return false;

      this.getToolContext(area, stage).sliderValues[sliderId] = value;
      this.emit("slider:changed", { area, stage, sliderId, value });
      return true;
    },

    setStageLayout(area, stage, layout) {
      if (!isValidStageContext(area, stage) || !layout || typeof layout !== "object" || Array.isArray(layout)) {
        return false;
      }

      const contextId = this.getStageContext(area, stage);
      state.layoutContextByStage[contextId] = {
        ...state.layoutContextByStage[contextId],
        ...layout,
      };
      this.emit("layout:changed", {
        area,
        stage,
        contextId,
        layout: state.layoutContextByStage[contextId],
      });
      return true;
    },

    getLayersForArea(areaId = state.activeArea) {
      const target = normalizeAreaId(areaId);
      const result = [];
      this.walkLayers((node) => {
        if (node.kind === "item" && node.area === target) {
          result.push(node);
        }
      });
      return result;
    },

    findLayer(id, list = state.layersTree) {
      for (const node of list) {
        if (node.id === id) return node;
        if (node.children) {
          const f = this.findLayer(id, node.children);
          if (f) return f;
        }
        if (node.sublayers) {
          const fs = this.findLayer(id, node.sublayers);
          if (fs) return fs;
        }
      }
      return null;
    },

    deleteLayer(id, list = state.layersTree) {
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].id === id) {
          list.splice(i, 1);
          return true;
        }
        if (list[i].children && this.deleteLayer(id, list[i].children)) return true;
        if (list[i].sublayers && this.deleteLayer(id, list[i].sublayers)) return true;
      }
      return false;
    },

    walkLayers(fn, list = state.layersTree) {
      for (const node of list) {
        fn(node);
        if (node.children) this.walkLayers(fn, node.children);
        if (node.sublayers) this.walkLayers(fn, node.sublayers);
      }
    },

    invalidateNode(id) {
      const node = this.findLayer(id);
      if (!node) return;
      node.dirty = true;
      this.emit("render:request");
    },

    invalidateAll() {
      this.walkLayers((n) => {
        n.dirty = true;
      });
      this.emit("render:request");
    },

    recordHistory(areaOrTab, label, extra = {}) {
      const area = normalizeAreaId(areaOrTab);
      const tab = area === "pixel" ? "sketch" : area;
      const time = new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const resolvedLayerId =
        extra.layerId ||
        (this.findLayer(state.selectedLayerId)?.area === area
          ? state.selectedLayerId
          : DEFAULT_LAYER_BY_AREA[area]) ||
        state.selectedLayerId;

      const baseParams = DEFAULT_PARAMS_BY_AREA[area] || { escala: 100 };
      const entry = {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        tab,
        area,
        stage: extra.stage || state.activeStageByArea[area],
        label,
        time,
        layerId: resolvedLayerId,
        operationId: extra.operationId || null,
        parametric: extra.parametric !== false,
        visible: extra.visible !== undefined ? extra.visible : true,
        isolated: Boolean(extra.isolated),
        plane: extra.plane || "XY",
        params:
          extra.params && typeof extra.params === "object"
            ? { ...baseParams, ...extra.params }
            : { ...baseParams },
      };

      state.historyEntries.unshift(entry);
      if (state.historyEntries.length > 80) state.historyEntries.length = 80;
      this.emit("history:update", entry);
      this.emit("ui:update");
      return entry;
    },

    applyHistoryEdit(entry) {
      if (!entry) return;
      const area = normalizeAreaId(entry.area || entry.tab);

      if (area && state.activeArea !== area) {
        this.setActiveArea(area);
      }
      if (entry.stage && isValidStageContext(area, entry.stage)) {
        this.setActiveStage(area, entry.stage);
      }

      const targetLayerId = entry.layerId || DEFAULT_LAYER_BY_AREA[area] || state.selectedLayerId;
      const layer = this.findLayer(targetLayerId);
      const params = entry.params && typeof entry.params === "object" ? entry.params : {};
      const documentEdit = layer
        ? window.RobliDocument?.beginLayerMutation(layer.id, `Histórico · ${entry.label || "Parâmetros"}`)
        : null;

      if (layer) {
        state.selectedLayerId = layer.id;
       state.selectedLayerIds = [layer.id];
       state.globalSelectionMode = "object";
        state.selectedLayerByArea[area] = layer.id;
        layer.visible = entry.visible !== false;
        layer.isolated = Boolean(entry.isolated);
        if (entry.plane) layer.plane = entry.plane;

        if (area === "vector" && Array.isArray(layer.payload?.paths)) {
          layer.payload.paths.forEach((p) => {
            if (typeof params.strokeWidth === "number") p.strokeWidth = params.strokeWidth;
            if (typeof params.stroke === "string") p.stroke = params.stroke;
            if (typeof params.fill === "string") p.fill = params.fill;
          });
        } else if (area === "pixel" && layer.payload) {
          if (typeof params.cellSize === "number" && params.cellSize > 0) {
            layer.payload.cellSize = params.cellSize;
          }
        } else if (area === "video" && layer.payload) {
          if (typeof params.fps === "number" && params.fps > 0) {
            layer.payload.fps = params.fps;
            state.timeline.fps = params.fps;
          }
          if (typeof params.duration === "number" && params.duration > 0) {
            layer.payload.duration = params.duration;
          }
        } else if (area === "3d" && layer.payload) {
          if (layer.payload.dimensions) {
            if (typeof params.w === "number") layer.payload.dimensions.w = params.w;
            if (typeof params.h === "number") layer.payload.dimensions.h = params.h;
            if (typeof params.d === "number") layer.payload.dimensions.d = params.d;
          }
          if (typeof params.color === "string") layer.payload.color = params.color;
        }

        layer.dirty = true;
      }

      if (documentEdit) {
        const operation = window.RobliDocument.commitLayerMutation(documentEdit, {
          area,
          stage: entry.stage,
          params,
        });
        if (operation) entry.operationId = operation.id;
      }

      if (typeof params.scale === "number" && state.measuresByArea[area]) {
        state.measuresByArea[area].scale = params.scale;
      }

      if (entry.isolated && layer) {
        this.walkLayers((n) => {
          if (n.kind === "item" && n.area === area) {
            n.visible = n.id === layer.id;
            n.dirty = true;
          }
        });
      }

      const mod = modules[area];
      if (mod && typeof mod.onHistoryEdit === "function") {
        mod.onHistoryEdit(entry, layer);
      }

      this.invalidateAll();
      this.emit("history:applied", entry);
      this.emit("ui:update");
      this.emit("render:request");
    },

    setActiveArea(nextArea) {
      const normalized = normalizeAreaId(nextArea);
      if (!AREAS.some((a) => a.id === normalized)) return;
      const previousArea = state.activeArea;
      if (state.selectedLayerId && this.findLayer(state.selectedLayerId)?.area === previousArea) {
        state.selectedLayerByArea[previousArea] = state.selectedLayerId;
      }
      state.activeArea = normalized;
      state.activeHistoryTab = normalized === "pixel" ? "sketch" : normalized;
      state.activePreset = (PRESETS_BY_AREA[normalized] || PRESETS_BY_AREA["3d"])[0];
      const rememberedLayerId = state.selectedLayerByArea[normalized];
      state.selectedLayerId =
        (rememberedLayerId && this.findLayer(rememberedLayerId)?.area === normalized
          ? rememberedLayerId
          : null) ||
        DEFAULT_LAYER_BY_AREA[normalized] ||
        "l-vec-path";
      state.selectedLayerIds = state.selectedLayerId ? [state.selectedLayerId] : [];
      state.globalSelectionMode = "object";

      this.invalidateAll();
      this.emit("stage:changed", {
        area: normalized,
        stage: state.activeStageByArea[normalized],
        contextId: this.getStageContext(normalized),
      });
      this.emit("area:changed", normalized);
      this.emit("persona:change", normalized);
      this.emit("ui:update");
      this.emit("render:request");
    },

    setArea(nextArea) {
      this.setActiveArea(nextArea);
    },

    setPersona(nextArea) {
      this.setActiveArea(nextArea);
    },

    setPreset(preset) {
      state.activePreset = preset;
      this.recordHistory(state.activeArea, `Preset · ${preset}`);
      this.emit("ui:update");
      this.emit("render:request");
    },

    bindTextureTo3D(sourceId, target3DId = "l-param-base") {
      const target = this.findLayer(target3DId);
      const source = this.findLayer(sourceId);
      if (!target || !source) return;
      target.payload.textureLayerId = source.id;
      target.meta = `Textura: ${source.name}`;
      this.recordHistory("3d", `Textura 3D: ${source.name} → ${target.name}`, {
        layerId: target.id,
      });
      this.emit("render:request");
    },

    convertNode(id, targetArea) {
      const node = this.findLayer(id);
      if (!node) return;

      if (node.area === "vector" && targetArea === "3d") {
        const grp3d = this.findLayer("grp-3d");
        const new3D = hydrateSceneNode({
          id: `3d-ext-${Date.now().toString(36)}`,
          name: `Extrusão · ${node.name}`,
          meta: "Extrudado do Vetor",
          kind: "item",
          area: "3d",
          visible: true,
          swatch: "linear-gradient(135deg,#38bdf8,#f59e0b)",
          payload: {
            shape: "extruded",
            dimensions: { w: 3.2, h: 1.4, d: 2.4 },
            textureLayerId: node.id,
          },
        });
        grp3d.children.unshift(new3D);
        grp3d.meta = `${grp3d.children.length} Layers`;
        this.recordHistory("3d", `Extrusão 2D→3D: ${node.name}`, {
          layerId: new3D.id,
          params: { w: 3.2, h: 1.4, d: 2.4 },
        });
        this.setActiveArea("3d");
        state.selectedLayerId = new3D.id;
        state.selectedLayerIds = [new3D.id];
      } else if (node.area === "3d" && targetArea === "vector") {
        const grp2d = this.findLayer("grp-2d");
        const newVec = hydrateSceneNode({
          id: `vec-proj-${Date.now().toString(36)}`,
          name: `Projeção · ${node.name}`,
          meta: "Vetor extraído do 3D",
          kind: "item",
          area: "vector",
          visible: true,
          swatch: "linear-gradient(135deg,#f59e0b,#38bdf8)",
        });
        grp2d.children.unshift(newVec);
        grp2d.meta = `${grp2d.children.length} Layers`;
        this.recordHistory("vector", `Projeção 3D→Vetor: ${node.name}`, {
          layerId: newVec.id,
          params: { strokeWidth: 3, scale: 100 },
        });
        this.setActiveArea("vector");
        state.selectedLayerId = newVec.id;
        state.selectedLayerIds = [newVec.id];
      } else if (node.area === "vector" && targetArea === "pixel") {
        const subPixel = hydrateSceneNode({
          id: `sub-px-${Date.now().toString(36)}`,
          name: `Pintura Pixel (${node.name})`,
          meta: "Subcamada Raster",
          kind: "item",
          area: "pixel",
          visible: true,
          swatch: "linear-gradient(135deg,#22c55e,#38bdf8)",
        });
        node.sublayers = node.sublayers || [];
        node.sublayers.unshift(subPixel);
        node.dirty = true;
        this.recordHistory("pixel", `Subcamada Pixel em ${node.name}`, {
          layerId: subPixel.id,
          params: { cellSize: 16, scale: 100 },
        });
        this.emit("render:request");
      } else if (node.area === "pixel" && targetArea === "vector") {
        const grp2d = this.findLayer("grp-2d");
        const vectorized = hydrateSceneNode({
          id: `vec-trace-${Date.now().toString(36)}`,
          name: `Traçado · ${node.name}`,
          meta: "Vetorizado de Pixel",
          kind: "item",
          area: "vector",
          visible: true,
          swatch: "linear-gradient(135deg,#22c55e,#818cf8)",
        });
        grp2d.children.unshift(vectorized);
        grp2d.meta = `${grp2d.children.length} Layers`;
        this.recordHistory("vector", `Vetorizado Pixel→Vetor: ${node.name}`, {
          layerId: vectorized.id,
          params: { strokeWidth: 3, scale: 100 },
        });
        this.setActiveArea("vector");
        state.selectedLayerId = vectorized.id;
        state.selectedLayerIds = [vectorized.id];
      }
    },
  };

  RoblesCore.recordHistory("vector", "Aberto · Novo projeto", {
    layerId: "l-vec-path",
    params: { strokeWidth: 3, scale: 100 },
  });

  window.RoblesCore = RoblesCore;
})();