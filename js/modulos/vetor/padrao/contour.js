(() => {
  window.RoblesVectorTools = window.RoblesVectorTools || [];

  const getIcon = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  const CONTOUR_MAIN_ICON = getIcon(
    "contour",
    "vector",
    `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11.5" cy="12.5" r="4" fill="currentColor"/>
        <path d="M11.5 3.5a9 9 0 0 0-9 9 9 9 0 0 0 9 9 9 9 0 0 0 9-9" stroke-dasharray="2.5 2.5"/>
        <path d="M16.5 4.5h4v4"/>
        <path d="M20.5 4.5l-4.5 4.5"/>
      </svg>
    `
  );

  const POPOVER_ID = "robles-contour-side-popover";
  const TOAST_ID = "robles-cycle-toast";

  let outsideClickBound = false;
  let latestToolCtx = null;

  function isPolygonPath(path) {
    return Boolean(path && Array.isArray(path.points) && path.points.length >= 3);
  }

  function clonePoints(points) {
    return Array.isArray(points) ? points.map((p) => ({ x: p.x, y: p.y })) : [];
  }

  function showCycleBadge(text) {
    let badge = document.getElementById(TOAST_ID);
    if (!badge) {
      badge = document.createElement("div");
      badge.id = TOAST_ID;
      Object.assign(badge.style, {
        position: "fixed",
        top: "58px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: "120",
        padding: "5px 12px",
        borderRadius: "999px",
        background: "rgba(24, 22, 21, 0.92)",
        border: "1px solid rgba(245, 158, 11, 0.45)",
        color: "#f59e0b",
        font: "700 11px/1 ui-monospace, monospace",
        pointerEvents: "none",
        transition: "opacity 0.2s ease",
      });
      document.body.appendChild(badge);
    }
    badge.textContent = text;
    badge.style.opacity = "1";
    clearTimeout(badge._timer);
    badge._timer = setTimeout(() => {
      badge.style.opacity = "0";
    }, 1100);
  }

  function getWindingSign(points) {
    let area = 0;
    for (let i = 0, n = points.length; i < n; i++) {
      const a = points[i];
      const b = points[(i + 1) % n];
      area += (b.x - a.x) * (b.y + a.y);
    }
    return area >= 0 ? 1 : -1;
  }

  function computeOffsetPolygon(points, offset) {
    if (!isPolygonPath({ points }) || Math.abs(offset) < 0.25) {
      return clonePoints(points);
    }

    const sign = getWindingSign(points);
    const n = points.length;
    const result = new Array(n);

    for (let i = 0; i < n; i++) {
      const prev = points[(i - 1 + n) % n];
      const curr = points[i];
      const next = points[(i + 1) % n];

      const e1x = curr.x - prev.x;
      const e1y = curr.y - prev.y;
      const e2x = next.x - curr.x;
      const e2y = next.y - curr.y;

      const l1 = Math.hypot(e1x, e1y);
      const l2 = Math.hypot(e2x, e2y);

      if (l1 < 1e-5 && l2 < 1e-5) {
        result[i] = { x: curr.x, y: curr.y };
        continue;
      }

      const n1x = l1 >= 1e-5 ? (e1y / l1) * sign : (e2y / l2) * sign;
      const n1y = l1 >= 1e-5 ? (-e1x / l1) * sign : (-e2x / l2) * sign;
      const n2x = l2 >= 1e-5 ? (e2y / l2) * sign : n1x;
      const n2y = l2 >= 1e-5 ? (-e2x / l2) * sign : n1y;

      let bx = n1x + n2x;
      let by = n1y + n2y;
      const bl = Math.hypot(bx, by);

      if (bl < 1e-5) {
        result[i] = { x: curr.x + n1x * offset, y: curr.y + n1y * offset };
        continue;
      }

      bx /= bl;
      by /= bl;

      const dot = Math.max(0.35, n1x * bx + n1y * by);
      const maxMiter = Math.max(24, Math.min(l1 || 24, l2 || 24) * 1.5);
      const dist = Math.max(-maxMiter, Math.min(maxMiter, offset / dot));

      result[i] = {
        x: curr.x + bx * dist,
        y: curr.y + by * dist,
      };
    }

    return result;
  }

  function cloneAsOffsetShape(source, offsetPx) {
    if (!isPolygonPath(source)) return null;
    return {
      id: `contour-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      type: "shape",
      closed: true,
      opacity: 1,
      fill: offsetPx > 0 ? "rgba(245, 158, 11, 0.14)" : "rgba(255, 255, 255, 0.45)",
      stroke: source.stroke || "#3d2d2d",
      strokeWidth: source.strokeWidth || 2,
      dash: [],
      cornerRadius: Math.max(
        0,
        (source.cornerRadius || 0) + (offsetPx > 0 ? offsetPx * 0.5 : -offsetPx * 0.5)
      ),
      gradient: "none",
      points: computeOffsetPolygon(source.points, offsetPx),
    };
  }

  function translatePath(path, dx, dy) {
    if (!path || (dx === 0 && dy === 0)) return;
    if (path.type === "text" || path.type === "arcText") {
      path.x = (path.x || 0) + dx;
      path.y = (path.y || 0) + dy;
    }
    if (Array.isArray(path.points)) {
      path.points.forEach((p) => {
        p.x += dx;
        p.y += dy;
      });
    }
    if (Array.isArray(path._baseAlignPoints)) {
      path._baseAlignPoints.forEach((p) => {
        p.x += dx;
        p.y += dy;
      });
    }
    if (Array.isArray(path._baseOffsetPts)) {
      path._baseOffsetPts.forEach((p) => {
        p.x += dx;
        p.y += dy;
      });
    }
  }

  function applyAlignState(current, nextState) {
    if (!isPolygonPath(current)) return;
    current._cycleAlignState = nextState;
    const sw = current.strokeWidth ?? 2.2;

    if (!Array.isArray(current._baseAlignPoints)) {
      current._baseAlignPoints = clonePoints(current.points);
    }

    if (nextState === "inside") {
      current.points = computeOffsetPolygon(current._baseAlignPoints, -sw * 0.5);
      current.strokeBehind = false;
    } else if (nextState === "outside") {
      current.points = computeOffsetPolygon(current._baseAlignPoints, sw * 0.5);
      current.strokeBehind = false;
    } else if (nextState === "center-behind") {
      current.points = clonePoints(current._baseAlignPoints);
      current.strokeBehind = true;
    } else {
      current.points = clonePoints(current._baseAlignPoints);
      current.strokeBehind = false;
    }
  }

  function hideContourPopover() {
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
      hideContourPopover();
      latestToolCtx?.sync?.();
    });
  }

  function getPopoverElement() {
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

  function isContourInPadrao(ctx) {
    return (
      ctx?.core?.state?.activeArea === "vector" &&
      ctx?.state?.submode === "normal" &&
      (!ctx?.ws?.activeFamilyId || ctx.ws.activeFamilyId === "contourGroup")
    );
  }

  function syncContourSidePopover(ctx, forceRebuild = false) {
    latestToolCtx = ctx;
    const mode = ctx?.state?._sidePopoverMode;

    if (!mode || !isContourInPadrao(ctx)) {
      if (ctx?.state) ctx.state._sidePopoverMode = null;
      hideContourPopover();
      return;
    }

    const pop = getPopoverElement();
    const rightBar = document.querySelector(".hud-right");
    const sel = ctx.getSelectedPath();
    const bounds = sel ? ctx.getPathBounds(sel) : { cx: 0, cy: 0 };

    const variantMap = {
      offset: "contourInteractive",
      duplicate: "contourDuplicate",
      style: "strokeStyleCycle",
      width: "strokeWidthStep",
      join: "strokeJoinCycle",
      align: "strokeAlignOrderCycle",
      posX: "contourPositionCycle",
      posY: "contourPositionCycle",
    };

    const anchorBtn = rightBar?.querySelector(`[data-vec-variant="${variantMap[mode] || ""}"]`);
    if (anchorBtn) {
      const rect = anchorBtn.getBoundingClientRect();
      const clampedTop = Math.max(
        135,
        Math.min(window.innerHeight - 145, rect.top + rect.height / 2)
      );
      pop.style.top = `${clampedTop}px`;
    } else {
      pop.style.top = "50%";
    }

    pop.style.display = "flex";

    const sliderConfigs = {
      width: {
        unit: "PT",
        min: 0,
        max: 24,
        step: 0.1,
        val: sel?.strokeWidth ?? 2,
        apply: (target, ratio) => {
          const nextW = Math.round(ratio * 240) / 10;
          if (nextW > 0 && (!target.stroke || target.stroke === "transparent")) {
            target.stroke = ctx.state.activeStroke || "#3d2d2d";
          }
          target.strokeWidth = nextW;
          ctx.state.activeStrokeWidth = nextW;
          return nextW;
        },
      },
      offset: {
        unit: "PX",
        min: -40,
        max: 60,
        step: 1,
        val: sel?._currentContourOffset ?? ctx.state._lastContourOffset ?? 0,
        apply: (target, ratio) => {
          if (!isPolygonPath(target)) return 0;
          const nextOff = Math.round(-40 + ratio * 100);
          if (!Array.isArray(target._baseOffsetPts)) {
            target._baseOffsetPts = clonePoints(target.points);
          }
          target._currentContourOffset = nextOff;
          ctx.state._lastContourOffset = nextOff;
          target.points = computeOffsetPolygon(target._baseOffsetPts, nextOff);
          target._baseAlignPoints = clonePoints(target.points);
          return nextOff;
        },
      },
      posX: {
        unit: "X",
        min: -180,
        max: 180,
        step: 1,
        val: Math.round(bounds.cx),
        apply: (target, ratio) => {
          const nextX = Math.round(-180 + ratio * 360);
          const curB = ctx.getPathBounds(target);
          translatePath(target, nextX - curB.cx, 0);
          return nextX;
        },
      },
      posY: {
        unit: "Y",
        min: -180,
        max: 180,
        step: 1,
        val: Math.round(bounds.cy),
        apply: (target, ratio) => {
          const nextY = Math.round(-180 + ratio * 360);
          const curB = ctx.getPathBounds(target);
          translatePath(target, 0, nextY - curB.cy);
          return nextY;
        },
      },
    };

    const renderKey = `${mode}:${sel?.id || "none"}`;

    if (sliderConfigs[mode]) {
      const cfg = sliderConfigs[mode];
      const pct = Math.max(0, Math.min(100, ((cfg.val - cfg.min) / (cfg.max - cfg.min)) * 100));

      if (!forceRebuild && pop._renderedKey === renderKey && !pop.classList.contains("is-wide")) {
        const track = pop.querySelector("#rsp-track");
        const valEl = pop.querySelector("#rsp-val-num");
        if (track && !pop._isDraggingTrack) {
          track.style.setProperty("--pct", `${pct}%`);
        }
        if (valEl && document.activeElement !== valEl && !pop._isDraggingTrack) {
          valEl.value = String(cfg.val);
        }
        return;
      }

      pop._renderedKey = renderKey;
      const axisToggleHtml =
        mode === "posX" || mode === "posY"
          ? `<button type="button" class="rsp-chip" id="rsp-axis-toggle">${mode === "posX" ? "X⇄Y" : "Y⇄X"}</button>`
          : "";

      pop.classList.remove("is-wide");
      pop.innerHTML = `
        <input type="number" class="rsp-val" id="rsp-val-num" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${cfg.val}" aria-label="Valor ${cfg.unit}">
        <div class="rsp-unit">${cfg.unit}</div>
        <div class="rsp-track" id="rsp-track" style="--pct:${pct}%"></div>
        ${axisToggleHtml}
      `;

      const track = pop.querySelector("#rsp-track");
      const valEl = pop.querySelector("#rsp-val-num");

      const applyRatio = (target, ratio) => {
        const clamped = Math.max(0, Math.min(1, ratio));
        track.style.setProperty("--pct", `${clamped * 100}%`);
        valEl.value = String(cfg.apply(target, clamped));
        ctx.sync();
      };

      const handlePointerY = (clientY) => {
        const target = ctx.getSelectedPath();
        if (!target) return;
        const rect = track.getBoundingClientRect();
        if (!rect.height) return;
        applyRatio(target, (rect.bottom - clientY) / rect.height);
      };

      track.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        pop._isDraggingTrack = true;
        pop._ignoreNextOutsideClick = true;
        ctx.snapshot();
        track.setPointerCapture(e.pointerId);
        handlePointerY(e.clientY);

        const onMove = (ev) => handlePointerY(ev.clientY);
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
        const target = ctx.getSelectedPath();
        const num = Number(valEl.value);
        if (!target || !Number.isFinite(num)) {
          valEl.value = String(cfg.val);
          return;
        }
        ctx.snapshot();
        applyRatio(target, (num - cfg.min) / (cfg.max - cfg.min));
      };

      const axisBtn = pop.querySelector("#rsp-axis-toggle");
      if (axisBtn) {
        axisBtn.onclick = (e) => {
          e.stopPropagation();
          ctx.state._sidePopoverMode = mode === "posX" ? "posY" : "posX";
          syncContourSidePopover(ctx, true);
        };
      }
    } else {
      const stateKey =
        mode === "style"
          ? `${sel?.strokeWidth ?? 2}:${sel?.dash?.join(",") || ""}`
          : mode === "join"
          ? sel?.lineJoin || "round"
          : mode === "align"
          ? sel?._cycleAlignState || "center-front"
          : "dup";
      const fullKey = `${renderKey}:${stateKey}`;

      if (!forceRebuild && pop._renderedKey === fullKey && pop.classList.contains("is-wide")) {
        return;
      }

      pop._renderedKey = fullKey;
      pop.classList.add("is-wide");
      let optionsHtml = "";

      if (mode === "duplicate") {
        optionsHtml = `
          <div class="rsp-unit">CÓPIA</div>
          <button type="button" class="rsp-opt" data-dup="14">+14px</button>
          <button type="button" class="rsp-opt" data-dup="28">+28px</button>
          <button type="button" class="rsp-opt" data-dup="-12">-12px</button>
        `;
      } else if (mode === "style") {
        const curStyle =
          !sel || (sel.strokeWidth ?? 2) === 0
            ? "none"
            : sel.dash?.length
            ? sel.dash[0] < 3
              ? "dot"
              : "dash"
            : "solid";
        optionsHtml = `
          <div class="rsp-unit">ESTILO</div>
          <button type="button" class="rsp-opt ${curStyle === "solid" ? "is-active" : ""}" data-st="solid">Sólido</button>
          <button type="button" class="rsp-opt ${curStyle === "dash" ? "is-active" : ""}" data-st="dash">Traço</button>
          <button type="button" class="rsp-opt ${curStyle === "dot" ? "is-active" : ""}" data-st="dot">Ponto</button>
          <button type="button" class="rsp-opt ${curStyle === "none" ? "is-active" : ""}" data-st="none">Sem</button>
        `;
      } else if (mode === "join") {
        const curJoin = sel?.lineJoin || "round";
        optionsHtml = `
          <div class="rsp-unit">CANTO</div>
          <button type="button" class="rsp-opt ${curJoin === "round" ? "is-active" : ""}" data-jn="round">Redondo</button>
          <button type="button" class="rsp-opt ${curJoin === "bevel" ? "is-active" : ""}" data-jn="bevel">Chanfro</button>
          <button type="button" class="rsp-opt ${curJoin === "miter" ? "is-active" : ""}" data-jn="miter">Mitra</button>
        `;
      } else if (mode === "align") {
        const curAl = sel?._cycleAlignState || "center-front";
        optionsHtml = `
          <div class="rsp-unit">ORDEM</div>
          <button type="button" class="rsp-opt ${curAl === "center-front" ? "is-active" : ""}" data-al="center-front">Centro</button>
          <button type="button" class="rsp-opt ${curAl === "inside" ? "is-active" : ""}" data-al="inside">Interno</button>
          <button type="button" class="rsp-opt ${curAl === "outside" ? "is-active" : ""}" data-al="outside">Externo</button>
          <button type="button" class="rsp-opt ${curAl === "center-behind" ? "is-active" : ""}" data-al="center-behind">Atrás</button>
        `;
      }

      pop.innerHTML = optionsHtml;

      pop.querySelectorAll("[data-dup]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = ctx.getSelectedPath();
          if (!isPolygonPath(target)) return;
          const val = Number(btn.dataset.dup);
          const copy = cloneAsOffsetShape(target, val);
          if (!copy) return;
          ctx.snapshot();
          if (val > 0) {
            const idx = Math.max(0, ctx.ws.selectedIndex);
            ctx.ws.paths.splice(idx, 0, copy);
            ctx.ws.selectedIndex = idx;
          } else {
            ctx.ws.paths.push(copy);
            ctx.ws.selectedIndex = ctx.ws.paths.length - 1;
          }
          showCycleBadge(`Cópia (${val > 0 ? `+${val}` : val}px)`);
          ctx.sync();
        };
      });

      pop.querySelectorAll("[data-st]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = ctx.getSelectedPath();
          if (!target) return;
          ctx.snapshot();
          const st = btn.dataset.st;
          if (st === "none") {
            target.strokeWidth = 0;
            target.dash = [];
          } else {
            if (!target.stroke || target.stroke === "transparent") {
              target.stroke = ctx.state.activeStroke || "#3d2d2d";
            }
            if (!target.strokeWidth || target.strokeWidth <= 0) {
              target.strokeWidth = 2.2;
            }
            target.dash = st === "dash" ? [6, 4] : st === "dot" ? [1.5, 4.5] : [];
          }
          syncContourSidePopover(ctx, true);
          ctx.sync();
        };
      });

      pop.querySelectorAll("[data-jn]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = ctx.getSelectedPath();
          if (!target) return;
          ctx.snapshot();
          const jn = btn.dataset.jn;
          target.lineJoin = jn;
          target.lineCap = jn === "miter" ? "square" : jn === "bevel" ? "butt" : "round";
          target.miterLimit = 1.5;
          syncContourSidePopover(ctx, true);
          ctx.sync();
        };
      });

      pop.querySelectorAll("[data-al]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = ctx.getSelectedPath();
          if (!isPolygonPath(target)) return;
          ctx.snapshot();
          applyAlignState(target, btn.dataset.al);
          syncContourSidePopover(ctx, true);
          ctx.sync();
        };
      });
    }
  }

  function toggleContourMode(ctx, nextMode) {
    if (ctx.state.submode !== "normal") {
      ctx.state._sidePopoverMode = null;
      hideContourPopover();
      return;
    }
    if (ctx?.ws) ctx.ws.activeFamilyId = "contourGroup";
    ctx.state._typoPopoverMode = null;
    ctx.state._folhaPopoverMode = null;
    ctx.state._sidePopoverMode = ctx.state._sidePopoverMode === nextMode ? null : nextMode;
    syncContourSidePopover(ctx, true);
    ctx.sync();
  }

  const contourToolFamily = {
    id: "contourGroup",
    shortcut: "o",
    submodes: ["normal"],
    order: 4,
    label: "Contornar & Traçado",
    description: "Cria contornos paralelos, cópias deslocadas e ajustes de traço com controle lateral.",
    preview: "",

    onSelectFamily(ctx) {
      ctx.state._sidePopoverMode = null;
      hideContourPopover();
    },

    variants: [
      {
        id: "contourInteractive",
        label: "Contorno Paralelo (O)",
        description: "Arraste na tela ou ajuste na régua vertical de Offset (PX).",
        preview: "",
        icon: CONTOUR_MAIN_ICON,
        onAction(ctx) {
          toggleContourMode(ctx, "offset");
        },
      },
      {
        id: "contourDuplicate",
        label: "Gerar Contorno (+14 / +28 / -12px)",
        description: "Abre opções de cópia externa ou moldura interna ao lado.",
        preview: "",
        icon: getIcon(
          "contourDuplicate",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="7" y="7" width="10" height="10" rx="2"/><rect x="3" y="3" width="18" height="18" rx="4" stroke-dasharray="3 2"/></svg>`
        ),
        onAction(ctx) {
          toggleContourMode(ctx, "duplicate");
        },
      },
      {
        id: "strokeStyleCycle",
        label: "Estilo · Sólido / Tracejado / Ponto / Sem",
        description: "Cicla o estilo do traço e abre os seletores ao lado.",
        preview: "",
        icon: getIcon(
          "strokeStyleCycle",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3.5 3.5"><line x1="5" y1="19" x2="19" y2="5"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const current = ctx.getSelectedPath();
          if (current) {
            ctx.snapshot();
            if ((current.strokeWidth ?? 2) === 0 || current.stroke === "transparent") {
              current.stroke = ctx.state.activeStroke || "#3d2d2d";
              current.strokeWidth = 2.2;
              current.dash = [];
            } else if (!current.dash || current.dash.length === 0) {
              current.dash = [6, 4];
            } else if (current.dash[0] === 6) {
              current.dash = [1.5, 4.5];
            } else {
              current.strokeWidth = 0;
              current.dash = [];
            }
          }
          toggleContourMode(ctx, "style");
        },
      },
      {
        id: "strokeWidthStep",
        label: "Largura (pt) · Régua Vertical",
        description: "Alterna a espessura e abre a barra vertical de ajuste fino ao lado.",
        preview: "",
        icon: getIcon(
          "strokeWidthStep",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7" stroke-width="1.2"/><line x1="4" y1="12" x2="20" y2="12" stroke-width="2.4"/><line x1="4" y1="17" x2="20" y2="17" stroke-width="4"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const current = ctx.getSelectedPath();
          if (current) {
            ctx.snapshot();
            const steps = [1, 2.5, 5, 8, 0];
            const cur = current.strokeWidth ?? 2;
            const next = steps.find((s) => s > cur + 0.1) ?? steps[0];
            if (next > 0 && (!current.stroke || current.stroke === "transparent")) {
              current.stroke = ctx.state.activeStroke || "#3d2d2d";
            }
            current.strokeWidth = next;
          }
          toggleContourMode(ctx, "width");
        },
      },
      {
        id: "strokeJoinCycle",
        label: "Tampa & Junção (Mitra 1.5)",
        description: "Cicla Redondo, Chanfro e Mitra 1.5 e abre as opções ao lado.",
        preview: "",
        icon: getIcon(
          "strokeJoinCycle",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V9a4 4 0 0 1 4-4h10"/><path d="M9 19v-8a2 2 0 0 1 2-2h8"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const current = ctx.getSelectedPath();
          if (current) {
            ctx.snapshot();
            const order = ["round", "bevel", "miter"];
            const next = order[(order.indexOf(current.lineJoin || "round") + 1) % order.length];
            current.lineJoin = next;
            current.lineCap = next === "miter" ? "square" : next === "bevel" ? "butt" : "round";
            current.miterLimit = 1.5;
          }
          toggleContourMode(ctx, "join");
        },
      },
      {
        id: "strokeAlignOrderCycle",
        label: "Alinhar & Ordem do Traço",
        description: "Alterna Centro, Interno, Externo e Traço Atrás e abre o seletor ao lado.",
        preview: "",
        icon: getIcon(
          "strokeAlignOrderCycle",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="11" height="11" rx="1.5" fill="currentColor" fill-opacity="0.25"/><rect x="9" y="9" width="11" height="11" rx="1.5"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const current = ctx.getSelectedPath();
          if (current) {
            ctx.snapshot();
            const states = ["center-front", "inside", "outside", "center-behind"];
            const curState = current._cycleAlignState || "center-front";
            const nextState = states[(states.indexOf(curState) + 1) % states.length];
            applyAlignState(current, nextState);
          }
          toggleContourMode(ctx, "align");
        },
      },
      {
        id: "contourPositionCycle",
        label: "Posição X / Y · Régua Vertical",
        description: "Abre a régua vertical de posição X e Y (com botão X⇄Y) ao lado.",
        preview: "",
        icon: getIcon(
          "contourPositionCycle",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          if (ctx.state._sidePopoverMode === "posX") {
            ctx.state._sidePopoverMode = "posY";
            syncContourSidePopover(ctx, true);
            ctx.sync();
          } else if (ctx.state._sidePopoverMode === "posY") {
            toggleContourMode(ctx, "posY");
          } else {
            toggleContourMode(ctx, "posX");
          }
        },
      },
    ],

    onPointerDown(x, y, ctx) {
      if (ctx.state.submode !== "normal") return;
      const hit = ctx.hitTestPath(x, y);
      if (hit >= 0) ctx.ws.selectedIndex = hit;

      const current = ctx.getSelectedPath();
      if (!isPolygonPath(current)) {
        ctx.state._contourDrag = null;
        ctx.sync();
        return;
      }

      if (!Array.isArray(current._baseOffsetPts)) {
        current._baseOffsetPts = clonePoints(current.points);
      }

      const b = ctx.getPathBounds(current);
      ctx.snapshot();
      ctx.state._contourDrag = {
        basePoints: clonePoints(current.points),
        cx: b.cx,
        cy: b.cy,
        startDist: Math.hypot(x - b.cx, y - b.cy),
        offset: 0,
      };
      ctx.sync();
    },

    onPointerMove(x, y, ctx) {
      if (ctx.state.submode !== "normal") return;
      const drag = ctx.state._contourDrag;
      const current = ctx.getSelectedPath();
      if (!drag || !isPolygonPath(current)) return;

      const rawOffset = Math.round(Math.hypot(x - drag.cx, y - drag.cy) - drag.startDist);
      drag.offset = Math.max(-60, Math.min(120, rawOffset));
      current._currentContourOffset = drag.offset;
      ctx.state._lastContourOffset = drag.offset;
      current.points = computeOffsetPolygon(drag.basePoints, drag.offset);
      current._baseAlignPoints = clonePoints(current.points);
      ctx.sync();
    },

    onPointerUp(_x, _y, ctx) {
      if (!ctx.state._contourDrag) return;
      ctx.state._contourDrag = null;
      ctx.sync();
    },

    renderOverlay(ctx, toolCtx) {
      if (!isContourInPadrao(toolCtx)) {
        if (toolCtx.state) toolCtx.state._sidePopoverMode = null;
        hideContourPopover();
        return;
      }

      syncContourSidePopover(toolCtx, false);

      if (!toolCtx.state?._sidePopoverMode) {
        return;
      }

      const current = toolCtx.getSelectedPath();
      if (!isPolygonPath(current)) return;

      const drag = toolCtx.state._contourDrag;
      const b = toolCtx.getPathBounds(current);

      ctx.save();
      if (drag && Array.isArray(drag.basePoints)) {
        ctx.strokeStyle = "rgba(61, 45, 45, 0.45)";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        drag.basePoints.forEach((pt, i) =>
          i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
        );
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);

        const sign = drag.offset > 0 ? `+${drag.offset}` : `${drag.offset}`;
        ctx.fillStyle = "#1c1917";
        ctx.fillRect(b.cx - 42, b.minY - 26, 84, 18);
        ctx.fillStyle = "#f59e0b";
        ctx.font = "700 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`Offset: ${sign}px`, b.cx, b.minY - 14);
      } else {
        const previewPts = computeOffsetPolygon(current.points, 8);
        ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        previewPts.forEach((pt, i) =>
          i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
        );
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    },
  };

  window.RoblesVectorTools.push(contourToolFamily);
})();
