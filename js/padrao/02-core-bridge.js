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
      { id: "animation", label: "Animation" },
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

  function normalizeAreaId(areaOrTab, currentArea = "vector") {
    if (!areaOrTab) return currentArea || "vector";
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

  /* ========================================================================
     HOST VETORIAL
     ======================================================================== */
  const VECTOR_SUBMODES = [
    {
      id: "normal",
      label: "Normal · Prancheta Vetorial",
      description: "Edição vetorial livre com prancheta e camadas.",
      icon: ICONS.vector,
    },
    {
      id: "typography",
      label: "Tipografia · Estúdio de Fontes",
      description: "Desenho de glifos com guias métricas tipográficas.",
      icon: getIcon(
        "text",
        "vector",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 6h14M12 6v13M8 19h8"/><line x1="3" y1="10" x2="21" y2="10" stroke-dasharray="2 2" opacity="0.65"/></svg>`
      ),
    },
    {
      id: "layout",
      label: "Layout · Diagramação & Páginas",
      description: "Composição editorial com colunas, margens e sangria.",
      icon: getIcon(
        "artboard",
        "vector",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="1.5"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="4" y1="9" x2="20" y2="9"/></svg>`
      ),
    },
  ];

  const VECTOR_GLYPHS = ["A", "B", "C", "G", "N", "R", "S", "&", "7"];

  const vectorWorkspaces = {
    normal: {
      activeFamilyId: null,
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
      activeFamilyId: null,
      activeVariantByFamily: {},
      glyphIndex: 0,
      customGlyphs: [],
      activeLigature: "fi",
      glyphBodySize: 24,
      kerningTracking: 0,
      advanceWidth: 220,
      proofSize: 18,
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
      activeFamilyId: null,
      activeVariantByFamily: {},
      frameKind: "textFrame",
      page: {
        width: 290,
        height: 390,
        columns: 2,
        gutter: 12,
        margin: 22,
        showBleed: true,
        label: "Página 1 · A4 Editorial",
      },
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

  const vectorState = {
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
    _sidePopoverMode: null,
    _typoPopoverMode: null,
    _folhaPopoverMode: null,
    undoStack: [],
    redoStack: [],
  };

  /* ========================================================================
     HOSTS PARA PIXEL, VÍDEO E 3D
     ======================================================================== */
  const PIXEL_SUBMODES = [
    {
      id: "manipulacao",
      label: "Manipulação · Dobra & Liquefazer",
      description: "Deformação orgânica, dobra e escala de pixels.",
      icon: getIcon("subPxManipulacao", "pixel", ICONS.select),
    },
    {
      id: "fotografia",
      label: "Fotografia · Luz, Cor & Tonality",
      description: "Ajustes fotográficos, exposição, contraste e balanço tonal.",
      icon: getIcon("subPxFotografia", "pixel", ICONS.measures),
    },
    {
      id: "pintura",
      label: "Pintura · Pincel & Grade Raster",
      description: "Pintura livre e em grade com controle de diâmetro, fluxo e cor.",
      icon: getIcon("subPxPintura", "pixel", ICONS.pixel),
    },
  ];

  const pixelWorkspaces = {
    manipulacao: {
      activeFamilyId: null,
      activeVariantByFamily: {},
      cellSize: 16,
      brushSize: 48,
      warpIntensity: 24,
      scalePercent: 100,
      featherRadius: 12,
      interpolationMode: "bicubic",
      liquifyBrushSize: 48,
      liquifyPressure: 55,
      liquifyDensity: 60,
      liquifyMode: "forward",
      strokes: [],
    },
    fotografia: {
      activeFamilyId: null,
      activeVariantByFamily: {},
      cellSize: 16,
      exposure: 0,
      contrast: 0,
      saturation: 0,
      strokes: [],
    },
    pintura: {
      activeFamilyId: null,
      activeVariantByFamily: {},
      cellSize: 16,
      brushSize: 16,
      flow: 100,
      strokes: [],
    },
  };

  const pixelState = {
    submode: "manipulacao",
    activeColor: "#22c55e",
    dragStart: null,
    dragLast: null,
    _pxWarpPopoverMode: null,
    _pxLiquifyPopoverMode: null,
    undoStack: [],
    redoStack: [],
  };

  const VIDEO_SUBMODES = [
    {
      id: "clipe",
      label: "Clipe · Cortes & Linha do Tempo",
      description: "Montagem de faixas, cortes e ritmo temporal.",
      icon: ICONS.video,
    },
    {
      id: "animation",
      label: "Animation · Quadros & Movimento",
      description: "Animação quadro a quadro e interpolação.",
      icon: ICONS.layers,
    },
    {
      id: "3d",
      label: "3D · Câmera & Cena em Vídeo",
      description: "Movimento de câmera e composição 3D na linha do tempo.",
      icon: ICONS.cube3d,
    },
  ];

  const videoWorkspaces = {
    clipe: { activeFamilyId: null, activeVariantByFamily: {}, fps: 30, duration: 10, clips: [] },
    animation: { activeFamilyId: null, activeVariantByFamily: {}, fps: 30, duration: 10, clips: [] },
    "3d": { activeFamilyId: null, activeVariantByFamily: {}, fps: 30, duration: 10, clips: [] },
  };

  const videoState = {
    submode: "clipe",
    dragStart: null,
    dragLast: null,
  };

  const THREE_D_SUBMODES = [
    {
      id: "parametricos",
      label: "Paramétricos · Dimensões & Forma",
      description: "Modelagem paramétrica por cotas e primitivas.",
      icon: ICONS.cube3d,
    },
    {
      id: "hardsurface",
      label: "Hard Surface · Chanfro & Encaixe",
      description: "Peças técnicas, chanfros e estruturas mecânicas.",
      icon: ICONS.measures,
    },
    {
      id: "escultura",
      label: "Escultura · Volume & Superfície",
      description: "Escultura orgânica e deformação de malha.",
      icon: ICONS.hand,
    },
    {
      id: "renderizacao",
      label: "Renderização · Luz & Materiais",
      description: "Acabamento visual, materiais e prévia de render.",
      icon: ICONS.eye,
    },
  ];

  const threeDWorkspaces = {
    parametricos: { activeFamilyId: null, activeVariantByFamily: {}, shape: "box", dimensions: { w: 4, h: 2.2, d: 3 } },
    hardsurface: { activeFamilyId: null, activeVariantByFamily: {}, shape: "plate", dimensions: { w: 4.6, h: 0.45, d: 3.6 } },
    escultura: { activeFamilyId: null, activeVariantByFamily: {}, shape: "prism", dimensions: { w: 2.2, h: 2.8, d: 2.2 } },
    renderizacao: { activeFamilyId: null, activeVariantByFamily: {}, shape: "box", dimensions: { w: 4, h: 2.2, d: 3 } },
  };

  const threeDState = {
    submode: "parametricos",
    dragStart: null,
    dragLast: null,
  };

  function resetAllPopovers() {
    vectorState._sidePopoverMode = null;
    vectorState._typoPopoverMode = null;
    vectorState._folhaPopoverMode = null;
    pixelState._pxWarpPopoverMode = null;
    pixelState._pxLiquifyPopoverMode = null;
    ["robles-contour-side-popover", "robles-pixel-side-popover"].forEach((id) => {
      const pop = document.getElementById(id);
      if (pop) {
        pop.style.display = "none";
        pop._renderedKey = "";
        pop._isDraggingTrack = false;
      }
    });
  }

  const initializedVectorTools = new Set();
  const initializedAreaTools = new Set();
  let vectorClipboard = null;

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

  function getAreaConfig(areaId = state.activeArea) {
    const area = normalizeAreaId(areaId, state.activeArea);
    if (area === "pixel") {
      return {
        area: "pixel",
        registryKey: "RoblesPixelTools",
        submodes: PIXEL_SUBMODES,
        workspaces: pixelWorkspaces,
        toolState: pixelState,
        submodeProp: "submode",
        activeStage: state.activeStageByArea.pixel || pixelState.submode,
        layerId: "l-px-canvas",
      };
    }
    if (area === "video") {
      return {
        area: "video",
        registryKey: "RoblesVideoTools",
        submodes: VIDEO_SUBMODES,
        workspaces: videoWorkspaces,
        toolState: videoState,
        submodeProp: "submode",
        activeStage: state.activeStageByArea.video || videoState.submode,
        layerId: "l-video-track",
      };
    }
    if (area === "3d") {
      return {
        area: "3d",
        registryKey: "Robles3DTools",
        submodes: THREE_D_SUBMODES,
        workspaces: threeDWorkspaces,
        toolState: threeDState,
        submodeProp: "submode",
        activeStage: state.activeStageByArea["3d"] || threeDState.submode,
        layerId: "l-param-base",
      };
    }
    return {
      area: "vector",
      registryKey: "RoblesVectorTools",
      submodes: VECTOR_SUBMODES,
      workspaces: vectorWorkspaces,
      toolState: vectorState,
      submodeProp: "submode",
      activeStage: state.activeStageByArea.vector || vectorState.submode,
      layerId: "l-vec-path",
    };
  }

  function getGenericWorkspace(cfg) {
    const stage = cfg.activeStage;
    if (!cfg.workspaces[stage]) {
      cfg.workspaces[stage] = { activeFamilyId: null, activeVariantByFamily: {} };
    }
    return cfg.workspaces[stage];
  }

  function createGenericAreaContext(cfg) {
    const ws = getGenericWorkspace(cfg);
    const fam = getActiveGenericFamily(cfg);
    const variant = getActiveGenericVariant(cfg, fam);
    const selectedLayer = RoblesCore.findLayer(state.selectedLayerId) || RoblesCore.getLayersForArea(cfg.area)[0] || null;
    const canvas = document.querySelector("canvas");
    const ctx2d = canvas?.getContext?.("2d") || null;
    return {
      core: RoblesCore,
      canvas,
      ctx2d,
      state: cfg.toolState,
      ws,
      workspaces: cfg.workspaces,
      toolId: variant?.id || null,
      getSelectedLayer: () => selectedLayer,
      getSelectedPath: () => selectedLayer,
      getPathBounds: (item) => {
        const tf = item?.transform || { x: 0, y: 0, width: 100, height: 100 };
        const hw = (tf.width || 100) / 2;
        const hh = (tf.height || 100) / 2;
        return {
          minX: (tf.x || 0) - hw,
          maxX: (tf.x || 0) + hw,
          minY: (tf.y || 0) - hh,
          maxY: (tf.y || 0) + hh,
          cx: tf.x || 0,
          cy: tf.y || 0,
        };
      },
      snapshot: () => {
        RoblesCore.recordHistory(cfg.area, `Edição · ${fam?.label || cfg.area}`, { layerId: cfg.layerId });
      },
      sync: () => {
        RoblesCore.invalidateNode(cfg.layerId);
        RoblesCore.emit("render:request");
      },
      renderBars: () => renderAreaBars(cfg.area),
    };
  }

  function getGenericFamilies(cfg) {
    const rawList = Array.isArray(window[cfg.registryKey]) ? window[cfg.registryKey] : [];
    const list = rawList.length
      ? rawList
      : [
          {
            id: `${cfg.area}DefaultTool`,
            submodes: cfg.submodes.map((s) => s.id),
            label: `${cfg.area.toUpperCase()} · Ferramenta Base`,
            description: "Ferramenta inicial da área ativa.",
            icon: ICONS[cfg.area === "3d" ? "cube3d" : cfg.area] || ICONS.select,
            variants: [
              {
                id: `${cfg.area}BaseVariant`,
                label: "Modo Base",
                description: "Interação direta na área de trabalho.",
                icon: ICONS.select,
              },
            ],
          },
        ];

    const filtered = list.filter(
      (t) => t && (!t.submodes || t.submodes.includes(cfg.activeStage))
    );
    const activeSet = filtered.length ? filtered : list;

    activeSet.forEach((fam) => {
      const initKey = `${cfg.area}:${fam.id}`;
      if (!fam.id || initializedAreaTools.has(initKey)) return;
      initializedAreaTools.add(initKey);
      if (fam.defaultWorkspace) {
        Object.assign(getGenericWorkspace(cfg), JSON.parse(JSON.stringify(fam.defaultWorkspace)));
      }
      fam.onInit?.(createGenericAreaContext(cfg));
    });
    return activeSet;
  }

  function getActiveGenericFamily(cfg) {
    const list = getGenericFamilies(cfg);
    if (!list.length) return null;
    const ws = getGenericWorkspace(cfg);
    return list.find((f) => f.id === ws.activeFamilyId) || list[0];
  }

  function getActiveGenericVariant(cfg, family) {
    if (!family || !Array.isArray(family.variants) || !family.variants.length) return null;
    const ws = getGenericWorkspace(cfg);
    const chosenId = ws.activeVariantByFamily?.[family.id] || family.variants[0].id;
    return family.variants.find((v) => v.id === chosenId) || family.variants[0];
  }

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
        if (!color) return false;
        const payload = node.payload || {};
        const paths = Array.isArray(payload.paths) ? payload.paths : [];
        return [node.fill, node.stroke, node.color, payload.color, ...paths.flatMap((path) => [path.fill, path.stroke])]
          .some((value) => typeof value === "string" && value.toLowerCase() === String(color).toLowerCase());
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
        } else if (property === "color") {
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

    getStageContext(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area, state.activeArea)]) {
      const normalizedArea = normalizeAreaId(area, state.activeArea);
      const normalizedStage = stage || DEFAULT_STAGE_BY_AREA[normalizedArea];
      return `${normalizedArea}:${normalizedStage}`;
    },

    getStageMeta(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area, state.activeArea)]) {
      const normalizedArea = normalizeAreaId(area, state.activeArea);
      return STAGES_BY_AREA[normalizedArea].find((item) => item.id === stage) || null;
    },

    getStageLayout(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area, state.activeArea)]) {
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

    getToolContext(area = state.activeArea, stage = state.activeStageByArea[normalizeAreaId(area, state.activeArea)]) {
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
      const previousToolId = context[role === "primary" ? "primaryToolId" : "secondaryToolId"];
      context[role === "primary" ? "primaryToolId" : "secondaryToolId"] = toolId;
      if (role === "primary") {
        context.secondaryToolId = null;
        context.expandedSliderId = null;
      } else if (previousToolId !== toolId && context.expandedSliderId !== null) {
        context.expandedSliderId = null;
        this.emit("slider:expanded", { area: normalizeAreaId(area, state.activeArea), stage, sliderId: null });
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
      const target = normalizeAreaId(areaId, state.activeArea);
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
      const area = normalizeAreaId(areaOrTab, state.activeArea);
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
      const area = normalizeAreaId(entry.area || entry.tab, state.activeArea);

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
      const normalized = normalizeAreaId(nextArea, state.activeArea);
      if (!AREAS.some((a) => a.id === normalized)) return;
      resetAllPopovers();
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

  /* ========================================================================
     REGISTRO AUTÔNOMO DE FERRAMENTAS (SEM PRECISAR MEXER NESTE ARQUIVO)
     ======================================================================== */
  const REGISTRY_BY_AREA = {
    vector: "RoblesVectorTools",
    pixel: "RoblesPixelTools",
    video: "RoblesVideoTools",
    "3d": "Robles3DTools",
  };

  function registerStandaloneTool(toolDef, explicitArea = null) {
    if (!toolDef || typeof toolDef !== "object" || !toolDef.id) return false;
    const targetArea = normalizeAreaId(explicitArea || toolDef.area || "vector", "vector");
    const regKey = REGISTRY_BY_AREA[targetArea] || "RoblesVectorTools";
    window[regKey] = Array.isArray(window[regKey]) ? window[regKey] : [];

    const normalizedDef = {
      ...toolDef,
      area: targetArea,
      variants:
        Array.isArray(toolDef.variants) && toolDef.variants.length
          ? toolDef.variants
          : [
              {
                id: `${toolDef.id}Main`,
                label: toolDef.label || toolDef.id,
                description: toolDef.description || "",
                icon: toolDef.icon || ICONS.select,
              },
            ],
    };

    const existingIdx = window[regKey].findIndex((item) => item?.id === normalizedDef.id);
    if (existingIdx >= 0) {
      window[regKey][existingIdx] = normalizedDef;
    } else {
      window[regKey].push(normalizedDef);
    }

    if (targetArea === "vector") {
      initializedVectorTools.delete(normalizedDef.id);
    } else {
      initializedAreaTools.delete(`${targetArea}:${normalizedDef.id}`);
    }

    if (state.activeArea === targetArea) {
      renderAreaBars(targetArea);
      RoblesCore.emit("render:request");
    }
    return true;
  }

  window.RoblesRegisterTool = registerStandaloneTool;
  window.addEventListener("robli:register-tool", (event) => {
    const detail = event?.detail;
    if (!detail) return;
    if (Array.isArray(detail)) {
      detail.forEach((item) => registerStandaloneTool(item));
    } else {
      registerStandaloneTool(detail);
    }
  });

  function flushPendingTools() {
    const pending = window.__ROBLI_PENDING_TOOLS__;
    if (!Array.isArray(pending) || !pending.length) return;
    while (pending.length) {
      const next = pending.shift();
      registerStandaloneTool(next);
    }
  }

  /* --- Host Vetorial --- */
  function vWs() {
    return vectorWorkspaces[vectorState.submode];
  }

  function getVectorFamilies() {
    const registered = Array.isArray(window.RoblesVectorTools) ? window.RoblesVectorTools : [];
    const filtered = registered.filter(
      (t) => t && (!t.submodes || t.submodes.includes(vectorState.submode))
    );

    filtered.forEach((fam) => {
      if (!fam.id || initializedVectorTools.has(fam.id)) return;
      initializedVectorTools.add(fam.id);
      if (fam.defaultWorkspace && vectorWorkspaces[vectorState.submode]) {
        Object.assign(vectorWorkspaces[vectorState.submode], JSON.parse(JSON.stringify(fam.defaultWorkspace)));
      }
      fam.onInit?.(createVectorContext());
    });

    return filtered;
  }

  function getActiveVectorFamily() {
    const list = getVectorFamilies();
    if (!list.length) return null;
    return list.find((f) => f.id === vWs().activeFamilyId) || list[0];
  }

  function getActiveVectorVariant(family) {
    if (!family || !Array.isArray(family.variants) || !family.variants.length) return null;
    const chosenId = vWs().activeVariantByFamily?.[family.id] || family.variants[0].id;
    return family.variants.find((v) => v.id === chosenId) || family.variants[0];
  }

  function vectorSnapshot() {
    vectorState.undoStack.push(JSON.stringify(vWs().paths));
    if (vectorState.undoStack.length > 40) vectorState.undoStack.shift();
    vectorState.redoStack = [];
  }

  function syncVector() {
    RoblesCore.invalidateNode("l-vec-path");
    RoblesCore.emit("render:request");
  }

  function getVectorPathBounds(path) {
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

  function hitTestVectorPath(x, y) {
    const list = vWs().paths;
    for (let i = list.length - 1; i >= 0; i--) {
      const b = getVectorPathBounds(list[i]);
      if (x >= b.minX - 12 && x <= b.maxX + 12 && y >= b.minY - 12 && y <= b.maxY + 12) return i;
    }
    return -1;
  }

  function buildVectorPolygonPoints(x0, y0, x1, y1, toolId, sides = 6) {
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
    const count = Math.max(3, Math.min(12, Math.round(sides)));
    if (toolId === "shapePoly") {
      return Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 - Math.PI / 2;
        return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
      });
    }
    return Array.from({ length: count * 2 }, (_, i) => {
      const a = (i / (count * 2)) * Math.PI * 2 - Math.PI / 2;
      const mult = i % 2 === 0 ? 1 : 0.45;
      return { x: cx + Math.cos(a) * rx * mult, y: cy + Math.sin(a) * ry * mult };
    });
  }

  function createVectorContext() {
    const fam = getActiveVectorFamily();
    const variant = getActiveVectorVariant(fam);
    const canvas = document.querySelector("canvas");
    const ctx2d = canvas?.getContext?.("2d") || null;
    return {
      core: RoblesCore,
      canvas,
      ctx2d,
      state: vectorState,
      ws: vWs(),
      workspaces: vectorWorkspaces,
      glyphs: VECTOR_GLYPHS,
      toolId: variant?.id || null,
      getSelectedPath: () => vWs().paths[vWs().selectedIndex] || null,
      snapshot: vectorSnapshot,
      sync: syncVector,
      renderBars: () => renderAreaBars("vector"),
      getPathBounds: getVectorPathBounds,
      hitTestPath: hitTestVectorPath,
      buildPolygonPoints: buildVectorPolygonPoints,
    };
  }

  function renderTooltip(item) {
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

  function setVectorSubmode(submodeId) {
    if (!vectorWorkspaces[submodeId]) return;
    resetAllPopovers();
    vectorState.submode = submodeId;
    RoblesCore.setActiveStage("vector", submodeId);

    const fam = getActiveVectorFamily();
    const variant = fam && getActiveVectorVariant(fam);
    if (fam) {
      vWs().activeFamilyId = fam.id;
      RoblesCore.setToolSelection("vector", submodeId, "primary", fam.id);
      if (variant) RoblesCore.setToolSelection("vector", submodeId, "secondary", variant.id);
      fam.onSelectFamily?.(createVectorContext());
    }

    if (submodeId === "layout") {
      const savedLayout = RoblesCore.getStageLayout("vector", "layout");
      if (savedLayout?.page) {
        vectorWorkspaces.layout.page = { gutter: 12, ...vectorWorkspaces.layout.page, ...savedLayout.page };
      } else {
        RoblesCore.setStageLayout("vector", "layout", { page: { ...vectorWorkspaces.layout.page } });
      }
    }

    const meta = VECTOR_SUBMODES.find((m) => m.id === submodeId);
    RoblesCore.recordHistory("vector", meta ? meta.label : submodeId);
    renderAreaBars("vector");
    syncVector();
  }

  function selectVectorFamily(familyId) {
    const fam = getVectorFamilies().find((f) => f.id === familyId);
    if (!fam) return;
    resetAllPopovers();
    vWs().activeFamilyId = fam.id;
    RoblesCore.setToolSelection("vector", vectorState.submode, "primary", fam.id);
    const variant = getActiveVectorVariant(fam);
    if (variant) RoblesCore.setToolSelection("vector", vectorState.submode, "secondary", variant.id);
    fam.onSelectFamily?.(createVectorContext());
    renderAreaBars("vector");
    syncVector();
  }

  function selectVectorVariant(variantId) {
    const fam = getActiveVectorFamily();
    if (!fam) return;
    const variant = fam.variants?.find((v) => v.id === variantId);
    if (!variant) return;
    vWs().activeVariantByFamily[fam.id] = variant.id;
    RoblesCore.setToolSelection("vector", vectorState.submode, "secondary", variant.id);
    variant.onAction?.(createVectorContext());
    renderAreaBars("vector");
    syncVector();
  }

  function setGenericSubmode(areaId, stageId) {
    const cfg = getAreaConfig(areaId);
    if (cfg.area === "vector") return setVectorSubmode(stageId);
    if (!cfg.submodes.some((s) => s.id === stageId)) return;

    resetAllPopovers();
    cfg.toolState[cfg.submodeProp] = stageId;
    cfg.activeStage = stageId;
    RoblesCore.setActiveStage(cfg.area, stageId);

    const fam = getActiveGenericFamily(cfg);
    const variant = fam && getActiveGenericVariant(cfg, fam);
    if (fam) {
      getGenericWorkspace(cfg).activeFamilyId = fam.id;
      RoblesCore.setToolSelection(cfg.area, stageId, "primary", fam.id);
      if (variant) RoblesCore.setToolSelection(cfg.area, stageId, "secondary", variant.id);
      fam.onSelectFamily?.(createGenericAreaContext(cfg));
    }

    const meta = cfg.submodes.find((m) => m.id === stageId);
    RoblesCore.recordHistory(cfg.area, meta ? meta.label : stageId, { layerId: cfg.layerId });
    renderAreaBars(cfg.area);
    RoblesCore.invalidateNode(cfg.layerId);
    RoblesCore.emit("render:request");
  }

  function selectGenericFamily(areaId, familyId) {
    const cfg = getAreaConfig(areaId);
    if (cfg.area === "vector") return selectVectorFamily(familyId);
    const fam = getGenericFamilies(cfg).find((f) => f.id === familyId);
    if (!fam) return;

    resetAllPopovers();
    const ws = getGenericWorkspace(cfg);
    ws.activeFamilyId = fam.id;
    RoblesCore.setToolSelection(cfg.area, cfg.activeStage, "primary", fam.id);
    const variant = getActiveGenericVariant(cfg, fam);
    if (variant) RoblesCore.setToolSelection(cfg.area, cfg.activeStage, "secondary", variant.id);
    fam.onSelectFamily?.(createGenericAreaContext(cfg));
    renderAreaBars(cfg.area);
    RoblesCore.invalidateNode(cfg.layerId);
    RoblesCore.emit("render:request");
  }

  function selectGenericVariant(areaId, variantId) {
    const cfg = getAreaConfig(areaId);
    if (cfg.area === "vector") return selectVectorVariant(variantId);
    const fam = getActiveGenericFamily(cfg);
    if (!fam) return;
    const variant = fam.variants?.find((v) => v.id === variantId);
    if (!variant) return;

    const ws = getGenericWorkspace(cfg);
    ws.activeVariantByFamily = ws.activeVariantByFamily || {};
    ws.activeVariantByFamily[fam.id] = variant.id;
    RoblesCore.setToolSelection(cfg.area, cfg.activeStage, "secondary", variant.id);
    variant.onAction?.(createGenericAreaContext(cfg));
    renderAreaBars(cfg.area);
    RoblesCore.invalidateNode(cfg.layerId);
    RoblesCore.emit("render:request");
  }

  function renderAreaBars(targetArea = state.activeArea) {
    const activeArea = normalizeAreaId(targetArea, state.activeArea);
    if (activeArea !== state.activeArea) return;

    let topRight = document.querySelector(".hud-top-right");
    let leftBar = document.querySelector(".hud-left");
    let rightBar = document.querySelector(".hud-right");
    const host = document.querySelector(".viewport, .studio-shell, body");

    if (!topRight && host) {
      topRight = document.createElement("nav");
      topRight.className = "hud-pill hud-top-right";
      host.appendChild(topRight);
    }
    if (!leftBar && host) {
      leftBar = document.createElement("aside");
      leftBar.className = "hud-pill hud-left";
      host.appendChild(leftBar);
    }
    if (!rightBar && host) {
      rightBar = document.createElement("aside");
      rightBar.className = "hud-pill hud-right";
      host.appendChild(rightBar);
    }

    if (activeArea === "vector") {
      if (topRight) {
        topRight.style.display = "";
        topRight.innerHTML = VECTOR_SUBMODES.map(
          (mode) => `
            <button type="button" class="tool-btn hud-persona-btn ${vectorState.submode === mode.id ? "is-active" : ""}" data-vec-submode="${mode.id}">
              ${mode.icon}${renderTooltip(mode)}
            </button>`
        ).join("");
        topRight.querySelectorAll("[data-vec-submode]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            setVectorSubmode(btn.dataset.vecSubmode);
          });
        });
      }

      const families = getVectorFamilies();
      const activeFam = getActiveVectorFamily();

      if (leftBar) {
        leftBar.style.display = families.length ? "" : "none";
        leftBar.innerHTML = families
          .map((fam) => {
            const activeVar = getActiveVectorVariant(fam);
            return `
              <button type="button" class="tool-btn ${activeFam?.id === fam.id ? "is-active" : ""}" data-vec-family="${fam.id}">
                ${fam.icon || fam.variants?.[0]?.icon || activeVar?.icon || ""}${renderTooltip(fam)}
              </button>`;
          })
          .join("");
        leftBar.querySelectorAll("[data-vec-family]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectVectorFamily(btn.dataset.vecFamily);
          });
        });
      }

      if (rightBar) {
        if (!activeFam || !Array.isArray(activeFam.variants)) {
          rightBar.innerHTML = "";
        } else {
          const activeVar = getActiveVectorVariant(activeFam);
          rightBar.innerHTML = activeFam.variants
            .map(
              (v) => `
                <button type="button" class="tool-btn ${activeVar?.id === v.id ? "is-active" : ""}" data-vec-variant="${v.id}">
                  ${v.icon}${renderTooltip(v)}
                </button>`
            )
            .join("");
          rightBar.querySelectorAll("[data-vec-variant]").forEach((btn) => {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              selectVectorVariant(btn.dataset.vecVariant);
            });
          });
          window.RoblesEngineRegistry?.renderControls?.(
            rightBar,
            "vector",
            vectorState.submode,
            activeVar?.id
          );
        }
      }
      return;
    }

    const cfg = getAreaConfig(activeArea);
    if (topRight) {
      topRight.style.display = "";
      topRight.innerHTML = cfg.submodes
        .map(
          (mode) => `
            <button type="button" class="tool-btn hud-persona-btn ${cfg.activeStage === mode.id ? "is-active" : ""}" data-area-submode="${mode.id}">
              ${mode.icon}${renderTooltip(mode)}
            </button>`
        )
        .join("");
      topRight.querySelectorAll("[data-area-submode]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          setGenericSubmode(activeArea, btn.dataset.areaSubmode);
        });
      });
    }

    const families = getGenericFamilies(cfg);
    const activeFam = getActiveGenericFamily(cfg);

    if (leftBar) {
      leftBar.style.display = families.length ? "" : "none";
      leftBar.innerHTML = families
        .map((fam) => {
          const activeVar = getActiveGenericVariant(cfg, fam);
          return `
            <button type="button" class="tool-btn ${activeFam?.id === fam.id ? "is-active" : ""}" data-area-family="${fam.id}">
              ${fam.icon || fam.variants?.[0]?.icon || activeVar?.icon || ""}${renderTooltip(fam)}
            </button>`;
        })
        .join("");
      leftBar.querySelectorAll("[data-area-family]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          selectGenericFamily(activeArea, btn.dataset.areaFamily);
        });
      });
    }

    if (rightBar) {
      if (!activeFam || !Array.isArray(activeFam.variants)) {
        rightBar.innerHTML = "";
      } else {
        const activeVar = getActiveGenericVariant(cfg, activeFam);
        rightBar.innerHTML = activeFam.variants
          .map(
            (v) => `
              <button type="button" class="tool-btn ${activeVar?.id === v.id ? "is-active" : ""}" data-px-variant="${v.id}" data-pixel-variant="${v.id}" data-area-variant="${v.id}">
                ${v.icon}${renderTooltip(v)}
              </button>`
          )
          .join("");
        rightBar.querySelectorAll("[data-area-variant]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectGenericVariant(activeArea, btn.dataset.areaVariant);
          });
        });
        window.RoblesEngineRegistry?.renderControls?.(
          rightBar,
          activeArea,
          cfg.activeStage,
          activeVar?.id
        );
      }
    }
  }

  function traceVectorPath(ctx, points, closed = false, radius = 0) {
    if (!points || points.length < 2) return;

    const hasHandles = points.some((p) => p.handleIn || p.handleOut);
    if (hasHandles) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        if (a.handleOut || b.handleIn) {
          const cp1x = a.handleOut ? a.handleOut.x : a.x;
          const cp1y = a.handleOut ? a.handleOut.y : a.y;
          const cp2x = b.handleIn ? b.handleIn.x : b.x;
          const cp2y = b.handleIn ? b.handleIn.y : b.y;
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, b.x, b.y);
        } else {
          ctx.lineTo(b.x, b.y);
        }
      }
      if (closed) {
        const last = points[points.length - 1];
        const first = points[0];
        if (last.handleOut || first.handleIn) {
          const cp1x = last.handleOut ? last.handleOut.x : last.x;
          const cp1y = last.handleOut ? last.handleOut.y : last.y;
          const cp2x = first.handleIn ? first.handleIn.x : first.x;
          const cp2y = first.handleIn ? first.handleIn.y : first.y;
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, first.x, first.y);
        } else {
          ctx.lineTo(first.x, first.y);
        }
        ctx.closePath();
      }
      return;
    }

    traceVectorPolygon(ctx, points, radius);
    if (closed) ctx.closePath();
  }

  function traceVectorPolygon(ctx, points, radius) {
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

  function renderVectorBackdrop(ctx) {
    if (vectorState.submode === "normal") {
      const ab = vectorWorkspaces.normal.artboard;
      if (!ab.visible) return;
      ctx.save();
      ctx.strokeStyle = "rgba(61, 45, 45, 0.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(-ab.width / 2, -ab.height / 2, ab.width, ab.height);
      ctx.restore();
    } else if (vectorState.submode === "typography") {
      const tWs = vectorWorkspaces.typography;
      const hw = (tWs.advanceWidth ?? 220) / 2;
      const allGlyphs = [...VECTOR_GLYPHS, ...(Array.isArray(tWs.customGlyphs) ? tWs.customGlyphs : [])];
      const glyphChar = allGlyphs[(tWs.glyphIndex ?? 0) % Math.max(1, allGlyphs.length)] || "A";
      const hasCalibreOverlay = getActiveVectorFamily()?.id === "calibreGroup";

      ctx.save();
      ctx.strokeStyle = "rgba(61, 45, 45, 0.42)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-hw, -145, tWs.advanceWidth ?? 220, 270);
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

      if (!hasCalibreOverlay) {
        ctx.fillStyle = "#3d2d2d";
        ctx.font = "700 10px monospace";
        ctx.fillText(`AFFONT · GLIFO '${glyphChar}' · LARGURA ${tWs.advanceWidth ?? 220}u`, -hw, -153);
        if (tWs.showWordBar) {
          ctx.fillStyle = "rgba(61, 45, 45, 0.9)";
          ctx.fillRect(-hw, 135, tWs.advanceWidth ?? 220, 28);
          ctx.fillStyle = "#f5f0e6";
          ctx.font = `600 ${tWs.proofSize || 13}px Georgia, serif`;
          ctx.textAlign = "center";
          ctx.fillText(`${tWs.previewWord || "ATELIER"} · ${glyphChar}${glyphChar.toLowerCase()}`, 0, 153);
        }
      }
      ctx.restore();
    } else if (vectorState.submode === "layout") {
      const pg = vectorWorkspaces.layout.page;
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
      const innerW = pg.width - m * 2, innerH = pg.height - m * 2;
      const gutter = pg.gutter ?? 12;
      const cols = Math.max(1, pg.columns || 1);
      const colW = Math.max(4, (innerW - gutter * (cols - 1)) / cols);
      ctx.strokeStyle = "rgba(14, 165, 233, 0.45)";
      ctx.lineWidth = 0.9;
      for (let c = 0; c < cols; c++) {
        ctx.strokeRect(-hw + m + c * (colW + gutter), -hh + m, colW, innerH);
      }
      ctx.restore();
    }
  }

  function renderVectorScene(ctx) {
    renderVectorBackdrop(ctx);
    vWs().paths.forEach((path, idx) => {
      const isSel = idx === vWs().selectedIndex || vectorState.globalSelectedIndices.includes(idx);
      const b = getVectorPathBounds(path);
      ctx.save();
      ctx.globalAlpha = path.opacity ?? 1;

      if (path.type === "imageFrame") {
        if (path.imgEl) ctx.drawImage(path.imgEl, b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
        else {
          ctx.fillStyle = path.fill || "rgba(132, 152, 126, 0.16)";
          ctx.strokeStyle = path.stroke || "#3d2d2d";
          ctx.lineWidth = 1.4;
          ctx.fillRect(b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
          ctx.strokeRect(b.minX, b.minY, b.maxX - b.minX, b.maxY - b.minY);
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
      } else if (path.type === "text") {
        ctx.font = `700 ${path.fontSize || 20}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = path.fill || vectorState.activeStroke;
        ctx.fillText(path.text || "TEXTO", path.x, path.y);
      } else {
        traceVectorPath(ctx, path.points, Boolean(path.closed), path.cornerRadius || 0);
        const lineWidth = path.strokeWidth ?? vectorState.activeStrokeWidth;
        const applyStroke = () => {
          if (lineWidth <= 0) return;
          ctx.strokeStyle = path.stroke || vectorState.activeStroke;
          ctx.lineWidth = lineWidth;
          ctx.lineCap = path.lineCap || "round";
          ctx.lineJoin = path.lineJoin || vectorState.activeLineJoin || "round";
          ctx.setLineDash(path.dash || []);
          ctx.stroke();
          ctx.setLineDash([]);
        };
        if (path.strokeBehind && path.closed) {
          applyStroke();
          ctx.fillStyle = path.fill || vectorState.activeFill;
          ctx.fill();
        } else {
          if (path.closed) {
            ctx.fillStyle = path.fill || vectorState.activeFill;
            ctx.fill();
          }
          applyStroke();
        }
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

    const toolCtx = createVectorContext();
    const activeFam = getActiveVectorFamily();
    activeFam?.render?.(ctx, toolCtx);
    activeFam?.renderOverlay?.(ctx, toolCtx);
  }

  function cloneVectorItems(sources, offset = 0) {
    return sources.map((source) => {
      const imgRef = source.imgEl || null;
      const copy = JSON.parse(JSON.stringify(source, (k, v) => (k === "imgEl" ? undefined : v)));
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
    });
  }

  const vectorHostApi = {
    onCommand(cmd, payload = {}) {
      const indices = (vectorState.globalSelectedIndices.length ? vectorState.globalSelectedIndices : [vWs().selectedIndex])
        .filter((i) => Number.isInteger(i) && vWs().paths[i]);
      if (cmd === "undo" && vectorState.undoStack.length) {
        vectorState.redoStack.push(JSON.stringify(vWs().paths));
        vWs().paths = JSON.parse(vectorState.undoStack.pop());
      } else if (cmd === "redo" && vectorState.redoStack.length) {
        vectorState.undoStack.push(JSON.stringify(vWs().paths));
        vWs().paths = JSON.parse(vectorState.redoStack.pop());
      } else if (cmd === "copy" && indices.length) {
        vectorClipboard = cloneVectorItems(indices.map((i) => vWs().paths[i]));
      } else if (cmd === "paste" && Array.isArray(vectorClipboard) && vectorClipboard.length) {
        vectorSnapshot();
        const pasted = cloneVectorItems(vectorClipboard, Number(payload.offset) || 24);
        vWs().paths.push(...pasted);
        vWs().selectedIndex = vWs().paths.length - 1;
      } else if (cmd === "duplicate" && indices.length) {
        vectorSnapshot();
        const dupes = cloneVectorItems(indices.map((i) => vWs().paths[i]), 20);
        vWs().paths.push(...dupes);
        vWs().selectedIndex = vWs().paths.length - 1;
      }
      syncVector();
    },
    onGlobalSelection(mode, color) {
      const paths = vWs().paths;
      const matching = paths.map((p, idx) => ({ p, idx })).filter(({ p, idx }) => {
        if (mode === "object") return idx === vWs().selectedIndex;
        if (mode === "locked") return p.locked === true;
        if (p.locked === true) return false;
        if (mode === "color" && color) {
          return [p.fill, p.stroke].some((v) => typeof v === "string" && v.toLowerCase() === String(color).toLowerCase());
        }
        if (mode === "text") return p.type === "text";
        if (mode === "shapes") return p.type !== "text";
        return mode === "all" || mode === "unlocked";
      }).map(({ idx }) => idx);
      vectorState.globalSelectedIndices = matching;
      if (matching.length) vWs().selectedIndex = matching[matching.length - 1];
      return matching.length > 0;
    },
    onGlobalToolStyleChange(property, value, ctx = {}) {
      const idx = vWs().selectedIndex;
      const p = vWs().paths[idx];
      if (!p) return false;
      if (property === "strokeWidth") p.strokeWidth = value;
      else if (property === "strokeStyle") p.dash = value === "dash" ? [6, 4] : value === "dot" ? [1.5, 4.5] : [];
      else if (property === "lineJoin") p.lineJoin = value;
      else if (property === "fontSize" && p.type === "text") p.fontSize = value;
      else if (property === "color") {
        if (ctx.target === "stroke") p.stroke = value;
        else p.fill = value;
      }
      return true;
    },
    render(ctx) {
      renderVectorScene(ctx);
    },
    onMouseDown(x, y, meta) {
      vectorState.dragStart = { x, y };
      vectorState.dragLast = { x, y };
      getActiveVectorFamily()?.onPointerDown?.(x, y, createVectorContext(), meta);
    },
    onMouseMove(x, y, meta) {
      if (!vectorState.dragStart) return;
      const dx = x - vectorState.dragLast.x;
      const dy = y - vectorState.dragLast.y;
      vectorState.dragLast = { x, y };
      getActiveVectorFamily()?.onPointerMove?.(x, y, createVectorContext(), { dx, dy }, meta);
    },
    onMouseUp() {
      if (!vectorState.dragStart) return;
      getActiveVectorFamily()?.onPointerUp?.(vectorState.dragLast?.x || 0, vectorState.dragLast?.y || 0, createVectorContext());
      vectorState.dragStart = null;
      syncVector();
    },
  };

  function createAreaHostApi(areaId) {
    return {
      render(ctx) {
        const cfg = getAreaConfig(areaId);
        const toolCtx = createGenericAreaContext(cfg);
        const activeFam = getActiveGenericFamily(cfg);
        activeFam?.render?.(ctx, toolCtx);
        activeFam?.renderOverlay?.(ctx, toolCtx);
      },
      onMouseDown(x, y, meta) {
        const cfg = getAreaConfig(areaId);
        cfg.toolState.dragStart = { x, y };
        cfg.toolState.dragLast = { x, y };
        getActiveGenericFamily(cfg)?.onPointerDown?.(x, y, createGenericAreaContext(cfg), meta);
      },
      onMouseMove(x, y, meta) {
        const cfg = getAreaConfig(areaId);
        if (!cfg.toolState.dragStart) return;
        const dx = x - cfg.toolState.dragLast.x;
        const dy = y - cfg.toolState.dragLast.y;
        cfg.toolState.dragLast = { x, y };
        getActiveGenericFamily(cfg)?.onPointerMove?.(x, y, createGenericAreaContext(cfg), { dx, dy }, meta);
      },
      onMouseUp() {
        const cfg = getAreaConfig(areaId);
        if (!cfg.toolState.dragStart) return;
        getActiveGenericFamily(cfg)?.onPointerUp?.(
          cfg.toolState.dragLast?.x || 0,
          cfg.toolState.dragLast?.y || 0,
          createGenericAreaContext(cfg)
        );
        cfg.toolState.dragStart = null;
        RoblesCore.invalidateNode(cfg.layerId);
        RoblesCore.emit("render:request");
      },
    };
  }

  RoblesCore.registerModule("vector", vectorHostApi);
  RoblesCore.registerModule("pixel", createAreaHostApi("pixel"));
  RoblesCore.registerModule("video", createAreaHostApi("video"));
  RoblesCore.registerModule("3d", createAreaHostApi("3d"));
  window.RoblesStudio = RoblesCore;
  window.RoblesCore = RoblesCore;

  flushPendingTools();

  const refreshBarsIfActive = () => {
    flushPendingTools();
    renderAreaBars(state.activeArea);
  };

  RoblesCore.on("area:changed", (area) => {
    resetAllPopovers();
    renderAreaBars(area);
  });

  RoblesCore.on("stage:changed", ({ area, stage }) => {
    if (area === "vector" && vectorWorkspaces[stage]) {
      resetAllPopovers();
      vectorState.submode = stage;
    } else if (area === "pixel" && pixelWorkspaces[stage]) {
      resetAllPopovers();
      pixelState.submode = stage;
    } else if (area === "video" && videoWorkspaces[stage]) {
      resetAllPopovers();
      videoState.submode = stage;
    } else if (area === "3d" && threeDWorkspaces[stage]) {
      resetAllPopovers();
      threeDState.submode = stage;
    }
    if (area === state.activeArea) renderAreaBars(area);
  });

  RoblesCore.on("module:registered", refreshBarsIfActive);
  RoblesCore.on("ui:update", refreshBarsIfActive);

  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    const key = e.key.toLowerCase();
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      if (state.activeArea === "vector") {
        const byShortcut = getVectorFamilies().find((f) => f.shortcut?.toLowerCase() === key);
        if (byShortcut) {
          e.preventDefault();
          selectVectorFamily(byShortcut.id);
          return;
        }
      } else {
        const cfg = getAreaConfig(state.activeArea);
        const byShortcut = getGenericFamilies(cfg).find((f) => f.shortcut?.toLowerCase() === key);
        if (byShortcut) {
          e.preventDefault();
          selectGenericFamily(state.activeArea, byShortcut.id);
          return;
        }
      }
    }
    if (state.activeArea === "vector") {
      getActiveVectorFamily()?.onKeyDown?.(e, createVectorContext());
    } else {
      const cfg = getAreaConfig(state.activeArea);
      getActiveGenericFamily(cfg)?.onKeyDown?.(e, createGenericAreaContext(cfg));
    }
  });

  RoblesCore.recordHistory("vector", "Aberto · Novo projeto", {
    layerId: "l-vec-path",
    params: { strokeWidth: 3, scale: 100 },
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshBarsIfActive, { once: true });
  } else {
    refreshBarsIfActive();
  }
  window.addEventListener("load", refreshBarsIfActive, { once: true });
})();
