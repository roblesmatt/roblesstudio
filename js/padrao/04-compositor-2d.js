/* ROBLI · Compositor 2D único + armazenamento de bitmaps
 * Pixel, Vetor, Layout e (via preview) 3D desenham o MESMO documento por aqui.
 * Depende de: RobliDocument (03-robli-document.js). Expõe: RobliBitmaps, RobliCompositor.
 *
 * Convenção de viewport: tela = doc * zoom + (viewport.x, viewport.y), em px CSS.
 *
 * Uso:
 *   const comp = RobliCompositor.create(doc, document.getElementById("scene-canvas"));
 *   comp.fit();                       // enquadra a prancheta
 *   comp.bindNavigation();            // opcional: pinça/roda/espaço+arrastar
 *   const bmp = RobliBitmaps.create(512, 512);        // Pixel desenha em bmp.canvas
 *   const n = doc.addNode("raster", { data: { bitmapId: bmp.id }, transform: { w: 512, h: 512 } });
 *   doc.touch(n.id);                  // após pintar → recompõe e marca dependentes
 *   comp.renderArtboard({ scale: 1 }) // canvas offscreen (exportar / textura 3D)
 *   comp.renderNodeLocal(n.id)        // conteúdo do nó em resolução nativa
 */
(function (global) {
  "use strict";

  /* ---------- matrizes afins [a,b,c,d,e,f] (compatíveis com ctx.setTransform) ---------- */
  const M = {
    mul(p, l) {
      return [
        p[0] * l[0] + p[2] * l[1], p[1] * l[0] + p[3] * l[1],
        p[0] * l[2] + p[2] * l[3], p[1] * l[2] + p[3] * l[3],
        p[0] * l[4] + p[2] * l[5] + p[4], p[1] * l[4] + p[3] * l[5] + p[5]
      ];
    },
    inv(m) {
      const det = m[0] * m[3] - m[1] * m[2];
      if (!det) return null;
      return [
        m[3] / det, -m[1] / det, -m[2] / det, m[0] / det,
        (m[2] * m[5] - m[3] * m[4]) / det, (m[1] * m[4] - m[0] * m[5]) / det
      ];
    },
    pt(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; },
    T(x, y) { return [1, 0, 0, 1, x, y]; },
    R(deg) { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [c, s, -s, c, 0, 0]; },
    SkX(deg) { return [1, 0, Math.tan((deg * Math.PI) / 180), 1, 0, 0]; }
  };

  // Nós normais giram/inclinam em torno do centro (w/2, h/2). Grupos: em torno da origem (x, y).
  function localMatrix(n) {
    const t = n.transform;
    if (n.kind === "group") return M.mul(M.mul(M.T(t.x, t.y), M.R(t.rot || 0)), M.SkX(t.skew || 0));
    const cx = t.w / 2, cy = t.h / 2;
    return M.mul(M.mul(M.mul(M.T(t.x + cx, t.y + cy), M.R(t.rot || 0)), M.SkX(t.skew || 0)), M.T(-cx, -cy));
  }

  /* ---------- armazenamento de bitmaps (fora do documento, para não inchar o histórico) ---------- */
  const store = new Map();
  let bmpSeq = 0;
  const RobliBitmaps = {
    create(w, h, id) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(w)); canvas.height = Math.max(1, Math.round(h));
      id = id || "bmp_" + Date.now().toString(36) + "_" + (++bmpSeq);
      const rec = { id, canvas };
      store.set(id, rec);
      return rec;
    },
    fromImage(source, id) { // HTMLImageElement | ImageBitmap | canvas
      const rec = this.create(source.naturalWidth || source.width, source.naturalHeight || source.height, id);
      rec.canvas.getContext("2d").drawImage(source, 0, 0);
      return rec;
    },
    get(id) { return store.get(id) || null; },
    has(id) { return store.has(id); },
    remove(id) { return store.delete(id); }
  };

  const BLEND = { normal: "source-over" };

  function create(doc, canvas, opts) {
    opts = opts || {};
    const ctx = canvas.getContext("2d");
    const overlays = [];
    const modifierHandlers = {};
    const pathCache = new Map();
    const unsubs = [];
    let raf = 0, dpr = 1, cssW = 0, cssH = 0;

    function path2d(d) {
      let p = pathCache.get(d);
      if (!p) { p = new Path2D(d); pathCache.set(d, p); if (pathCache.size > 2000) pathCache.clear(); }
      return p;
    }

    /* ---------- renderizadores por tipo (substituíveis por módulo) ---------- */
    const helpers = { bitmaps: RobliBitmaps, path2d };
    const renderers = {
      raster(c, n) {
        const b = RobliBitmaps.get(n.data.bitmapId); if (!b) return;
        c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
        c.drawImage(b.canvas, 0, 0, n.transform.w, n.transform.h);
      },
      vector(c, n) {
        const d = n.data, vb = d.viewBox || [n.transform.w, n.transform.h];
        c.scale(n.transform.w / vb[0], n.transform.h / vb[1]);
        (d.paths || []).forEach((p) => {
          const path = path2d(p.d), prev = c.globalAlpha;
          if (p.opacity != null) c.globalAlpha = prev * p.opacity;
          if (p.fill && p.fill !== "none") { c.fillStyle = p.fill; c.fill(path, p.fillRule || "nonzero"); }
          if (p.stroke && p.stroke !== "none") {
            c.strokeStyle = p.stroke; c.lineWidth = p.strokeWidth == null ? 1 : p.strokeWidth;
            c.lineCap = p.lineCap || "butt"; c.lineJoin = p.lineJoin || "miter"; c.stroke(path);
          }
          c.globalAlpha = prev;
        });
      },
      fallback(c, n) { // mesh3d, glyph, layout… sem renderizador próprio: usa preview ou placeholder
        const b = n.data && n.data.previewBitmapId && RobliBitmaps.get(n.data.previewBitmapId);
        if (b) { c.drawImage(b.canvas, 0, 0, n.transform.w, n.transform.h); return; }
        c.setLineDash([6, 4]); c.lineWidth = 1; c.strokeStyle = "#888";
        c.strokeRect(0.5, 0.5, n.transform.w - 1, n.transform.h - 1);
        c.setLineDash([]); c.fillStyle = "#888"; c.font = "11px system-ui, sans-serif";
        c.fillText(n.kind, 6, 15);
      }
    };

    function paintLeaf(c, n) {
      (n.modifiers || []).forEach((m) => {
        if (!m.enabled) return;
        if (m.type === "filter" && m.params && m.params.css) c.filter = m.params.css;
        else if (modifierHandlers[m.type]) modifierHandlers[m.type](c, n, m, helpers);
      });
      (renderers[n.kind] || renderers.fallback)(c, n, helpers);
    }

    /* ---------- desenho da árvore ---------- */
    function drawNode(c, n, pm, alpha, only, forced) {
      if (!n || !n.visible) return;
      const m = M.mul(pm, localMatrix(n));
      const a = alpha * (n.opacity == null ? 1 : n.opacity);
      if (n.kind === "group") {
        const f = forced || (only ? only.has(n.id) : false);
        n.children.forEach((id) => drawNode(c, doc.getNode(id), m, a, only, f));
        return;
      }
      if (only && !forced && !only.has(n.id)) return;
      c.save();
      c.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
      c.globalAlpha = a;
      c.globalCompositeOperation = BLEND[n.blend] || n.blend || "source-over";
      try { paintLeaf(c, n); } catch (e) { console.error("[Compositor] nó", n.id, e); }
      c.restore();
    }

    function viewMatrix() {
      const v = doc.viewport;
      return [dpr * v.zoom, 0, 0, dpr * v.zoom, dpr * v.x, dpr * v.y];
    }

    function worldMatrix(n) {
      let m = localMatrix(n), p = n.parent && doc.getNode(n.parent);
      while (p) { m = M.mul(localMatrix(p), m); p = p.parent && doc.getNode(p.parent); }
      return m;
    }

    /* ---------- render na tela ---------- */
    function render() {
      raf = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const vm = viewMatrix(), ab = doc.artboard;
      ctx.save();
      ctx.setTransform(vm[0], vm[1], vm[2], vm[3], vm[4], vm[5]);
      ctx.fillStyle = ab.background || "#ffffff";
      ctx.fillRect(0, 0, ab.w, ab.h);
      ctx.restore();
      doc.state.order.forEach((id) => drawNode(ctx, doc.getNode(id), vm, 1, null, false));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // overlays em px CSS
      const ink = (getComputedStyle(document.documentElement).getPropertyValue("--ink-primary") || "").trim() || "#3F3F37";
      const view = { ctx, ink, dpr, cssW, cssH, docToScreen, screenToDoc, worldMatrix, doc };
      drawArtboardFrame(view);
      if (opts.selectionOverlay !== false) drawSelection(view);
      overlays.forEach((fn) => { ctx.save(); try { fn(view); } catch (e) { console.error(e); } ctx.restore(); });
    }

    function drawArtboardFrame(v) {
      const a = docToScreen(0, 0), b = docToScreen(doc.artboard.w, doc.artboard.h);
      v.ctx.save(); v.ctx.strokeStyle = v.ink; v.ctx.globalAlpha = 0.35; v.ctx.lineWidth = 1;
      v.ctx.strokeRect(a[0] + 0.5, a[1] + 0.5, b[0] - a[0], b[1] - a[1]); v.ctx.restore();
    }

    function drawSelection(v) {
      doc.selection.forEach((id) => {
        const n = doc.getNode(id); if (!n || n.kind === "group") return;
        const wm = worldMatrix(n), t = n.transform;
        const pts = [[0, 0], [t.w, 0], [t.w, t.h], [0, t.h]].map((p) => {
          const d = M.pt(wm, p[0], p[1]); return docToScreen(d[0], d[1]);
        });
        const c = v.ctx; c.save();
        c.strokeStyle = v.ink; c.lineWidth = 1.5; c.setLineDash([]);
        c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.stroke();
        c.fillStyle = v.ink;
        pts.forEach((p) => c.fillRect(p[0] - 3, p[1] - 3, 6, 6));
        c.restore();
      });
    }

    function invalidate() { if (!raf) raf = requestAnimationFrame(render); }

    /* ---------- viewport ---------- */
    function docToScreen(x, y) { const v = doc.viewport; return [x * v.zoom + v.x, y * v.zoom + v.y]; }
    function screenToDoc(x, y) { const v = doc.viewport; return [(x - v.x) / v.zoom, (y - v.y) / v.zoom]; }
    function panBy(dx, dy) { doc.setViewport({ x: doc.viewport.x + dx, y: doc.viewport.y + dy }); }
    function zoomAt(sx, sy, factor) {
      const v = doc.viewport, nz = Math.max(0.05, Math.min(64, v.zoom * factor)), k = nz / v.zoom;
      doc.setViewport({ zoom: nz, x: sx - (sx - v.x) * k, y: sy - (sy - v.y) * k });
    }
    function fit(padding) {
      const p = padding == null ? 48 : padding, ab = doc.artboard;
      const z = Math.max(0.05, Math.min((cssW - 2 * p) / ab.w, (cssH - 2 * p) / ab.h));
      doc.setViewport({ zoom: z, x: (cssW - ab.w * z) / 2, y: (cssH - ab.h * z) / 2 });
    }

    /* Navegação opcional: roda (Ctrl/pinça = zoom), espaço/botão do meio = pan, 2 dedos = pan+zoom.
       Um dedo só continua livre para as ferramentas. */
    function bindNavigation(el) {
      el = el || canvas;
      const ptrs = new Map(); let space = false, panId = null, gest = null;
      const rel = (e) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const gestState = () => {
        const [a, b] = Array.from(ptrs.values());
        return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2 };
      };
      const onWheel = (e) => {
        e.preventDefault(); const [x, y] = rel(e);
        if (e.ctrlKey || e.metaKey) zoomAt(x, y, Math.exp(-e.deltaY * 0.01)); else panBy(-e.deltaX, -e.deltaY);
      };
      const onDown = (e) => {
        ptrs.set(e.pointerId, rel(e));
        if (ptrs.size === 2) gest = gestState();
        else if (e.button === 1 || (space && e.button === 0)) { panId = e.pointerId; el.setPointerCapture(e.pointerId); }
      };
      const onMove = (e) => {
        if (!ptrs.has(e.pointerId)) return;
        const prev = ptrs.get(e.pointerId), cur = rel(e); ptrs.set(e.pointerId, cur);
        if (ptrs.size === 2 && gest) {
          const g = gestState();
          zoomAt(g.cx, g.cy, g.d / gest.d); panBy(g.cx - gest.cx, g.cy - gest.cy); gest = g;
        } else if (panId === e.pointerId) panBy(cur[0] - prev[0], cur[1] - prev[1]);
      };
      const onUp = (e) => { ptrs.delete(e.pointerId); if (panId === e.pointerId) panId = null; if (ptrs.size < 2) gest = null; };
      const kd = (e) => { if (e.code === "Space" && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || "")) space = true; };
      const ku = (e) => { if (e.code === "Space") space = false; };
      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("pointerdown", onDown); el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp); el.addEventListener("pointercancel", onUp);
      window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
      const off = () => {
        el.removeEventListener("wheel", onWheel); el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku);
      };
      unsubs.push(off); return off;
    }

    /* ---------- seleção por clique ---------- */
    function hitTest(x, y, o) { // x,y em coordenadas do documento
      o = o || {};
      function walk(ids) {
        for (let i = ids.length - 1; i >= 0; i--) {
          const n = doc.getNode(ids[i]); if (!n || !n.visible || n.locked) continue;
          if (n.kind === "group") { const r = walk(n.children); if (r) return r; continue; }
          const inv = M.inv(worldMatrix(n)); if (!inv) continue;
          const p = M.pt(inv, x, y), t = n.transform;
          if (p[0] < 0 || p[1] < 0 || p[0] > t.w || p[1] > t.h) continue;
          if (n.kind === "raster" && o.pixel !== false && !opaqueAt(n, p[0], p[1])) continue;
          return n.id;
        }
        return null;
      }
      const hit = walk(doc.state.order);
      if (!hit || o.deep !== false) return hit;
      let n = doc.getNode(hit); while (n.parent) n = doc.getNode(n.parent);
      return n.id;
    }
    function opaqueAt(n, lx, ly) {
      const b = RobliBitmaps.get(n.data.bitmapId); if (!b) return true;
      try {
        const px = Math.min(b.canvas.width - 1, Math.floor((lx / n.transform.w) * b.canvas.width));
        const py = Math.min(b.canvas.height - 1, Math.floor((ly / n.transform.h) * b.canvas.height));
        return b.canvas.getContext("2d").getImageData(px, py, 1, 1).data[3] > 8;
      } catch (e) { return true; }
    }

    /* ---------- saídas offscreen (exportação, textura 3D, miniaturas) ---------- */
    function offscreen(w, h) {
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c;
    }
    // Prancheta inteira (ou só os nós de `only` e seus filhos), na escala pedida.
    function renderArtboard(o) {
      o = o || {}; const s = o.scale || 1, ab = doc.artboard;
      const c = offscreen(ab.w * s, ab.h * s), x = c.getContext("2d");
      const bg = o.background === undefined ? ab.background : o.background;
      if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
      const only = o.only ? new Set(o.only) : null;
      doc.state.order.forEach((id) => drawNode(x, doc.getNode(id), [s, 0, 0, s, 0, 0], 1, only, false));
      return c;
    }
    // Conteúdo de UM nó no espaço local (0..w, 0..h); raster usa a resolução nativa por padrão.
    function renderNodeLocal(id, o) {
      o = o || {}; const n = doc.getNode(id); if (!n) return null;
      if (n.kind === "group") return renderArtboard({ only: [id], scale: o.scale || 1, background: null });
      let s = o.scale;
      if (!s) { const b = n.kind === "raster" && RobliBitmaps.get(n.data.bitmapId); s = b ? b.canvas.width / n.transform.w : 1; }
      const c = offscreen(n.transform.w * s, n.transform.h * s), x = c.getContext("2d");
      x.scale(s, s); paintLeaf(x, n); return c;
    }

    /* ---------- ciclo de vida ---------- */
    function resize() {
      dpr = window.devicePixelRatio || 1;
      const r = canvas.getBoundingClientRect(); cssW = r.width; cssH = r.height;
      const w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      invalidate();
    }
    ["node:add", "node:update", "node:remove", "order", "viewport", "selection", "load", "history"]
      .forEach((e) => unsubs.push(doc.on(e, invalidate)));
    let ro = null;
    if (typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(resize); ro.observe(canvas); }
    window.addEventListener("resize", resize); resize();

    function destroy() {
      cancelAnimationFrame(raf); unsubs.forEach((f) => f());
      window.removeEventListener("resize", resize); ro && ro.disconnect();
    }

    return {
      render, invalidate, destroy, resize,
      fit, panBy, zoomAt, docToScreen, screenToDoc, bindNavigation,
      hitTest, renderArtboard, renderNodeLocal, worldMatrix,
      addOverlay(fn) { overlays.push(fn); invalidate(); },
      registerRenderer(kind, fn) { renderers[kind] = fn; invalidate(); },       // ex.: mesh3d, glyph, layout
      registerModifier(type, fn) { modifierHandlers[type] = fn; invalidate(); } // fn(ctx, node, mod, helpers)
    };
  }

  global.RobliBitmaps = RobliBitmaps;
  global.RobliCompositor = { create, matrix: M };
})(window);
