(() => {
  window.RoblesVectorTools = window.RoblesVectorTools || [];

  const getIcon = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  const POPOVER_ID = "robles-contour-side-popover";

  let outsideClickBound = false;
  let latestToolCtx = null;

  function hidePopover() {
    const pop = document.getElementById(POPOVER_ID);
    if (pop) {
      pop.style.display = "none";
      pop._renderedKey = "";
      pop._isDraggingTrack = false;
    }
  }

  function isInsideProtectedElement(event, pop) {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    for (const node of path) {
      if (node === pop) return true;
      if (node instanceof Element && node.matches(".hud-right, .hud-right [data-vec-variant]")) {
        return true;
      }
    }
    const target = event.target;
    if (!target || !(target instanceof Element)) return false;
    return Boolean(
      (pop && pop.contains(target)) || target.closest(".hud-right, .hud-right [data-vec-variant]")
    );
  }

  function bindOutsideClickDismiss() {
    if (outsideClickBound) return;
    outsideClickBound = true;

    document.addEventListener("click", (e) => {
      const pop = document.getElementById(POPOVER_ID);
      if (!pop || pop.style.display === "none") return;
      if (pop._isDraggingTrack || pop._ignoreNextOutsideClick) {
        pop._ignoreNextOutsideClick = false;
        return;
      }
      if (isInsideProtectedElement(e, pop)) return;

      if (latestToolCtx?.state) {
        latestToolCtx.state._sidePopoverMode = null;
        latestToolCtx.state._typoPopoverMode = null;
        latestToolCtx.state._folhaPopoverMode = null;
      }
      hidePopover();
      latestToolCtx?.sync?.();
    });
  }

  function ensurePopover() {
    bindOutsideClickDismiss();
    let pop = document.getElementById(POPOVER_ID);
    if (!pop) {
      pop = document.createElement("div");
      pop.id = POPOVER_ID;
      pop.className = "robles-side-popover";
      pop.addEventListener("pointerdown", (e) => e.stopPropagation());
      pop.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
      document.body.appendChild(pop);
    }
    return pop;
  }

  function ensureTypoState(ctx) {
    const tWs = ctx.workspaces?.typography;
    if (!tWs) return null;
    if (!Array.isArray(tWs.customGlyphs)) tWs.customGlyphs = [];
    if (!tWs.activeLigature) tWs.activeLigature = "fi";
    if (!Number.isFinite(tWs.proofSize)) tWs.proofSize = 18;
    if (!Number.isFinite(tWs.glyphBodySize)) tWs.glyphBodySize = 24;
    if (!Number.isFinite(tWs.kerningTracking)) tWs.kerningTracking = 0;
    if (!Number.isFinite(tWs.advanceWidth)) tWs.advanceWidth = 220;
    return tWs;
  }

  function scalePathToBodySize(ctx, path, nextSize) {
    if (!path) return;
    if (path.type === "text" || path.type === "arcText") {
      path.fontSize = nextSize;
      return;
    }
    if (!Array.isArray(path.points) || !path.points.length) return;
    if (!Number.isFinite(path._baseBodySize) || !Array.isArray(path._baseBodyPoints)) {
      path._baseBodySize = Math.max(10, Number(path.fontSize) || 24);
      path._baseBodyPoints = path.points.map((p) => ({ x: p.x, y: p.y }));
    }
    const ratio = nextSize / path._baseBodySize;
    const xs = path._baseBodyPoints.map((p) => p.x);
    const ys = path._baseBodyPoints.map((p) => p.y);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    path.fontSize = nextSize;
    path.points = path._baseBodyPoints.map((p) => ({
      x: cx + (p.x - cx) * ratio,
      y: cy + (p.y - cy) * ratio,
    }));
  }

  function syncCalibrePopover(ctx, forceRebuild = false) {
    latestToolCtx = ctx;
    const isTypo = ctx.state?.submode === "typography";
    const isActiveFam = ctx.ws?.activeFamilyId === "calibreGroup";
    const mode = ctx.state?._typoPopoverMode;

    if (!isTypo || !isActiveFam || !mode) {
      hidePopover();
      return;
    }

    const tWs = ensureTypoState(ctx);
    if (!tWs) return;

    const pop = ensurePopover();
    const rightBar = document.querySelector(".hud-right");
    const variantByMode = {
      glyph: "calibreGlyphForge",
      cadence: "calibreCadence",
      ligature: "calibreLigatureWeave",
      proof: "calibreProofBank",
      deck: "calibreGlyphDeck",
    };

    const anchor = rightBar?.querySelector(`[data-vec-variant="${variantByMode[mode] || ""}"]`);
    if (anchor) {
      const rect = anchor.getBoundingClientRect();
      const clampedTop = Math.max(135, Math.min(window.innerHeight - 145, rect.top + rect.height / 2));
      pop.style.top = `${clampedTop}px`;
    } else {
      pop.style.top = "50%";
    }
    pop.style.display = "flex";

    const sliderConfigs = {
      glyph: {
        unit: "CRP",
        min: 10,
        max: 144,
        step: 1,
        val: Math.round(tWs.glyphBodySize),
        apply: (ratio) => {
          const next = Math.round(10 + ratio * 134);
          tWs.glyphBodySize = next;
          scalePathToBodySize(ctx, ctx.getSelectedPath(), next);
          return next;
        },
      },
      cadence: {
        unit: "AVN",
        min: 120,
        max: 420,
        step: 2,
        val: Math.round(tWs.advanceWidth),
        apply: (ratio) => {
          const next = Math.round(120 + ratio * 300);
          tWs.advanceWidth = next;
          return next;
        },
      },
      ligature: {
        unit: "TRM",
        min: -20,
        max: 80,
        step: 1,
        val: Math.round(tWs.kerningTracking),
        apply: (ratio) => {
          const next = Math.round(-20 + ratio * 100);
          tWs.kerningTracking = next;
          tWs.advanceWidth = Math.max(120, Math.min(420, 220 + next * 1.5));
          return next;
        },
      },
      proof: {
        unit: "PRV",
        min: 10,
        max: 64,
        step: 1,
        val: Math.round(tWs.proofSize),
        apply: (ratio) => {
          const next = Math.round(10 + ratio * 54);
          tWs.proofSize = next;
          tWs.showWordBar = true;
          return next;
        },
      },
    };

    const key = `${mode}:${tWs.glyphIndex}:${tWs.activeLigature}`;

    if (sliderConfigs[mode]) {
      const cfg = sliderConfigs[mode];
      const pct = Math.max(0, Math.min(100, ((cfg.val - cfg.min) / (cfg.max - cfg.min)) * 100));

      if (!forceRebuild && pop._renderedKey === key && !pop.classList.contains("is-wide")) {
        const track = pop.querySelector("#rsp-track");
        const valEl = pop.querySelector("#rsp-val-num");
        if (track && !pop._isDraggingTrack) track.style.setProperty("--pct", `${pct}%`);
        if (valEl && document.activeElement !== valEl && !pop._isDraggingTrack) valEl.value = String(cfg.val);
        return;
      }

      pop._renderedKey = key;
      pop.classList.remove("is-wide");

      const allGlyphs = [...ctx.glyphs, ...tWs.customGlyphs];
      const glyphQuickRow =
        mode === "glyph"
          ? `<div class="rsp-unit">${allGlyphs[tWs.glyphIndex % Math.max(1, allGlyphs.length)] || "A"}</div>`
          : "";

      const ligToggleRow =
        mode === "ligature"
          ? `<button type="button" class="rsp-chip" id="rsp-lig-cycle">${tWs.activeLigature}</button>`
          : "";

      pop.innerHTML = `
        <input type="number" class="rsp-val" id="rsp-val-num" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${cfg.val}" aria-label="Valor ${cfg.unit}">
        <div class="rsp-unit">${cfg.unit}</div>
        ${glyphQuickRow}
        <div class="rsp-track" id="rsp-track" style="--pct:${pct}%"></div>
        ${ligToggleRow}
      `;

      const track = pop.querySelector("#rsp-track");
      const valEl = pop.querySelector("#rsp-val-num");

      const applyRatio = (ratio) => {
        const clamped = Math.max(0, Math.min(1, ratio));
        track.style.setProperty("--pct", `${clamped * 100}%`);
        valEl.value = String(cfg.apply(clamped));
        ctx.sync();
      };

      const updateFromClientY = (clientY) => {
        const rect = track.getBoundingClientRect();
        if (!rect.height) return;
        applyRatio((rect.bottom - clientY) / rect.height);
      };

      track.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        pop._isDraggingTrack = true;
        pop._ignoreNextOutsideClick = true;
        ctx.snapshot();
        track.setPointerCapture(e.pointerId);
        updateFromClientY(e.clientY);

        const onMove = (ev) => updateFromClientY(ev.clientY);
        const onUp = () => {
          pop._isDraggingTrack = false;
          track.removeEventListener("pointermove", onMove);
          track.removeEventListener("pointerup", onUp);
          track.removeEventListener("pointercancel", onUp);
          setTimeout(() => {
            pop._ignoreNextOutsideClick = false;
          }, 0);
        };
        track.addEventListener("pointermove", onMove);
        track.addEventListener("pointerup", onUp);
        track.addEventListener("pointercancel", onUp);
      };

      valEl.onchange = () => {
        const num = Number(valEl.value);
        if (!Number.isFinite(num)) {
          valEl.value = String(cfg.val);
          return;
        }
        ctx.snapshot();
        applyRatio((num - cfg.min) / (cfg.max - cfg.min));
      };

      const ligBtn = pop.querySelector("#rsp-lig-cycle");
      if (ligBtn) {
        ligBtn.onclick = (e) => {
          e.stopPropagation();
          const pairs = ["fi", "fl", "st", "ae"];
          const next = pairs[(pairs.indexOf(tWs.activeLigature || "fi") + 1) % pairs.length];
          tWs.activeLigature = next;
          tWs.previewWord = `${next.toUpperCase()} · ${ctx.glyphs[tWs.glyphIndex % ctx.glyphs.length]}`;
          tWs.showWordBar = true;
          syncCalibrePopover(ctx, true);
          ctx.sync();
        };
      }
    } else if (mode === "deck") {
      if (!forceRebuild && pop._renderedKey === key && pop.classList.contains("is-wide")) return;
      pop._renderedKey = key;
      pop.classList.add("is-wide");

      pop.innerHTML = `
        <div class="rsp-unit">BANCO</div>
        <button type="button" class="rsp-opt" data-deck="next">Glifo</button>
        <button type="button" class="rsp-opt ${tWs.showWordBar ? "is-active" : ""}" data-deck="word">Prova</button>
        <button type="button" class="rsp-opt" data-deck="add">+ Glifo</button>
      `;

      pop.querySelectorAll("[data-deck]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const act = btn.dataset.deck;
          const total = ctx.glyphs.length + tWs.customGlyphs.length;
          if (act === "next") {
            tWs.glyphIndex = ((tWs.glyphIndex ?? 0) + 1) % Math.max(1, total);
          } else if (act === "word") {
            tWs.showWordBar = !tWs.showWordBar;
          } else if (act === "add") {
            const extraChars = ["Ω", "Æ", "§", "№", "¶"];
            const nextChar = extraChars[tWs.customGlyphs.length % extraChars.length];
            tWs.customGlyphs.push(nextChar);
            tWs.glyphIndex = ctx.glyphs.length + tWs.customGlyphs.length - 1;
          }
          syncCalibrePopover(ctx, true);
          ctx.sync();
        };
      });
    }
  }

  function toggleCalibreMode(ctx, nextMode) {
    ctx.state._typoPopoverMode = ctx.state._typoPopoverMode === nextMode ? null : nextMode;
    syncCalibrePopover(ctx, true);
    ctx.sync();
  }

  const calibreToolFamily = {
    id: "calibreGroup",
    shortcut: "t",
    submodes: ["typography"],
    order: 1,
    label: "Calibre Tipográfico",
    description: "Estúdio de glifos, avanço métrico, ligaturas e prova tipográfica inspirado no Affont.",
    preview: "",

    onSelectFamily(ctx) {
      ensureTypoState(ctx);
      ctx.state._typoPopoverMode = null;
      hidePopover();
    },

    variants: [
      {
        id: "calibreGlyphForge",
        label: "Forja de Glifo · Slider Corpo (CRP)",
        description: "Cicla o glifo base e abre a régua vertical de corpo tipográfico.",
        preview: "",
        icon: getIcon(
          "calibreGlyphForge",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 6h14M12 6v13M8 19h8"/></svg>`
        ),
        onAction(ctx) {
          const tWs = ensureTypoState(ctx);
          const total = ctx.glyphs.length + tWs.customGlyphs.length;
          tWs.glyphIndex = ((tWs.glyphIndex ?? 0) + 1) % Math.max(1, total);
          toggleCalibreMode(ctx, "glyph");
        },
      },
      {
        id: "calibreCadence",
        label: "Cadência · Slider de Avanço (AVN)",
        description: "Abre a régua vertical para ajustar a largura de avanço do glifo.",
        preview: "",
        icon: getIcon(
          "calibreCadence",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6v12M20 6v12M8 12h8M14 9l3 3-3 3"/></svg>`
        ),
        onAction(ctx) {
          toggleCalibreMode(ctx, "cadence");
        },
      },
      {
        id: "calibreLigatureWeave",
        label: "Trama de Ligaturas · Slider de Ritmo (TRM)",
        description: "Cicla pares de ligatura (fi, fl, st, ae) e abre a régua de espaçamento entre letras.",
        preview: "",
        icon: getIcon(
          "calibreLigatureWeave",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 17V9a3 3 0 0 1 6 0v8"/><path d="M6 12h12"/></svg>`
        ),
        onAction(ctx) {
          const tWs = ensureTypoState(ctx);
          const pairs = ["fi", "fl", "st", "ae"];
          const next = pairs[(pairs.indexOf(tWs.activeLigature || "fi") + 1) % pairs.length];
          tWs.activeLigature = next;
          tWs.previewWord = `${next.toUpperCase()} · ${ctx.glyphs[tWs.glyphIndex % ctx.glyphs.length]}`;
          tWs.showWordBar = true;
          toggleCalibreMode(ctx, "ligature");
        },
      },
      {
        id: "calibreProofBank",
        label: "Bancada de Prova · Slider de Prova (PRV)",
        description: "Alterna a faixa de prova de palavra e abre a régua de tamanho da prova.",
        preview: "",
        icon: getIcon(
          "calibreProofBank",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 12h10M7 15h6"/></svg>`
        ),
        onAction(ctx) {
          const tWs = ensureTypoState(ctx);
          tWs.showWordBar = !tWs.showWordBar;
          toggleCalibreMode(ctx, "proof");
        },
      },
      {
        id: "calibreGlyphDeck",
        label: "Inventário de Glifos · Conjunto & Ritmo",
        description: "Abre ações rápidas de avanço, prova e adição de glifo extra.",
        preview: "",
        icon: getIcon(
          "calibreGlyphDeck",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>`
        ),
        onAction(ctx) {
          toggleCalibreMode(ctx, "deck");
        },
      },
    ],

    onPointerDown(x, y, ctx) {
      const tWs = ensureTypoState(ctx);
      if (!tWs) return;
      const hit = ctx.hitTestPath(x, y);
      if (hit >= 0) {
        ctx.ws.selectedIndex = hit;
        ctx.snapshot();
        ctx.state._typoDrag = { mode: "move", lastX: x, lastY: y };
      } else {
        ctx.snapshot();
        ctx.state._typoDrag = { mode: "advance", startX: x, baseAdvance: tWs.advanceWidth };
      }
      ctx.sync();
    },

    onPointerMove(x, y, ctx) {
      const drag = ctx.state._typoDrag;
      const tWs = ensureTypoState(ctx);
      if (!drag || !tWs) return;

      if (drag.mode === "move") {
        const path = ctx.getSelectedPath();
        const dx = x - drag.lastX;
        const dy = y - drag.lastY;
        drag.lastX = x;
        drag.lastY = y;
        if (path?.points) path.points.forEach((p) => { p.x += dx; p.y += dy; });
        if (path?._baseBodyPoints) path._baseBodyPoints.forEach((p) => { p.x += dx; p.y += dy; });
      } else if (drag.mode === "advance") {
        const delta = Math.round((x - drag.startX) * 1.4);
        tWs.advanceWidth = Math.max(120, Math.min(420, drag.baseAdvance + delta));
      }
      ctx.sync();
    },

    onPointerUp(_x, _y, ctx) {
      if (!ctx.state._typoDrag) return;
      ctx.state._typoDrag = null;
      ctx.sync();
    },

    renderOverlay(ctx, toolCtx) {
      if (toolCtx.state?.submode !== "typography" || toolCtx.ws?.activeFamilyId !== "calibreGroup") {
        hidePopover();
        return;
      }

      syncCalibrePopover(toolCtx, false);

      const tWs = ensureTypoState(toolCtx);
      if (!tWs) return;

      const hw = tWs.advanceWidth / 2;
      const allGlyphs = [...toolCtx.glyphs, ...tWs.customGlyphs];
      const glyphChar = allGlyphs[tWs.glyphIndex % allGlyphs.length] || "A";

      ctx.save();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.55)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(-hw, -145, tWs.advanceWidth, 270);
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(28, 25, 23, 0.88)";
      ctx.fillRect(-hw, -172, Math.min(260, tWs.advanceWidth), 18);
      ctx.fillStyle = "#f59e0b";
      ctx.font = "700 10px monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(
        `CALIBRE · '${glyphChar}' · LIG:${tWs.activeLigature} · ${tWs.advanceWidth}u · TRM:${tWs.kerningTracking}`,
        -hw + 6,
        -160
      );

      if (tWs.showWordBar) {
        const pSize = tWs.proofSize;
        const barH = Math.max(28, pSize + 12);
        const barTop = 132;
        ctx.fillStyle = "rgba(28, 25, 23, 0.92)";
        ctx.fillRect(-hw, barTop, tWs.advanceWidth, barH);
        ctx.fillStyle = "#f5f0e6";
        ctx.font = `600 ${pSize}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          `${tWs.previewWord || "ATELIER"} · ${glyphChar}${glyphChar.toLowerCase()}`,
          0,
          barTop + barH / 2
        );
      }

      ctx.restore();
    },
  };

  window.RoblesVectorTools.push(calibreToolFamily);
})();
