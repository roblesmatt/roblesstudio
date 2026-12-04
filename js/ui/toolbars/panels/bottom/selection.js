    activateGlobalSelectionTool() {
      state._selectionToolActive = true;
      state._selectionMarquee = null;
      vectorState._penDraft = null;
      vectorState._penDragTarget = null;
      vectorState._penPopoverMode = null;
      resetAllPopovers();
      this.emit("selection:tool-state", { active: true, area: state.activeArea });
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    deactivateGlobalSelectionTool() {
      if (!state._selectionToolActive && !state._selectionMarquee) return false;
      state._selectionToolActive = false;
      state._selectionMarquee = null;
      this.emit("selection:tool-state", { active: false, area: state.activeArea });
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    handleGlobalSelectionPointerDown(x, y, area = state.activeArea) {
      if (!state._selectionToolActive) return false;
      if (area === "vector") {
        const hitIdx = hitTestVectorPath(x, y);
        const ws = vWs();
        if (hitIdx >= 0) {
          ws.selectedIndex = hitIdx;
          vectorState.globalSelectedIndices = [hitIdx];
          state._globalSelectionActiveMode = "object";
          state._lastSelectionContext = `vector:${vectorState.submode}`;
          state._lastSelectionCount = 1;
          state._selectionDragPathIdx = hitIdx;
          state._selectionDragLast = { x, y };
          state._selectionMarquee = null;
        } else {
          ws.selectedIndex = -1;
          vectorState.globalSelectedIndices = [];
          state._lastSelectionContext = `vector:${vectorState.submode}`;
          state._lastSelectionCount = 0;
          state._selectionDragPathIdx = -1;
          state._selectionMarquee = { x0: x, y0: y, x1: x, y1: y };
        }
      } else {
        state._selectionMarquee = { x0: x, y0: y, x1: x, y1: y };
      }
      this.emit("selection:changed", state.selectionBounds);
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    handleGlobalSelectionPointerMove(x, y, area = state.activeArea) {
      if (!state._selectionToolActive) return false;
      if (area === "vector" && typeof state._selectionDragPathIdx === "number" && state._selectionDragPathIdx >= 0) {
        const path = vWs().paths[state._selectionDragPathIdx];
        const prev = state._selectionDragLast || { x, y };
        const dx = x - prev.x;
        const dy = y - prev.y;
        state._selectionDragLast = { x, y };
        if (path) {
          if (path.type === "text" || path.type === "arcText") {
            path.x = (path.x || 0) + dx;
            path.y = (path.y || 0) + dy;
          }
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
          syncVector();
          return true;
        }
      }

      if (state._selectionMarquee) {
        state._selectionMarquee.x1 = x;
        state._selectionMarquee.y1 = y;
        this.emit("render:request");
        return true;
      }
      return false;
    },

    handleGlobalSelectionPointerUp(_x, _y, area = state.activeArea) {
      if (!state._selectionToolActive) return false;
      state._selectionDragPathIdx = -1;
      state._selectionDragLast = null;

      if (state._selectionMarquee && area === "vector") {
        const m = state._selectionMarquee;
        const minX = Math.min(m.x0, m.x1);
        const maxX = Math.max(m.x0, m.x1);
        const minY = Math.min(m.y0, m.y1);
        const maxY = Math.max(m.y0, m.y1);

        if (maxX - minX > 2 || maxY - minY > 2) {
          const matched = [];
          vWs().paths.forEach((p, idx) => {
            const b = getVectorPathBounds(p);
            const overlaps =
              b.maxX >= minX && b.minX <= maxX && b.maxY >= minY && b.minY <= maxY;
            if (overlaps) matched.push(idx);
          });
          vectorState.globalSelectedIndices = matched;
          vWs().selectedIndex = matched.length ? matched[matched.length - 1] : -1;
          state._lastSelectionContext = `vector:${vectorState.submode}`;
          state._lastSelectionCount = matched.length;
        }
      }

      state._selectionMarquee = null;
      this.emit("selection:changed", state.selectionBounds);
      this.emit("ui:update");
      this.emit("render:request");
      return true;
    },

    renderGlobalSelectionMarquee(ctx) {
      if (!state._selectionToolActive || !state._selectionMarquee) return;
      const m = state._selectionMarquee;
      const x = Math.min(m.x0, m.x1);
      const y = Math.min(m.y0, m.y1);
      const w = Math.abs(m.x1 - m.x0);
      const h = Math.abs(m.y1 - m.y0);
      ctx.save();
      ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 3]);
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);
      ctx.restore();
    },
