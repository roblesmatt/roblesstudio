(() => {
  const Core = window.RoblesCore;
  if (!Core) return;

  const BACKDROP_ID = "robles-brush-studio-backdrop";

  const SMUDGE_SECTION = {
    id: "smudgeMix",
    label: "Mistura",
    heading: "Dinâmica de borragem e mistura",
    icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11c0-2-1.3-3.5-2.8-3.5-.9 0-1.7.5-2.2 1.2-.3-1.6-1.5-2.7-3-2.7-1.7 0-3 1.4-3 3.2v1.2C5.7 10.8 5 11.8 5 13c0 4.4 3.1 7 7 7s7-2.6 7-7c0-.8-.4-1.5-1-2Z"/></svg>`,
    params: [
      { key: "smudgeCharge", label: "Carga de tinta", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 65 },
      { key: "smudgeDilution", label: "Diluição", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 45 },
      { key: "smudgePull", label: "Arrasto", min: 5, max: 100, step: 1, suffix: "%", defaultVal: 75 },
    ],
  };

  const ERASER_SECTION = {
    id: "eraserProps",
    label: "Borracha",
    heading: "Dinâmica da borracha",
    icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>`,
    params: [
      { key: "eraserFlow", label: "Fluxo de apagamento", min: 5, max: 100, step: 1, suffix: "%", defaultVal: 100 },
      { key: "eraserSoftness", label: "Suavidade da borda", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Seca", defaultVal: 20 },
    ],
  };

  const BASE_SECTIONS = [
    {
      id: "strokePath",
      label: "Caminho do traçado",
      heading: "Propriedades do traçado",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 18c4-10 12-10 16 0"/></svg>`,
      params: [
        { key: "spacing", label: "Espaçamento", min: 1, max: 100, step: 1, suffix: "%", defaultVal: 5 },
        { key: "spacingJitter", label: "Tremulação do Espaçamento", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 0 },
        { key: "lateralJitter", label: "Tremulação Lateral", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 9 },
        { key: "linearJitter", label: "Tremulação Linear", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 3 },
        { key: "falloff", label: "Queda", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 0 },
      ],
    },
    {
      id: "stabilization",
      label: "Estabilização",
      heading: "Estabilização e linha",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12h6l3-6 3 12 3-6h3"/></svg>`,
      params: [
        { key: "streamline", label: "Linha fluida", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 20 },
        { key: "stabilization", label: "Estabilização", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 15 },
      ],
    },
    {
      id: "taper",
      label: "Estreitamento",
      heading: "Estreitamento das pontas",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 16 Q12 8 21 12 Q12 15 3 16 Z"/></svg>`,
      params: [
        { key: "taperStart", label: "Início do traço", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 35 },
        { key: "taperEnd", label: "Fim do traço", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 45 },
      ],
    },
    {
      id: "shape",
      label: "Forma",
      heading: "Forma da ponta",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7"/></svg>`,
      params: [
        { key: "roundness", label: "Arredondamento", min: 10, max: 100, step: 1, suffix: "%", defaultVal: 45 },
        { key: "angle", label: "Ângulo", min: -180, max: 180, step: 1, suffix: "°", defaultVal: -22 },
      ],
    },
    {
      id: "grain",
      label: "Granulado",
      heading: "Textura e granulado",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/></svg>`,
      params: [
        { key: "grainScale", label: "Escala do granulado", min: 10, max: 200, step: 1, suffix: "%", defaultVal: 100 },
        { key: "grainDepth", label: "Profundidade", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 35 },
      ],
    },
    {
      id: "dynamics",
      label: "Dinâmica",
      heading: "Dinâmica do traço",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 20a8 8 0 1 0-8-8"/><path d="M12 12l4-4"/></svg>`,
      params: [
        { key: "sizeJitter", label: "Tremulação de tamanho", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 10 },
        { key: "opacityJitter", label: "Tremulação de opacidade", min: 0, max: 100, step: 1, suffix: "%", zeroLabel: "Sem", defaultVal: 5 },
      ],
    },
  ];

  const DEFAULT_PROPS = {
    smudgeCharge: 65,
    smudgeDilution: 45,
    smudgePull: 75,
    eraserFlow: 100,
    eraserSoftness: 20,
    spacing: 5,
    spacingJitter: 0,
    lateralJitter: 9,
    linearJitter: 3,
    falloff: 0,
    streamline: 20,
    stabilization: 15,
    taperStart: 35,
    taperEnd: 45,
    roundness: 45,
    angle: -22,
    grainScale: 100,
    grainDepth: 35,
    sizeJitter: 10,
    opacityJitter: 5,
  };

  let studioState = {
    isOpen: false,
    mode: "brush",
    activeSectionId: BASE_SECTIONS[0].id,
    brushSpec: null,
    draftProps: { ...DEFAULT_PROPS },
    onApplyCallback: null,
    padStrokes: [],
    isDrawingPad: false,
  };

  function getActiveSections() {
    if (studioState.mode === "smudge") return [SMUDGE_SECTION, ...BASE_SECTIONS];
    if (studioState.mode === "eraser") return [ERASER_SECTION, ...BASE_SECTIONS];
    return BASE_SECTIONS;
  }

  function resolveThemeInk(el) {
    const fromEl = el ? getComputedStyle(el).color : "";
    if (fromEl) return fromEl;
    const varInk = getComputedStyle(document.documentElement)
      .getPropertyValue("--ink-primary")
      .trim();
    return varInk || "currentColor";
  }

  function getPropsForBrush(ctx, brushSpec) {
    const ws = ctx?.ws || Core.state || {};
    ws.brushStudioSettings = ws.brushStudioSettings || {};
    const id = brushSpec?.id || "default-brush";
    const saved = ws.brushStudioSettings[id] || {};
    return {
      ...DEFAULT_PROPS,
      ...(brushSpec?.taper
        ? {
            taperStart: Math.round(brushSpec.taper * 80),
            taperEnd: Math.round(brushSpec.taper * 90),
          }
        : {}),
      ...(Number.isFinite(brushSpec?.aspect)
        ? { roundness: Math.round(brushSpec.aspect * 100) }
        : {}),
      ...(Number.isFinite(brushSpec?.angle) ? { angle: brushSpec.angle } : {}),
      ...saved,
    };
  }

  function formatParamValue(param, rawVal) {
    const num = Number(rawVal) || 0;
    if (param.zeroLabel && num === 0) return param.zeroLabel;
    return `${num}${param.suffix || ""}`;
  }

  function renderSampleCurve(canvas, props, brushSpec) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(40, Math.round(rect.width || canvas.clientWidth || 180));
    const h = Math.max(24, Math.round(rect.height || canvas.clientHeight || 54));

    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const ink = resolveThemeInk(canvas);
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;

    const spacingPx = Math.max(1.5, (props.spacing / 100) * 14);
    const steps = Math.max(24, Math.floor((w - 24) / spacingPx));
    const baseRadius = Math.max(1.5, ((props.roundness || 50) / 100) * 5.5);

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = 12 + t * (w - 24);
      const waveY = h * 0.56 - Math.sin(t * Math.PI) * (h * 0.22);
      const latOffset = Math.sin(i * 2.7) * ((props.lateralJitter || 0) / 100) * 6;
      const linOffset = Math.cos(i * 1.9) * ((props.linearJitter || 0) / 100) * 4;

      let taper = 1;
      if (t < 0.22) {
        taper *= 0.25 + 0.75 * (t / 0.22) * ((props.taperStart || 0) / 100 || 0.5);
      }
      if (t > 0.78) {
        taper *= 0.25 + 0.75 * ((1 - t) / 0.22) * ((props.taperEnd || 0) / 100 || 0.5);
      }

      const jitterScale = 1 + Math.sin(i * 3.1) * ((props.sizeJitter || 0) / 200);
      const r = Math.max(1, baseRadius * Math.max(0.2, taper) * jitterScale);

      const modeAlphaMult =
        studioState.mode === "smudge"
          ? Math.max(0.18, ((props.smudgePull ?? 75) / 100) * (1 - t * 0.55))
          : studioState.mode === "eraser"
          ? Math.max(0.2, (props.eraserFlow ?? 100) / 100)
          : 1;

      ctx.save();
      ctx.globalAlpha = Math.max(
        0.15,
        (1 - ((props.opacityJitter || 0) / 100) * (Math.abs(Math.sin(i * 2.3)) * 0.6)) * modeAlphaMult
      );
      ctx.translate(x + linOffset, waveY + latOffset);
      ctx.rotate(((props.angle || 0) * Math.PI) / 180);

      if (brushSpec?.shape === "spray") {
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1, r * 0.45), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.35, Math.max(1, r * 0.65), 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  function renderDrawingPad(canvas, strokes, props) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(80, Math.round(rect.width || canvas.clientWidth || 300));
    const h = Math.max(80, Math.round(rect.height || canvas.clientHeight || 360));

    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = resolveThemeInk(canvas);

    const listToDraw = strokes.length
      ? strokes
      : [
          Array.from({ length: 48 }, (_, idx) => {
            const p = idx / 47;
            return {
              x: w * 0.18 + p * w * 0.64,
              y: h * 0.78 - p * h * 0.56 + Math.sin(p * Math.PI * 5) * 24,
            };
          }),
        ];

    const spacingPx = Math.max(2, (props.spacing / 100) * 14);
    const baseSize = 8;

    listToDraw.forEach((pts) => {
      if (!Array.isArray(pts) || pts.length < 2) return;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        const count = Math.max(1, Math.floor(dist / spacingPx));

        for (let s = 1; s <= count; s++) {
          const t = s / count;
          const x = a.x + (b.x - a.x) * t;
          const y = a.y + (b.y - a.y) * t;
          const jitter = ((props.lateralJitter || 0) / 100) * 8;
          const ox = Math.sin(i * 13 + s * 7) * jitter;
          const oy = Math.cos(i * 11 + s * 5) * jitter;

          ctx.save();
          if (studioState.mode === "smudge") {
            const prog = i / pts.length;
            ctx.globalAlpha = Math.max(
              0.15,
              ((props.smudgePull ?? 75) / 100) * (1 - prog * 0.45)
            );
          } else if (studioState.mode === "eraser") {
            ctx.globalAlpha = Math.max(0.2, (props.eraserFlow ?? 100) / 100);
          }
          ctx.translate(x + ox, y + oy);
          ctx.rotate(((props.angle || 0) * Math.PI) / 180);
          ctx.beginPath();
          ctx.ellipse(
            0,
            0,
            baseSize * 0.75,
            Math.max(1.2, baseSize * ((props.roundness || 50) / 140)),
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.restore();
        }
      }
    });

    ctx.restore();
  }

  function ensureBackdrop() {
    let backdrop = document.getElementById(BACKDROP_ID);
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = BACKDROP_ID;
      backdrop.className = "rbs-backdrop";
      backdrop.innerHTML = `
        <div class="rbs-modal" role="dialog" aria-modal="true" aria-label="Estúdio de Pincéis">
          <div class="rbs-header">
            <div class="rbs-title-group">
              <h2 class="rbs-title" id="rbs-studio-title">Estúdio de Pincéis</h2>
              <span class="rbs-brush-name" id="rbs-brush-name"></span>
            </div>
            <div class="rbs-actions">
              <button type="button" class="rbs-btn" id="rbs-cancel-btn">Cancelar</button>
              <button type="button" class="rbs-btn is-primary" id="rbs-done-btn">Concluir</button>
            </div>
          </div>

          <aside class="rbs-nav">
            <canvas class="rbs-mini-preview" id="rbs-mini-preview"></canvas>
            <div class="rbs-nav-list" id="rbs-nav-list"></div>
          </aside>

          <section class="rbs-inspector" id="rbs-inspector"></section>

          <section class="rbs-pad">
            <div class="rbs-pad-toolbar">
              <span class="rbs-pad-tag">Bloco de Desenho</span>
              <button type="button" class="rbs-btn" id="rbs-clear-pad-btn">Limpar</button>
            </div>
            <canvas class="rbs-pad-canvas" id="rbs-pad-canvas"></canvas>
          </section>
        </div>
      `;
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeStudio(false);
      });

      backdrop.querySelector("#rbs-cancel-btn")?.addEventListener("click", () => closeStudio(false));
      backdrop.querySelector("#rbs-done-btn")?.addEventListener("click", () => closeStudio(true));
      backdrop.querySelector("#rbs-clear-pad-btn")?.addEventListener("click", () => {
        studioState.padStrokes = [];
        renderDrawingPad(
          backdrop.querySelector("#rbs-pad-canvas"),
          studioState.padStrokes,
          studioState.draftProps
        );
      });

      const padCanvas = backdrop.querySelector("#rbs-pad-canvas");
      if (padCanvas) {
        padCanvas.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          padCanvas.setPointerCapture(e.pointerId);
          const rect = padCanvas.getBoundingClientRect();
          studioState.isDrawingPad = true;
          studioState.padStrokes.push([{ x: e.clientX - rect.left, y: e.clientY - rect.top }]);
          renderDrawingPad(padCanvas, studioState.padStrokes, studioState.draftProps);
        });

        padCanvas.addEventListener("pointermove", (e) => {
          if (!studioState.isDrawingPad) return;
          const rect = padCanvas.getBoundingClientRect();
          const curStroke = studioState.padStrokes[studioState.padStrokes.length - 1];
          if (curStroke) {
            curStroke.push({ x: e.clientX - rect.left, y: e.clientY - rect.top });
            renderDrawingPad(padCanvas, studioState.padStrokes, studioState.draftProps);
          }
        });

        const stopPad = () => {
          studioState.isDrawingPad = false;
        };
        padCanvas.addEventListener("pointerup", stopPad);
        padCanvas.addEventListener("pointercancel", stopPad);
      }
    }
    return backdrop;
  }

  function refreshPreviews(backdrop) {
    renderSampleCurve(
      backdrop.querySelector("#rbs-mini-preview"),
      studioState.draftProps,
      studioState.brushSpec
    );
    renderDrawingPad(
      backdrop.querySelector("#rbs-pad-canvas"),
      studioState.padStrokes,
      studioState.draftProps
    );
  }

  function renderStudio() {
    const backdrop = ensureBackdrop();
    backdrop.classList.toggle("is-open", studioState.isOpen);
    if (!studioState.isOpen) return;

    const sections = getActiveSections();
    if (!sections.some((s) => s.id === studioState.activeSectionId)) {
      studioState.activeSectionId = sections[0].id;
    }

    const titleEl = backdrop.querySelector("#rbs-studio-title");
    if (titleEl) {
      titleEl.textContent =
        studioState.mode === "smudge"
          ? "Estúdio de Borragem"
          : studioState.mode === "eraser"
          ? "Estúdio de Borracha"
          : "Estúdio de Pincéis";
    }

    const nameEl = backdrop.querySelector("#rbs-brush-name");
    if (nameEl) {
      nameEl.textContent = studioState.brushSpec?.name || "Pincel";
    }

    const navList = backdrop.querySelector("#rbs-nav-list");
    if (navList) {
      navList.innerHTML = sections
        .map(
          (sec) => `
        <button type="button" class="rbs-nav-item ${sec.id === studioState.activeSectionId ? "is-active" : ""}" data-sec-id="${sec.id}">
          <span class="rbs-nav-icon">${sec.icon}</span>
          <span>${sec.label}</span>
        </button>
      `
        )
        .join("");

      navList.querySelectorAll("[data-sec-id]").forEach((btn) => {
        btn.onclick = () => {
          studioState.activeSectionId = btn.dataset.secId;
          renderStudio();
        };
      });
    }

    const activeSection =
      sections.find((s) => s.id === studioState.activeSectionId) || sections[0];
    const inspector = backdrop.querySelector("#rbs-inspector");
    if (inspector) {
      inspector.innerHTML = `
        <h3 class="rbs-section-heading">${activeSection.heading}</h3>${activeSection.params
          .map((p) => {
            const val = Number(studioState.draftProps[p.key] ?? p.defaultVal ?? 0);
            const pct = Math.max(0, Math.min(100, ((val - p.min) / (p.max - p.min)) * 100));
            return `
              <div class="rsp-slider-h" data-param-key="${p.key}">
                <div class="rsp-slider-h-head">
                  <span class="rsp-slider-h-label">${p.label}</span>
                </div>
                <div class="rsp-slider-h-row">
                  <div class="rsp-track-h" data-min="${p.min}" data-max="${p.max}" data-step="${p.step || 1}" style="--pct:${pct}%"></div>
                  <input type="text" class="rsp-slider-h-val" value="${formatParamValue(p, val)}" aria-label="${p.label}">
                </div>
              </div>
            `;
          })
          .join("")}
      `;

      inspector.querySelectorAll(".rsp-slider-h").forEach((row) => {
        const key = row.dataset.paramKey;
        const param = activeSection.params.find((item) => item.key === key);
        if (!param) return;

        const track = row.querySelector(".rsp-track-h");
        const input = row.querySelector(".rsp-slider-h-val");

        const setVal = (nextRaw) => {
          const clamped = Math.max(
            param.min,
            Math.min(param.max, Math.round(Number(nextRaw) || 0))
          );
          studioState.draftProps[key] = clamped;
          const nextPct = ((clamped - param.min) / (param.max - param.min)) * 100;
          if (track) track.style.setProperty("--pct", `${nextPct}%`);
          if (input && document.activeElement !== input) {
            input.value = formatParamValue(param, clamped);
          }
          refreshPreviews(backdrop);
        };

        if (track) {
          const updateFromX = (clientX) => {
            const rect = track.getBoundingClientRect();
            if (!rect.width) return;
            const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            setVal(param.min + ratio * (param.max - param.min));
          };

          track.onpointerdown = (e) => {
            e.preventDefault();
            track.setPointerCapture(e.pointerId);
            updateFromX(e.clientX);

            const onMove = (ev) => updateFromX(ev.clientX);
            const onUp = () => {
              track.removeEventListener("pointermove", onMove);
              track.removeEventListener("pointerup", onUp);
              track.removeEventListener("pointercancel", onUp);
            };
            track.addEventListener("pointermove", onMove);
            track.addEventListener("pointerup", onUp);
            track.addEventListener("pointercancel", onUp);
          };
        }

        if (input) {
          input.addEventListener("focus", () => {
            input.value = String(studioState.draftProps[key] ?? 0);
            input.select();
          });
          input.addEventListener("change", () => {
            const parsed = parseFloat(String(input.value).replace(/[^\d.-]/g, ""));
            if (Number.isFinite(parsed)) {
              setVal(parsed);
            }
            input.value = formatParamValue(param, studioState.draftProps[key]);
          });
          input.addEventListener("blur", () => {
            input.value = formatParamValue(param, studioState.draftProps[key]);
          });
        }
      });
    }

    requestAnimationFrame(() => refreshPreviews(backdrop));
  }

  function openStudio(ctx, brushSpec, onApply, options = {}) {
    const mode =
      options?.mode === "smudge"
        ? "smudge"
        : options?.mode === "eraser"
        ? "eraser"
        : "brush";
    const baseProps = getPropsForBrush(ctx, brushSpec);
    const defaultSecId =
      mode === "smudge"
        ? SMUDGE_SECTION.id
        : mode === "eraser"
        ? ERASER_SECTION.id
        : BASE_SECTIONS[0].id;
    studioState = {
      isOpen: true,
      mode,
      activeSectionId: defaultSecId,
      brushSpec,
      draftProps: { ...baseProps },
      onApplyCallback: onApply || null,
      padStrokes: [],
      isDrawingPad: false,
    };
    renderStudio();
  }

  function closeStudio(applyChanges) {
    if (applyChanges && studioState.brushSpec) {
      const ws = Core.state || {};
      ws.brushStudioSettings = ws.brushStudioSettings || {};
      ws.brushStudioSettings[studioState.brushSpec.id] = { ...studioState.draftProps };

      if (typeof studioState.onApplyCallback === "function") {
        studioState.onApplyCallback({ ...studioState.draftProps });
      }

      const prefix =
        studioState.mode === "smudge"
          ? "Borragem"
          : studioState.mode === "eraser"
          ? "Borracha"
          : "Estúdio";
      Core.recordHistory("pixel", `${prefix} · ${studioState.brushSpec.name}`, {
        layerId: "l-px-canvas",
        stage: "pintura",
        params: { brushId: studioState.brushSpec.id, ...studioState.draftProps },
      });
    }

    studioState.isOpen = false;
    studioState.isDrawingPad = false;
    renderStudio();
  }

  Core.on("ui:update", () => {
    if (studioState.isOpen) {
      refreshPreviews(ensureBackdrop());
    }
  });

  window.RoblesBrushStudio = {
    open: openStudio,
    close: () => closeStudio(false),
    getSettings: getPropsForBrush,
  };
})();
