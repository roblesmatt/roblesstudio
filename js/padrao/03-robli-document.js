/* ROBLI · RobliDocument — documento universal, não-destrutivo e compartilhado
 * Um único documento para todos os módulos/estágios.
 * Módulos NÃO guardam cena própria: eles só editam/exibem nós deste documento.
 *
 * Uso:
 *   const doc = RobliDocument.create();
 *   const n = doc.addNode("raster", { name: "Desenho", data: { bitmapId: "bmp_1" },
 *                                     transform: { x: 100, y: 80, w: 512, h: 512 } }, { stage: "pintura" });
 *   const v = doc.deriveNode(n.id, "vector", { data: { paths: [] } });   // vetorizar
 *   doc.touch(n.id);                    // pintou mais → v fica "stale"
 *   doc.isStale(v.id);                  // true
 *   doc.undo(); doc.redo();
 */
(function (global) {
  "use strict";

  const KINDS = ["raster", "vector", "glyph", "layout", "mesh3d", "timelineClip", "audioTrack", "group"];
  const HISTORY_LIMIT = 200;

  const clone = (v) => (v === undefined ? undefined : typeof structuredClone === "function" ? structuredClone(v) : JSON.parse(JSON.stringify(v)));
  const uid = (p) => p + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function defaultTransform(t) {
    return Object.assign({ x: 0, y: 0, w: 100, h: 100, rot: 0, skew: 0, lockRatio: false }, t || {});
  }

  function create(options) {
    options = options || {};

    const state = {
      version: 1,
      meta: { name: options.name || "Sem título", created: Date.now(), modified: Date.now() },
      // Espaço de coordenadas único: todos os módulos usam px lógicos da prancheta.
      artboard: Object.assign({ w: 1920, h: 1080, unit: "px", pxPerMeter: 1000, background: null }, options.artboard),
      // Câmera 2D compartilhada (o 3D começa ortográfico alinhado a ela).
      viewport: Object.assign({ x: 0, y: 0, zoom: 1 }, options.viewport),
      nodes: {},       // id -> node
      order: [],       // ids de topo, de baixo para cima (filhos ficam em node.children)
      selection: [],   // ids (sobrevive à troca de estágio)
      context: { module: null, stage: null }
    };

    const listeners = {};
    const undoStack = [];
    const redoStack = [];
    let tx = null; // transação em andamento

    /* ---------- eventos ---------- */
    function on(evt, fn) { (listeners[evt] = listeners[evt] || new Set()).add(fn); return () => off(evt, fn); }
    function off(evt, fn) { listeners[evt] && listeners[evt].delete(fn); }
    function emit(evt, payload) {
      [evt, "*"].forEach((k) => listeners[k] && listeners[k].forEach((fn) => {
        try { fn(payload, evt); } catch (e) { console.error("[RobliDocument] listener", evt, e); }
      }));
    }

    /* ---------- histórico (snapshots por nó, agrupáveis em transação) ---------- */
    function record(id, before, after) {
      if (!tx) return commit({ label: "Alteração", changes: [{ id, before, after }], orderBefore: null, orderAfter: null });
      let ch = tx.changes.find((c) => c.id === id);
      if (!ch) tx.changes.push({ id, before, after });
      else ch.after = after; // mantém o "antes" original da transação
    }
    function commit(entry) {
      entry.at = Date.now();
      entry.stage = state.context.stage;
      entry.module = state.context.module;
      undoStack.push(entry);
      if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
      redoStack.length = 0;
      state.meta.modified = entry.at;
      emit("history", { undo: undoStack.length, redo: redoStack.length, entry });
    }
    function transact(label, fn) {
      if (tx) return fn(); // transações aninhadas viram uma só
      tx = { label: label || "Alteração", changes: [], orderBefore: state.order.slice(), orderAfter: null };
      try { return fn(); }
      finally {
        const t = tx; tx = null;
        t.orderAfter = state.order.slice();
        const orderChanged = t.orderBefore.join() !== t.orderAfter.join();
        if (t.changes.length || orderChanged) commit(t);
      }
    }
    function applySide(entry, side) {
      entry.changes.forEach((c) => {
        const snap = c[side];
        if (snap) state.nodes[c.id] = clone(snap); else delete state.nodes[c.id];
        emit(snap ? "node:update" : "node:remove", { id: c.id, node: state.nodes[c.id] || null, source: "history" });
      });
      if (entry.orderBefore) state.order = (side === "before" ? entry.orderBefore : entry.orderAfter).slice();
      state.selection = state.selection.filter((id) => state.nodes[id]);
      emit("order", state.order);
      emit("selection", state.selection);
    }
    function undo() {
      const e = undoStack.pop(); if (!e) return false;
      applySide(e, "before"); redoStack.push(e);
      emit("history", { undo: undoStack.length, redo: redoStack.length, entry: e, action: "undo" });
      return true;
    }
    function redo() {
      const e = redoStack.pop(); if (!e) return false;
      applySide(e, "after"); undoStack.push(e);
      emit("history", { undo: undoStack.length, redo: redoStack.length, entry: e, action: "redo" });
      return true;
    }

    /* ---------- nós ---------- */
    function getNode(id) { return state.nodes[id] || null; }

    // Aplica uma mutação a um nó registrando before/after para o histórico.
    function mutate(id, fn, label) {
      const node = state.nodes[id]; if (!node) return null;
      return transact(label, () => {
        const before = clone(node);
        fn(node);
        record(id, before, clone(node));
        emit("node:update", { id, node });
        return node;
      });
    }

    function addNode(kind, props, opts) {
      if (KINDS.indexOf(kind) < 0) throw new Error("RobliDocument: kind inválido: " + kind);
      props = props || {}; opts = opts || {};
      return transact(opts.label || "Adicionar " + kind, () => {
        const node = {
          id: props.id || uid("n"),
          kind,
          name: props.name || kind,
          parent: props.parent || null,
          children: [],
          visible: props.visible !== false,
          locked: !!props.locked,
          opacity: props.opacity == null ? 1 : props.opacity,
          blend: props.blend || "normal",
          transform: defaultTransform(props.transform),
          data: clone(props.data) || {},          // conteúdo do tipo (bitmapId, paths, mesh…)
          stages: {},                              // dados por estágio: não se sobrescrevem
          modifiers: clone(props.modifiers) || [], // [{id, type, stage, params, enabled}]
          source: props.source || null,            // {nodeId, rev}
          rev: 1,
          origin: { module: state.context.module, stage: opts.stage || state.context.stage }
        };
        if (opts.stage && props.stageData) node.stages[opts.stage] = clone(props.stageData);
        state.nodes[node.id] = node;
        if (node.parent && state.nodes[node.parent]) state.nodes[node.parent].children.push(node.id);
        else state.order.push(node.id);
        record(node.id, null, clone(node));
        emit("node:add", { id: node.id, node });
        emit("order", state.order);
        return node;
      });
    }

    function removeNode(id) {
      const node = state.nodes[id]; if (!node) return false;
      transact("Remover " + node.name, () => {
        node.children.slice().forEach(removeNode);
        record(id, clone(node), null);
        if (node.parent && state.nodes[node.parent]) {
          const p = state.nodes[node.parent];
          p.children = p.children.filter((c) => c !== id);
        } else state.order = state.order.filter((x) => x !== id);
        // dependentes perdem a origem mas NÃO são apagados (não-destrutivo)
        Object.values(state.nodes).forEach((n) => {
          if (n.source && n.source.nodeId === id) mutate(n.id, (m) => { m.source.orphan = true; }, "Origem removida");
        });
        delete state.nodes[id];
        state.selection = state.selection.filter((s) => s !== id);
        emit("node:remove", { id, node: null });
        emit("order", state.order);
        emit("selection", state.selection);
      });
      return true;
    }

    /* Transformação: NÃO muda o conteúdo, então não incrementa rev (não invalida dependentes). */
    function setTransform(id, patch, label) {
      return mutate(id, (n) => {
        const t = n.transform;
        if (patch.w != null && t.lockRatio && patch.h == null && t.w) patch = Object.assign({}, patch, { h: t.h * (patch.w / t.w) });
        if (patch.h != null && t.lockRatio && patch.w == null && t.h) patch = Object.assign({}, patch, { w: t.w * (patch.h / t.h) });
        Object.assign(t, patch);
      }, label || "Transformar");
    }

    function setProps(id, patch, label) { // name, visible, locked, opacity, blend
      const allowed = ["name", "visible", "locked", "opacity", "blend"];
      return mutate(id, (n) => allowed.forEach((k) => { if (k in patch) n[k] = patch[k]; }), label || "Propriedades");
    }

    /* Conteúdo/estágio: muda o conteúdo → incrementa rev e avisa dependentes. */
    function setData(id, patch, label) {
      mutate(id, (n) => { Object.assign(n.data, patch); n.rev++; }, label || "Editar conteúdo");
      notifyDependents(id);
    }
    function setStageData(id, stage, patch, label) {
      mutate(id, (n) => { n.stages[stage] = Object.assign(n.stages[stage] || {}, patch); n.rev++; }, label || "Editar " + stage);
      notifyDependents(id);
    }
    function touch(id, label) { // conteúdo mudou por fora (ex.: pincelada no bitmap)
      mutate(id, (n) => { n.rev++; }, label || "Editar");
      notifyDependents(id);
    }

    /* Modificadores paramétricos: editáveis depois, a ordem importa. */
    function addModifier(id, mod) {
      return mutate(id, (n) => {
        n.modifiers.push(Object.assign({ id: uid("m"), enabled: true, params: {}, stage: state.context.stage }, mod));
        n.rev++;
      }, "Adicionar modificador");
    }
    function setModifier(id, modId, patch) {
      mutate(id, (n) => {
        const m = n.modifiers.find((x) => x.id === modId); if (!m) return;
        if (patch.params) m.params = Object.assign({}, m.params, patch.params);
        if ("enabled" in patch) m.enabled = !!patch.enabled;
        n.rev++;
      }, "Editar modificador");
      notifyDependents(id);
    }

    /* ---------- vínculos de origem (pipeline cruzado) ---------- */
    function deriveNode(sourceId, kind, props, opts) {
      const src = getNode(sourceId); if (!src) throw new Error("RobliDocument: origem inexistente: " + sourceId);
      props = Object.assign({}, props);
      props.transform = Object.assign({}, src.transform, props.transform); // mesma posição na prancheta
      props.source = { nodeId: sourceId, rev: src.rev };
      props.name = props.name || src.name + " (" + kind + ")";
      return addNode(kind, props, opts);
    }
    function dependents(id) { return Object.values(state.nodes).filter((n) => n.source && n.source.nodeId === id); }
    function isStale(id) {
      const n = getNode(id); if (!n || !n.source || n.source.orphan) return false;
      const s = getNode(n.source.nodeId); return !!s && s.rev !== n.source.rev;
    }
    function acceptSource(id) { // "revetorizei / atualizei": zera o aviso
      const n = getNode(id); if (!n || !n.source) return;
      const s = getNode(n.source.nodeId);
      mutate(id, (m) => { m.source.rev = s ? s.rev : m.source.rev; }, "Sincronizar com origem");
    }
    function notifyDependents(id, seen) {
      seen = seen || new Set(); if (seen.has(id)) return; seen.add(id);
      dependents(id).forEach((d) => {
        emit("node:stale", { id: d.id, sourceId: id });
        notifyDependents(d.id, seen); // cascata (raster → vetor → 3D)
      });
    }

    /* ---------- ordem / hierarquia ---------- */
    function reorder(id, toIndex) {
      transact("Reordenar", () => {
        const n = getNode(id); if (!n) return;
        const list = n.parent ? state.nodes[n.parent].children : state.order;
        const from = list.indexOf(id); if (from < 0) return;
        list.splice(from, 1);
        list.splice(Math.max(0, Math.min(toIndex, list.length)), 0, id);
        emit("order", state.order);
      });
    }
    function group(ids, name) {
      return transact("Agrupar", () => {
        ids = ids.filter((i) => state.nodes[i] && !state.nodes[i].parent);
        if (ids.length < 2) return null;
        const g = addNode("group", { name: name || "Grupo" });
        ids.forEach((i) => {
          mutate(i, (n) => { n.parent = g.id; });
          state.order = state.order.filter((x) => x !== i);
          mutate(g.id, (m) => { m.children.push(i); });
        });
        emit("order", state.order);
        return g;
      });
    }

    /* ---------- seleção / viewport / contexto ---------- */
    function select(ids, additive) {
      ids = (Array.isArray(ids) ? ids : [ids]).filter((i) => state.nodes[i]);
      state.selection = additive ? Array.from(new Set(state.selection.concat(ids))) : ids;
      emit("selection", state.selection);
    }
    function setViewport(patch) { Object.assign(state.viewport, patch); emit("viewport", state.viewport); }
    function setContext(module, stage) {
      const prev = Object.assign({}, state.context);
      state.context = { module, stage };
      emit("context", { prev, next: state.context });
    }

    /* ---------- histórico paramétrico (para o Inspetor 2g) ---------- */
    function getHistory() {
      return undoStack.map((e, i) => ({ index: i, label: e.label, module: e.module, stage: e.stage, at: e.at, nodes: e.changes.map((c) => c.id) }));
    }

    /* ---------- serialização ---------- */
    function toJSON() {
      return clone({ version: state.version, meta: state.meta, artboard: state.artboard, viewport: state.viewport, nodes: state.nodes, order: state.order });
    }
    function load(json) {
      const d = clone(json);
      state.meta = d.meta; state.artboard = d.artboard; state.viewport = d.viewport;
      state.nodes = d.nodes; state.order = d.order; state.selection = [];
      undoStack.length = 0; redoStack.length = 0;
      emit("load", state);
    }

    return {
      get state() { return state; },
      get artboard() { return state.artboard; },
      get viewport() { return state.viewport; },
      get selection() { return state.selection.slice(); },
      get context() { return state.context; },
      KINDS,
      on, off, transact,
      getNode, addNode, removeNode, setTransform, setProps, setData, setStageData, touch,
      addModifier, setModifier,
      deriveNode, dependents, isStale, acceptSource,
      reorder, group, select, setViewport, setContext,
      undo, redo, canUndo: () => undoStack.length > 0, canRedo: () => redoStack.length > 0, getHistory,
      toJSON, load
    };
  }

  global.RobliDocument = { create, KINDS };
})(window);
