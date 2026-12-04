(() => {
  const getIcon = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;

  const PEN_MAIN_ICON = getIcon(
    "pen",
    "vector",
    `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z"/>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
        <path d="M2 2l7.586 7.586"/>
        <circle cx="11" cy="11" r="2"/>
      </svg>
    `
  );

  const POPOVER_ID = "robles-pen-side-popover";
  const TOAST_ID = "robles-pen-toast";
  const CLOSE_SNAP_RADIUS = 12;
  const HIT_RADIUS = 8;

  let outsideClickBound = false;
  let keydownBound = false;
  let latestToolCtx = null;

  function clonePoint(pt) {
    return {
      x: Number(pt?.x) || 0,
      y: Number(pt?.y) || 0,
      handleIn: pt?.handleIn
        ? { x: Number(pt.handleIn.x) || 0, y: Number(pt.handleIn.y) || 0 }
        : null,
      handleOut: pt?.handleOut
        ? { x: Number(pt.handleOut.x) || 0, y: Number(pt.handleOut.y) || 0 }
        : null,
    };
  }

  function hasPathPoints(path) {
    return Boolean(path && Array.isArray(path.points) && path.points.length > 0);
  }

  function showToast(text) {
    let badge = document.getElementById(TOAST_ID);
    if (!badge) {
      badge = document.createElement("div");
      badge.id = TOAST_ID;
      badge.className = "robles-tool-toast";
      document.body.appendChild(badge);
    }
    badge.textContent = text;
    badge.classList.add("is-visible");
    clearTimeout(badge._timer);
    badge._timer = setTimeout(() => {
      badge.classList.remove("is-visible");
    }, 1100);
  }

  function hidePenPopover() {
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
        latestToolCtx.state._penPopoverMode = null;
        latestToolCtx.state._sidePopoverMode = null;
        latestToolCtx.state._typoPopoverMode = null;
        latestToolCtx.state._folhaPopoverMode = null;
      }
      hidePenPopover();
      latestToolCtx?.sync?.();
    });
  }

  function finishActivePenPath(ctx, closePath = false) {
    const draft = ctx?.state?._penDraft;
    if (!draft) return;

    const current = ctx?.ws?.paths?.[draft.pathIndex];
    if (current && Array.isArray(current.points)) {
      if (closePath && current.points.length >= 3) {
        current.closed = true;
      } else if (current.points.length < 2) {
        ctx.ws.paths.splice(draft.pathIndex, 1);
        ctx.ws.selectedIndex = Math.max(
          -1,
          Math.min(ctx.ws.selectedIndex, ctx.ws.paths.length - 1)
        );
      }
    }

    ctx.state._penDraft = null;
    ctx.state._penDragTarget = null;
  }

  function bindKeyboardShortcuts() {
    if (keydownBound) return;
    keydownBound = true;

    document.addEventListener("keydown", (e) => {
      const ctx = latestToolCtx;
      if (!ctx || !isPenInPadrao(ctx)) return;

      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === "input" || activeTag === "textarea") return;

      const draft = ctx.state?._penDraft;
      const draftPath = draft ? ctx.ws?.paths?.[draft.pathIndex] : null;

      if (e.key === "Enter") {
        if (!draft) return;
        e.preventDefault();
        finishActivePenPath(ctx, false);
        showToast("Caminho finalizado");
        ctx.sync?.();
      } else if (e.key === "Escape") {
        if (!draft) return;
        e.preventDefault();
        finishActivePenPath(ctx, false);
        showToast("Desenho encerrado");
        ctx.sync?.();
      } else if ((e.key === "Backspace" || e.key === "Delete") && draftPath?.points?.length) {
        e.preventDefault();
        ctx.snapshot?.();
        draftPath.points.pop();
        if (!draftPath.points.length) {
          ctx.ws.paths.splice(draft.pathIndex, 1);
          ctx.state._penDraft = null;
          ctx.ws.selectedIndex = Math.max(-1, ctx.ws.paths.length - 1);
          showToast("Caminho removido");
        } else {
          const lastIdx = draftPath.points.length - 1;
          ctx.state._penSelectedNodeIndex = lastIdx;
          draft.activeNodeIndex = lastIdx;
          showToast("Último nó removido");
        }
        ctx.sync?.();
      }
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

  function isPenInPadrao(ctx) {
    return (
      ctx?.core?.state?.activeArea === "vector" &&
      ctx?.state?.submode === "normal" &&
      (!ctx?.ws?.activeFamilyId || ctx.ws.activeFamilyId === "penGroup")
    );
  }

  function getSelectedNodeIndex(path, ctx) {
    if (!hasPathPoints(path)) return -1;
    const idx = ctx?.state?._penSelectedNodeIndex;
    if (typeof idx === "number" && idx >= 0 && idx < path.points.length) {
      return idx;
    }
    return path.points.length - 1;
  }

  function hitTestNodeOrHandle(path, x, y) {
    if (!hasPathPoints(path)) return null;
    for (let i = path.points.length - 1; i >= 0; i--) {
      const pt = path.points[i];
      if (pt.handleOut && Math.hypot(x - pt.handleOut.x, y - pt.handleOut.y) <= HIT_RADIUS) {
        return { kind: "handleOut", nodeIndex: i };
      }
      if (pt.handleIn && Math.hypot(x - pt.handleIn.x, y - pt.handleIn.y) <= HIT_RADIUS) {
        return { kind: "handleIn", nodeIndex: i };
      }
      if (Math.hypot(x - pt.x, y - pt.y) <= HIT_RADIUS) {
        return { kind: "node", nodeIndex: i };
      }
    }
    return null;
  }

  function smoothNodeAt(path, index) {
    if (!hasPathPoints(path) || path.points.length < 2) return false;
    const pts = path.points;
    const n = pts.length;
    const pt = pts[index];
    if (!pt) return false;

    const prev = index > 0 ? pts[index - 1] : path.closed ? pts[n - 1] : null;
    const next = index < n - 1 ? pts[index + 1] : path.closed ? pts[0] : null;

    let dx = 0;
    let dy = 0;
    if (prev && next) {
      dx = next.x - prev.x;
      dy = next.y - prev.y;
    } else if (next) {
      dx = next.x - pt.x;
      dy = next.y - pt.y;
    } else if (prev) {
      dx = pt.x - prev.x;
      dy = pt.y - prev.y;
    }

    const len = Math.hypot(dx, dy);
    if (len < 1e-4) return false;

    const handleLen = Math.min(48, Math.max(12, len * 0.25));
    const ux = dx / len;
    const uy = dy / len;

    pt.handleIn = prev ? { x: pt.x - ux * handleLen, y: pt.y - uy * handleLen } : null;
    pt.handleOut = next ? { x: pt.x + ux * handleLen, y: pt.y + uy * handleLen } : null;
    return true;
  }

  function cornerNodeAt(path, index) {
    if (!hasPathPoints(path)) return false;
    const pt = path.points[index];
    if (!pt) return false;
    pt.handleIn = null;
    pt.handleOut = null;
    return true;
  }

  function translatePath(path, dx, dy) {
    if (!path || (dx === 0 && dy === 0)) return;
    if (Array.isArray(path.points)) {
      path.points.forEach((p) => {
        p.x += dx;
        p.y += dy;
        if (p.handleIn) {
          p.handleIn.x += dx;
          p.handleIn.y += dy;
        }
        if (p.handleOut) {
          p.handleOut.x += dx;
          p.handleOut.y += dy;
        }
      });
    }
  }

  function getPathCenter(path, ctx) {
    if (typeof ctx?.getPathBounds === "function") {
      const b = ctx.getPathBounds(path);
      if (b && Number.isFinite(b.cx) && Number.isFinite(b.cy)) {
        return { cx: b.cx, cy: b.cy };
      }
    }
    if (!hasPathPoints(path)) return { cx: 0, cy: 0 };
    let sumX = 0;
    let sumY = 0;
    for (const p of path.points) {
      sumX += p.x;
      sumY += p.y;
    }
    return {
      cx: sumX / path.points.length,
      cy: sumY / path.points.length,
    };
  }

  function syncPenSidePopover(ctx, forceRebuild = false) {
    latestToolCtx = ctx;
    const mode = ctx?.state?._penPopoverMode;

    if (!mode || !isPenInPadrao(ctx)) {
      if (ctx?.state) ctx.state._penPopoverMode = null;
      hidePenPopover();
      return;
    }

    const pop = getPopoverElement();
    const rightBar = document.querySelector(".hud-right");
    const sel = ctx.getSelectedPath?.();
    const center = sel ? getPathCenter(sel, ctx) : { cx: 0, cy: 0 };

    const variantMap = {
      width: "penStrokeWidth",
      style: "penStrokeStyle",
      posX: "penPosition",
      posY: "penPosition",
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
        unit: "pt",
        min: 0,
        max: 24,
        step: 0.1,
        val: sel?.strokeWidth ?? ctx.state.activeStrokeWidth ?? 2,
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
      posX: {
        unit: "x",
        min: -240,
        max: 240,
        step: 1,
        val: Math.round(center.cx),
        apply: (target, ratio) => {
          const nextX = Math.round(-240 + ratio * 480);
          const cur = getPathCenter(target, ctx);
          translatePath(target, nextX - cur.cx, 0);
          return nextX;
        },
      },
      posY: {
        unit: "y",
        min: -240,
        max: 240,
        step: 1,
        val: Math.round(center.cy),
        apply: (target, ratio) => {
          const nextY = Math.round(-240 + ratio * 480);
          const cur = getPathCenter(target, ctx);
          translatePath(target, 0, nextY - cur.cy);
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
        <div class="rsp-track" id="rsp-track" style="--pct:${pct}%"></div>
        <input type="number" class="rsp-val" id="rsp-val-num" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${cfg.val}" aria-label="Valor ${cfg.unit}">
        <span class="rsp-unit">${cfg.unit}</span>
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
        const target = ctx.getSelectedPath?.();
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
        ctx.snapshot?.();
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
        const target = ctx.getSelectedPath?.();
        const num = Number(valEl.value);
        if (!target || !Number.isFinite(num)) {
          valEl.value = String(cfg.val);
          return;
        }
        ctx.snapshot?.();
        applyRatio(target, (num - cfg.min) / (cfg.max - cfg.min));
      };

      const axisBtn = pop.querySelector("#rsp-axis-toggle");
      if (axisBtn) {
        axisBtn.onclick = (e) => {
          e.stopPropagation();
          ctx.state._penPopoverMode = mode === "posX" ? "posY" : "posX";
          syncPenSidePopover(ctx, true);
          ctx.sync();
        };
      }
    } else if (mode === "style") {
      const styleKey = `${sel?.strokeWidth ?? 2}:${sel?.dash?.join(",") || ""}`;
      const fullKey = `${renderKey}:${styleKey}`;

      if (!forceRebuild && pop._renderedKey === fullKey && pop.classList.contains("is-wide")) {
        return;
      }

      pop._renderedKey = fullKey;
      pop.classList.add("is-wide");

      const curStyle =
        !sel || (sel.strokeWidth ?? 2) === 0
          ? "none"
          : sel.dash?.length
          ? sel.dash[0] < 3
            ? "dot"
            : "dash"
          : "solid";

      pop.innerHTML = `
        <span class="rsp-unit">traço</span>
        <button type="button" class="rsp-opt ${curStyle === "solid" ? "is-active" : ""}" data-st="solid">Sólido</button>
        <button type="button" class="rsp-opt ${curStyle === "dash" ? "is-active" : ""}" data-st="dash">Traço</button>
        <button type="button" class="rsp-opt ${curStyle === "dot" ? "is-active" : ""}" data-st="dot">Ponto</button>
        <button type="button" class="rsp-opt ${curStyle === "none" ? "is-active" : ""}" data-st="none">Sem</button>
      `;

      pop.querySelectorAll("[data-st]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = ctx.getSelectedPath?.();
          if (!target) return;
          ctx.snapshot?.();
          const st = btn.dataset.st;
          if (st === "none") {
            target.strokeWidth = 0;
            target.dash = [];
          } else {
            if (!target.stroke || target.stroke === "transparent") {
              target.stroke = ctx.state.activeStroke || "#3d2d2d";
            }
            if (!target.strokeWidth || target.strokeWidth <= 0) {
              target.strokeWidth = ctx.state.activeStrokeWidth || 2;
            }
            target.dash = st === "dash" ? [6, 4] : st === "dot" ? [1.5, 4.5] : [];
          }
          syncPenSidePopover(ctx, true);
          ctx.sync();
        };
      });
    }
  }

  function togglePenPopover(ctx, nextMode) {
    if (ctx.state.submode !== "normal") {
      ctx.state._penPopoverMode = null;
      hidePenPopover();
      return;
    }
    if (ctx?.ws) ctx.ws.activeFamilyId = "penGroup";
    ctx.state._sidePopoverMode = null;
    ctx.state._typoPopoverMode = null;
    ctx.state._folhaPopoverMode = null;
    ctx.state._penPopoverMode = ctx.state._penPopoverMode === nextMode ? null : nextMode;
    syncPenSidePopover(ctx, true);
    ctx.sync();
  }

  function createNewPenPath(x, y, ctx) {
    const newPath = {
      id: `pen-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      type: "path",
      closed: false,
      opacity: 1,
      fill: "transparent",
      stroke: ctx.state.activeStroke || "#3d2d2d",
      strokeWidth: ctx.state.activeStrokeWidth ?? 2,
      lineCap: "round",
      lineJoin: "round",
      dash: [],
      points: [clonePoint({ x, y, handleIn: null, handleOut: null })],
    };

    ctx.ws.paths = ctx.ws.paths || [];
    ctx.ws.paths.push(newPath);
    const pathIndex = ctx.ws.paths.length - 1;
    ctx.ws.selectedIndex = pathIndex;
    ctx.state._penSelectedNodeIndex = 0;
    ctx.state._penDraft = {
      pathIndex,
      activeNodeIndex: 0,
      isDraggingHandle: true,
      hoverPos: { x, y },
    };
  }

  function traceSegment(ctx, a, b) {
    const hasCurve = Boolean(a.handleOut || b.handleIn);
    if (!hasCurve) {
      ctx.lineTo(b.x, b.y);
      return;
    }
    const cp1x = a.handleOut ? a.handleOut.x : a.x;
    const cp1y = a.handleOut ? a.handleOut.y : a.y;
    const cp2x = b.handleIn ? b.handleIn.x : b.x;
    const cp2y = b.handleIn ? b.handleIn.y : b.y;
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, b.x, b.y);
  }

  const penToolFamily = {
    id: "penGroup",
    area: "vector",
    shortcut: "p",
    submodes: ["normal"],
    order: 4,
    label: "Caneta",
    description:
      "Desenha caminhos vetoriais com nós de canto e curvas Bézier, com controles laterais.",
    preview: "",

    onSelectFamily(ctx) {
      latestToolCtx = ctx;
      bindKeyboardShortcuts();
      if (ctx?.state) {
        ctx.state._penPopoverMode = null;
        ctx.state._sidePopoverMode = null;
      }
      hidePenPopover();
    },

    onBlur(ctx) {
      if (ctx?.state) ctx.state._penPopoverMode = null;
      hidePenPopover();
    },

    variants: [
      {
        id: "penDraw",
        label: "Caneta Vetorial (P)",
        description:
          "Clique para nós de canto, arraste para curvas Bézier, edite nós/alças e clique no início para fechar.",
        preview: "",
        icon: PEN_MAIN_ICON,
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          if (ctx?.ws) ctx.ws.activeFamilyId = "penGroup";
          ctx.state._penPopoverMode = null;
          hidePenPopover();
          ctx.sync();
        },
      },
      {
        id: "penSmoothNode",
        label: "Suavizar Nó",
        description: "Converte o nó selecionado em curva suave com alças simétricas.",
        preview: "",
        icon: getIcon(
          "penSmoothNode",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 18c4-12 12-12 16 0"/><circle cx="12" cy="9" r="2.5"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const sel = ctx.getSelectedPath?.();
          if (!hasPathPoints(sel) || sel.points.length < 2) return;
          const idx = getSelectedNodeIndex(sel, ctx);
          ctx.snapshot?.();
          if (smoothNodeAt(sel, idx)) {
            showToast(`Nó ${idx + 1} suavizado`);
            ctx.sync();
          }
        },
      },
      {
        id: "penCornerNode",
        label: "Nó de Canto",
        description: "Remove as alças do nó selecionado para criar ângulo reto.",
        preview: "",
        icon: getIcon(
          "penCornerNode",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L12 5l7 14"/><rect x="10" y="3" width="4" height="4"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const sel = ctx.getSelectedPath?.();
          if (!hasPathPoints(sel)) return;
          const idx = getSelectedNodeIndex(sel, ctx);
          ctx.snapshot?.();
          if (cornerNodeAt(sel, idx)) {
            showToast(`Nó ${idx + 1} em canto`);
            ctx.sync();
          }
        },
      },
      {
        id: "penToggleClosed",
        label: "Fechar / Abrir Caminho",
        description: "Alterna o caminho selecionado entre aberto e fechado.",
        preview: "",
        icon: getIcon(
          "penToggleClosed",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><polygon points="12 4 20 19 4 19"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          const sel = ctx.getSelectedPath?.();
          if (!hasPathPoints(sel) || sel.points.length < 3) return;
          ctx.snapshot?.();
          sel.closed = !sel.closed;
          if (ctx.state._penDraft && ctx.ws?.paths?.[ctx.state._penDraft.pathIndex] === sel) {
            ctx.state._penDraft = null;
          }
          showToast(sel.closed ? "Caminho fechado" : "Caminho aberto");
          ctx.sync();
        },
      },
      {
        id: "penStrokeWidth",
        label: "Largura do Traço · Slider",
        description: "Abre a régua vertical de espessura (pt) ao lado.",
        preview: "",
        icon: getIcon(
          "penStrokeWidth",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7" stroke-width="1.2"/><line x1="4" y1="12" x2="20" y2="12" stroke-width="2.4"/><line x1="4" y1="17" x2="20" y2="17" stroke-width="4"/></svg>`
        ),
        onAction(ctx) {
          togglePenPopover(ctx, "width");
        },
      },
      {
        id: "penStrokeStyle",
        label: "Estilo do Traço",
        description: "Seleciona Sólido, Traço, Ponto ou Sem traço.",
        preview: "",
        icon: getIcon(
          "penStrokeStyle",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3.5 3.5"><line x1="5" y1="19" x2="19" y2="5"/></svg>`
        ),
        onAction(ctx) {
          togglePenPopover(ctx, "style");
        },
      },
      {
        id: "penPosition",
        label: "Posição X / Y · Slider",
        description: "Abre a régua vertical de posição X e Y ao lado.",
        preview: "",
        icon: getIcon(
          "penPosition",
          "vector",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`
        ),
        onAction(ctx) {
          if (ctx.state.submode !== "normal") return;
          if (ctx.state._penPopoverMode === "posX") {
            ctx.state._penPopoverMode = "posY";
            syncPenSidePopover(ctx, true);
            ctx.sync();
          } else if (ctx.state._penPopoverMode === "posY") {
            togglePenPopover(ctx, "posY");
          } else {
            togglePenPopover(ctx, "posX");
          }
        },
      },
    ],

    onPointerDown(x, y, ctx) {
      latestToolCtx = ctx;
      bindKeyboardShortcuts();
      if (ctx.state.submode !== "normal") return;

      ctx.snapshot?.();

      const draft = ctx.state._penDraft;
      const draftPath = draft ? ctx.ws?.paths?.[draft.pathIndex] : null;
      const selectedPath = draftPath || ctx.getSelectedPath?.();

      if (draft && draftPath && Array.isArray(draftPath.points) && draftPath.points.length > 0) {
        const firstPt = draftPath.points[0];
        const distToStart = Math.hypot(x - firstPt.x, y - firstPt.y);

        if (draftPath.points.length >= 3 && distToStart <= CLOSE_SNAP_RADIUS) {
          draftPath.closed = true;
          ctx.ws.selectedIndex = draft.pathIndex;
          ctx.state._penSelectedNodeIndex = 0;
          ctx.state._penDraft = null;
          ctx.state._penDragTarget = null;
          showToast("Caminho fechado");
          ctx.sync();
          return;
        }

        const hitDraft = hitTestNodeOrHandle(draftPath, x, y);
        if (hitDraft && hitDraft.nodeIndex < draftPath.points.length - 1) {
          ctx.state._penSelectedNodeIndex = hitDraft.nodeIndex;
          ctx.state._penDragTarget = {
            pathIndex: draft.pathIndex,
            kind: hitDraft.kind,
            nodeIndex: hitDraft.nodeIndex,
            lastX: x,
            lastY: y,
          };
          ctx.sync();
          return;
        }

        const nextNode = clonePoint({ x, y, handleIn: null, handleOut: null });
        draftPath.points.push(nextNode);
        const nodeIndex = draftPath.points.length - 1;
        ctx.ws.selectedIndex = draft.pathIndex;
        ctx.state._penSelectedNodeIndex = nodeIndex;
        draft.activeNodeIndex = nodeIndex;
        draft.isDraggingHandle = true;
        draft.hoverPos = { x, y };
        ctx.state._penDragTarget = null;
        ctx.sync();
        return;
      }

      if (selectedPath && !draft) {
        const pathIdx = ctx.ws?.paths?.indexOf?.(selectedPath) ?? -1;
        const hit = hitTestNodeOrHandle(selectedPath, x, y);
        if (hit && pathIdx >= 0) {
          ctx.ws.selectedIndex = pathIdx;
          ctx.state._penSelectedNodeIndex = hit.nodeIndex;
          ctx.state._penDragTarget = {
            pathIndex: pathIdx,
            kind: hit.kind,
            nodeIndex: hit.nodeIndex,
            lastX: x,
            lastY: y,
          };
          ctx.sync();
          return;
        }
      }

      createNewPenPath(x, y, ctx);
      ctx.sync();
    },

    onPointerMove(x, y, ctx) {
      latestToolCtx = ctx;
      if (ctx.state.submode !== "normal") return;

      const dragTarget = ctx.state?._penDragTarget;
      if (dragTarget) {
        const targetPath = ctx.ws?.paths?.[dragTarget.pathIndex];
        const node = targetPath?.points?.[dragTarget.nodeIndex];
        if (node) {
          const dx = x - dragTarget.lastX;
          const dy = y - dragTarget.lastY;
          dragTarget.lastX = x;
          dragTarget.lastY = y;

          if (dragTarget.kind === "node") {
            node.x += dx;
            node.y += dy;
            if (node.handleIn) {
              node.handleIn.x += dx;
              node.handleIn.y += dy;
            }
            if (node.handleOut) {
              node.handleOut.x += dx;
              node.handleOut.y += dy;
            }
          } else if (dragTarget.kind === "handleOut") {
            node.handleOut = { x, y };
            node.handleIn = { x: node.x - (x - node.x), y: node.y - (y - node.y) };
          } else if (dragTarget.kind === "handleIn") {
            node.handleIn = { x, y };
            node.handleOut = { x: node.x - (x - node.x), y: node.y - (y - node.y) };
          }
          ctx.sync();
          return;
        }
      }

      const draft = ctx.state?._penDraft;
      if (!draft) return;

      const draftPath = ctx.ws?.paths?.[draft.pathIndex];
      if (!draftPath || !Array.isArray(draftPath.points)) {
        ctx.state._penDraft = null;
        return;
      }

      draft.hoverPos = { x, y };

      if (draft.isDraggingHandle) {
        const node = draftPath.points[draft.activeNodeIndex];
        if (node) {
          const dx = x - node.x;
          const dy = y - node.y;
          if (Math.hypot(dx, dy) > 1.5) {
            node.handleOut = { x: node.x + dx, y: node.y + dy };
            node.handleIn = { x: node.x - dx, y: node.y - dy };
          } else {
            node.handleOut = null;
            node.handleIn = null;
          }
        }
      }

      ctx.sync();
    },

    onPointerUp(_x, _y, ctx) {
      latestToolCtx = ctx;
      if (ctx?.state) {
        ctx.state._penDragTarget = null;
        if (ctx.state._penDraft) {
          ctx.state._penDraft.isDraggingHandle = false;
        }
      }
      ctx.sync();
    },

    renderOverlay(ctx, toolCtx) {
      latestToolCtx = toolCtx;
      if (!isPenInPadrao(toolCtx)) {
        if (toolCtx.state) toolCtx.state._penPopoverMode = null;
        hidePenPopover();
        return;
      }

      syncPenSidePopover(toolCtx, false);

      const draft = toolCtx.state?._penDraft;
      const draftPath = draft ? toolCtx.ws?.paths?.[draft.pathIndex] : null;
      const sel = !draftPath ? toolCtx.getSelectedPath?.() : null;
      const targetPath = draftPath || sel;

      if (!hasPathPoints(targetPath)) return;

      const pts = targetPath.points;
      const activeIdx = getSelectedNodeIndex(targetPath, toolCtx);

      ctx.save();

      if (draft && draftPath && draft.hoverPos) {
        const lastPt = pts[pts.length - 1];
        const canClose =
          pts.length >= 3 &&
          Math.hypot(draft.hoverPos.x - pts[0].x, draft.hoverPos.y - pts[0].y) <=
            CLOSE_SNAP_RADIUS;

        ctx.strokeStyle = canClose ? "#10b981" : "rgba(245, 158, 11, 0.85)";
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(lastPt.x, lastPt.y);

        if (lastPt.handleOut) {
          ctx.bezierCurveTo(
            lastPt.handleOut.x,
            lastPt.handleOut.y,
            draft.hoverPos.x,
            draft.hoverPos.y,
            draft.hoverPos.x,
            draft.hoverPos.y
          );
        } else {
          ctx.lineTo(draft.hoverPos.x, draft.hoverPos.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      pts.forEach((pt, idx) => {
        const handles = [pt.handleIn, pt.handleOut].filter(Boolean);
        handles.forEach((h) => {
          ctx.strokeStyle = "rgba(61, 45, 45, 0.55)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(h.x, h.y);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#3d2d2d";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(h.x, h.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });

        const isFirst = idx === 0;
        const isActive = idx === activeIdx;
        const canCloseHere =
          isFirst &&
          Boolean(draft && draftPath && draft.hoverPos && pts.length >= 3) &&
          Math.hypot(draft.hoverPos.x - pt.x, draft.hoverPos.y - pt.y) <= CLOSE_SNAP_RADIUS;

        ctx.fillStyle = canCloseHere ? "#10b981" : isActive ? "#f59e0b" : "#ffffff";
        ctx.strokeStyle = "#3d2d2d";
        ctx.lineWidth = 1.4;

        if (pt.handleIn || pt.handleOut) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isActive || canCloseHere ? 5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          const size = isActive || canCloseHere ? 8.5 : 6;
          ctx.fillRect(pt.x - size / 2, pt.y - size / 2, size, size);
          ctx.strokeRect(pt.x - size / 2, pt.y - size / 2, size, size);
        }
      });

      if (pts.length >= 2) {
        ctx.strokeStyle = draftPath ? "rgba(61, 45, 45, 0.45)" : "rgba(245, 158, 11, 0.75)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          traceSegment(ctx, pts[i - 1], pts[i]);
        }
        if (targetPath.closed) {
          traceSegment(ctx, pts[pts.length - 1], pts[0]);
        }
        ctx.stroke();
      }

      ctx.restore();
    },
  };

  if (typeof window.RoblesRegisterTool === "function") {
    window.RoblesRegisterTool(penToolFamily, "vector");
  } else {
    window.RoblesVectorTools = window.RoblesVectorTools || [];
    window.RoblesVectorTools.push(penToolFamily);
  }
})();
