(() => {
  window.RoblesVectorTools = window.RoblesVectorTools || [];

  const getIcon = (key, fallback) =>
    window.RoblesIcons?.get?.(key, "vector") || fallback;

  const shapeToolFamily = {
    id: "shapeGroup",
    shortcut: "m",
    submodes: ["normal"],
    order: 5,
    label: "Formas",
    description: "Desenha formas vetoriais editáveis na prancheta.",
    icon: getIcon(
      "shapeRect",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1.5"/></svg>`
    ),

    variants: [
      {
        id: "shapeRect",
        label: "Retângulo",
        description: "Arraste para criar um retângulo; ajuste o raio dos cantos no painel.",
        icon: getIcon(
          "shapeRect",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1.5"/></svg>`
        ),
      },
      {
        id: "shapeEllipse",
        label: "Elipse",
        description: "Arraste para desenhar uma elipse ou círculo.",
        icon: getIcon(
          "shapeEllipse",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="8" ry="6"/></svg>`
        ),
      },
      {
        id: "shapeTriangle",
        label: "Triângulo",
        description: "Arraste para desenhar um triângulo.",
        icon: getIcon(
          "shapeTriangle",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4 21 20H3L12 4Z"/></svg>`
        ),
      },
      {
        id: "shapePoly",
        label: "Polígono",
        description: "Desenha um polígono; ajuste a quantidade de lados no painel.",
        icon: getIcon(
          "shapePoly",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 8.6 6.2-3.3 10H6.7l-3.3-10L12 3Z"/></svg>`
        ),
      },
      {
        id: "shapeStar",
        label: "Estrela",
        description: "Desenha uma estrela; ajuste a quantidade de pontas no painel.",
        icon: getIcon(
          "shapeStar",
          `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 2.7 6.1 6.6.6-5 4.4 1.5 6.5-5.8-3.4-5.8 3.4 1.5-6.5-5-4.4 6.6-.6L12 3Z"/></svg>`
        ),
      },
    ],

    onPointerDown(x, y, ctx) {
      ctx.state._shapeDraft = { x0: x, y0: y, x1: x, y1: y };
      ctx.sync();
    },

    onPointerMove(x, y, ctx) {
      if (!ctx.state._shapeDraft) return;
      ctx.state._shapeDraft.x1 = x;
      ctx.state._shapeDraft.y1 = y;
      ctx.sync();
    },

    onPointerUp(x, y, ctx) {
      const draft = ctx.state._shapeDraft;
      if (!draft) return;

      draft.x1 = x;
      draft.y1 = y;
      ctx.state._shapeDraft = null;
      const minX = Math.min(draft.x0, draft.x1);
      const minY = Math.min(draft.y0, draft.y1);
      const maxX = Math.max(draft.x0, draft.x1);
      const maxY = Math.max(draft.y0, draft.y1);
      if (maxX - minX < 4 || maxY - minY < 4) {
        ctx.sync();
        return;
      }

      const toolId = ctx.toolId;
      const points = ctx.buildPolygonPoints(
        draft.x0,
        draft.y0,
        draft.x1,
        draft.y1,
        toolId,
        ctx.state.polygonSides
      );
      ctx.snapshot();
      ctx.ws.paths.push({
        id: `shape-${Date.now().toString(36)}`,
        type: "shape",
        closed: true,
        opacity: 1,
        fill: ctx.state.activeFill,
        stroke: ctx.state.activeStroke,
        strokeWidth: ctx.state.activeStrokeWidth,
        dash: [],
        cornerRadius: ctx.state.activeCornerRadius,
        gradient: "none",
        _shapeToolId: toolId,
        _shapeSides: ctx.state.polygonSides,
        points,
      });
      ctx.ws.selectedIndex = ctx.ws.paths.length - 1;
      ctx.core?.recordHistory?.("vector", `Forma criada: ${toolId}`);
      ctx.sync();
    },

    renderOverlay(ctx, toolCtx) {
      const draft = toolCtx.state._shapeDraft;
      if (!draft) return;
      const points = toolCtx.buildPolygonPoints(
        draft.x0,
        draft.y0,
        draft.x1,
        draft.y1,
        toolCtx.toolId,
        toolCtx.state.polygonSides
      );
      if (points.length < 3) return;

      ctx.save();
      ctx.beginPath();
      points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.closePath();
      ctx.fillStyle = toolCtx.state.activeFill;
      ctx.strokeStyle = toolCtx.state.activeStroke;
      ctx.lineWidth = toolCtx.state.activeStrokeWidth;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    },
  };

  window.RoblesVectorTools.push(shapeToolFamily);
})();
