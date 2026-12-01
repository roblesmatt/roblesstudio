(() => {
  const CORE = () => window.RoblesCore || window.RoblesStudio || null;
  const iconOrFallback = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  // 1. Sub-Personas no canto superior direito exclusivas do módulo Pixel (inicia em "manipulacao")
  const PIXEL_SUBMODES = [
    {
      id: "manipulacao",
      label: "Manipulação · Composição & Retoque (PhotoCraft)",
      icon: iconOrFallback(
        "image",
        "pixel",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
      ),
    },
    {
      id: "fotografia",
      label: "Fotografia · Revelação & Color Grading (LightCraft)",
      icon: iconOrFallback(
        "aperture",
        "pixel",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><line x1="14.31" y1="8" x2="20.05" y2="17.94"/><line x1="9.69" y1="8" x2="21.17" y2="8"/><line x1="7.38" y1="12" x2="13.12" y2="2.06"/><line x1="9.69" y1="16" x2="3.95" y2="6.06"/><line x1="14.31" y1="16" x2="2.83" y2="16"/><line x1="16.62" y1="12" x2="10.88" y2="21.94"/></svg>`
      ),
    },
    {
      id: "pintura",
      label: "Pintura · Esboço, Aquarela & Pincéis RGBA (Krita)",
      icon: iconOrFallback(
        "brush",
        "pixel",
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>`
      ),
    },
  ];

  // 2. Catálogo de Ferramentas por Sub-Modo (Manipulação, Fotografia, Pintura)
  const TOOL_FAMILIES_BY_SUBMODE = window.RoblesPixelToolFamilies;

  // Buffer de pixels persistente (camada base + camada de pintura)
  const CANVAS_W = 460;
  const CANVAS_H = 320;
  const paintCanvas = document.createElement("canvas");
  paintCanvas.width = CANVAS_W;
  paintCanvas.height = CANVAS_H;
  const paintCtx = paintCanvas.getContext("2d");

  const state = {
    submode: "manipulacao",
    brushSize: 16,
    activeFamilyBySubmode: {
      manipulacao: "pcImportGroup",
      fotografia: "lcExposureGroup",
      pintura: "krSketchGroup",
    },
    activeVariantByFamily: {
      // Manipulação
      pcImportGroup: "pcImportImage",
      pcSelectGroup: "pcMarqueeRect",
      pcTransformGroup: "pcMoveLayer",
      pcRetouchGroup: "pcEraser",
      pcBlendGroup: "pcInvertColors",
      // Fotografia
      lcExposureGroup: "lcExpUp",
      lcContrastGroup: "lcContrastUp",
      lcTempGroup: "lcWarmUp",
      lcSatGroup: "lcSatUp",
      lcPresetsGroup: "lcPresetApothecary",
      lcVignetteGroup: "lcVignetteToggle",
      // Pintura (Krita)
      krSketchGroup: "krPencilHB",
      krWatercolorGroup: "krWatercolorWash",
      krRgbaGroup: "krRgbaImpasto",
      krColorGroup: "krColorDarkBrown",
      krSizeGroup: "krBrushPlus",
    },
    // Estado Manipulação (PhotoCraft)
    pc: {
      baseImage: null,
      offsetX: 0,
      offsetY: 0,
      flipH: false,
      rotation: 0,
      inverted: false,
      pixelated: false,
      selection: null, // { x, y, w, h }
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
    },
    // Estado Fotografia (LightCraft)
    lc: {
      exposure: 100,   // % brightness
      contrast: 100,   // % contrast
      saturate: 100,   // % saturate
      warmth: 0,       // sepia %
      hue: 0,          // deg
      grayscale: 0,    // %
      vignette: false,
    },
    // Estado Pintura (Krita Engine)
    kr: {
      brushType: "krPencilHB",
      color: "#3d2d2d",
      size: 14,
      opacity: 0.85,
      isDrawing: false,
      lastX: 0,
      lastY: 0,
    },
  };

  function clearPaintCanvas() {
    paintCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  }
  clearPaintCanvas();

  function getFamilies() {
    return TOOL_FAMILIES_BY_SUBMODE[state.submode] || TOOL_FAMILIES_BY_SUBMODE.manipulacao;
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

  function getCurrentToolId() {
    return getActiveVariantForFamily(getActiveFamily()).id;
  }

  function syncWithCore() {
    const core = CORE();
    if (!core) return;
    if (typeof core.invalidateNode === "function") core.invalidateNode("l-px-frame");
    if (typeof core.emit === "function") core.emit("render:request");
    if (typeof core.render === "function") core.render();
  }

  function setPixelSubmode(submodeId) {
    if (!TOOL_FAMILIES_BY_SUBMODE[submodeId]) return;
    state.submode = submodeId;
    CORE()?.setActiveStage?.("pixel", submodeId);
    const activeFamily = getActiveFamily();
    const activeVariant = activeFamily && getActiveVariantForFamily(activeFamily);
    if (activeFamily) {
      CORE()?.setToolSelection?.("pixel", submodeId, "primary", activeFamily.id);
      if (activeVariant) CORE()?.setToolSelection?.("pixel", submodeId, "secondary", activeVariant.id);
    }
    const meta = PIXEL_SUBMODES.find((m) => m.id === submodeId);
    CORE()?.recordHistory?.("pixel", meta ? meta.label : submodeId);
    renderAllPixelBars();
    syncWithCore();
  }

  function selectFamily(familyId) {
    const fam = getFamilies().find((f) => f.id === familyId);
    if (!fam) return;
    state.activeFamilyBySubmode[state.submode] = fam.id;
    CORE()?.setToolSelection?.("pixel", state.submode, "primary", fam.id);
    const activeVariant = getActiveVariantForFamily(fam);
    if (activeVariant) {
      CORE()?.setToolSelection?.("pixel", state.submode, "secondary", activeVariant.id);
    }
    renderAllPixelBars();
    syncWithCore();
  }

  function selectVariant(variantId) {
    const fam = getActiveFamily();
    const variant = fam.variants.find((v) => v.id === variantId);
    if (!variant) return;

    state.activeVariantByFamily[fam.id] = variant.id;
    if (CORE()?.getToolContext?.("pixel", state.submode)?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("pixel", state.submode, "primary", fam.id);
    }
    CORE()?.setToolSelection?.("pixel", state.submode, "secondary", variant.id);

    // Ações imediatas de MANIPULAÇÃO (PhotoCraft)
    if (variantId === "pcImportImage") {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = "image/*";
      inp.onchange = () => {
        const file = inp.files?.[0];
        if (!file) return;
        const img = new Image();
        img.onload = () => {
          state.pc.baseImage = img;
          state.pc.offsetX = 0;
          state.pc.offsetY = 0;
          syncWithCore();
        };
        img.src = URL.createObjectURL(file);
      };
      inp.click();
    } else if (variantId === "pcNewCanvas") {
      state.pc.baseImage = null;
      state.pc.selection = null;
      clearPaintCanvas();
    } else if (variantId === "pcExportPng") {
      const a = document.createElement("a");
      a.href = paintCanvas.toDataURL("image/png");
      a.download = "robles-pixel-studio.png";
      a.click();
    } else if (variantId === "pcFlipH") {
      state.pc.flipH = !state.pc.flipH;
    } else if (variantId === "pcRotate90") {
      state.pc.rotation = (state.pc.rotation + Math.PI / 2) % (Math.PI * 2);
    } else if (variantId === "pcInvertColors") {
      state.pc.inverted = !state.pc.inverted;
    } else if (variantId === "pcPixelate") {
      state.pc.pixelated = !state.pc.pixelated;
    } else if (variantId === "pcClearSel") {
      state.pc.selection = null;
    }

    // Ações imediatas de FOTOGRAFIA (LightCraft)
    if (variantId === "lcExpUp") state.lc.exposure = Math.min(180, state.lc.exposure + 12);
    else if (variantId === "lcExpDown") state.lc.exposure = Math.max(40, state.lc.exposure - 12);
    else if (variantId === "lcContrastUp") state.lc.contrast = Math.min(180, state.lc.contrast + 14);
    else if (variantId === "lcContrastDown") state.lc.contrast = Math.max(50, state.lc.contrast - 14);
    else if (variantId === "lcWarmUp") state.lc.warmth = Math.min(65, state.lc.warmth + 12);
    else if (variantId === "lcCoolDown") {
      state.lc.warmth = Math.max(0, state.lc.warmth - 12);
      state.lc.hue -= 8;
    } else if (variantId === "lcSatUp") state.lc.saturate = Math.min(200, state.lc.saturate + 16);
    else if (variantId === "lcSatDown") state.lc.saturate = Math.max(0, state.lc.saturate - 18);
    else if (variantId === "lcPresetApothecary") {
      state.lc = { exposure: 104, contrast: 108, saturate: 88, warmth: 26, hue: 0, grayscale: 0, vignette: true };
    } else if (variantId === "lcPresetBotanical") {
      state.lc = { exposure: 102, contrast: 106, saturate: 92, warmth: 8, hue: 14, grayscale: 0, vignette: false };
    } else if (variantId === "lcPresetMono") {
      state.lc = { exposure: 105, contrast: 128, saturate: 0, warmth: 0, hue: 0, grayscale: 100, vignette: true };
    } else if (variantId === "lcVignetteToggle") {
      state.lc.vignette = !state.lc.vignette;
    } else if (variantId === "lcResetAll") {
      state.lc = { exposure: 100, contrast: 100, saturate: 100, warmth: 0, hue: 0, grayscale: 0, vignette: false };
    }

    // Ações imediatas de PINTURA (Krita Engine)
    if (
      variantId.startsWith("krPencil") ||
      variantId.startsWith("krCharcoal") ||
      variantId.startsWith("krInk") ||
      variantId.startsWith("krWatercolor") ||
      variantId.startsWith("krWaterBlender") ||
      variantId.startsWith("krRgba") ||
      variantId === "krEraser"
    ) {
      state.kr.brushType = variantId;
    } else if (variantId === "krColorDarkBrown") {
      state.kr.color = "#3d2d2d";
    } else if (variantId === "krColorSage") {
      state.kr.color = "#84987E";
    } else if (variantId === "krColorTerracotta") {
      state.kr.color = "#B86B4B";
    } else if (variantId === "krColorCustom") {
      const inp = document.createElement("input");
      inp.type = "color";
      inp.value = state.kr.color;
      inp.oninput = () => {
        state.kr.color = inp.value;
      };
      inp.click();
    } else if (variantId === "krBrushPlus") {
      state.kr.size = Math.min(64, state.kr.size + 6);
    } else if (variantId === "krBrushMinus") {
      state.kr.size = Math.max(2, state.kr.size - 6);
    }

    CORE()?.recordHistory?.("pixel", `${fam.label} → ${variant.label}`);
    renderAllPixelBars();
    syncWithCore();
  }

  // =========================================================================
  // BARRA SUPERIOR DIREITA EXCLUSIVA DO PIXEL (Manipulação > Fotografia > Pintura)
  // =========================================================================
  function renderTopRightSubmodes() {
    const vectorTopRight = document.querySelector(".hud-top-right:not(#pixel-hud-top-right)");
    const videoTopRight = document.getElementById("video-hud-top-right");
    let pixelTopRight = document.getElementById("pixel-hud-top-right");
    const isPixelActive = CORE()?.state?.activeArea === "pixel";

    if (!isPixelActive) {
      if (pixelTopRight) pixelTopRight.style.display = "none";
      if (vectorTopRight && CORE()?.state?.activeArea === "vector") {
        vectorTopRight.style.display = "inline-flex";
      }
      return;
    }

    if (vectorTopRight) vectorTopRight.style.display = "none";
    if (videoTopRight) videoTopRight.style.display = "none";

    if (!pixelTopRight) {
      pixelTopRight = document.createElement("nav");
      pixelTopRight.id = "pixel-hud-top-right";
      pixelTopRight.className = "hud-pill hud-top-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(pixelTopRight);
    }

    const mobile = CORE()?.isMobile?.() || window.innerWidth <= 768;
    pixelTopRight.style.cssText = `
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

    pixelTopRight.innerHTML = PIXEL_SUBMODES.map(
      (mode) => `
        <button
          type="button"
          class="tool-btn ${state.submode === mode.id ? "is-active" : ""}"
          data-px-submode="${mode.id}"
          title="${mode.label}"
        >${mode.icon}</button>
      `
    ).join("");

    pixelTopRight.querySelectorAll("[data-px-submode]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setPixelSubmode(btn.dataset.pxSubmode);
      });
    });
  }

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
            data-px-family="${fam.id}"
            title="${fam.label} · ${activeVar.label}"
            style="position:relative; flex-shrink:0; scroll-snap-align:center;"
          >
            ${activeVar.icon}
            ${fam.variants.length > 1 ? `<span style="position:absolute;right:3px;bottom:3px;width:0;height:0;border-left:4px solid transparent;border-bottom:4px solid currentColor;opacity:0.65;"></span>` : ""}
          </button>
        `;
      })
      .join("");

    leftBar.querySelectorAll("[data-px-family]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        selectFamily(btn.dataset.pxFamily);
        btn.scrollIntoView({ block: "center", behavior: "smooth" });
      });
    });
  }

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
            data-px-variant="${v.id}"
            title="${v.label}"
          >${v.icon}</button>
        `
      )
      .join("");

    rightBar.querySelectorAll("[data-px-variant]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const variantId = btn.dataset.pxVariant;
        selectVariant(variantId);
        const controls = window.RoblesStageControls?.pixel?.[state.submode] || [];
        if (controls.some((control) => !control.toolIds || control.toolIds.includes(variantId))) {
          CORE()?.setExpandedSlider?.("pixel", state.submode, variantId);
          renderSecondaryRightBar();
        }
      });
    });
    const toolContext = CORE()?.getToolContext?.("pixel", state.submode);
    if (toolContext?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("pixel", state.submode, "primary", fam.id);
    }
    if (CORE()?.getToolContext?.("pixel", state.submode)?.secondaryToolId !== activeVar.id) {
      CORE()?.setToolSelection?.("pixel", state.submode, "secondary", activeVar.id);
    }
    window.RoblesEngineRegistry?.renderControls?.(
      rightBar,
      "pixel",
      state.submode,
      activeVar?.id
    );
  }

  function renderAllPixelBars() {
    renderTopRightSubmodes();
    renderLeftPrimaryBar();
    renderSecondaryRightBar();
  }

  // =========================================================================
  // MOTOR DE PINCÉIS KRITA (Esboço, Aquarela & Pincéis RGBA)
  // =========================================================================
  function paintKritaStroke(x0, y0, x1, y1) {
    const brush = state.kr.brushType;
    const size = state.kr.size;
    const color = state.kr.color;
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(dist / Math.max(1, size * 0.18)));

    paintCtx.save();

    if (brush === "krEraser" || brush === "pcEraser") {
      paintCtx.fillStyle = "#FAF7F0";
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        paintCtx.beginPath();
        paintCtx.arc(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, size * 0.6, 0, Math.PI * 2);
        paintCtx.fill();
      }
      paintCtx.restore();
      return;
    }

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = x0 + (x1 - x0) * t;
      const py = y0 + (y1 - y0) * t;

      if (brush === "krPencilHB" || brush === "krCharcoal") {
        const grainCount = brush === "krCharcoal" ? 18 : 8;
        const radius = brush === "krCharcoal" ? size * 0.45 : Math.max(1.2, size * 0.14);
        paintCtx.fillStyle = color;
        paintCtx.globalAlpha = brush === "krCharcoal" ? 0.24 : 0.45;
        for (let g = 0; g < grainCount; g++) {
          const jx = (Math.random() - 0.5) * radius * 2;
          const jy = (Math.random() - 0.5) * radius * 2;
          paintCtx.fillRect(px + jx, py + jy, 1.3, 1.3);
        }
      } else if (brush === "krInkPen") {
        paintCtx.fillStyle = color;
        paintCtx.globalAlpha = 0.95;
        paintCtx.beginPath();
        paintCtx.arc(px, py, Math.max(1.1, size * 0.18), 0, Math.PI * 2);
        paintCtx.fill();
      } else if (brush === "krWatercolorWash" || brush === "krWatercolorEdge") {
        const r = size * 0.85;
        paintCtx.globalAlpha = 0.06;
        paintCtx.fillStyle = color;
        paintCtx.beginPath();
        paintCtx.arc(px, py, r, 0, Math.PI * 2);
        paintCtx.fill();

        if (brush === "krWatercolorEdge") {
          paintCtx.globalAlpha = 0.14;
          paintCtx.strokeStyle = color;
          paintCtx.lineWidth = 1.2;
          paintCtx.beginPath();
          paintCtx.arc(px, py, r, 0, Math.PI * 2);
          paintCtx.stroke();
        }
      } else if (brush === "krWaterBlender") {
        paintCtx.globalAlpha = 0.08;
        paintCtx.fillStyle = "#FAF7F0";
        paintCtx.beginPath();
        paintCtx.arc(px, py, size * 0.9, 0, Math.PI * 2);
        paintCtx.fill();
      } else if (brush === "krRgbaImpasto" || brush === "krRgbaBristle" || brush === "krRgbaAirbrush") {
        if (brush === "krRgbaAirbrush") {
          const grad = paintCtx.createRadialGradient(px, py, 1, px, py, size);
          grad.addColorStop(0, color);
          grad.addColorStop(1, "rgba(250,247,240,0)");
          paintCtx.globalAlpha = 0.16;
          paintCtx.fillStyle = grad;
          paintCtx.beginPath();
          paintCtx.arc(px, py, size, 0, Math.PI * 2);
          paintCtx.fill();
        } else {
          const bristles = brush === "krRgbaBristle" ? 9 : 5;
          paintCtx.strokeStyle = color;
          paintCtx.lineWidth = brush === "krRgbaBristle" ? 1.4 : size * 0.35;
          paintCtx.globalAlpha = brush === "krRgbaBristle" ? 0.35 : 0.65;
          for (let b = 0; b < bristles; b++) {
            const off = ((b / bristles) - 0.5) * size;
            paintCtx.beginPath();
            paintCtx.moveTo(px + off, py - 1);
            paintCtx.lineTo(px + off + 1.5, py + 1);
            paintCtx.stroke();
          }
        }
      }
    }

    paintCtx.restore();
  }

  // =========================================================================
  // RENDERIZAÇÃO DO QUADRO PIXEL NO PALCO CENTRAL
  // =========================================================================
  function renderPixelCanvas(ctx) {
    ctx.save();

    // Aplica filtros fotográficos do LightCraft + efeitos do PhotoCraft
    const filters = [
      `brightness(${state.lc.exposure}%)`,
      `contrast(${state.lc.contrast}%)`,
      `saturate(${state.lc.saturate}%)`,
      `sepia(${state.lc.warmth}%)`,
      `hue-rotate(${state.lc.hue}deg)`,
      `grayscale(${state.lc.grayscale}%)`,
    ];
    if (state.pc.inverted) filters.push("invert(1)");
    ctx.filter = filters.join(" ");

    // Moldura do quadro
    ctx.beginPath();
    ctx.rect(-CANVAS_W / 2, -CANVAS_H / 2, CANVAS_W, CANVAS_H);
    ctx.clip();

    // Camada de Pintura Krita
    ctx.drawImage(paintCanvas, -CANVAS_W / 2, -CANVAS_H / 2, CANVAS_W, CANVAS_H);

    // Camada de Imagem Importada (PhotoCraft)
    if (state.pc.baseImage) {
      ctx.save();
      ctx.translate(state.pc.offsetX, state.pc.offsetY);
      ctx.rotate(state.pc.rotation);
      if (state.pc.flipH) ctx.scale(-1, 1);
      const ratio = Math.min(CANVAS_W / state.pc.baseImage.width, CANVAS_H / state.pc.baseImage.height);
      const iw = state.pc.baseImage.width * ratio;
      const ih = state.pc.baseImage.height * ratio;
      ctx.drawImage(state.pc.baseImage, -iw / 2, -ih / 2, iw, ih);
      ctx.restore();
    }

    ctx.filter = "none";

    // Vinheta óptica LightCraft
    if (state.lc.vignette) {
      const vig = ctx.createRadialGradient(0, 0, CANVAS_W * 0.25, 0, 0, CANVAS_W * 0.65);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(28,20,20,0.52)");
      ctx.fillStyle = vig;
      ctx.fillRect(-CANVAS_W / 2, -CANVAS_H / 2, CANVAS_W, CANVAS_H);
    }

    // Seleção retangular ativa (PhotoCraft)
    if (state.pc.selection) {
      const s = state.pc.selection;
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(s.x, s.y, s.w, s.h);
      ctx.setLineDash([]);
    }

    ctx.restore();

    // Borda externa & HUD de status
    ctx.save();
    ctx.strokeStyle = "rgba(61, 45, 45, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-CANVAS_W / 2, -CANVAS_H / 2, CANVAS_W, CANVAS_H);
    ctx.fillStyle = "rgba(61, 45, 45, 0.78)";
    ctx.font = "600 10px monospace";
    const hudLabel =
      state.submode === "manipulacao"
        ? "PIXEL · PHOTOCRAFT (MANIPULAÇÃO)"
        : state.submode === "fotografia"
        ? `PIXEL · LIGHTCRAFT (EV ${state.lc.exposure}% · C ${state.lc.contrast}%)`
        : `PIXEL · KRITA BRUSH (${state.kr.size}px · ${state.kr.color})`;
    ctx.fillText(hudLabel, -CANVAS_W / 2, -CANVAS_H / 2 - 8);
    ctx.restore();
  }

  // Conversão de coordenada do mouse/toque para o espaço local do quadro (460x320)
  function toCanvasCoords(worldX, worldY) {
    return {
      cx: worldX + CANVAS_W / 2,
      cy: worldY + CANVAS_H / 2,
    };
  }

  function handlePointerDown(x, y) {
    const tool = getCurrentToolId();
    const { cx, cy } = toCanvasCoords(x, y);

    if (state.submode === "pintura" || tool === "pcEraser") {
      state.kr.isDrawing = true;
      state.kr.lastX = cx;
      state.kr.lastY = cy;
      paintKritaStroke(cx, cy, cx, cy);
      syncWithCore();
    } else if (state.submode === "manipulacao") {
      state.pc.isDragging = true;
      state.pc.dragStartX = x;
      state.pc.dragStartY = y;
      if (tool === "pcMarqueeRect") {
        state.pc.selection = { x, y, w: 0, h: 0 };
      }
    }
  }

  function handlePointerMove(x, y) {
    const tool = getCurrentToolId();
    const { cx, cy } = toCanvasCoords(x, y);

    if (state.kr.isDrawing && (state.submode === "pintura" || tool === "pcEraser")) {
      paintKritaStroke(state.kr.lastX, state.kr.lastY, cx, cy);
      state.kr.lastX = cx;
      state.kr.lastY = cy;
      syncWithCore();
    } else if (state.pc.isDragging && state.submode === "manipulacao") {
      if (tool === "pcMoveLayer") {
        state.pc.offsetX += x - state.pc.dragStartX;
        state.pc.offsetY += y - state.pc.dragStartY;
        state.pc.dragStartX = x;
        state.pc.dragStartY = y;
      } else if (tool === "pcMarqueeRect" && state.pc.selection) {
        state.pc.selection.w = x - state.pc.dragStartX;
        state.pc.selection.h = y - state.pc.dragStartY;
      }
      syncWithCore();
    }
  }

  function handlePointerUp() {
    state.kr.isDrawing = false;
    state.pc.isDragging = false;
  }

  function hidePixelOnlyUI() {
    const pixelTopRight = document.getElementById("pixel-hud-top-right");
    const vectorTopRight = document.querySelector(".hud-top-right:not(#pixel-hud-top-right):not(#video-hud-top-right)");
    if (pixelTopRight) pixelTopRight.style.display = "none";
    if (vectorTopRight && CORE()?.state?.activeArea === "vector") {
      vectorTopRight.style.display = "inline-flex";
    }
  }

  const moduleApi = {
    onGlobalText(text, fontSize) {
      paintCtx.save();
      paintCtx.fillStyle = state.kr.color;
      paintCtx.font = `700 ${Math.max(8, Math.min(240, Number(fontSize) || 24))}px system-ui, sans-serif`;
      paintCtx.textAlign = "center";
      paintCtx.textBaseline = "middle";
      paintCtx.fillText(String(text || "Texto").slice(0, 120), CANVAS_W / 2, CANVAS_H / 2, CANVAS_W - 24);
      paintCtx.restore();
      syncWithCore();
      return true;
    },
    onGlobalToolStyleChange(property, value) {
      if (property === "strokeWidth") {
        state.brushSize = value;
        state.kr.size = value;
      } else if (property === "color") {
        state.kr.color = value;
      } else if (property === "fontSize") {
        state.globalTextSize = value;
      } else {
        return false;
      }
      syncWithCore();
      return true;
    },
    onActivate() {
      state.submode = CORE()?.state?.activeStageByArea?.pixel || "manipulacao";
      renderAllPixelBars();
      syncWithCore();
    },
    onDeactivate() {
      hidePixelOnlyUI();
    },
    renderBars: renderAllPixelBars,
    serializeDocument() {
      const stateSnapshot = JSON.parse(JSON.stringify(state, (key, value) => {
        if (typeof value === "function" || ["baseImage", "image", "videoEl", "canvas", "ctx", "rafId"].includes(key)) {
          return undefined;
        }
        return value;
      }));
      let paintDataUrl = null;
      try {
        paintDataUrl = paintCanvas.toDataURL("image/png");
      } catch (error) {
        console.error("[Robles] Não foi possível serializar a camada raster.", error);
      }
      return { state: stateSnapshot, paintDataUrl };
    },
    loadDocument(snapshot) {
      if (!snapshot || typeof snapshot !== "object") return;
      if (snapshot.state && typeof snapshot.state === "object") {
        Object.assign(state, snapshot.state);
      }
      state.submode = CORE()?.state?.activeStageByArea?.pixel || "manipulacao";
      if (snapshot.paintDataUrl) {
        const image = new Image();
        image.onload = () => {
          paintCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
          paintCtx.drawImage(image, 0, 0, CANVAS_W, CANVAS_H);
          syncWithCore();
        };
        image.onerror = (error) => console.error("[Robles] Não foi possível restaurar a camada raster.", error);
        image.src = snapshot.paintDataUrl;
      }
      renderAllPixelBars();
      syncWithCore();
    },
    onToolParameterChange(parameter, value, { area }) {
      if (parameter === "brushSize") {
        state.brushSize = value;
        state.kr.size = value;
      } else if (parameter === "exposure") {
        state.lc.exposure = 100 + value;
      } else if (parameter === "contrast") {
        state.lc.contrast = 100 + value;
      } else if (parameter === "scale") {
        CORE().state.measuresByArea[area].scale = value;
      } else if (parameter === "opacity") {
        state.kr.opacity = value;
      }
      syncWithCore();
    },
    renderNode(node, bCtx) {
      const w = bCtx.canvas.width, h = bCtx.canvas.height;
      bCtx.clearRect(0, 0, w, h);
      bCtx.save();
      bCtx.translate(w / 2, h / 2);
      renderPixelCanvas(bCtx);
      bCtx.restore();
    },
    render(ctx, width, height) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      renderPixelCanvas(ctx);
      ctx.restore();
    },
    onMouseDown: handlePointerDown,
    onMouseMove: handlePointerMove,
    onMouseUp: handlePointerUp,
  };

  window.RoblesCore?.registerModule?.("pixel", moduleApi);
  window.RoblesStudio?.registerModule?.("pixel", moduleApi);

  window.RoblesCore?.on?.("area:changed", (area) => {
    if (area === "pixel") {
      state.submode = window.RoblesCore?.state?.activeStageByArea?.pixel || "manipulacao";
      renderAllPixelBars();
    } else {
      hidePixelOnlyUI();
    }
  });

  window.RoblesCore?.on?.("stage:changed", ({ area, stage }) => {
    if (area !== "pixel" || !TOOL_FAMILIES_BY_SUBMODE[stage]) return;
    state.submode = stage;
    renderAllPixelBars();
  });

  if (window.RoblesCore?.state?.activeArea === "pixel") {
    state.submode = window.RoblesCore?.state?.activeStageByArea?.pixel || "manipulacao";
    renderAllPixelBars();
  }
})();