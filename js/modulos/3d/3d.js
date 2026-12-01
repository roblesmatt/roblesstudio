(() => {
  const CORE = () => window.RoblesCore || window.RoblesStudio || null;

  // 1. Sub-Personas no canto superior direito exclusivas do módulo 3D (inicia em "parametricos")
  const D3_SUBMODES = [
    {
      id: "parametricos",
      label: "Paramétricos · Modelagem CAD & Medidas (SolidCraft)",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    },
    {
      id: "hardsurface",
      label: "Hard Surface · Modelagem Poligonal & Subdivisão (Valence3D)",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="3" y1="7" x2="21" y2="17"/><line x1="21" y1="7" x2="3" y2="17"/></svg>`,
    },
    {
      id: "escultura",
      label: "Escultura · Malha Orgânica & Pincéis (Nomad Sculpt)",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3c4.97 0 9 3.58 9 8 0 2.5-1.2 4.7-3.2 6.2-.8.6-1.3 1.5-1.3 2.5V21H7.5v-1.3c0-1-.5-1.9-1.3-2.5C4.2 15.7 3 13.5 3 11c0-4.42 4.03-8 9-8z"/><path d="M8 11c1.5-1.5 6.5-1.5 8 0"/></svg>`,
    },
    {
      id: "renderizacao",
      label: "Renderização · Ray-Tracing & Materiais PBR (Blender Cycles)",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>`,
    },
  ];

  // 2. Catálogo de Ferramentas Primárias (Esquerda) e Secundárias (Direita) por Sub-Modo
  const TOOL_FAMILIES_BY_SUBMODE = window.Robles3DToolFamilies;

  // =========================================================================
  // GERADORES DE MALHA 3D (Paramétricos, Hard Surface & Escultura)
  // =========================================================================
  function buildBoxMesh(w = 1.4, h = 1.68, d = 0.46) {
    const hw = w / 2, hh = h / 2, hd = d / 2;
    const verts = [
      [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
      [-hw, -hh, hd],  [hw, -hh, hd],  [hw, hh, hd],  [-hw, hh, hd],
    ];
    const faces = [
      [0, 1, 2, 3],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [2, 3, 7, 6],
      [0, 3, 7, 4],
      [1, 2, 6, 5],
    ];
    return { verts, faces };
  }

  function buildCylinderMesh(r = 0.65, h = 1.75, segs = 18) {
    const verts = [];
    const faces = [];
    const hh = h / 2;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      verts.push([Math.cos(a) * r, -hh, Math.sin(a) * r]);
      verts.push([Math.cos(a) * r, hh, Math.sin(a) * r]);
    }
    const topCap = [];
    const botCap = [];
    for (let i = 0; i < segs; i++) {
      const n = (i + 1) % segs;
      const t0 = i * 2, b0 = i * 2 + 1, t1 = n * 2, b1 = n * 2 + 1;
      faces.push([t0, t1, b1, b0]);
      topCap.push(t0);
      botCap.unshift(b0);
    }
    faces.push(topCap, botCap);
    return { verts, faces };
  }

  function buildSculptSphereMesh(r = 1.05, rings = 14, segs = 22) {
    const verts = [];
    const faces = [];
    for (let y = 0; y <= rings; y++) {
      const phi = (y / rings) * Math.PI;
      for (let x = 0; x <= segs; x++) {
        const theta = (x / segs) * Math.PI * 2;
        verts.push([
          -r * Math.cos(theta) * Math.sin(phi),
          r * Math.cos(phi),
          r * Math.sin(theta) * Math.sin(phi),
        ]);
      }
    }
    for (let y = 0; y < rings; y++) {
      for (let x = 0; x < segs; x++) {
        const a = y * (segs + 1) + x;
        const b = a + segs + 1;
        faces.push([a, b, b + 1, a + 1]);
      }
    }
    return { verts, faces };
  }

  function subdivideQuadMesh(mesh) {
    const newVerts = [...mesh.verts.map((v) => [...v])];
    const newFaces = [];
    const edgeMidCache = new Map();

    const getMid = (i1, i2) => {
      const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
      if (edgeMidCache.has(key)) return edgeMidCache.get(key);
      const v1 = newVerts[i1], v2 = newVerts[i2];
      const idx = newVerts.length;
      newVerts.push([(v1[0] + v2[0]) / 2, (v1[1] + v2[1]) / 2, (v1[2] + v2[2]) / 2]);
      edgeMidCache.set(key, idx);
      return idx;
    };

    mesh.faces.forEach((f) => {
      if (f.length === 4) {
        const [a, b, c, d] = f;
        const ab = getMid(a, b);
        const bc = getMid(b, c);
        const cd = getMid(c, d);
        const da = getMid(d, a);
        const centerIdx = newVerts.length;
        newVerts.push([
          (newVerts[a][0] + newVerts[b][0] + newVerts[c][0] + newVerts[d][0]) / 4,
          (newVerts[a][1] + newVerts[b][1] + newVerts[c][1] + newVerts[d][1]) / 4,
          (newVerts[a][2] + newVerts[b][2] + newVerts[c][2] + newVerts[d][2]) / 4,
        ]);
        newFaces.push([a, ab, centerIdx, da]);
        newFaces.push([ab, b, bc, centerIdx]);
        newFaces.push([centerIdx, bc, c, cd]);
        newFaces.push([da, centerIdx, cd, d]);
      } else {
        newFaces.push(f);
      }
    });
    return { verts: newVerts, faces: newFaces };
  }

  function parseObjText(text) {
    const verts = [];
    const faces = [];
    text.split(/\r?\n/).forEach((line) => {
      const parts = line.trim().split(/\s+/);
      if (parts[0] === "v" && parts.length >= 4) {
        verts.push([parseFloat(parts[1]) || 0, -(parseFloat(parts[2]) || 0), parseFloat(parts[3]) || 0]);
      } else if (parts[0] === "f" && parts.length >= 4) {
        const idx = parts.slice(1).map((tok) => parseInt(tok.split("/")[0], 10) - 1).filter((n) => n >= 0);
        if (idx.length >= 3) faces.push(idx);
      }
    });
    if (!verts.length) return buildBoxMesh();
    let maxAbs = 0.001;
    verts.forEach((v) => v.forEach((c) => { if (Math.abs(c) > maxAbs) maxAbs = Math.abs(c); }));
    const normVerts = verts.map((v) => v.map((c) => (c / maxAbs) * 1.35));
    return { verts: normVerts, faces: faces.slice(0, 2200) };
  }

  function exportMeshToObj(mesh, name = "robles-3d-model") {
    const lines = [`# Robles 3D Export - ${name}`];
    mesh.verts.forEach(([x, y, z]) => lines.push(`v ${x.toFixed(4)} ${(-y).toFixed(4)} ${z.toFixed(4)}`));
    mesh.faces.forEach((f) => lines.push(`f ${f.map((i) => i + 1).join(" ")}`));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    a.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.obj`;
    a.click();
  }

  // Buffer offscreen para o motor de Ray-Tracing (Renderização)
  const RT_W = 720;
  const RT_H = 520;
  const rtCanvas = document.createElement("canvas");
  rtCanvas.width = RT_W;
  rtCanvas.height = RT_H;
  const rtCtx = rtCanvas.getContext("2d");

  const DEFAULT_RENDER_ENGINE = {
    materialHex: "#8B4513",
    roughness: 0.62,
    metallic: 0.85,
    relief: 0.70,
    rustAmount: 0.45,
    edgeWear: 0.60,
    scratches: 0.30,
    dirt: 0.25,
    patternScale: 1.5,
    patternX: 0.25,
    patternY: -0.10,
    patternRotation: 45,
    variation: 0.80,
    metalColor: "#AEB7BA",
    materialPreset: "rust",
    hdri: "warm",
    highSamples: false,
    needsTrace: true,
  };

  const state = {
    submode: "parametricos", // Inicia sempre em "parametricos"
    activeFamilyBySubmode: {
      parametricos: "cadPrimitivesGroup",
      hardsurface: "hsSelectModeGroup",
      escultura: "scBrushesGroup",
      renderizacao: "rtMetalGroup",
    },
    activeVariantByFamily: {
      // Paramétricos
      cadPrimitivesGroup: "primSoapBar",
      cadExtrudeGroup: "cadExtrudePlus",
      cadTransformGroup: "cadScaleUp",
      cadIoGroup: "ioImportObj",
      // Hard Surface
      hsSelectModeGroup: "hsSelObject",
      hsSubdivGroup: "hsSubdivideMesh",
      hsDeformGroup: "hsTaperTop",
      // Escultura
      scBrushesGroup: "brushClay",
      scBaseClayGroup: "sculptSphereBase",
      scBrushSettingsGroup: "scRadiusUp",
      // Renderização
      rtEngineGroup: "rtTraceNow",
      rtShadersGroup: "shSageMatte",
      rtHdriGroup: "hdriStudioWarm",
      rtMetalGroup: "shRust",
    },
    modelName: "Sabonete Botânico 120g (70×84×23mm)",
    primitiveType: "soap",
    dimW: 1.4,
    dimH: 1.68,
    dimD: 0.46,
    scale: 1.0,
    offsetX: 0,
    offsetY: 0,
    globalTransformRotation: 0,
    globalTransformSkew: 0,
    flipH: false,
    flipV: false,
    edgeColor: "#3d2d2d",
    edgeWidth: 1.4,
    edgeStyle: "solid",
    annotations: [],
    selectedAnnotationId: null,
    globalSelectionTarget: "model",
    mesh: buildBoxMesh(1.4, 1.68, 0.46),
    debossSeven: true,
    rotX: -0.36,
    rotY: 0.54,
    wireframe: false,
    hsSelectMode: "object", // "object" | "faces" | "edges" | "vertices"
    // Escultura (Nomad Sculpt)
    sculpt: {
      brush: "brushClay",
      radius: 42,
      strength: 0.06,
      symmetryX: true,
    },
    // Renderização (Ray-Tracing Cycles)
    renderEngine: { ...DEFAULT_RENDER_ENGINE },
    isDragging: false,
    lastX: 0,
    lastY: 0,
  };

  function getFamilies() {
    return TOOL_FAMILIES_BY_SUBMODE[state.submode] || TOOL_FAMILIES_BY_SUBMODE.parametricos;
  }

  function getActiveFamily() {
    const list = getFamilies();
    const famId = state.activeFamilyBySubmode[state.submode];
    return list.find((f) => f.id === famId) || list[0];
  }

  function getActiveVariantForFamily(family) {
    const chosenId = state.activeVariantByFamily[family.id] || family.variants[0].id;
    return family.variants.find((v) => v.id === chosenId) || family.variants[0];
  }

  function syncWithCore() {
    const core = CORE();
    if (!core) return;
    if (typeof core.invalidateNode === "function") core.invalidateNode("l-3d-frame");
    if (typeof core.emit === "function") core.emit("render:request");
    if (typeof core.render === "function") core.render();
  }

  function set3DSubmode(submodeId) {
    if (!TOOL_FAMILIES_BY_SUBMODE[submodeId]) return;
    state.submode = submodeId;
    CORE()?.setActiveStage?.("3d", submodeId);
    const activeFamily = getActiveFamily();
    const activeVariant = activeFamily && getActiveVariantForFamily(activeFamily);
    if (activeFamily) {
      CORE()?.setToolSelection?.("3d", submodeId, "primary", activeFamily.id);
      if (activeVariant) CORE()?.setToolSelection?.("3d", submodeId, "secondary", activeVariant.id);
    }

    // Prepara a malha ideal ao entrar em Escultura ou Renderização
    if (submodeId === "escultura" && state.mesh.verts.length < 40) {
      state.mesh = buildSculptSphereMesh(1.05, 14, 22);
      state.modelName = "Bloco de Argila Esculpível (Nomad)";
      state.debossSeven = false;
    } else if (submodeId === "renderizacao") {
      state.renderEngine.needsTrace = true;
      runRayTracer();
    }

    const meta = D3_SUBMODES.find((m) => m.id === submodeId);
    CORE()?.recordHistory?.("3d", meta ? meta.label : submodeId);
    renderAll3DBars();
    syncWithCore();
  }

  function selectFamily(familyId) {
    const fam = getFamilies().find((f) => f.id === familyId);
    if (!fam) return;
    state.activeFamilyBySubmode[state.submode] = fam.id;
    CORE()?.setToolSelection?.("3d", state.submode, "primary", fam.id);
    const activeVariant = getActiveVariantForFamily(fam);
    if (activeVariant) {
      CORE()?.setToolSelection?.("3d", state.submode, "secondary", activeVariant.id);
    }
    if (fam.id === "rtMetalGroup") {
      selectVariant(activeVariant.id);
      return;
    }
    renderAll3DBars();
    syncWithCore();
  }

  function selectVariant(variantId) {
    const fam = getActiveFamily();
    const variant = fam.variants.find((v) => v.id === variantId);
    if (!variant) return;

    state.activeVariantByFamily[fam.id] = variant.id;
    if (CORE()?.getToolContext?.("3d", state.submode)?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("3d", state.submode, "primary", fam.id);
    }
    CORE()?.setToolSelection?.("3d", state.submode, "secondary", variant.id);

    // 1. PARAMÉTRICOS (SolidCraft)
    if (variantId === "primSoapBar") {
      state.primitiveType = "soap";
      state.modelName = "Sabonete Botânico 120g (70×84×23mm)";
      state.dimW = 1.4; state.dimH = 1.68; state.dimD = 0.46;
      state.debossSeven = true;
      state.mesh = buildBoxMesh(1.4, 1.68, 0.46);
    } else if (variantId === "primCardBox") {
      state.primitiveType = "box";
      state.modelName = "Caixa Cartão (73×87×23mm)";
      state.dimW = 1.46; state.dimH = 1.74; state.dimD = 0.5;
      state.debossSeven = false;
      state.mesh = buildBoxMesh(1.46, 1.74, 0.5);
    } else if (variantId === "primCube") {
      state.primitiveType = "cube";
      state.modelName = "Cubo Paramétrico (60×60×60mm)";
      state.dimW = 1.3; state.dimH = 1.3; state.dimD = 1.3;
      state.debossSeven = false;
      state.mesh = buildBoxMesh(1.3, 1.3, 1.3);
    } else if (variantId === "primCylinder") {
      state.primitiveType = "cylinder";
      state.modelName = "Frasco Cilíndrico 100ml";
      state.debossSeven = false;
      state.mesh = buildCylinderMesh(0.65, 1.75, 18);
    } else if (variantId === "cadExtrudePlus") {
      state.dimD = Math.min(2.2, +(state.dimD + 0.18).toFixed(2));
      state.mesh = buildBoxMesh(state.dimW, state.dimH, state.dimD);
    } else if (variantId === "cadExtrudeMinus") {
      state.dimD = Math.max(0.2, +(state.dimD - 0.16).toFixed(2));
      state.mesh = buildBoxMesh(state.dimW, state.dimH, state.dimD);
    } else if (variantId === "cadEdgeFillet") {
      state.mesh = subdivideQuadMesh(state.mesh);
      state.mesh.verts = state.mesh.verts.map(([x, y, z]) => [x * 0.94, y * 0.94, z * 0.94]);
    } else if (variantId === "cadDebossSeven") {
      state.debossSeven = !state.debossSeven;
    } else if (variantId === "cadScaleUp") {
      state.scale = Math.min(2.2, +(state.scale + 0.12).toFixed(2));
    } else if (variantId === "cadScaleDown") {
      state.scale = Math.max(0.45, +(state.scale - 0.12).toFixed(2));
    } else if (variantId === "cadResetView") {
      state.scale = 1.0;
      state.rotX = -0.36;
      state.rotY = 0.54;
    } else if (variantId === "ioImportObj") {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".obj,.stl,.glb,.gltf";
      inp.onchange = async () => {
        const file = inp.files?.[0];
        if (!file) return;
        state.modelName = file.name;
        state.debossSeven = false;
        if (file.name.toLowerCase().endsWith(".obj")) {
          const txt = await file.text();
          state.mesh = parseObjText(txt);
        } else {
          state.mesh = buildBoxMesh(1.45, 1.45, 0.75);
        }
        syncWithCore();
      };
      inp.click();
    } else if (variantId === "ioExportObj") {
      exportMeshToObj(state.mesh, state.modelName);
    }

    // 2. HARD SURFACE (Valence3D)
    if (variantId === "hsSelObject") state.hsSelectMode = "object";
    else if (variantId === "hsSelFaces") state.hsSelectMode = "faces";
    else if (variantId === "hsSelEdges") state.hsSelectMode = "edges";
    else if (variantId === "hsSelVertices") state.hsSelectMode = "vertices";
    else if (variantId === "hsSubdivideMesh") {
      if (state.mesh.faces.length < 600) {
        state.mesh = subdivideQuadMesh(state.mesh);
      }
    } else if (variantId === "hsBevelPoly") {
      state.mesh = subdivideQuadMesh(state.mesh);
      state.mesh.verts = state.mesh.verts.map(([x, y, z]) => [x * 0.92, y * 0.95, z * 0.92]);
    } else if (variantId === "hsToggleWire") {
      state.wireframe = !state.wireframe;
    } else if (variantId === "hsTaperTop") {
      state.mesh.verts = state.mesh.verts.map(([x, y, z]) => {
        const factor = y < 0 ? 0.82 : 1.04;
        return [x * factor, y, z * factor];
      });
    } else if (variantId === "hsTwistMesh") {
      state.mesh.verts = state.mesh.verts.map(([x, y, z]) => {
        const ang = y * 0.35;
        return [x * Math.cos(ang) - z * Math.sin(ang), y, x * Math.sin(ang) + z * Math.cos(ang)];
      });
    } else if (variantId === "hsResetTopo") {
      state.mesh = buildBoxMesh(1.4, 1.68, 0.46);
    }

    // 3. ESCULTURA (Nomad Sculpt)
    if (["brushClay", "brushInflate", "brushCarve", "brushSmooth"].includes(variantId)) {
      state.sculpt.brush = variantId;
    } else if (variantId === "sculptSphereBase") {
      state.mesh = buildSculptSphereMesh(1.05, 14, 22);
      state.modelName = "Esfera de Argila (Nomad Sculpt)";
    } else if (variantId === "sculptSoapOrganic") {
      state.mesh = subdivideQuadMesh(subdivideQuadMesh(buildBoxMesh(1.4, 1.68, 0.48)));
      state.modelName = "Barra Orgânica Esculpível";
    } else if (variantId === "scRadiusUp") {
      state.sculpt.radius = Math.min(90, state.sculpt.radius + 12);
    } else if (variantId === "scRadiusDown") {
      state.sculpt.radius = Math.max(16, state.sculpt.radius - 12);
    } else if (variantId === "scSymmetryToggle") {
      state.sculpt.symmetryX = !state.sculpt.symmetryX;
    }

    // 4. RENDERIZAÇÃO (Ray-Tracing Blender Cycles)
    if (variantId === "rtTraceNow") {
      state.renderEngine.needsTrace = true;
      runRayTracer();
    } else if (variantId === "rtToggleSamples") {
      state.renderEngine.highSamples = !state.renderEngine.highSamples;
      runRayTracer();
    } else if (variantId === "rtExportRenderPng") {
      runRayTracer();
      const a = document.createElement("a");
      a.href = rtCanvas.toDataURL("image/png");
      a.download = "robles-cycles-raytrace.png";
      a.click();
    } else if (variantId === "shMetal") {
      state.renderEngine.materialPreset = "metal";
      state.renderEngine.materialHex = state.renderEngine.metalColor;
      state.renderEngine.roughness = 0.24;
      state.renderEngine.metallic = 1;
      state.renderEngine.rustAmount = 0;
      runRayTracer();
    } else if (variantId === "shRust") {
      state.renderEngine.materialPreset = "rust";
      state.renderEngine.materialHex = "#8B4513";
      state.renderEngine.metallic = 0.85;
      state.renderEngine.roughness = 0.62;
      state.renderEngine.rustAmount = 0.45;
      state.renderEngine.relief = 0.70;
      state.renderEngine.edgeWear = 0.60;
      state.renderEngine.scratches = 0.30;
      state.renderEngine.dirt = 0.25;
      state.renderEngine.patternScale = 1.5;
      state.renderEngine.patternX = 0.25;
      state.renderEngine.patternY = -0.10;
      state.renderEngine.patternRotation = 45;
      state.renderEngine.variation = 0.80;
      runRayTracer();
    } else if (variantId === "shSageMatte") {
      state.renderEngine.materialPreset = "standard";
      state.renderEngine.materialHex = "#84987E";
      state.renderEngine.roughness = 0.72;
      state.renderEngine.metallic = 0.05;
      runRayTracer();
    } else if (variantId === "shAmberGlass") {
      state.renderEngine.materialPreset = "standard";
      state.renderEngine.materialHex = "#7A4824";
      state.renderEngine.roughness = 0.12;
      state.renderEngine.metallic = 0.25;
      runRayTracer();
    } else if (variantId === "shApothecaryBeige") {
      state.renderEngine.materialPreset = "standard";
      state.renderEngine.materialHex = "#CEC8B8";
      state.renderEngine.roughness = 0.55;
      state.renderEngine.metallic = 0.1;
      runRayTracer();
    } else if (variantId === "shBrushedGold") {
      state.renderEngine.materialPreset = "standard";
      state.renderEngine.materialHex = "#C9A25B";
      state.renderEngine.roughness = 0.22;
      state.renderEngine.metallic = 0.88;
      runRayTracer();
    } else if (variantId === "hdriStudioWarm") {
      state.renderEngine.hdri = "warm";
      runRayTracer();
    } else if (variantId === "hdriDramaticNoir") {
      state.renderEngine.hdri = "noir";
      runRayTracer();
    } else if (variantId === "rtCameraTurntable") {
      state.rotY += Math.PI / 6;
      runRayTracer();
    }

    CORE()?.recordHistory?.("3d", `${fam.label} → ${variant.label}`);
    renderAll3DBars();
    syncWithCore();
  }

  // =========================================================================
  // MOTOR DE RAY-TRACING POR SOFTWARE (Blender Cycles Style)
  // =========================================================================
  function hexToRgb(hex) {
    const num = parseInt(hex.replace("#", ""), 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function hashNoise(x, y, z) {
    const value = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return value - Math.floor(value);
  }

  function smoothNoise(x, y, z) {
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
    const fx = x - ix, fy = y - iy, fz = z - iz;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const sz = fz * fz * (3 - 2 * fz);
    const mix = (a, b, amount) => a + (b - a) * amount;
    const a = mix(hashNoise(ix, iy, iz), hashNoise(ix + 1, iy, iz), sx);
    const b = mix(hashNoise(ix, iy + 1, iz), hashNoise(ix + 1, iy + 1, iz), sx);
    const c = mix(hashNoise(ix, iy, iz + 1), hashNoise(ix + 1, iy, iz + 1), sx);
    const d = mix(hashNoise(ix, iy + 1, iz + 1), hashNoise(ix + 1, iy + 1, iz + 1), sx);
    return mix(mix(a, b, sy), mix(c, d, sy), sz);
  }

  function toSrgb(value) {
    const linear = Math.max(0, Math.min(1, value / 255));
    return Math.round(255 * Math.pow(linear, 1 / 2.2));
  }

  function runRayTracer() {
    const step = state.renderEngine.highSamples ? 1 : 2;
    const imgData = rtCtx.createImageData(RT_W, RT_H);
    const data = imgData.data;

    const [mr, mg, mb] = hexToRgb(state.renderEngine.materialHex);
    const [metalR, metalG, metalB] = hexToRgb(state.renderEngine.metalColor);
    const isMetalMaterial = ["metal", "rust"].includes(state.renderEngine.materialPreset);
    const rough = state.renderEngine.roughness;
    const metallic = Math.max(0, Math.min(1, state.renderEngine.metallic));
    const rustAmount = Math.max(0, Math.min(1, state.renderEngine.rustAmount));
    const relief = Math.max(0, Math.min(1, state.renderEngine.relief));
    const isNoir = state.renderEngine.hdri === "noir";

    // Direção normalizada da luz principal (Key Light)
    const lx = -0.52, ly = -0.68, lz = 0.51;
    const cy = Math.cos(state.rotY), sy = Math.sin(state.rotY);

    // Dimensões da caixa envolvente (AABB) do objeto atual para interseção de raios
    const rx = 0.72 * state.scale;
    const ry = 0.86 * state.scale;
    const rz = (state.primitiveType === "cylinder" ? 0.65 : Math.max(0.28, state.dimD * 0.65)) * state.scale;

    for (let py = 0; py < RT_H; py += step) {
      for (let px = 0; px < RT_W; px += step) {
        const u = ((px / RT_W) * 2 - 1) * (RT_W / RT_H);
        const v = (py / RT_H) * 2 - 1;

        // Origem e direção do raio da câmera
        let rox = 0, roy = -0.25, roz = 3.2;
        let rdx = u * 0.58, rdy = v * 0.58 + 0.08, rdz = -1.0;
        const rLen = Math.hypot(rdx, rdy, rdz);
        rdx /= rLen; rdy /= rLen; rdz /= rLen;

        // Rotaciona o raio pelo ângulo da câmera (rotY)
        const rRox = rox * cy + roz * sy;
        const rRoz = -rox * sy + roz * cy;
        const rRdx = rdx * cy + rdz * sy;
        const rRdz = -rdx * sy + rdz * cy;

        let hitT = Infinity;
        let nx = 0, ny = 0, nz = 0;
        let ox = 0, oy = 0, oz = 0;
        let hitType = "bg"; // "bg" | "floor" | "obj"

        // 1. Interseção com o plano de chão (y = 0.92)
        if (rdy > 0.001) {
          const tFloor = (0.92 - roy) / rdy;
          if (tFloor > 0 && tFloor < hitT) {
            hitT = tFloor;
            nx = 0; ny = -1; nz = 0;
            hitType = "floor";
          }
        }

        // 2. Interseção Ray-Ellipsoid / Ray-Rounded-Box com o sólido central
        if (state.submode === "escultura" || state.primitiveType === "cylinder") {
          // Ray-Sphere / Ellipsoid
          const ocx = rRox / rx, ocy = roy / ry, ocz = rRoz / rz;
          const ddx = rRdx / rx, ddy = rdy / ry, ddz = rRdz / rz;
          const a = ddx * ddx + ddy * ddy + ddz * ddz;
          const b = 2 * (ocx * ddx + ocy * ddy + ocz * ddz);
          const c = ocx * ocx + ocy * ocy + ocz * ocz - 1;
          const disc = b * b - 4 * a * c;
          if (disc > 0) {
            const tObj = (-b - Math.sqrt(disc)) / (2 * a);
            if (tObj > 0 && tObj < hitT) {
              hitT = tObj;
              hitType = "obj";
              const hx = rRox + rRdx * tObj;
              const hy = roy + rdy * tObj;
              const hz = rRoz + rRdz * tObj;
              ox = hx / rx; oy = hy / ry; oz = hz / rz;
              nx = hx / (rx * rx); ny = hy / (ry * ry); nz = hz / (rz * rz);
              const nLen = Math.hypot(nx, ny, nz) || 1;
              nx /= nLen; ny /= nLen; nz /= nLen;
            }
          }
        } else {
          const radius = Math.min(0.14, rz * 0.38, ry * 0.2);
          const sdf = (x, y, z) => {
            const qx = Math.abs(x) - (rx - radius);
            const qy = Math.abs(y) - (ry - radius);
            const qz = Math.abs(z) - (rz - radius);
            return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) +
              Math.min(Math.max(qx, qy, qz), 0) - radius;
          };
          let distance = 0;
          for (let march = 0; march < 48; march++) {
            const x = rRox + rRdx * distance;
            const y = roy + rdy * distance;
            const z = rRoz + rRdz * distance;
            const surfaceDistance = sdf(x, y, z);
            if (surfaceDistance < 0.001) {
              if (distance > 0 && distance < hitT) {
                hitT = distance;
                hitType = "obj";
                ox = x / rx; oy = y / ry; oz = z / rz;
                const epsilon = 0.001;
                nx = sdf(x + epsilon, y, z) - sdf(x - epsilon, y, z);
                ny = sdf(x, y + epsilon, z) - sdf(x, y - epsilon, z);
                nz = sdf(x, y, z + epsilon) - sdf(x, y, z - epsilon);
                const normalLength = Math.hypot(nx, ny, nz) || 1;
                nx /= normalLength; ny /= normalLength; nz /= normalLength;
              }
              break;
            }
            distance += Math.max(surfaceDistance * 0.85, 0.001);
            if (distance >= hitT) break;
          }
        }

        let rCol = 0, gCol = 0, bCol = 0;
        let alpha = 255;

        if (hitType === "bg") {
          alpha = 0;
        } else if (hitType === "floor") {
          alpha = 0;
        } else if (isMetalMaterial) {
          const angle = (state.renderEngine.patternRotation * Math.PI) / 180;
          const mapX = (ox * Math.cos(angle) - oz * Math.sin(angle)) * state.renderEngine.patternScale + state.renderEngine.patternX;
          const mapZ = (oz * Math.cos(angle) + ox * Math.sin(angle)) * state.renderEngine.patternScale;
          const mapY = oy * state.renderEngine.patternScale + state.renderEngine.patternY;
          const variation = state.renderEngine.variation;
          const rustNoise = smoothNoise(mapX * 5 + variation * 13, mapY * 5, mapZ * 5 - variation * 7);
          const detailNoise = smoothNoise(mapX * 24 + 9, mapY * 24, mapZ * 24);
          const rustThreshold = 0.70 - rustAmount * 0.75;
          const rustCoverage = rustAmount * Math.max(0, Math.min(1, (rustNoise - rustThreshold) / 0.16));
          const scratchLine = Math.pow(
            Math.max(0, 1 - Math.abs(Math.sin((mapX * 82 + mapY * 17 + mapZ * 11 + variation * 8) * 1.7))),
            20
          ) * state.renderEngine.scratches;
          const edgeDistance = Math.abs(nx) > 0.5
            ? Math.min(1 - Math.abs(oy), 1 - Math.abs(oz))
            : Math.abs(ny) > 0.5
              ? Math.min(1 - Math.abs(ox), 1 - Math.abs(oz))
              : Math.min(1 - Math.abs(ox), 1 - Math.abs(oy));
          const edgeWidth = Math.max(0.015, state.renderEngine.edgeWear * 0.18);
          const edgeFactor = Math.max(0, Math.min(1, 1 - edgeDistance / edgeWidth)) * state.renderEngine.edgeWear;
          const rustMix = Math.max(0, Math.min(1, rustCoverage * 1.3 * (1 - edgeFactor)));
          const dirtShade = state.renderEngine.dirt * Math.max(0, rustNoise - 0.35) * 0.22;
          const bump = (detailNoise - 0.5) * relief * 0.34 + scratchLine * 0.1;
          const baseR = metalR + (mr - metalR) * rustMix;
          const baseG = metalG + (mg - metalG) * rustMix;
          const baseB = metalB + (mb - metalB) * rustMix;
          const textureShade = Math.max(0.52, Math.min(1.35, 1 + bump - dirtShade));
          const colorR = Math.min(255, baseR * textureShade + edgeFactor * 55);
          const colorG = Math.min(255, baseG * textureShade + edgeFactor * 55);
          const colorB = Math.min(255, baseB * textureShade + edgeFactor * 55);
          const localRoughness = Math.max(0.04, Math.min(1, rough + rustMix * 0.24 + relief * Math.abs(bump)));
          const localMetallic = Math.max(0, metallic * (1 - rustMix * 0.72));
          // Iluminação difusa e especular PBR simplificada, com reflexo colorido para metais.
          const diff = Math.max(0.14, nx * lx + ny * ly + nz * lz + bump * 0.18);
          const hx = lx - rRdx, hy = ly - rdy, hz = lz - rRdz;
          const hLen = Math.hypot(hx, hy, hz) || 1;
          const ndoth = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen);
          const specPower = Math.max(4, (1 - localRoughness) * 64);
          const spec = Math.pow(ndoth, specPower) * (1 - localRoughness * 0.75) * 165;
          const rim = Math.pow(1 - Math.abs(nx * rRdx + ny * rdy + nz * rRdz), 2.2) * (isNoir ? 75 : 35);
          rCol = Math.min(255, colorR * (0.18 * localMetallic + diff * (1 - localMetallic)) + spec * (0.04 * (1 - localMetallic) + colorR / 255 * localMetallic) + rim);
          gCol = Math.min(255, colorG * (0.18 * localMetallic + diff * (1 - localMetallic)) + spec * (0.04 * (1 - localMetallic) + colorG / 255 * localMetallic) + rim);
          bCol = Math.min(255, colorB * (0.18 * localMetallic + diff * (1 - localMetallic)) + spec * (0.04 * (1 - localMetallic) + colorB / 255 * localMetallic) + rim);
        } else {
          // Mantém a iluminação dos shaders anteriores à ferramenta de metal.
          const diff = Math.max(0.14, nx * lx + ny * ly + nz * lz);
          const hx = lx - rRdx, hy = ly - rdy, hz = lz - rRdz;
          const hLen = Math.hypot(hx, hy, hz) || 1;
          const ndoth = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen);
          const specPower = Math.max(4, (1 - rough) * 64);
          const spec = Math.pow(ndoth, specPower) * (1 - rough * 0.75) * 165;
          const rim = Math.pow(1 - Math.abs(nx * rRdx + ny * rdy + nz * rRdz), 2.2) * (isNoir ? 75 : 35);
          rCol = Math.min(255, mr * diff + spec + rim);
          gCol = Math.min(255, mg * diff + spec + rim);
          bCol = Math.min(255, mb * diff + spec + rim);
        }

        // Preenche bloco step x step
        for (let dy = 0; dy < step && py + dy < RT_H; dy++) {
          for (let dx = 0; dx < step && px + dx < RT_W; dx++) {
            const idx = ((py + dy) * RT_W + (px + dx)) * 4;
            data[idx] = isMetalMaterial && alpha ? toSrgb(rCol) : rCol;
            data[idx + 1] = isMetalMaterial && alpha ? toSrgb(gCol) : gCol;
            data[idx + 2] = isMetalMaterial && alpha ? toSrgb(bCol) : bCol;
            data[idx + 3] = alpha;
          }
        }
      }
    }

    rtCtx.putImageData(imgData, 0, 0);
    rtCtx.save();
    rtCtx.globalCompositeOperation = "destination-over";
    const shadowRadius = RT_W * 0.22;
    const shadow = rtCtx.createRadialGradient(
      RT_W / 2, RT_H * 0.76, 1,
      RT_W / 2, RT_H * 0.76, shadowRadius
    );
    shadow.addColorStop(0, "rgba(45, 34, 24, 0.3)");
    shadow.addColorStop(0.45, "rgba(45, 34, 24, 0.12)");
    shadow.addColorStop(1, "rgba(45, 34, 24, 0)");
    rtCtx.fillStyle = shadow;
    rtCtx.fillRect(0, 0, RT_W, RT_H);
    rtCtx.restore();
    state.renderEngine.needsTrace = false;
  }

  function renderMaterialPreview(canvas) {
    if (!canvas) return;
    const size = 160;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const image = ctx.createImageData(size, size);
    const pixels = image.data;
    const [metalR, metalG, metalB] = hexToRgb(state.renderEngine.metalColor);
    const [rustR, rustG, rustB] = hexToRgb(state.renderEngine.materialHex);
    const metallic = Math.max(0, Math.min(1, state.renderEngine.metallic));
    const roughness = Math.max(0.04, Math.min(1, state.renderEngine.roughness));
    const rustAmount = Math.max(0, Math.min(1, state.renderEngine.rustAmount));
    const relief = Math.max(0, Math.min(1, state.renderEngine.relief));
    const dirt = Math.max(0, Math.min(1, state.renderEngine.dirt));
    const scale = state.renderEngine.patternScale;
    const angle = (state.renderEngine.patternRotation * Math.PI) / 180;
    const lightLength = Math.hypot(-0.48, -0.58, 0.66);
    const light = [-0.48 / lightLength, -0.58 / lightLength, 0.66 / lightLength];
    const halfLength = Math.hypot(light[0], light[1], light[2] + 1);
    const half = [light[0] / halfLength, light[1] / halfLength, (light[2] + 1) / halfLength];
    const radius = size * 0.43;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const nx = (x + 0.5 - size / 2) / radius;
        const ny = -(y + 0.5 - size / 2) / radius;
        const radiusSquared = nx * nx + ny * ny;
        if (radiusSquared > 1) continue;

        const nz = Math.sqrt(1 - radiusSquared);
        const mapX = (nx * Math.cos(angle) - nz * Math.sin(angle)) * scale + state.renderEngine.patternX;
        const mapZ = (nz * Math.cos(angle) + nx * Math.sin(angle)) * scale;
        const mapY = ny * scale + state.renderEngine.patternY;
        const variation = state.renderEngine.variation;
        const rustNoise = smoothNoise(mapX * 5 + variation * 13, mapY * 5, mapZ * 5 - variation * 7);
        const detailNoise = smoothNoise(mapX * 24 + 9, mapY * 24, mapZ * 24);
        const rustThreshold = 0.70 - rustAmount * 0.75;
        const rustMix = Math.max(0, Math.min(1, rustAmount * (rustNoise - rustThreshold) / 0.16 * 1.3));
        const scratch = Math.pow(
          Math.max(0, 1 - Math.abs(Math.sin((mapX * 82 + mapY * 17 + mapZ * 11 + variation * 8) * 1.7))),
          20
        ) * state.renderEngine.scratches;
        const colorR = metalR + (rustR * (0.72 + detailNoise * 0.5) - metalR) * rustMix;
        const colorG = metalG + (rustG * (0.72 + detailNoise * 0.5) - metalG) * rustMix;
        const colorB = metalB + (rustB * (0.72 + detailNoise * 0.5) - metalB) * rustMix;
        const ndotl = Math.max(0, nx * light[0] + ny * light[1] + nz * light[2]);
        const ndoth = Math.max(0, nx * half[0] + ny * half[1] + nz * half[2]);
        const localMetallic = metallic * (1 - rustMix * 0.72);
        const localRoughness = Math.min(1, roughness + rustMix * 0.24);
        const bump = (detailNoise - 0.5) * relief * 0.3 + scratch * 0.08;
        const dirtShade = dirt * Math.max(0, rustNoise - 0.35) * 0.22;
        const specular = Math.pow(ndoth, Math.max(4, (1 - localRoughness) * 72)) *
          (1 - localRoughness * 0.72) * 175;
        const ambient = 0.18 + Math.max(0, ny) * 0.15 + Math.max(0, nz) * 0.06;
        const shade = ambient + ndotl * (1 - localMetallic) * 0.62 + bump - dirtShade - scratch * 0.16;
        const rim = Math.pow(1 - nz, 2) * 22;
        const index = (y * size + x) * 4;
        pixels[index] = toSrgb(Math.min(255, colorR * shade + specular * (0.04 + colorR / 255 * localMetallic) + rim));
        pixels[index + 1] = toSrgb(Math.min(255, colorG * shade + specular * (0.04 + colorG / 255 * localMetallic) + rim));
        pixels[index + 2] = toSrgb(Math.min(255, colorB * shade + specular * (0.04 + colorB / 255 * localMetallic) + rim));
        pixels[index + 3] = Math.round(Math.max(0, Math.min(1, (1 - Math.sqrt(radiusSquared)) * radius + 0.5)) * 255);
      }
    }

    ctx.putImageData(image, 0, 0);
  }

  // =========================================================================
  // BARRA SUPERIOR DIREITA EXCLUSIVA DO 3D
  // (Paramétricos > Hard Surface > Escultura > Renderização)
  // =========================================================================
  function renderTopRightSubmodes() {
    const vectorTopRight = document.querySelector(".hud-top-right:not(#d3-hud-top-right):not(#video-hud-top-right):not(#pixel-hud-top-right)");
    const videoTopRight = document.getElementById("video-hud-top-right");
    const pixelTopRight = document.getElementById("pixel-hud-top-right");
    let d3TopRight = document.getElementById("d3-hud-top-right");
    const is3DActive = CORE()?.state?.activeArea === "3d";

    if (!is3DActive) {
      if (d3TopRight) d3TopRight.style.display = "none";
      if (vectorTopRight && CORE()?.state?.activeArea === "vector") {
        vectorTopRight.style.display = "inline-flex";
      }
      return;
    }

    if (vectorTopRight) vectorTopRight.style.display = "none";
    if (videoTopRight) videoTopRight.style.display = "none";
    if (pixelTopRight) pixelTopRight.style.display = "none";

    if (!d3TopRight) {
      d3TopRight = document.createElement("nav");
      d3TopRight.id = "d3-hud-top-right";
      d3TopRight.className = "hud-pill hud-top-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(d3TopRight);
    }

    const mobile = CORE()?.isMobile?.() || window.innerWidth <= 768;
    d3TopRight.style.cssText = `
      position: fixed;
      display: inline-flex;
      flex-direction: row;
      align-items: center;
      top: ${mobile ? "10px" : "14px"};
      right: ${mobile ? "10px" : "14px"};
      gap: ${mobile ? "2px" : "4px"};
      padding: ${mobile ? "3px" : "4px"};
      z-index: 33;
    `;

    d3TopRight.innerHTML = D3_SUBMODES.map(
      (mode) => `
        <button
          type="button"
          class="tool-btn ${state.submode === mode.id ? "is-active" : ""}"
          data-d3-submode="${mode.id}"
          title="${mode.label}"
        >${mode.icon}</button>
      `
    ).join("");

    d3TopRight.querySelectorAll("[data-d3-submode]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        set3DSubmode(btn.dataset.d3Submode);
      });
    });
  }

  // Barra Esquerda (.hud-left): Ferramentas Primárias
  function renderLeftPrimaryBar() {
    const leftBar = document.querySelector(".hud-left");
    if (!leftBar) return;

    const mobile = CORE()?.isMobile?.() || window.innerWidth <= 768;
    leftBar.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 6px 4px;
      top: ${mobile ? "56px" : "68px"};
      left: ${mobile ? "10px" : "14px"};
      max-height: ${mobile ? "calc(100vh - 130px)" : "min(440px, calc(100vh - 150px))"};
      overflow-y: auto;
      overflow-x: hidden;
      scroll-snap-type: y mandatory;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-y;
      scrollbar-width: none;
    `;

    if (!document.getElementById("hud-left-carousel-style")) {
      const styleEl = document.createElement("style");
      styleEl.id = "hud-left-carousel-style";
      styleEl.textContent = `.hud-left::-webkit-scrollbar { display: none; }`;
      document.head.appendChild(styleEl);
    }

    const families = getFamilies();
    leftBar.innerHTML = families
      .map((fam) => {
        const activeVar = getActiveVariantForFamily(fam);
        const isSelected = state.activeFamilyBySubmode[state.submode] === fam.id;
        return `
          <button
            type="button"
            class="tool-btn ${isSelected ? "is-active" : ""}"
            data-d3-family="${fam.id}"
            title="${fam.label} · ${activeVar.label}"
            style="position:relative; flex-shrink:0; scroll-snap-align:center;"
          >
            ${fam.icon || activeVar.icon}
            ${fam.variants.length > 1 ? `<span style="position:absolute;right:3px;bottom:3px;width:0;height:0;border-left:4px solid transparent;border-bottom:4px solid currentColor;opacity:0.65;"></span>` : ""}
          </button>
        `;
      })
      .join("");

    leftBar.querySelectorAll("[data-d3-family]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        selectFamily(btn.dataset.d3Family);
        btn.scrollIntoView({ block: "center", behavior: "smooth" });
      });
    });
  }

  // Barra Direita (.hud-right): Ferramentas Secundárias Sincronizadas
  function renderSecondaryRightBar() {
    let rightBar = document.querySelector(".hud-right");
    if (!rightBar) {
      rightBar = document.createElement("aside");
      rightBar.className = "hud-pill hud-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(rightBar);
    }

    const fam = getActiveFamily();
    const activeVar = getActiveVariantForFamily(fam);

    rightBar.innerHTML = fam.variants
      .map(
        (v) => `
          <button
            type="button"
            class="tool-btn ${activeVar.id === v.id ? "is-active" : ""}"
            data-d3-variant="${v.id}"
            title="${v.label}"
          >${v.icon}</button>
        `
      )
      .join("");

    rightBar.querySelectorAll("[data-d3-variant]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const variantId = btn.dataset.d3Variant;
        selectVariant(variantId);
        const controls = window.RoblesStageControls?.["3d"]?.[state.submode] || [];
        if (controls.some((control) => !control.toolIds || control.toolIds.includes(variantId))) {
          CORE()?.setExpandedSlider?.("3d", state.submode, variantId);
          renderSecondaryRightBar();
        }
      });
    });
    const toolContext = CORE()?.getToolContext?.("3d", state.submode);
    if (toolContext?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("3d", state.submode, "primary", fam.id);
    }
    if (CORE()?.getToolContext?.("3d", state.submode)?.secondaryToolId !== activeVar.id) {
      CORE()?.setToolSelection?.("3d", state.submode, "secondary", activeVar.id);
    }
    window.RoblesEngineRegistry?.renderControls?.(
      rightBar,
      "3d",
      state.submode,
      activeVar?.id
    );
  }

  function renderAll3DBars() {
    renderTopRightSubmodes();
    renderLeftPrimaryBar();
    renderSecondaryRightBar();
  }

  // =========================================================================
  // RENDERIZAÇÃO DO VIEWPORT 3D CONFORME O SUB-MODO
  // =========================================================================
  function projectPoint([x, y, z], cx, sx, cy, sy, scale) {
    const sx1 = x * scale * (state.flipH ? -1 : 1);
    const sy1 = y * scale * (state.flipV ? -1 : 1);
    const sz1 = z * scale;

    const x1 = sx1 * cy - sz1 * sy;
    const z1 = sx1 * sy + sz1 * cy;
    const y2 = sy1 * cx - z1 * sx;
    const z2 = sy1 * sx + z1 * cx;

    const fov = 350 / (4.3 + z2);
    return { px: x1 * fov + state.offsetX, py: y2 * fov + state.offsetY, z: z2 };
  }

  function renderGlobalAnnotations(ctx) {
    state.annotations.forEach((annotation) => {
      ctx.save();
      ctx.translate(annotation.x || 0, annotation.y || 0);
      ctx.rotate(((annotation.rotation || 0) * Math.PI) / 180);
      ctx.transform(1, Math.tan(((annotation.skew || 0) * Math.PI) / 180), 0, 1, 0, 0);
      ctx.scale(annotation.flipH ? -1 : 1, annotation.flipV ? -1 : 1);
      ctx.fillStyle = annotation.color || "#3d2d2d";
      ctx.font = `700 ${annotation.fontSize || 24}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (annotation.strokeColor) {
        ctx.strokeStyle = annotation.strokeColor;
        ctx.lineWidth = annotation.strokeWidth || 1;
        ctx.strokeText(annotation.text, 0, 0);
      }
      ctx.fillText(annotation.text, 0, 0);
      ctx.restore();
    });
  }

  function render3DViewport(ctx) {
    // Se estiver no sub-modo RENDERIZAÇÃO, exibe o quadro Ray-Traced (Cycles)
    if (state.submode === "renderizacao") {
      if (state.renderEngine.needsTrace) runRayTracer();
      ctx.save();
      const renderOffsetX = window.innerWidth <= 768 ? -Math.min(120, window.innerWidth * 0.22) : 0;
      ctx.drawImage(rtCanvas, -RT_W / 4 + renderOffsetX, -RT_H / 4, RT_W / 2, RT_H / 2);
      renderGlobalAnnotations(ctx);
      ctx.restore();
      return;
    }

    const cx = Math.cos(state.rotX), sx = Math.sin(state.rotX);
    const cy = Math.cos(state.rotY), sy = Math.sin(state.rotY);

    ctx.save();

    // Grade Espacial
    ctx.strokeStyle = "rgba(61, 45, 45, 0.14)";
    ctx.lineWidth = 1;
    for (let g = -1.6; g <= 1.601; g += 0.4) {
      const a1 = projectPoint([g, 0.95, -1.6], cx, sx, cy, sy, 1);
      const a2 = projectPoint([g, 0.95, 1.6], cx, sx, cy, sy, 1);
      ctx.beginPath(); ctx.moveTo(a1.px, a1.py); ctx.lineTo(a2.px, a2.py); ctx.stroke();

      const b1 = projectPoint([-1.6, 0.95, g], cx, sx, cy, sy, 1);
      const b2 = projectPoint([1.6, 0.95, g], cx, sx, cy, sy, 1);
      ctx.beginPath(); ctx.moveTo(b1.px, b1.py); ctx.lineTo(b2.px, b2.py); ctx.stroke();
    }

    // Projeção da Malha
    const { verts, faces } = state.mesh;
    const projected = verts.map((v) => projectPoint(v, cx, sx, cy, sy, state.scale));

    const sortedFaces = faces
      .map((f, idx) => ({
        f,
        idx,
        avgZ: f.reduce((acc, vIdx) => acc + (projected[vIdx]?.z || 0), 0) / f.length,
      }))
      .sort((a, b) => b.avgZ - a.avgZ);

    const baseColor = state.submode === "escultura" ? "#B89F8D" : state.renderEngine.materialHex;

    sortedFaces.forEach(({ f, idx }) => {
      if (f.length < 3) return;
      ctx.beginPath();
      f.forEach((vIdx, k) => {
        const pt = projected[vIdx];
        if (!pt) return;
        if (k === 0) ctx.moveTo(pt.px, pt.py);
        else ctx.lineTo(pt.px, pt.py);
      });
      ctx.closePath();

      if (!state.wireframe) {
        const shade = 0.72 + (idx % 4) * 0.06;
        ctx.fillStyle = baseColor;
        ctx.globalAlpha = Math.min(1, shade);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      const highlightEdge =
        (state.submode === "hardsurface" && (state.hsSelectMode === "faces" || state.hsSelectMode === "edges"));
      ctx.strokeStyle = highlightEdge ? "#f59e0b" : state.edgeColor;
      ctx.lineWidth = state.wireframe ? 1.1 : state.submode === "escultura" ? 0.6 : state.edgeWidth;
      ctx.setLineDash(state.edgeStyle === "dash" ? [6, 4] : state.edgeStyle === "dot" ? [1.5, 4.5] : []);
      ctx.stroke();
      ctx.setLineDash([]);

      if (state.debossSeven && state.submode === "parametricos" && idx === 1 && !state.wireframe && f.length === 4) {
        const p0 = projected[f[0]], p1 = projected[f[1]], p2 = projected[f[2]], p3 = projected[f[3]];
        if (p0 && p1 && p2 && p3) {
          const midX = (p0.px + p1.px + p2.px + p3.px) / 4;
          const midY = (p0.py + p1.py + p2.py + p3.py) / 4;
          ctx.save();
          ctx.strokeStyle = "rgba(61, 45, 45, 0.55)";
          ctx.lineWidth = 1.6;
          ctx.strokeRect(midX - 24 * state.scale, midY - 30 * state.scale, 48 * state.scale, 60 * state.scale);
          ctx.fillStyle = "rgba(61, 45, 45, 0.72)";
          ctx.font = `700 ${Math.round(20 * state.scale)}px system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("7", midX, midY + 2);
          ctx.restore();
        }
      }
    });

    // Destaque de vértices no Hard Surface
    if (state.submode === "hardsurface" && state.hsSelectMode === "vertices") {
      ctx.fillStyle = "#f59e0b";
      projected.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // HUD Superior do Palco
    ctx.fillStyle = "rgba(61, 45, 45, 0.82)";
    ctx.font = "600 10px monospace";
    ctx.textAlign = "center";
    const hudTitle =
      state.submode === "parametricos"
        ? `SOLIDCRAFT CAD · ${state.modelName}`
        : state.submode === "hardsurface"
        ? `VALENCE3D HARD SURFACE · ${state.mesh.faces.length} POLÍGONOS`
        : `NOMAD SCULPT · ${state.sculpt.brush.replace("brush", "").toUpperCase()} (RAIO ${state.sculpt.radius})`;
    ctx.fillText(hudTitle, 0, -155);
    renderGlobalAnnotations(ctx);

    ctx.restore();
  }

  // Deformação orgânica em tempo real na malha quando no sub-modo ESCULTURA
  function applySculptStroke(pointerX, pointerY) {
    const cx = Math.cos(state.rotX), sx = Math.sin(state.rotX);
    const cy = Math.cos(state.rotY), sy = Math.sin(state.rotY);
    const { brush, radius, strength, symmetryX } = state.sculpt;

    state.mesh.verts = state.mesh.verts.map(([vx, vy, vz]) => {
      const pt = projectPoint([vx, vy, vz], cx, sx, cy, sy, state.scale);
      const dist = Math.hypot(pt.px - pointerX, pt.py - pointerY);
      const symPt = symmetryX ? projectPoint([-vx, vy, vz], cx, sx, cy, sy, state.scale) : null;
      const distSym = symPt ? Math.hypot(symPt.px - pointerX, symPt.py - pointerY) : Infinity;

      const minDist = Math.min(dist, distSym);
      if (minDist > radius) return [vx, vy, vz];

      const falloff = Math.cos((minDist / radius) * (Math.PI / 2));
      const len = Math.hypot(vx, vy, vz) || 1;
      const nx = vx / len, ny = vy / len, nz = vz / len;

      if (brush === "brushClay" || brush === "brushInflate") {
        const amt = strength * falloff;
        return [vx + nx * amt, vy + ny * amt, vz + nz * amt];
      }
      if (brush === "brushCarve") {
        const amt = strength * falloff;
        return [vx - nx * amt, vy - ny * amt, vz - nz * amt];
      }
      if (brush === "brushSmooth") {
        const pull = 1 - 0.04 * falloff;
        return [vx * pull, vy * pull, vz * pull];
      }
      return [vx, vy, vz];
    });
  }

  function handlePointerDown(x, y) {
    state.isDragging = true;
    state.lastX = x;
    state.lastY = y;
    if (state.submode === "escultura") {
      applySculptStroke(x, y);
      syncWithCore();
    }
  }

  function handlePointerMove(x, y) {
    if (!state.isDragging) return;
    if (state.submode === "escultura") {
      applySculptStroke(x, y);
      syncWithCore();
      return;
    }
    state.rotY += (x - state.lastX) * 0.013;
    state.rotX += (y - state.lastY) * 0.013;
    state.lastX = x;
    state.lastY = y;
    if (state.submode === "renderizacao") {
      state.renderEngine.needsTrace = true;
    }
    syncWithCore();
  }

  function handlePointerUp() {
    state.isDragging = false;
  }

  function hide3DOnlyUI() {
    const d3TopRight = document.getElementById("d3-hud-top-right");
    const vectorTopRight = document.querySelector(".hud-top-right:not(#d3-hud-top-right):not(#video-hud-top-right):not(#pixel-hud-top-right)");
    if (d3TopRight) d3TopRight.style.display = "none";
    if (vectorTopRight && CORE()?.state?.activeArea === "vector") {
      vectorTopRight.style.display = "inline-flex";
    }
  }

  function getSelectedAnnotation() {
    return state.annotations.find((annotation) => annotation.id === state.selectedAnnotationId) || null;
  }

  function getGlobalSelectionBounds() {
    if (!state.globalSelectionTarget) return null;
    const annotation = getSelectedAnnotation();
    if (annotation) {
      const width = Math.max(20, String(annotation.text || "").length * (annotation.fontSize || 24) * 0.6);
      const height = Math.max(16, (annotation.fontSize || 24) * 1.25);
      return {
        x: annotation.x || 0,
        y: annotation.y || 0,
        width,
        height,
        rotation: annotation.rotation || 0,
        skew: annotation.skew || 0,
      };
    }
    return {
      x: state.offsetX,
      y: state.offsetY,
      width: Math.max(1, state.dimW * 100 * state.scale),
      height: Math.max(1, state.dimH * 100 * state.scale),
      rotation: state.globalTransformRotation,
      skew: state.globalTransformSkew,
    };
  }

  function applyGlobalAdjust(operation) {
    if (!state.globalSelectionTarget) return false;
    const annotation = getSelectedAnnotation();
    if (annotation) {
      if (operation === "align-left") annotation.x = -150;
      else if (operation === "align-center-h") annotation.x = 0;
      else if (operation === "align-right") annotation.x = 150;
      else if (operation === "align-top") annotation.y = -100;
      else if (operation === "align-center-v") annotation.y = 0;
      else if (operation === "align-bottom") annotation.y = 100;
      else if (operation === "rotate-cw") annotation.rotation = ((annotation.rotation || 0) + 90) % 360;
      else if (operation === "rotate-ccw") annotation.rotation = (((annotation.rotation || 0) - 90) % 360 + 360) % 360;
      else if (operation === "flip-h") annotation.flipH = !annotation.flipH;
      else if (operation === "flip-v") annotation.flipV = !annotation.flipV;
      else if (operation === "flip-center") {
        annotation.x = 0;
        annotation.y = 0;
      } else return false;
    } else if (operation === "align-left") state.offsetX = -120;
    else if (operation === "align-center-h") state.offsetX = 0;
    else if (operation === "align-right") state.offsetX = 120;
    else if (operation === "align-top") state.offsetY = -90;
    else if (operation === "align-center-v") state.offsetY = 0;
    else if (operation === "align-bottom") state.offsetY = 90;
    else if (operation === "rotate-cw") {
      state.rotY += Math.PI / 2;
      state.globalTransformRotation = ((state.globalTransformRotation + 90) % 360);
    } else if (operation === "rotate-ccw") {
      state.rotY -= Math.PI / 2;
      state.globalTransformRotation = (((state.globalTransformRotation - 90) % 360) + 360) % 360;
    } else if (operation === "flip-h") state.flipH = !state.flipH;
    else if (operation === "flip-v") state.flipV = !state.flipV;
    else if (operation === "flip-center") {
      state.offsetX = 0;
      state.offsetY = 0;
    } else return false;
    if (state.submode === "renderizacao") state.renderEngine.needsTrace = true;
    syncWithCore();
    return true;
  }

  const moduleApi = {
    onGlobalSelection(mode, color) {
      if (mode === "text") {
        state.selectedAnnotationId = state.annotations.at(-1)?.id || null;
        state.globalSelectionTarget = state.selectedAnnotationId ? "annotation" : null;
        return Boolean(state.selectedAnnotationId);
      }
      if (mode === "color") {
        const annotation = state.annotations.find((item) =>
          [item.color, item.strokeColor].some((value) =>
            typeof value === "string" && value.toLowerCase() === String(color).toLowerCase()
          )
        );
        state.selectedAnnotationId = annotation?.id || null;
        state.globalSelectionTarget = annotation ? "annotation" :
          state.renderEngine.materialHex.toLowerCase() === String(color).toLowerCase() ? "model" : null;
        if (!state.globalSelectionTarget) return false;
        return true;
      }
      if (mode === "locked") {
        state.selectedAnnotationId = null;
        state.globalSelectionTarget = null;
        return false;
      }
      state.selectedAnnotationId = null;
      state.globalSelectionTarget = "model";
      return true;
    },
    getGlobalSelectionBounds,
    onGlobalText(text, fontSize) {
      const annotation = {
        id: `annotation-${Date.now().toString(36)}`,
        text: String(text || "Texto").trim().slice(0, 120) || "Texto",
        fontSize: Math.max(8, Math.min(240, Number(fontSize) || 24)),
        color: state.renderEngine.materialHex,
        x: 0,
        y: 120,
        rotation: 0,
        skew: 0,
        flipH: false,
        flipV: false,
      };
      state.annotations.push(annotation);
      state.selectedAnnotationId = annotation.id;
      state.globalSelectionTarget = "annotation";
      syncWithCore();
      return true;
    },
    onGlobalToolStyleChange(property, value, { target } = {}) {
      if (!state.globalSelectionTarget) return false;
      const annotation = getSelectedAnnotation();
      if (annotation) {
        if (property === "fontSize") annotation.fontSize = value;
        else if (property === "color") {
          if (target === "stroke") annotation.strokeColor = value;
          else annotation.color = value;
        } else if (property === "strokeWidth") annotation.strokeWidth = value;
        else if (property === "strokeStyle") annotation.strokeStyle = value;
        else return false;
      } else if (property === "color") {
        if (target === "stroke") state.edgeColor = value;
        else {
          state.renderEngine.materialHex = value;
          if (state.renderEngine.materialPreset === "metal") state.renderEngine.metalColor = value;
        }
        state.renderEngine.needsTrace = true;
      } else if (property === "strokeWidth") state.edgeWidth = value;
      else if (property === "strokeStyle") state.edgeStyle = value;
      else return false;
      syncWithCore();
      return true;
    },
    onGlobalAdjust: applyGlobalAdjust,
    onGlobalTransform(next, previous) {
      if (!state.globalSelectionTarget) return false;
      const annotation = getSelectedAnnotation();
      if (annotation) {
        const scale = Math.sqrt(Math.abs(
          (next.width / Math.max(1, previous.width)) * (next.height / Math.max(1, previous.height))
        ));
        annotation.x = next.x;
        annotation.y = next.y;
        annotation.fontSize = Math.max(8, annotation.fontSize * scale);
        annotation.rotation = next.rotation;
        annotation.skew = next.skew;
      } else {
        const scaleX = next.width / Math.max(1, previous.width);
        const scaleY = next.height / Math.max(1, previous.height);
        state.scale *= Math.sqrt(Math.abs(scaleX * scaleY));
        state.offsetX += next.x - previous.x;
        state.offsetY += next.y - previous.y;
        state.rotY += ((next.rotation - previous.rotation) * Math.PI) / 180;
        state.rotX += ((next.skew - previous.skew) * Math.PI) / 180;
        state.globalTransformRotation = next.rotation;
        state.globalTransformSkew = next.skew;
        if (state.submode === "renderizacao") state.renderEngine.needsTrace = true;
      }
      syncWithCore();
      return true;
    },
    onActivate() {
      state.submode = CORE()?.state?.activeStageByArea?.["3d"] || "parametricos";
      renderAll3DBars();
      syncWithCore();
    },
    onDeactivate() {
      hide3DOnlyUI();
    },
    renderBars: renderAll3DBars,
    renderMaterialPreview,
    serializeDocument() {
      return JSON.parse(JSON.stringify(state, (key, value) => {
        if (typeof value === "function" || ["canvas", "ctx", "image", "file"].includes(key)) {
          return undefined;
        }
        return value;
      }));
    },
    loadDocument(snapshot) {
      if (!snapshot || typeof snapshot !== "object") return;
      const savedRenderEngine = snapshot.renderEngine;
      Object.assign(state, snapshot);
      state.renderEngine = { ...DEFAULT_RENDER_ENGINE, ...(savedRenderEngine || {}) };
      if (savedRenderEngine && !Object.prototype.hasOwnProperty.call(savedRenderEngine, "materialPreset")) {
        state.renderEngine.materialPreset = "standard";
      }
      state.submode = CORE()?.state?.activeStageByArea?.["3d"] || "parametricos";
      renderAll3DBars();
      syncWithCore();
    },
    getToolParameter(parameter) {
      if (parameter === "materialColor") return state.renderEngine.materialHex;
      if (parameter === "metallic" || parameter === "roughness" || parameter === "rustAmount" ||
          parameter === "relief" || parameter === "edgeWear" || parameter === "scratches" ||
          parameter === "dirt" || parameter === "patternScale" || parameter === "patternX" ||
          parameter === "patternY" || parameter === "patternRotation" || parameter === "variation") {
        return state.renderEngine[parameter];
      }
      return undefined;
    },
    onToolParameterChange(parameter, value) {
      if (parameter === "materialColor" && typeof value === "string" && /^#[\da-f]{6}$/i.test(value)) {
        state.renderEngine.materialHex = value;
        if (state.renderEngine.materialPreset === "metal") state.renderEngine.metalColor = value;
      } else if (parameter === "metallic" || parameter === "roughness" || parameter === "rustAmount" ||
          parameter === "relief" || parameter === "edgeWear" || parameter === "scratches" ||
          parameter === "dirt" || parameter === "patternScale" || parameter === "patternX" ||
          parameter === "patternY" || parameter === "patternRotation" || parameter === "variation") {
        state.renderEngine[parameter] = value;
        if (state.submode === "renderizacao") state.renderEngine.needsTrace = true;
      } else if (parameter === "w") state.dimW = value;
      else if (parameter === "h") state.dimH = value;
      else if (parameter === "d") state.dimD = value;
      if (["w", "h", "d"].includes(parameter)) {
        state.mesh = buildBoxMesh(state.dimW, state.dimH, state.dimD);
      }
      if (state.submode === "renderizacao") runRayTracer();
      syncWithCore();
    },
    renderNode(node, bCtx) {
      const w = bCtx.canvas.width, h = bCtx.canvas.height;
      bCtx.clearRect(0, 0, w, h);
      bCtx.save();
      bCtx.translate(w / 2, h / 2);
      render3DViewport(bCtx);
      bCtx.restore();
    },
    render(ctx, width, height) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      render3DViewport(ctx);
      ctx.restore();
    },
    onMouseDown: handlePointerDown,
    onMouseMove: handlePointerMove,
    onMouseUp: handlePointerUp,
  };

  window.RoblesCore?.registerModule?.("3d", moduleApi);
  window.RoblesStudio?.registerModule?.("3d", moduleApi);

  window.RoblesCore?.on?.("area:changed", (area) => {
    if (area === "3d") {
      state.submode = window.RoblesCore?.state?.activeStageByArea?.["3d"] || "parametricos";
      renderAll3DBars();
    } else {
      hide3DOnlyUI();
    }
  });

  window.RoblesCore?.on?.("stage:changed", ({ area, stage }) => {
    if (area !== "3d" || !TOOL_FAMILIES_BY_SUBMODE[stage]) return;
    state.submode = stage;
    renderAll3DBars();
  });

  if (window.RoblesCore?.state?.activeArea === "3d") {
    state.submode = window.RoblesCore?.state?.activeStageByArea?.["3d"] || "parametricos";
    renderAll3DBars();
  }
})();
