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

  function ensureLayoutPage(ctx) {
    const lWs = ctx.workspaces?.layout;
    if (!lWs) return null;
    if (!lWs.page) {
      lWs.page = {
        width: 290,
        height: 390,
        columns: 2,
        gutter: 12,
        margin: 22,
        showBleed: true,
        label: "Página 1 · A4 Editorial",
      };
    }
    if (!Number.isFinite(lWs.page.gutter)) lWs.page.gutter = 12;
    if (!Number.isFinite(lWs.page.margin)) lWs.page.margin = 22;
    if (!Number.isFinite(lWs.page.columns)) lWs.page.columns = 2;
    if (!lWs.frameKind) lWs.frameKind = "textFrame";
    return lWs;
  }

  function syncLayoutPopover(ctx, forceRebuild = false) {
    latestToolCtx = ctx;
    const isLayout = ctx.state?.submode === "layout";
    const isActiveFam = ctx.ws?.activeFamilyId === "folhaGroup";
    const mode = ctx.state?._folhaPopoverMode;

    if (!isLayout || !isActiveFam || !mode) {
      hidePopover();
      return;
    }

    const lWs = ensureLayoutPage(ctx);
    if (!lWs) return;
    const pg = lWs.page;

    const pop = ensurePopover();
    const rightBar = document.querySelector(".hud-right");
    const variantByMode = {
      columns: "folhaColunas",
      gutter: "folhaGutter",
      margins: "folhaMargemSangria",
      frames: "folhaQuadros",
      pageSize: "folhaFormatoPagina",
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
      columns: {
        unit: "COL",
        min: 1,
        max: 12,
        step: 1,
        val: Math.round(pg.columns),
        apply: (ratio) => {
          const next = Math.round(1 + ratio * 11);
          pg.columns = next;
          ctx.core?.setStageLayout?.("vector", "layout", { page: { ...pg } });
          return next;
        },
      },
      gutter: {
        unit: "CAL",
        min: 0,
        max: 64,
        step: 2,
        val: Math.round(pg.gutter),
        apply: (ratio) => {
          const next = Math.round((ratio * 64) / 2) * 2;
          pg.gutter = next;
          ctx.core?.setStageLayout?.("vector", "layout", { page: { ...pg } });
          return next;
        },
      },
      margins: {
        unit: "MRG",
        min: 8,
        max: 80,
        step: 2,
        val: Math.round(pg.margin),
        apply: (ratio) => {
          const next = Math.round((8 + ratio * 72) / 2) * 2;
          pg.margin = next;
          ctx.core?.setStageLayout?.("vector", "layout", { page: { ...pg } });
          return next;
        },
      },
      frames: {
        unit: "QDR",
        min: 60,
        max: 240,
        step: 4,
        val: Math.round(
          ctx.getSelectedPath()
            ? ctx.getPathBounds(ctx.getSelectedPath()).maxX - ctx.getPathBounds(ctx.getSelectedPath()).minX
            : 120
        ),
        apply: (ratio) => {
          const path = ctx.getSelectedPath();
          const nextW = Math.round((60 + ratio * 180) / 4) * 4;
          if (path?.points?.length >= 4) {
            const b = ctx.getPathBounds(path);
            const left = b.cx - nextW / 2;
            const right = b.cx + nextW / 2;
            path.points = [
              { x: left, y: b.minY },
              { x: right, y: b.minY },
              { x: right, y: b.maxY },
              { x: left, y: b.maxY },
            ];
          }
          return nextW;
        },
      },
      pageSize: {
        unit: "LTP",
        min: 180,
        max: 480,
        step: 10,
        val: Math.round(pg.width),
        apply: (ratio) => {
          const nextW = Math.round((180 + ratio * 300) / 10) * 10;
          pg.width = nextW;
          pg.height = Math.round(nextW * 1.34);
          ctx.core?.setStageLayout?.("vector", "layout", { page: { ...pg } });
          return nextW;
        },
      },
    };

    const key = `${mode}:${lWs.selectedIndex}:${pg.columns}:${pg.gutter}:${pg.margin}:${pg.width}:${lWs.frameKind}`;
    const cfg = sliderConfigs[mode];
    if (!cfg) return;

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

    const actionChip =
      mode === "margins"
        ? `<button type="button" class="rsp-chip ${pg.showBleed ? "is-active" : ""}" id="rsp-bleed-toggle">SANGRIA</button>`
        : mode === "frames"
        ? `<button type="button" class="rsp-chip" id="rsp-frame-kind">${lWs.frameKind === "textFrame" ? "TEXTO" : "FOTO"}</button>`
        : "";

    pop.innerHTML = `
      <input type="number" class="rsp-val" id="rsp-val-num" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${cfg.val}" aria-label="Valor ${cfg.unit}">
      <div class="rsp-unit">${cfg.unit}</div>
      <div class="rsp-track" id="rsp-track" style="--pct:${pct}%"></div>
      ${actionChip}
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

    const bleedBtn = pop.querySelector("#rsp-bleed-toggle");
    if (bleedBtn) {
      bleedBtn.onclick = (e) => {
        e.stopPropagation();
        pg.showBleed = !pg.showBleed;
        ctx.core?.setStageLayout?.("vector", "layout", { page: { ...pg } });
        syncLayoutPopover(ctx, true);
        ctx.sync();
      };
    }

    const frameKindBtn = pop.querySelector("#rsp-frame-kind");
    if (frameKindBtn) {
      frameKindBtn.onclick = (e) => {
        e.stopPropagation();
        lWs.frameKind = lWs.frameKind === "textFrame" ? "imageFrame" : "textFrame";
        ctx.snapshot();
        const isText = lWs.frameKind === "textFrame";
        lWs.paths.push({
          id: `lay-${Date.now().toString(36)}`,
          type: lWs.frameKind,
          title: isText ? "NOVO BLOCO EDITORIAL" : undefined,
          body: isText ? "Coluna diagramada com ritmo modular." : undefined,
          opacity: 1,
          fill: isText ? "rgba(255,255,255,0.72)" : "rgba(132, 152, 126, 0.2)",
          stroke: "#3d2d2d",
          points: [
            { x: -60, y: -45 },
            { x: 60, y: -45 },
            { x: 60, y: 45 },
            { x: -60, y: 45 },
          ],
        });
        lWs.selectedIndex = lWs.paths.length - 1;
        syncLayoutPopover(ctx, true);
        ctx.sync();
      };
    }
  }

  function toggleLayoutMode(ctx, nextMode) {
    ctx.state._folhaPopoverMode = ctx.state._folhaPopoverMode === nextMode ? null : nextMode;
    syncLayoutPopover(ctx, true);
    ctx.sync();
  }

  const folhaToolFamily = {
    id: "folhaGroup",
    shortcut: "l",
    submodes: ["layout"],
    order: 1,
    label: "Folha & Grade Editorial",
    description: "Diagramação avançada com colunas, calha, margens, sangria, quadros e formato de página.",
    preview: "",

    onSelectFamily(ctx) {
      ensureLayoutPage(ctx);
      ctx.state._folhaPopoverMode = null;
      hidePopover();
    },

    variants: [
      {
        id: "folhaColunas",
        label: "Colunas · Slider de Grade (COL)",
        description: "Abre a régua vertical para ajustar o número de colunas da página.",
        preview: "",
        icon: getIcon(
          "folhaColunas",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="1.5"/><line x1="9" y1="4" x2="9" y2="20"/><line x1="15" y1="4" x2="15" y2="20"/></svg>`
        ),
        onAction(ctx) {
          toggleLayoutMode(ctx, "columns");
        },
      },
      {
        id: "folhaGutter",
        label: "Calha · Slider de Espaçamento (CAL)",
        description: "Ajusta o vão entre colunas na régua vertical.",
        preview: "",
        icon: getIcon(
          "folhaGutter",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 4v16M17 4v16M10 12h4"/></svg>`
        ),
        onAction(ctx) {
          toggleLayoutMode(ctx, "gutter");
        },
      },
      {
        id: "folhaMargemSangria",
        label: "Margens & Sangria · Slider (MRG)",
        description: "Ajusta a margem interna e alterna a linha de sangria da folha.",
        preview: "",
        icon: getIcon(
          "folhaMargemSangria",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1.5" stroke-dasharray="2 2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>`
        ),
        onAction(ctx) {
          toggleLayoutMode(ctx, "margins");
        },
      },
      {
        id: "folhaQuadros",
        label: "Quadros Editoriais · Slider Largura (QDR)",
        description: "Ajusta a largura do quadro selecionado e insere blocos de texto ou foto.",
        preview: "",
        icon: getIcon(
          "folhaQuadros",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="5" width="16" height="6" rx="1"/><rect x="4" y="14" width="7" height="5" rx="1"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`
        ),
        onAction(ctx) {
          toggleLayoutMode(ctx, "frames");
        },
      },
      {
        id: "folhaFormatoPagina",
        label: "Formato de Página · Slider Largura (LTP)",
        description: "Ajusta as dimensões proporcionais da folha editorial na régua vertical.",
        preview: "",
        icon: getIcon(
          "folhaFormatoPagina",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M9 7h6M9 11h6"/></svg>`
        ),
        onAction(ctx) {
          toggleLayoutMode(ctx, "pageSize");
        },
      },
    ],

    onPointerDown(x, y, ctx) {
      const lWs = ensureLayoutPage(ctx);
      if (!lWs) return;
      const hit = ctx.hitTestPath(x, y);
      if (hit >= 0) {
        lWs.selectedIndex = hit;
        ctx.state.globalSelectedIndices = [hit];
        ctx.snapshot();
        ctx.state._folhaDrag = { mode: "move", lastX: x, lastY: y };
        syncLayoutPopover(ctx, false);
      } else {
        ctx.state._folhaDrag = { mode: "drawFrame", startX: x, startY: y, currX: x, currY: y };
      }
      ctx.sync();
    },

    onPointerMove(x, y, ctx) {
      const drag = ctx.state._folhaDrag;
      const lWs = ensureLayoutPage(ctx);
      if (!drag || !lWs) return;

      if (drag.mode === "move") {
        const path = ctx.getSelectedPath();
        const dx = x - drag.lastX;
        const dy = y - drag.lastY;
        drag.lastX = x;
        drag.lastY = y;
        if (path?.points) path.points.forEach((p) => { p.x += dx; p.y += dy; });
      } else if (drag.mode === "drawFrame") {
        drag.currX = x;
        drag.currY = y;
      }
      ctx.sync();
    },

    onPointerUp(_x, _y, ctx) {
      const drag = ctx.state._folhaDrag;
      const lWs = ensureLayoutPage(ctx);
      if (!drag || !lWs) return;

      if (drag.mode === "drawFrame" && Math.hypot(drag.currX - drag.startX, drag.currY - drag.startY) > 12) {
        ctx.snapshot();
        const isText = lWs.frameKind !== "imageFrame";
        lWs.paths.push({
          id: `lay-${Date.now().toString(36)}`,
          type: isText ? "textFrame" : "imageFrame",
          title: isText ? "BLOCO EDITORIAL" : undefined,
          body: isText ? "Composição em grade modular." : undefined,
          opacity: 1,
          fill: isText ? "rgba(255,255,255,0.72)" : "rgba(132, 152, 126, 0.2)",
          stroke: "#3d2d2d",
          points: ctx.buildPolygonPoints(drag.startX, drag.startY, drag.currX, drag.currY, "layoutTextFrame"),
        });
        lWs.selectedIndex = lWs.paths.length - 1;
        ctx.state.globalSelectedIndices = [lWs.selectedIndex];
      }

      ctx.state._folhaDrag = null;
      syncLayoutPopover(ctx, false);
      ctx.sync();
    },

    renderOverlay(ctx, toolCtx) {
      if (toolCtx.state?.submode !== "layout" || toolCtx.ws?.activeFamilyId !== "folhaGroup") {
        hidePopover();
        return;
      }

      syncLayoutPopover(toolCtx, false);
      const lWs = ensureLayoutPage(toolCtx);
      if (!lWs) return;
      const pg = lWs.page;
      const hw = pg.width / 2;
      const hh = pg.height / 2;

      ctx.save();
      ctx.fillStyle = "rgba(28, 25, 23, 0.88)";
      ctx.fillRect(-hw, -hh - 26, Math.min(280, pg.width), 18);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "700 10px monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(
        `PAPER · ${pg.columns} COL · CAL ${pg.gutter}px · MRG ${pg.margin}px`,
        -hw + 6,
        -hh - 14
      );

      const drag = toolCtx.state._folhaDrag;
      if (drag?.mode === "drawFrame") {
        ctx.strokeStyle = "#0ea5e9";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(
          drag.startX,
          drag.startY,
          drag.currX - drag.startX,
          drag.currY - drag.startY
        );
        ctx.setLineDash([]);
      }
      ctx.restore();
    },
  };

  window.RoblesVectorTools.push(folhaToolFamily);
})();
