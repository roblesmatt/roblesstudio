/* ROBLI · RobliDocument — Documento universal, não-destrutivo e isolado por módulo
 * - Tempo real DENTRO de cada módulo (compartilhando o mesmo estado entre seus 3 estágios):
 *     • vector: normal (Padrão) · typography (Tipografia) · layout (Layout) -> curvas/glifos/frames
 *     • pixel:  manipulacao · fotografia (Tratamento) · pintura -> camadas RGBA
 *     • video:  clipe · animation (Animação) · audio (Som) -> linha do tempo
 *     • 3d:     parametricos · escultura · renderizacao -> malha 3D (com suporte a hardsurface)
 * - Isolamento ENTRE os 4 módulos: sem sincronia automática pesada em tempo real.
 * - Bandeja Interna de Ativos (`assetTray`): transferência explícita entre módulos via `sendAssetTo`.
 */
(function (global) {
  "use strict";

  const KINDS = ["raster", "vector", "glyph", "layout", "mesh3d", "timelineClip", "audioTrack", "group"];
  const MODULES = ["vector", "pixel", "video", "3d"];
  const HISTORY_LIMIT = 200;

  const clone = (v) =>
    v === undefined
      ? undefined
      : typeof structuredClone === "function"
        ? structuredClone(v)
        : JSON.parse(JSON.stringify(v));

  const uid = (p) => p + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function defaultTransform(t) {
    return Object.assign(
      {
        x: 0,
        y: 0,
        width: 100,
        height: 100,
        w: 100,
        h: 100,
        rotation: 0,
        rot: 0,
        skew: 0,
        flipH: false,
        flipV: false,
        lockRatio: false,
      },
      t || {}
    );
  }

  function normalizeModule(area) {
    if (area === "sketch") return "pixel";
    return MODULES.includes(area) ? area : "vector";
  }

  function kindForModule(module) {
    switch (normalizeModule(module)) {
      case "pixel":
        return "raster";
      case "video":
        return "timelineClip";
      case "3d":
        return "mesh3d";
      default:
        return "vector";
    }
  }

  function moduleForKind(kind) {
    switch (kind) {
      case "raster":
        return "pixel";
      case "timelineClip":
      case "audioTrack":
        return "video";
      case "mesh3d":
        return "3d";
      default:
        return "vector";
    }
  }

  function create(options) {
    options = options || {};

    const state = {
      version: 2,
      meta: { name: options.name || "Sem título", created: Date.now(), modified: Date.now() },
      artboard: Object.assign({ w: 1920, h: 1080, unit: "px", pxPerMeter: 1000, background: null }, options.artboard),
      viewport: Object.assign({ x: 0, y: 0, zoom: 1 }, options.viewport),
      nodes: {}, // id -> node (cada nó pertence a um `module` isolado)
      order: [], // ids de topo
      selection: [], // ids selecionados
      context: { module: "vector", stage: "normal" },
      // Estado compartilhado em tempo real APENAS entre os 3 estágios de cada módulo
      sharedByModule: {
        vector: { paths: [], glyphs: {}, frames: [], artboard: { width: 340, height: 340, visible: true } },
        pixel: { layersRGBA: [], width: 1024, height: 1024 },
        video: { timeline: { fps: 30, duration: 10, currentTime: 0, tracks: [], audioTracks: [], keyframes: [] } },
        "3d": { mesh: { vertices: [], faces: [], modifiers: [], materials: {}, dimensions: { w: 4, h: 2.2, d: 3 } } },
      },
      // Bandeja Interna de Ativos: ponte explícita e leve entre módulos isolados
      assetTray: [],
      stageLayouts: {},
    };

    const listeners = {};
    const undoStack = [];
    const redoStack = [];
    let tx = null;

    /* ---------- Eventos ---------- */
    function on(evt, fn) {
      (listeners[evt] = listeners[evt] || new Set()).add(fn);
      return () => off(evt, fn);
    }
    function off(evt, fn) {
      if (listeners[evt]) listeners[evt].delete(fn);
    }
    function emit(evt, payload) {
      [evt, "*"].forEach((k) => {
        if (!listeners[k]) return;
        listeners[k].forEach((fn) => {
          try {
            fn(payload, evt);
          } catch (e) {
            console.error("[RobliDocument] listener", evt, e);
          }
        });
      });
    }

    /* ---------- Histórico por transação ---------- */
    function record(id, before, after) {
      if (!tx) {
        return commit({
          id: uid("op"),
          label: "Alteração",
          changes: [{ id, before, after }],
          orderBefore: null,
          orderAfter: null,
        });
      }
      const ch = tx.changes.find((c) => c.id === id);
      if (!ch) tx.changes.push({ id, before, after });
      else ch.after = after;
    }

    function commit(entry) {
      entry.id = entry.id || uid("op");
      entry.at = Date.now();
      entry.stage = state.context.stage;
      entry.module = state.context.module;
      undoStack.push(entry);
      if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
      redoStack.length = 0;
      state.meta.modified = entry.at;
      emit("history", { undo: undoStack.length, redo: redoStack.length, entry });
      return entry;
    }

    function transact(label, fn) {
      if (tx) return fn();
      tx = { id: uid("op"), label: label || "Alteração", changes: [], orderBefore: state.order.slice(), orderAfter: null };
      try {
        return fn();
      } finally {
        const t = tx;
        tx = null;
        t.orderAfter = state.order.slice();
        const orderChanged = t.orderBefore.join() !== t.orderAfter.join();
        if (t.changes.length || orderChanged) commit(t);
      }
    }

    function applySide(entry, side) {
      (entry.changes || []).forEach((c) => {
        const snap = c[side];
        if (snap) state.nodes[c.id] = clone(snap);
        else delete state.nodes[c.id];
        emit(snap ? "node:update" : "node:remove", { id: c.id, node: state.nodes[c.id] || null, source: "history" });
      });
      if (entry.orderBefore) {
        state.order = (side === "before" ? entry.orderBefore : entry.orderAfter).slice();
      }
      state.selection = state.selection.filter((id) => state.nodes[id]);
      emit("order", state.order);
      emit("selection", state.selection);
    }

    function undo() {
      const e = undoStack.pop();
      if (!e) return false;
      applySide(e, "before");
      redoStack.push(e);
      emit("history", { undo: undoStack.length, redo: redoStack.length, entry: e, action: "undo" });
      return true;
    }

    function redo() {
      const e = redoStack.pop();
      if (!e) return false;
      applySide(e, "after");
      undoStack.push(e);
      emit("history", { undo: undoStack.length, redo: redoStack.length, entry: e, action: "redo" });
      return true;
    }

    /* ---------- Nós (isolados por módulo) ---------- */
    function getNode(id) {
      return state.nodes[id] || null;
    }

    function mutate(id, fn, label) {
      const node = state.nodes[id];
      if (!node) return null;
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
      props = props || {};
      opts = opts || {};
      const module = normalizeModule(props.module || props.area || opts.module || moduleForKind(kind));
      return transact(opts.label || "Adicionar " + kind, () => {
        const node = {
          id: props.id || uid("n"),
          kind,
          module,
          area: module,
          name: props.name || kind,
          parent: props.parent || null,
          children: [],
          visible: props.visible !== false,
          locked: !!props.locked,
          opacity: props.opacity == null ? 100 : props.opacity,
          blendMode: props.blendMode || props.blend || "normal",
          swatch: props.swatch || "#3d2d2d",
          meta: props.meta || "",
          transform: defaultTransform(props.transform),
          data: clone(props.data || props.payload) || {},
          stages: {}, // Estado por estágio dentro do mesmo módulo
          modifiers: clone(props.modifiers) || [],
          sourceAssetId: props.sourceAssetId || null,
          rev: 1,
          origin: { module, stage: opts.stage || state.context.stage },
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
      const node = state.nodes[id];
      if (!node) return false;
      transact("Remover " + node.name, () => {
        node.children.slice().forEach(removeNode);
        record(id, clone(node), null);
        if (node.parent && state.nodes[node.parent]) {
          const p = state.nodes[node.parent];
          p.children = p.children.filter((c) => c !== id);
        } else {
          state.order = state.order.filter((x) => x !== id);
        }
        delete state.nodes[id];
        state.selection = state.selection.filter((s) => s !== id);
        emit("node:remove", { id, node: null });
        emit("order", state.order);
        emit("selection", state.selection);
      });
      return true;
    }

    function setTransform(id, patch, label) {
      return mutate(
        id,
        (n) => {
          const t = n.transform;
          const next = Object.assign({}, patch);
          if (next.width != null && next.w == null) next.w = next.width;
          if (next.w != null && next.width == null) next.width = next.w;
          if (next.height != null && next.h == null) next.h = next.height;
          if (next.h != null && next.height == null) next.height = next.h;
          if (next.rotation != null && next.rot == null) next.rot = next.rotation;
          if (next.rot != null && next.rotation == null) next.rotation = next.rot;

          if (next.w != null && t.lockRatio && next.h == null && t.w) {
            next.h = next.height = t.h * (next.w / t.w);
          }
          if (next.h != null && t.lockRatio && next.w == null && t.h) {
            next.w = next.width = t.w * (next.h / t.h);
          }
          Object.assign(t, next);
        },
        label || "Transformar"
      );
    }

    function setProps(id, patch, label) {
      const allowed = ["name", "visible", "locked", "opacity", "blendMode", "blend", "meta", "swatch"];
      return mutate(
        id,
        (n) => {
          allowed.forEach((k) => {
            if (k in patch) n[k] = patch[k];
          });
          if ("blend" in patch && !("blendMode" in patch)) n.blendMode = patch.blend;
        },
        label || "Propriedades"
      );
    }

    /* Atualização intra-módulo: NÃO dispara cascata pesada para outros módulos */
    function setData(id, patch, label) {
      return mutate(
        id,
        (n) => {
          Object.assign(n.data, patch);
          n.rev++;
        },
        label || "Editar conteúdo"
      );
    }

    function setStageData(id, stage, patch, label) {
      return mutate(
        id,
        (n) => {
          n.stages[stage] = Object.assign(n.stages[stage] || {}, patch);
          n.rev++;
        },
        label || "Editar " + stage
      );
    }

    function touch(id, label) {
      return mutate(
        id,
        (n) => {
          n.rev++;
        },
        label || "Editar"
      );
    }

    /* ---------- Estado Compartilhado Intra-Módulo (3 estágios em tempo real) ---------- */
    function getModuleShared(module) {
      const mod = normalizeModule(module || state.context.module);
      return state.sharedByModule[mod];
    }

    function updateModuleShared(module, patchOrFn, label) {
      const mod = normalizeModule(module || state.context.module);
      const bucket = state.sharedByModule[mod];
      if (!bucket) return null;
      if (typeof patchOrFn === "function") {
        patchOrFn(bucket);
      } else if (patchOrFn && typeof patchOrFn === "object") {
        Object.assign(bucket, patchOrFn);
      }
      state.meta.modified = Date.now();
      emit("module:shared-update", { module: mod, shared: bucket, label: label || null });
      return bucket;
    }

    /* ---------- Bandeja Interna de Ativos (Transferência Explícita Entre Módulos) ---------- */
    function pushAssetToTray(assetInput) {
      if (!assetInput || typeof assetInput !== "object") return null;
      const sourceModule = normalizeModule(assetInput.sourceModule || state.context.module);
      const asset = {
        id: assetInput.id || uid("asset"),
        name: assetInput.name || `Ativo · ${sourceModule.toUpperCase()}`,
        sourceModule,
        sourceStage: assetInput.sourceStage || state.context.stage || null,
        sourceNodeId: assetInput.sourceNodeId || null,
        kind: assetInput.kind || kindForModule(sourceModule),
        payload: clone(assetInput.payload || {}),
        previewDataUrl: assetInput.previewDataUrl || null,
        createdAt: Date.now(),
        sentTo: [],
      };
      state.assetTray.unshift(asset);
      if (state.assetTray.length > 60) state.assetTray.length = 60;
      emit("tray:add", { asset, tray: state.assetTray.slice() });
      return asset;
    }

    function getAssetTray(filterModule) {
      if (!filterModule) return state.assetTray.slice();
      const mod = normalizeModule(filterModule);
      return state.assetTray.filter((a) => a.sourceModule === mod);
    }

    function removeAssetFromTray(assetId) {
      const idx = state.assetTray.findIndex((a) => a.id === assetId);
      if (idx < 0) return false;
      const [removed] = state.assetTray.splice(idx, 1);
      emit("tray:remove", { id: assetId, asset: removed, tray: state.assetTray.slice() });
      return true;
    }

    function clearAssetTray() {
      state.assetTray.length = 0;
      emit("tray:clear", { tray: [] });
    }

    /* ---------- Compatibilidade com inspetor / toolbars existentes ---------- */
    function getLayers(filterModule) {
      const list = state.order.map((id) => state.nodes[id]).filter(Boolean);
      if (!filterModule) return list;
      const mod = normalizeModule(filterModule);
      return list.filter((n) => n.module === mod);
    }

    function addLayer(layerDef, opts) {
      opts = opts || {};
      const mod = normalizeModule(opts.area || layerDef?.area || layerDef?.module || state.context.module);
      return addNode(
        kindForModule(mod),
        {
          id: layerDef?.id,
          name: layerDef?.name || "Nova Camada",
          module: mod,
          visible: layerDef?.visible !== false,
          locked: !!layerDef?.locked,
          opacity: layerDef?.opacity ?? 100,
          blendMode: layerDef?.blendMode || "normal",
          swatch: layerDef?.fill || layerDef?.swatch || "#3d2d2d",
          data: layerDef?.payload || layerDef?.data || {},
        },
        { label: "Nova camada" }
      );
    }

    function updateLayer(id, patch, label) {
      const node = getNode(id);
      if (!node) return false;
      return transact(label || "Atualizar camada", () => {
        if (patch.transform) setTransform(id, patch.transform, label);
        setProps(id, patch, label);
        if (patch.payload || patch.data) {
          setData(id, patch.payload || patch.data, label);
        }
        return true;
      });
    }

    function updateLayers(changes, label) {
      if (!Array.isArray(changes) || !changes.length) return false;
      return transact(label || "Atualizar camadas", () => {
        changes.forEach(({ id, patch }) => updateLayer(id, patch, label));
        return true;
      });
    }

    function removeLayer(id) {
      return removeNode(id);
    }

    function moveLayer(fromId, _offset, toId) {
      const toIdx = state.order.indexOf(toId);
      if (toIdx < 0) return false;
      reorder(fromId, toIdx);
      return true;
    }

    function reorder(id, toIndex) {
      transact("Reordenar", () => {
        const n = getNode(id);
        if (!n) return;
        const list = n.parent ? state.nodes[n.parent].children : state.order;
        const from = list.indexOf(id);
        if (from < 0) return;
        list.splice(from, 1);
        list.splice(Math.max(0, Math.min(toIndex, list.length)), 0, id);
        emit("order", state.order);
      });
    }

    function select(ids, additive) {
      ids = (Array.isArray(ids) ? ids : [ids]).filter((i) => state.nodes[i]);
      state.selection = additive ? Array.from(new Set(state.selection.concat(ids))) : ids;
      emit("selection", state.selection);
    }

    function setViewport(patch) {
      Object.assign(state.viewport, patch);
      emit("viewport", state.viewport);
    }

    function setContext(module, stage) {
      const prev = Object.assign({}, state.context);
      state.context = { module: normalizeModule(module), stage };
      emit("context", { prev, next: state.context });
    }

    function setLayout(area, stage, layoutData) {
      const key = `${normalizeModule(area)}:${stage || "default"}`;
      state.stageLayouts[key] = Object.assign({}, state.stageLayouts[key], clone(layoutData));
      emit("layout", { key, layout: state.stageLayouts[key] });
    }

    function getLayout(area, stage) {
      const key = `${normalizeModule(area)}:${stage || "default"}`;
      return clone(state.stageLayouts[key] || {});
    }

    function getHistory() {
      return undoStack.map((e, i) => ({
        index: i,
        id: e.id,
        label: e.label,
        module: e.module,
        stage: e.stage,
        at: e.at,
        nodes: (e.changes || []).map((c) => c.id),
      }));
    }

    function toJSON() {
      return clone({
        version: state.version,
        meta: state.meta,
        artboard: state.artboard,
        viewport: state.viewport,
        nodes: state.nodes,
        order: state.order,
        sharedByModule: state.sharedByModule,
        assetTray: state.assetTray,
        stageLayouts: state.stageLayouts,
      });
    }

    function load(json) {
      if (!json) return;
      const d = clone(json);
      state.meta = d.meta || state.meta;
      state.artboard = d.artboard || state.artboard;
      state.viewport = d.viewport || state.viewport;
      state.nodes = d.nodes || {};
      state.order = d.order || [];
      if (d.sharedByModule) state.sharedByModule = Object.assign(state.sharedByModule, d.sharedByModule);
      state.assetTray = Array.isArray(d.assetTray) ? d.assetTray : [];
      state.stageLayouts = d.stageLayouts || {};
      state.selection = [];
      undoStack.length = 0;
      redoStack.length = 0;
      emit("load", state);
    }

    return {
      get state() {
        return state;
      },
      get artboard() {
        return state.artboard;
      },
      get viewport() {
        return state.viewport;
      },
      get selection() {
        return state.selection.slice();
      },
      get context() {
        return state.context;
      },
      get undoStack() {
        return undoStack;
      },
      get redoStack() {
        return redoStack;
      },
      get assetTray() {
        return state.assetTray.slice();
      },
      KINDS,
      MODULES,
      on,
      off,
      transact,
      getNode,
      addNode,
      removeNode,
      setTransform,
      setProps,
      setData,
      setStageData,
      touch,
      getModuleShared,
      updateModuleShared,
      pushAssetToTray,
      getAssetTray,
      removeAssetFromTray,
      clearAssetTray,
      getLayers,
      addLayer,
      updateLayer,
      updateLayers,
      removeLayer,
      moveLayer,
      reorder,
      select,
      setViewport,
      setContext,
      setLayout,
      getLayout,
      undo,
      redo,
      canUndo: () => undoStack.length > 0,
      canRedo: () => redoStack.length > 0,
      getHistory,
      toJSON,
      load,
      serialize: toJSON,
    };
  }

  // Instância singleton ativa acessível por todo o app sem quebrar chamadas estáticas
  const activeInstance = create();

  const RobliDocumentAPI = Object.assign(activeInstance, {
    create,
    KINDS,
    MODULES,
    get active() {
      return activeInstance;
    },
  });

  global.RobliDocument = RobliDocumentAPI;
})(window);
