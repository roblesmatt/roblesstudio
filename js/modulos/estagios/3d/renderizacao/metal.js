(() => {
  const TOOL_ID = "rtMetalGroup";
  const PANEL_ATTR = "data-metal-shader-panel";
  const GROUPS = ["Superfície", "Efeitos", "Mapeamento", "Detalhes"];

  const METAL_PRESETS = {
    shBrushedSteel: {
      label: "Aço escovado",
      description: "Aço inoxidável acetinado com escovação direcional fina, desgaste de borda e marcas de toque.",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#B6BEC4"/><path d="M6 10h12M6 14h12"/></svg>`,
      panelTitle: "Shader · Aço escovado",
      values: {
        materialColor: "#B6BEC4",
        metallic: 0.96,
        roughness: 0.34,
        rustAmount: 0.05,
        patinaAmount: 0.0,
        anodizeHeat: 0.08,
        porosity: 0.06,
        fingerprints: 0.18,
        relief: 0.35,
        patternScale: 1.4,
        patternX: 0.0,
        patternY: 0.0,
        patternRotation: 0,
        brushDirection: 0,
        variation: 0.25,
        edgeWear: 0.35,
        scratches: 0.55,
        dirt: 0.12,
      },
    },
    shGold: {
      label: "Ouro",
      description: "Liga áurea quente de alta reflectância com micro-riscos, marcas de toque e brilho polido.",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#D4AF37"/><path d="M8 15c2-4 5-6 9-6"/></svg>`,
      panelTitle: "Shader · Ouro",
      values: {
        materialColor: "#D4AF37",
        metallic: 1.0,
        roughness: 0.24,
        rustAmount: 0.0,
        patinaAmount: 0.0,
        anodizeHeat: 0.04,
        porosity: 0.02,
        fingerprints: 0.22,
        relief: 0.20,
        patternScale: 1.2,
        patternX: 0.0,
        patternY: 0.0,
        patternRotation: 15,
        brushDirection: 15,
        variation: 0.18,
        edgeWear: 0.22,
        scratches: 0.25,
        dirt: 0.05,
      },
    },
    shCopper: {
      label: "Cobre",
      description: "Cobre avermelhado com pátina/verdete nas cavidades, oxidação progressiva e escovação suave.",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#B87333"/><path d="m7 14 10-4"/></svg>`,
      panelTitle: "Shader · Cobre",
      values: {
        materialColor: "#B87333",
        metallic: 0.95,
        roughness: 0.32,
        rustAmount: 0.14,
        patinaAmount: 0.28,
        anodizeHeat: 0.10,
        porosity: 0.08,
        fingerprints: 0.16,
        relief: 0.40,
        patternScale: 1.35,
        patternX: 0.0,
        patternY: 0.0,
        patternRotation: 20,
        brushDirection: 20,
        variation: 0.35,
        edgeWear: 0.45,
        scratches: 0.35,
        dirt: 0.18,
      },
    },
    shAnodizedAluminum: {
      label: "Alumínio anodizado",
      description: "Superfície anodizada fosco-acetinada com película óxida, micro-porosidade e bordas gastas.",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#7D858E"/><path d="M7 9h10M7 15h10"/></svg>`,
      panelTitle: "Shader · Alumínio anodizado",
      values: {
        materialColor: "#7D858E",
        metallic: 0.88,
        roughness: 0.48,
        rustAmount: 0.04,
        patinaAmount: 0.0,
        anodizeHeat: 0.42,
        porosity: 0.25,
        fingerprints: 0.14,
        relief: 0.28,
        patternScale: 1.6,
        patternX: 0.0,
        patternY: 0.0,
        patternRotation: 0,
        brushDirection: 0,
        variation: 0.30,
        edgeWear: 0.55,
        scratches: 0.30,
        dirt: 0.15,
      },
    },
    shCastIron: {
      label: "Ferro fundido",
      description: "Ferro escuro granulado com micro-porosidade profunda, oxidação/ferrugem e relevo bruto.",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#4A4542"/><path d="m8 9 3 1-1 4m5-6 2 2-1 2"/></svg>`,
      panelTitle: "Shader · Ferro fundido",
      values: {
        materialColor: "#4A4542",
        metallic: 0.78,
        roughness: 0.72,
        rustAmount: 0.52,
        patinaAmount: 0.0,
        anodizeHeat: 0.05,
        porosity: 0.68,
        fingerprints: 0.05,
        relief: 0.78,
        patternScale: 1.5,
        patternX: 0.25,
        patternY: -0.10,
        patternRotation: 45,
        brushDirection: 35,
        variation: 0.75,
        edgeWear: 0.65,
        scratches: 0.20,
        dirt: 0.45,
      },
    },
  };

  const VARIANT_IDS = Object.keys(METAL_PRESETS);
  const DEFAULT_VARIANT_ID = "shBrushedSteel";
  const DEFAULTS = { ...METAL_PRESETS[DEFAULT_VARIANT_ID].values };

  const CONTROLS = [
    { id: "materialColor", label: "Cor Base", type: "color", initial: DEFAULTS.materialColor, group: "Superfície" },
    { id: "metallic", label: "Metallicidade", min: 0, max: 1, step: 0.01, initial: DEFAULTS.metallic, group: "Superfície" },
    { id: "roughness", label: "Rugosidade", min: 0, max: 1, step: 0.01, initial: DEFAULTS.roughness, group: "Superfície" },
    { id: "relief", label: "Relevo", min: 0, max: 1, step: 0.01, initial: DEFAULTS.relief, group: "Superfície" },

    { id: "rustAmount", label: "Oxidação / Ferrugem", min: 0, max: 1, step: 0.01, initial: DEFAULTS.rustAmount, group: "Efeitos" },
    { id: "patinaAmount", label: "Pátina / Verdete", min: 0, max: 1, step: 0.01, initial: DEFAULTS.patinaAmount, group: "Efeitos" },
    { id: "anodizeHeat", label: "Anodização / Têmpera", min: 0, max: 1, step: 0.01, initial: DEFAULTS.anodizeHeat, group: "Efeitos" },
    { id: "porosity", label: "Micro-porosidade", min: 0, max: 1, step: 0.01, initial: DEFAULTS.porosity, group: "Efeitos" },
    { id: "fingerprints", label: "Manchas de uso / Óleo", min: 0, max: 1, step: 0.01, initial: DEFAULTS.fingerprints, group: "Efeitos" },

    { id: "brushDirection", label: "Direção da escovação", min: -180, max: 180, step: 1, initial: DEFAULTS.brushDirection, unit: "°", group: "Mapeamento" },
    { id: "patternRotation", label: "Rotação", min: -180, max: 180, step: 1, initial: DEFAULTS.patternRotation, unit: "°", group: "Mapeamento" },
    { id: "patternScale", label: "Escala", min: 0.25, max: 3, step: 0.01, initial: DEFAULTS.patternScale, group: "Mapeamento" },
    { id: "patternX", label: "Posição X", min: -1, max: 1, step: 0.01, initial: DEFAULTS.patternX, group: "Mapeamento" },
    { id: "patternY", label: "Posição Y", min: -1, max: 1, step: 0.01, initial: DEFAULTS.patternY, group: "Mapeamento" },
    { id: "variation", label: "Variação", min: 0, max: 1, step: 0.01, initial: DEFAULTS.variation, group: "Mapeamento" },

    { id: "scratches", label: "Riscos finos (Scratches)", min: 0, max: 1, step: 0.01, initial: DEFAULTS.scratches, group: "Detalhes" },
    { id: "edgeWear", label: "Desgaste de borda (Edge Wear)", min: 0, max: 1, step: 0.01, initial: DEFAULTS.edgeWear, group: "Detalhes" },
    { id: "dirt", label: "Sujeira", min: 0, max: 1, step: 0.01, initial: DEFAULTS.dirt, group: "Detalhes" },
  ];

  window.Robles3DToolFamilies = window.Robles3DToolFamilies || {};
  if (!Array.isArray(window.Robles3DToolFamilies.renderizacao)) {
    window.Robles3DToolFamilies.renderizacao = [];
  }
  const familyDef = {
    id: TOOL_ID,
    label: "Metais",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M7 12h10"/></svg>`,
    variants: VARIANT_IDS.map((id) => ({
      id,
      label: METAL_PRESETS[id].label,
      icon: METAL_PRESETS[id].icon,
    })),
  };
  if (!window.Robles3DToolFamilies.renderizacao.some((item) => item.id === TOOL_ID)) {
    window.Robles3DToolFamilies.renderizacao.unshift(familyDef);
  }

  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls["3d"] = window.RoblesStageControls["3d"] || {};
  const existingControls = window.RoblesStageControls["3d"].renderizacao || [];
  const panelTitles = Object.fromEntries(VARIANT_IDS.map((id) => [id, METAL_PRESETS[id].panelTitle]));
  CONTROLS.forEach((ctrl) => {
    ctrl.panelTitle = panelTitles;
    ctrl.preview = "material";
    if (!existingControls.some((item) => item.id === ctrl.id)) {
      existingControls.push(ctrl);
    }
  });
  window.RoblesStageControls["3d"].renderizacao = existingControls;

  const viewState = {
    rotX: -0.35,
    rotY: 0.55,
    dragging: false,
    lastX: 0,
    lastY: 0,
    activeGroup: "Superfície",
    panelOpen: false,
  };

  const getCore = () => window.RoblesCore || window.RoblesStudio;

  function resolveVariantId(core) {
    const chosen = core?.getToolContext?.("3d", "renderizacao")?.secondaryToolId;
    return chosen && METAL_PRESETS[chosen] ? chosen : DEFAULT_VARIANT_ID;
  }

  function applyPresetToContext(core, variantId) {
    const preset = METAL_PRESETS[variantId] || METAL_PRESETS[DEFAULT_VARIANT_ID];
    const toolCtx = core?.getToolContext?.("3d", "renderizacao");
    if (!toolCtx) return;
    toolCtx.sliderValues = {
      ...(toolCtx.sliderValues || {}),
      ...preset.values,
    };
  }

  function hexToRgb01(hex) {
    const clean = String(hex || DEFAULTS.materialColor).replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.padEnd(6, "0");
    const num = parseInt(full, 16) || 0xb6bec4;
    return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
  }

  function readParams(core, variantId) {
    const presetVals = (METAL_PRESETS[variantId] || METAL_PRESETS[DEFAULT_VARIANT_ID]).values;
    const saved = core?.getToolContext?.("3d", "renderizacao")?.sliderValues || {};

    return {
      materialColor: typeof saved.materialColor === "string" ? saved.materialColor : presetVals.materialColor,
      metallic: Number.isFinite(saved.metallic) ? saved.metallic : presetVals.metallic,
      roughness: Number.isFinite(saved.roughness) ? saved.roughness : presetVals.roughness,
      rustAmount: Number.isFinite(saved.rustAmount) ? saved.rustAmount : presetVals.rustAmount,
      patinaAmount: Number.isFinite(saved.patinaAmount) ? saved.patinaAmount : presetVals.patinaAmount,
      anodizeHeat: Number.isFinite(saved.anodizeHeat) ? saved.anodizeHeat : presetVals.anodizeHeat,
      porosity: Number.isFinite(saved.porosity) ? saved.porosity : presetVals.porosity,
      fingerprints: Number.isFinite(saved.fingerprints) ? saved.fingerprints : presetVals.fingerprints,
      relief: Number.isFinite(saved.relief) ? saved.relief : presetVals.relief,
      brushDirection: Number.isFinite(saved.brushDirection) ? saved.brushDirection : presetVals.brushDirection,
      patternRotation: Number.isFinite(saved.patternRotation) ? saved.patternRotation : presetVals.patternRotation,
      patternScale: Number.isFinite(saved.patternScale) ? saved.patternScale : presetVals.patternScale,
      patternX: Number.isFinite(saved.patternX) ? saved.patternX : presetVals.patternX,
      patternY: Number.isFinite(saved.patternY) ? saved.patternY : presetVals.patternY,
      variation: Number.isFinite(saved.variation) ? saved.variation : presetVals.variation,
      scratches: Number.isFinite(saved.scratches) ? saved.scratches : presetVals.scratches,
      edgeWear: Number.isFinite(saved.edgeWear) ? saved.edgeWear : presetVals.edgeWear,
      dirt: Number.isFinite(saved.dirt) ? saved.dirt : presetVals.dirt,
    };
  }

  function formatPtNumber(val, step = 0.01) {
    if (!Number.isFinite(val)) return "0";
    if (step >= 1) return String(Math.round(val));
    return Number(val.toFixed(2)).toString().replace(".", ",");
  }

  function parsePtNumber(str, fallback = 0) {
    if (typeof str === "number") return Number.isFinite(str) ? str : fallback;
    const n = parseFloat(String(str ?? "").trim().replace(",", "."));
    return Number.isFinite(n) ? n : fallback;
  }

  // =========================================================================
  // MOTOR WEBGL2 (GLSL) PARA RENDERIZAÇÃO RÁPIDA E NÍTIDA NA GPU
  // =========================================================================
  const glCanvas = document.createElement("canvas");
  const gl = glCanvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: false });

  const VS_SRC = `#version 300 es
  in vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }`;

  const FS_SRC = `#version 300 es
  precision highp float;

  out vec4 fragColor;

  uniform vec2 uResolution;
  uniform vec2 uRot;
  uniform vec3 uBaseColor;
  uniform float uMetallic;
  uniform float uRoughness;
  uniform float uRustAmount;
  uniform float uPatinaAmount;
  uniform float uAnodizeHeat;
  uniform float uPorosity;
  uniform float uFingerprints;
  uniform float uRelief;
  uniform float uBrushDir;
  uniform float uPatternScale;
  uniform vec2 uPatternOffset;
  uniform float uPatternRot;
  uniform float uVariation;
  uniform float uEdgeWear;
  uniform float uScratches;
  uniform float uDirt;
  uniform float uSphereMode;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x),
        f.y
      ),
      mix(
        mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.05 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  float sdRoundBox(vec3 p, vec3 b, float r) {
    vec3 q = abs(p) - b;
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
  }

  float mapScene(vec3 p) {
    if (uSphereMode > 0.5) {
      return length(p) - 1.05;
    }
    p.xz *= rot2(uRot.y);
    p.yz *= rot2(uRot.x);
    return sdRoundBox(p, vec3(0.72, 0.88, 0.24), 0.08);
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0012, 0.0);
    return normalize(vec3(
      mapScene(p + e.xyy) - mapScene(p - e.xyy),
      mapScene(p + e.yxy) - mapScene(p - e.yxy),
      mapScene(p + e.yyx) - mapScene(p - e.yyx)
    ));
  }

  vec3 sampleHDRI(vec3 r, float rough) {
    float h = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 sky = mix(vec3(0.10, 0.09, 0.08), vec3(0.38, 0.45, 0.58), pow(h, 1.2));
    float horizon = exp(-pow((r.y + 0.02) / (0.09 + rough * 0.3), 2.0));
    sky += vec3(0.45, 0.42, 0.36) * horizon;

    vec3 keyDir = normalize(vec3(-0.58, 0.66, 0.48));
    float sharp = pow(1.0 - clamp(rough, 0.0, 1.0), 2.0);
    float keySpec = pow(max(dot(r, keyDir), 0.0), mix(6.0, 84.0, sharp)) * mix(0.4, 2.5, sharp);

    vec3 rimDir = normalize(vec3(0.75, 0.24, 0.60));
    float rimSpec = pow(max(dot(r, rimDir), 0.0), mix(4.0, 48.0, sharp)) * mix(0.25, 1.35, sharp);

    return sky + vec3(1.0, 0.98, 0.95) * keySpec + vec3(1.0, 0.82, 0.62) * rimSpec;
  }

  vec3 heatTint(float t) {
    vec3 c1 = vec3(0.48, 0.36, 0.18);
    vec3 c2 = vec3(0.38, 0.22, 0.52);
    vec3 c3 = vec3(0.18, 0.38, 0.62);
    return mix(mix(c1, c2, smoothstep(0.0, 0.5, t)), c3, smoothstep(0.5, 1.0, t));
  }

  void evalSurface(
    vec3 lp,
    out float heightVal,
    out float rustMask,
    out float patinaMask,
    out float heatMask,
    out float poreMask,
    out float oilMask,
    out float scratchMask,
    out float dirtMask,
    out float brushVal,
    out float macroN,
    out float pitN
  ) {
    vec2 uv = lp.xy * uPatternScale + uPatternOffset;
    uv *= rot2(radians(uPatternRot));
    vec3 np = vec3(uv, lp.z * uPatternScale) * 2.3 + vec3(uVariation * 9.0);

    macroN = fbm(np);
    pitN = fbm(np * 4.5 + vec3(4.2, -2.1, 1.7));

    // Escovação direcional
    vec2 bUv = (lp.xy * uPatternScale + uPatternOffset) * rot2(radians(uBrushDir));
    brushVal = fbm(vec3(bUv.x * 3.0, bUv.y * 28.0, lp.z * 3.0 + uVariation * 4.0));

    // Desgaste de borda (Edge Wear)
    float edgeDist = length(lp.xy);
    float edgeMask = smoothstep(0.52, 0.96, edgeDist) * uEdgeWear;

    // Oxidação / Ferrugem
    float rustField = macroN * 0.65 + pitN * 0.35 + edgeMask * 0.25;
    float rustThresh = 1.04 - uRustAmount * 0.98;
    rustMask = uRustAmount <= 0.001 ? 0.0 : smoothstep(rustThresh - 0.1, rustThresh + 0.1, rustField);

    // Pátina / Verdete (concentra-se em cavidades e transições)
    float patinaField = (1.0 - macroN) * 0.55 + pitN * 0.45 + (1.0 - edgeMask) * 0.12;
    float patinaThresh = 1.03 - uPatinaAmount * 0.96;
    patinaMask = uPatinaAmount <= 0.001 ? 0.0 : smoothstep(patinaThresh - 0.1, patinaThresh + 0.1, patinaField);

    // Anodização / Têmpera térmica
    float heatN = fbm(np * 1.4 + vec3(2.8, 5.1, -1.9));
    heatMask = uAnodizeHeat * smoothstep(0.25, 0.85, heatN);

    // Micro-porosidade
    float grainN = noise3(vec3(uv * 34.0, lp.z * 34.0 + uVariation * 17.0));
    float porePit = smoothstep(0.58, 0.88, pitN);
    poreMask = uPorosity * mix(grainN, porePit, 0.55);

    // Manchas de uso / Oleosidade
    float oilN = fbm(vec3(uv * 2.1 + vec2(3.7, -2.4), lp.z * 1.6));
    float smudge = smoothstep(0.50, 0.72, oilN) * (1.0 - smoothstep(0.72, 0.92, oilN));
    oilMask = uFingerprints * clamp(smudge * 2.2, 0.0, 1.0);

    // Riscos finos (Scratches)
    float sA = fbm(vec3(uv.x * 16.0 + uv.y * 2.0, uv.y * 3.5, lp.z * 2.0));
    float sB = fbm(vec3(uv.x * 3.0, uv.y * 18.0 - uv.x * 2.5, lp.z * 2.0 + 5.0));
    float scratchRaw = max(smoothstep(0.68, 0.76, sA), smoothstep(0.70, 0.78, sB) * 0.8);
    scratchMask = scratchRaw * uScratches * (1.0 - max(rustMask, patinaMask) * 0.75);

    // Sujeira
    float dirtN = fbm(np * 2.0 - vec3(6.4, 3.1, 0.0));
    dirtMask = smoothstep(0.48, 0.86, dirtN) * uDirt;

    float brushBump = (brushVal - 0.5) * 0.24;
    float rustBump = rustMask * (0.5 + (pitN - 0.5) * 1.1);
    float patinaBump = patinaMask * (0.35 + (pitN - 0.5) * 0.7);
    float poreBump = -poreMask * 0.55;
    float scratchBump = -scratchMask * 0.45;
    heightVal = (rustBump + patinaBump + poreBump + scratchBump + brushBump + (pitN - 0.5) * 0.1) * uRelief;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
    uv.y = -uv.y;

    float camZ = uSphereMode > 0.5 ? 2.45 : 2.85;
    float camY = uSphereMode > 0.5 ? 0.0 : -0.06;
    vec3 ro = vec3(0.0, camY, camZ);
    vec3 rd = normalize(vec3(uv * 1.25, -1.0));

    float t = 0.0;
    bool hit = false;
    for (int i = 0; i < 72; i++) {
      vec3 p = ro + rd * t;
      float d = mapScene(p);
      if (d < 0.001) {
        hit = true;
        break;
      }
      t += d;
      if (t > 8.0) break;
    }

    if (!hit) {
      fragColor = vec4(0.0);
      return;
    }

    vec3 p = ro + rd * t;
    vec3 n0 = calcNormal(p);

    vec3 lp = uSphereMode > 0.5 ? n0 : p;
    if (uSphereMode <= 0.5) {
      lp.xz *= rot2(uRot.y);
      lp.yz *= rot2(uRot.x);
    }

    float h0, rustM, patinaM, heatM, poreM, oilM, scratchM, dirtM, brushV, macroN, pitN;
    float hx, hy;
    float eps = 0.008;
    evalSurface(lp, h0, rustM, patinaM, heatM, poreM, oilM, scratchM, dirtM, brushV, macroN, pitN);
    float dummy;
    evalSurface(lp + vec3(eps, 0.0, 0.0), hx, dummy, dummy, dummy, dummy, dummy, dummy, dummy, dummy, dummy, dummy);
    evalSurface(lp + vec3(0.0, eps, 0.0), hy, dummy, dummy, dummy, dummy, dummy, dummy, dummy, dummy, dummy, dummy);

    vec3 n = normalize(n0 - vec3((hx - h0) / eps, (hy - h0) / eps, 0.0) * 0.012);

    vec3 linearBase = pow(uBaseColor, vec3(2.2));
    float brushShade = mix(0.88, 1.12, brushV);
    vec3 metalBase = linearBase * brushShade * (1.0 - poreM * 0.28);

    // Anodização / Têmpera sobre a base metálica
    vec3 anodized = mix(metalBase, metalBase * heatTint(macroN) * 1.45, heatM * 0.65);

    vec3 rustCol = mix(
      mix(vec3(0.16, 0.045, 0.015), vec3(0.44, 0.12, 0.03), clamp(macroN * 0.65 + pitN * 0.35, 0.0, 1.0)),
      vec3(0.68, 0.24, 0.055),
      pitN * 0.6
    );

    vec3 patinaCol = mix(
      vec3(0.07, 0.24, 0.21),
      vec3(0.24, 0.56, 0.48),
      clamp(macroN * 0.5 + pitN * 0.5, 0.0, 1.0)
    );

    vec3 metalCol = mix(anodized, vec3(0.95), scratchM * 0.55);

    float edgeDist = length(lp.xy);
    float edgeMask = smoothstep(0.52, 0.96, edgeDist) * uEdgeWear;

    float oxideCoverage = clamp(max(rustM, patinaM), 0.0, 1.0);
    float effMet = clamp(
      uMetallic * (1.0 - oxideCoverage * 0.92) * (1.0 - dirtM * 0.45) * (1.0 - oilM * 0.28),
      0.0,
      1.0
    );
    float effRough = clamp(
      mix(uRoughness, 0.88 + pitN * 0.08, oxideCoverage)
        + (brushV - 0.5) * 0.14
        + poreM * 0.22
        + oilM * 0.18
        - edgeMask * 0.12
        + dirtM * 0.15,
      0.06,
      1.0
    );

    vec3 albedo = mix(metalCol, rustCol, rustM);
    albedo = mix(albedo, patinaCol, patinaM);
    albedo = mix(albedo, albedo * 1.18 + vec3(0.04), edgeMask * 0.45);
    albedo = albedo * (1.0 - dirtM * 0.5) * (1.0 - oilM * 0.16);

    vec3 V = -rd;
    float NdotV = max(dot(n, V), 0.001);
    vec3 R = reflect(-V, n);

    vec3 F0 = mix(vec3(0.04), albedo, effMet);
    float fresnelTerm = pow(1.0 - NdotV, 5.0) * (1.0 - effRough * 0.7);
    vec3 F = F0 + (1.0 - F0) * fresnelTerm;

    vec3 envSpec = sampleHDRI(R, effRough);
    vec3 envDiff = sampleHDRI(n, 0.95);

    vec3 L1 = normalize(vec3(-0.55, 0.68, 0.48));
    float NdotL1 = max(dot(n, L1), 0.0);
    vec3 H1 = normalize(L1 + V);
    float specPow = mix(180.0, 8.0, effRough);
    float spec = pow(max(dot(n, H1), 0.0), specPow) * NdotL1 * (1.0 - effRough * 0.65);

    vec3 diffLight = albedo * (1.0 - effMet) * (NdotL1 * 1.1 + envDiff * 0.35);
    vec3 specLight = F * (envSpec * 1.1 + vec3(spec));

    vec3 color = diffLight + specLight;
    color = color / (1.0 + color);
    color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

    fragColor = vec4(color, 1.0);
  }`;

  let glProgram = null;
  let glUniforms = {};

  if (gl) {
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VS_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FS_SRC);
    glProgram = gl.createProgram();
    gl.attachShader(glProgram, vs);
    gl.attachShader(glProgram, fs);
    gl.linkProgram(glProgram);
    gl.useProgram(glProgram);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(glProgram, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    [
      "uResolution", "uRot", "uBaseColor", "uMetallic", "uRoughness",
      "uRustAmount", "uPatinaAmount", "uAnodizeHeat", "uPorosity", "uFingerprints",
      "uRelief", "uBrushDir", "uPatternScale", "uPatternOffset",
      "uPatternRot", "uVariation", "uEdgeWear", "uScratches", "uDirt",
      "uSphereMode",
    ].forEach((name) => {
      glUniforms[name] = gl.getUniformLocation(glProgram, name);
    });
  }

  function renderWebGL(widthPx, heightPx, params, sphereMode = false) {
    if (!gl || !glProgram) return null;
    const w = Math.max(2, Math.round(widthPx));
    const h = Math.max(2, Math.round(heightPx));
    if (glCanvas.width !== w || glCanvas.height !== h) {
      glCanvas.width = w;
      glCanvas.height = h;
    }

    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(glProgram);

    const [r, g, b] = hexToRgb01(params.materialColor);
    gl.uniform2f(glUniforms.uResolution, w, h);
    gl.uniform2f(glUniforms.uRot, viewState.rotX, viewState.rotY);
    gl.uniform3f(glUniforms.uBaseColor, r, g, b);
    gl.uniform1f(glUniforms.uMetallic, params.metallic);
    gl.uniform1f(glUniforms.uRoughness, params.roughness);
    gl.uniform1f(glUniforms.uRustAmount, params.rustAmount);
    gl.uniform1f(glUniforms.uPatinaAmount, params.patinaAmount);
    gl.uniform1f(glUniforms.uAnodizeHeat, params.anodizeHeat);
    gl.uniform1f(glUniforms.uPorosity, params.porosity);
    gl.uniform1f(glUniforms.uFingerprints, params.fingerprints);
    gl.uniform1f(glUniforms.uRelief, params.relief);
    gl.uniform1f(glUniforms.uBrushDir, params.brushDirection);
    gl.uniform1f(glUniforms.uPatternScale, params.patternScale);
    gl.uniform2f(glUniforms.uPatternOffset, params.patternX, params.patternY);
    gl.uniform1f(glUniforms.uPatternRot, params.patternRotation);
    gl.uniform1f(glUniforms.uVariation, params.variation);
    gl.uniform1f(glUniforms.uEdgeWear, params.edgeWear);
    gl.uniform1f(glUniforms.uScratches, params.scratches);
    gl.uniform1f(glUniforms.uDirt, params.dirt);
    gl.uniform1f(glUniforms.uSphereMode, sphereMode ? 1.0 : 0.0);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return glCanvas;
  }

  function drawSpherePreview(canvas, params) {
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;
    const rendered = renderWebGL(canvas.width, canvas.height, params, true);
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);
    if (rendered) {
      ctx2d.drawImage(rendered, 0, 0, canvas.width, canvas.height);
    }
  }

  function persistControlValue(core, id, value) {
    const toolCtx = core?.getToolContext?.("3d", "renderizacao");
    if (toolCtx) toolCtx.sliderValues[id] = value;
    if (typeof value === "number") {
      core?.setSliderValue?.("3d", "renderizacao", id, value);
    }
    core?.invalidateNode?.("l-param-base");
    core?.emit?.("render:request");
  }

  // =========================================================================
  // PAINEL VINCULADO AO controls.css (.tool-slider-panel) — FECHADO POR PADRÃO
  // =========================================================================
  function renderShaderPanel(container, core, variantId) {
    if (!container) return;
    const prevPanel = container.querySelector(`[${PANEL_ATTR}="true"]`);
    if (prevPanel) prevPanel.remove();

    const state = core?.state;
    const stage = state?.activeStageByArea?.["3d"] || "parametricos";
    if (state?.activeArea !== "3d" || stage !== "renderizacao") {
      viewState.panelOpen = false;
      return;
    }

    const preset = METAL_PRESETS[variantId] || METAL_PRESETS[DEFAULT_VARIANT_ID];
    const params = readParams(core, variantId);

    const panel = document.createElement("div");
    panel.className = viewState.panelOpen ? "tool-slider-panel is-expanded" : "tool-slider-panel";
    panel.setAttribute(PANEL_ATTR, "true");
    panel.setAttribute("aria-hidden", viewState.panelOpen ? "false" : "true");
    panel.addEventListener("click", (e) => e.stopPropagation());
    panel.addEventListener("pointerdown", (e) => e.stopPropagation());

    const previewWrap = document.createElement("div");
    previewWrap.className = "tool-material-preview";
    const sphereCanvas = document.createElement("canvas");
    sphereCanvas.width = 288;
    sphereCanvas.height = 288;
    drawSpherePreview(sphereCanvas, params);
    previewWrap.appendChild(sphereCanvas);
    panel.appendChild(previewWrap);

    const titleEl = document.createElement("div");
    titleEl.className = "tool-slider-title";
    titleEl.textContent = preset.panelTitle;
    panel.appendChild(titleEl);

    const tabsBar = document.createElement("div");
    tabsBar.className = "tool-slider-tabs";
    GROUPS.forEach((grp) => {
      const tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.className = `tool-slider-tab${viewState.activeGroup === grp ? " is-active" : ""}`;
      tabBtn.textContent = grp;
      tabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        viewState.activeGroup = grp;
        renderShaderPanel(container, core, variantId);
      });
      tabsBar.appendChild(tabBtn);
    });
    panel.appendChild(tabsBar);

    GROUPS.forEach((grp) => {
      const groupWrap = document.createElement("div");
      groupWrap.className = "tool-slider-group";
      if (grp !== viewState.activeGroup) groupWrap.hidden = true;

      CONTROLS
        .filter((c) => c.group === grp)
        .forEach((ctrl) => {
          const itemWrap = document.createElement("div");
          itemWrap.className = "tool-slider-control";

          const labelEl = document.createElement("label");
          labelEl.className = "tool-slider-label";
          labelEl.textContent = ctrl.label;
          if (ctrl.unit) {
            const unitEl = document.createElement("span");
            unitEl.className = "tool-slider-unit";
            unitEl.textContent = ctrl.unit;
            labelEl.appendChild(unitEl);
          }
          itemWrap.appendChild(labelEl);

          if (ctrl.type === "color") {
            const row = document.createElement("div");
            row.className = "tool-slider-color-row";

            const colorInput = document.createElement("input");
            colorInput.type = "color";
            colorInput.className = "tool-slider-color-input";
            colorInput.value = params[ctrl.id];

            const hexLabel = document.createElement("span");
            hexLabel.className = "tool-slider-color-value";
            hexLabel.textContent = String(params[ctrl.id]).toUpperCase();

            colorInput.addEventListener("input", () => {
              params[ctrl.id] = colorInput.value;
              hexLabel.textContent = colorInput.value.toUpperCase();
              persistControlValue(core, ctrl.id, colorInput.value);
              drawSpherePreview(sphereCanvas, params);
            });

            row.appendChild(colorInput);
            row.appendChild(hexLabel);
            itemWrap.appendChild(row);
          } else {
            const min = ctrl.min ?? 0;
            const max = ctrl.max ?? 1;
            const step = ctrl.step ?? 0.01;
            const currentVal = params[ctrl.id] ?? ctrl.initial ?? 0;
            const pct = ((currentVal - min) / Math.max(0.0001, max - min)) * 100;

            const row = document.createElement("div");
            row.className = "tool-slider-input-row";

            const rangeWrap = document.createElement("div");
            rangeWrap.className = "tool-slider-range-wrap";

            const segments = document.createElement("div");
            segments.className = "tool-slider-segments";
            segments.style.setProperty("--slider-progress", `${Math.max(0, Math.min(100, pct))}%`);

            const rangeInput = document.createElement("input");
            rangeInput.type = "range";
            rangeInput.className = "tool-slider-input";
            rangeInput.min = String(min);
            rangeInput.max = String(max);
            rangeInput.step = String(step);
            rangeInput.value = String(currentVal);

            const numInput = document.createElement("input");
            numInput.type = "text";
            numInput.inputMode = "decimal";
            numInput.className = "tool-slider-number";
            numInput.value = formatPtNumber(currentVal, step);

            const applyValue = (rawVal) => {
              const clamped = Math.max(min, Math.min(max, rawVal));
              const snapped = Number((Math.round(clamped / step) * step).toFixed(4));
              params[ctrl.id] = snapped;

              const nextPct = ((snapped - min) / Math.max(0.0001, max - min)) * 100;
              segments.style.setProperty("--slider-progress", `${Math.max(0, Math.min(100, nextPct))}%`);
              rangeInput.value = String(snapped);
              if (document.activeElement !== numInput) {
                numInput.value = formatPtNumber(snapped, step);
              }
              persistControlValue(core, ctrl.id, snapped);
              drawSpherePreview(sphereCanvas, params);
            };

            rangeInput.addEventListener("input", () => applyValue(parseFloat(rangeInput.value)));

            numInput.addEventListener("change", () => {
              applyValue(parsePtNumber(numInput.value, params[ctrl.id]));
              numInput.value = formatPtNumber(params[ctrl.id], step);
            });

            numInput.addEventListener("keydown", (e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                applyValue(parsePtNumber(numInput.value, params[ctrl.id]) + step);
                numInput.value = formatPtNumber(params[ctrl.id], step);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                applyValue(parsePtNumber(numInput.value, params[ctrl.id]) - step);
                numInput.value = formatPtNumber(params[ctrl.id], step);
              } else if (e.key === "Enter") {
                applyValue(parsePtNumber(numInput.value, params[ctrl.id]));
                numInput.value = formatPtNumber(params[ctrl.id], step);
                numInput.blur();
              }
            });

            rangeWrap.appendChild(segments);
            rangeWrap.appendChild(rangeInput);
            row.appendChild(rangeWrap);
            row.appendChild(numInput);
            itemWrap.appendChild(row);
          }

          groupWrap.appendChild(itemWrap);
        });

      panel.appendChild(groupWrap);
    });

    container.appendChild(panel);
  }

  function closeMetalPanel() {
    if (!viewState.panelOpen) return;
    viewState.panelOpen = false;
    syncHudPanel();
  }

  function syncHudPanel() {
    const core = getCore();
    const rightBar = document.querySelector(".hud-right");
    if (!rightBar) return;

    const existing = rightBar.querySelector(`[${PANEL_ATTR}="true"]`);
    const isRender3D =
      core?.state?.activeArea === "3d" &&
      (core?.state?.activeStageByArea?.["3d"] || "parametricos") === "renderizacao";

    if (!isRender3D) {
      viewState.panelOpen = false;
      if (existing) existing.remove();
      return;
    }

    renderShaderPanel(rightBar, core, resolveVariantId(core));
  }

  // =========================================================================
  // REGISTRO NO SISTEMA DE FERRAMENTAS 3D
  // =========================================================================
  window.Robles3DTools = window.Robles3DTools || [];
  const toolDefinition = {
    id: TOOL_ID,
    submodes: ["renderizacao"],
    label: "Metais",
    description: "Aço escovado, Ouro, Cobre, Alumínio anodizado e Ferro fundido em WebGL2.",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M7 12h10"/></svg>`,
    variants: VARIANT_IDS.map((variantId) => {
      const preset = METAL_PRESETS[variantId];
      return {
        id: variantId,
        label: preset.label,
        description: preset.description,
        icon: preset.icon,
        onAction: (ctx) => {
          applyPresetToContext(ctx.core, variantId);
          viewState.panelOpen = true;
          ctx.renderBars?.();
          syncHudPanel();
          ctx.sync?.();
        },
      };
    }),
    renderOverlay(ctx, context) {
      const state = context.core?.state;
      const stage = state?.activeStageByArea?.["3d"] || "parametricos";
      if (state?.activeArea !== "3d" || stage !== "renderizacao") return;

      const canvas = ctx.canvas;
      const dpr = window.devicePixelRatio || 1;
      const cssW = canvas.clientWidth || canvas.width / dpr || 600;
      const cssH = canvas.clientHeight || canvas.height / dpr || 420;
      const pxW = Math.round(cssW * dpr);
      const pxH = Math.round(cssH * dpr);

      const variantId = resolveVariantId(context.core);
      const params = readParams(context.core, variantId);

      const rendered = renderWebGL(pxW, pxH, params, false);
      if (!rendered) return;

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(rendered, 0, 0, pxW, pxH);
      ctx.restore();

      const rightBar = document.querySelector(".hud-right");
      if (rightBar && !rightBar.querySelector(`[${PANEL_ATTR}="true"]`)) {
        renderShaderPanel(rightBar, context.core, variantId);
      }
    },
    onPointerDown(x, y) {
      if (viewState.panelOpen) closeMetalPanel();
      viewState.dragging = true;
      viewState.lastX = x;
      viewState.lastY = y;
    },
    onPointerMove(x, y, context) {
      if (!viewState.dragging) return;
      viewState.rotY += (x - viewState.lastX) * 0.012;
      viewState.rotX += (y - viewState.lastY) * 0.012;
      viewState.lastX = x;
      viewState.lastY = y;
      context.sync?.();
    },
    onPointerUp() {
      viewState.dragging = false;
    },
  };

  const idx = window.Robles3DTools.findIndex((t) => t.id === TOOL_ID);
  if (idx >= 0) window.Robles3DTools[idx] = toolDefinition;
  else window.Robles3DTools.unshift(toolDefinition);

  window.Robles3DMaterials = window.Robles3DMaterials || {};
  window.Robles3DMaterials[TOOL_ID] = {
    id: TOOL_ID,
    defaults: { ...DEFAULTS },
    render(canvasOrCtx, rawParams = {}) {
      const canvas = canvasOrCtx?.canvas || canvasOrCtx;
      if (!canvas) return null;
      const size = 220;
      const out = renderWebGL(size, size, { ...DEFAULTS, ...rawParams }, true);
      if (!out) return null;
      const ctx2d = canvas.getContext("2d");
      if (ctx2d) {
        canvas.width = size;
        canvas.height = size;
        ctx2d.clearRect(0, 0, size, size);
        ctx2d.drawImage(out, 0, 0, size, size);
      }
      return canvas;
    },
  };

  const bindEvents = () => {
    const core = getCore();
    if (core && typeof core.on === "function") {
      core.on("ui:update", syncHudPanel);
      core.on("area:changed", () => {
        viewState.panelOpen = false;
        syncHudPanel();
      });
      core.on("stage:changed", () => {
        viewState.panelOpen = false;
        syncHudPanel();
      });
      core.on("tool:changed", syncHudPanel);
    }

    document.addEventListener("pointerdown", (e) => {
      if (!viewState.panelOpen) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      const insidePanel = target.closest(`[${PANEL_ATTR}="true"]`);
      const onVariantOrFamilyBtn = target.closest("[data-area-variant], [data-vec-variant], [data-3d-variant], [data-area-family], [data-vec-family], [data-3d-family]");
      if (!insidePanel && !onVariantOrFamilyBtn) {
        closeMetalPanel();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && viewState.panelOpen) {
        closeMetalPanel();
      }
    });

    syncHudPanel();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindEvents, { once: true });
  } else {
    bindEvents();
  }
})();
