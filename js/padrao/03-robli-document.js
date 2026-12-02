(() => {
  "use strict";

  const Core = window.RoblesCore;
  if (!Core) return;

  const clone = (value) => {
    if (value == null) return value;
    return JSON.parse(
      JSON.stringify(value, (key, item) =>
        ["cacheCanvas", "videoEl", "audioEl"].includes(key) ? undefined : item
      )
    );
  };

  const mergeObjects = (left, right) => {
    const output = { ...left };
    Object.entries(right || {}).forEach(([key, value]) => {
      output[key] =
        value && typeof value === "object" && !Array.isArray(value) &&
        output[key] && typeof output[key] === "object" && !Array.isArray(output[key])
          ? mergeObjects(output[key], value)
          : clone(value);
    });
    return output;
  };

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  const ENGINE_DEFINITIONS = {
    vector: {
      label: "Robles Vector Engine",
      capabilities: ["paths", "typography", "layout"],
      controls: window.RoblesStageControls.vector,
    },
    pixel: {
      label: "Robles Pixel Engine",
      capabilities: ["raster", "painting", "image"],
      controls: window.RoblesStageControls.pixel,
    },
    video: {
      label: "Robles Timeline Engine",
      capabilities: ["timeline", "clips", "animation", "3d"],
      controls: window.RoblesStageControls.video,
    },
    "3d": {
      label: "Robles 3D Engine",
      capabilities: ["parametric", "mesh", "sculpt", "render"],
      controls: window.RoblesStageControls["3d"],
    },
  };

  const engineMap = new Map();
  const EngineRegistry = {
    register(id, definition) {
      if (typeof id !== "string" || !id || !definition || typeof definition !== "object") {
        throw new TypeError("Engine requires an id and a definition.");
      }
      const current = engineMap.get(id);
      engineMap.set(id, { ...current, ...definition, id });
      Core.emit("engine:registered", { id });
      return engineMap.get(id);
    },

    get(id) {
      return engineMap.get(id) || null;
    },

    list() {
      return Array.from(engineMap.values());
    },

    invoke(id, action, payload) {
      const engine = engineMap.get(id);
      const handler = engine?.module?.[action];
      if (typeof handler !== "function") {
        throw new Error(`Engine "${id}" does not implement "${action}".`);
      }
      return handler.call(engine.module, payload);
    },

    resolveContext(area = Core.state.activeArea, stage = Core.state.activeStageByArea[area]) {
      const contextId = Core.getStageContext(area, stage);
      return {
        engine: engineMap.get(area) || null,
        area,
        stage,
        stageMeta: Core.getStageMeta(area, stage),
        tools: Core.getToolContext(area, stage),
        contextId,
      };
    },

    renderControls(container, area, stage, toolId) {
      if (!container || !toolId) return;
      const controls = (engineMap.get(area)?.controls?.[stage] || []).filter(
        (control) => !control.toolIds || control.toolIds.includes(toolId)
      );
      if (!controls.length) return;

      const context = Core.getToolContext(area, stage);
      const isExpanded = context.expandedSliderId === toolId;
      let layer = Core.findLayer(Core.state.selectedLayerId);
      if (layer?.area !== area) layer = Core.findLayer(Core.state.selectedLayerByArea[area]);
      const renderControl = (control) => {
        const sliderId = `${toolId}:${control.id}`;
        const sliderNumberId = `${sliderId}-number`;
        const moduleValue = engineMap.get(area)?.module?.getToolParameter?.(
          control.id,
          { area, stage, toolId }
        );
        const value = control.type === "color"
          ? typeof moduleValue === "string"
            ? moduleValue
            : String(layer?.parameters?.[control.id] ?? control.initial)
          : Number.isFinite(moduleValue)
            ? moduleValue
            : Number.isFinite(context.sliderValues[sliderId])
              ? context.sliderValues[sliderId]
              : Number(layer?.parameters?.[control.id] ?? control.initial);
        if (control.type === "color") {
          return `
            <div class="tool-slider-control">
              <label class="tool-slider-label" for="tool-color-${escapeHtml(sliderId)}">${escapeHtml(control.label)}</label>
              <div class="tool-slider-color-row">
                <input id="tool-color-${escapeHtml(sliderId)}" class="tool-slider-color-input" type="color" value="${escapeHtml(value)}" data-tool-color="${escapeHtml(sliderId)}" data-parameter="${escapeHtml(control.id)}" />
                <output class="tool-slider-color-value" data-tool-color-value>${escapeHtml(value.toUpperCase())}</output>
              </div>
            </div>
          `;
        }
        return `
          <div class="tool-slider-control">
            <label class="tool-slider-label" for="tool-slider-${escapeHtml(sliderId)}">
              <span>${escapeHtml(control.label)}</span>
              ${control.unit ? `<span class="tool-slider-unit">${escapeHtml(control.unit)}</span>` : ""}
            </label>
            <div class="tool-slider-input-row">
              <div class="tool-slider-range-wrap">
                <div class="tool-slider-segments" aria-hidden="true"></div>
                <input
                  id="tool-slider-${escapeHtml(sliderId)}"
                  class="tool-slider-input"
                  type="range"
                  min="${control.min}"
                  max="${control.max}"
                  step="${control.step}"
                  value="${escapeHtml(value)}"
                  data-tool-slider="${escapeHtml(sliderId)}"
                  data-parameter="${escapeHtml(control.id)}"
                />
              </div>
              <input
                id="tool-slider-${escapeHtml(sliderNumberId)}"
                class="tool-slider-number"
                type="number"
                min="${control.min}"
                max="${control.max}"
                step="${control.step}"
                value="${escapeHtml(value)}"
                data-tool-slider-number
                aria-label="${escapeHtml(control.label)}"
              />
            </div>
          </div>
        `;
      };
      const groups = [...new Set(controls.map((control) => control.group).filter(Boolean))];
      const configuredTitle = controls[0].panelTitle;
      const panelTitle = configuredTitle && typeof configuredTitle === "object"
        ? configuredTitle[toolId] || toolId
        : configuredTitle || toolId;
      const previewMarkup = controls.some((control) => control.preview === "material")
        ? `<div class="tool-material-preview"><canvas width="160" height="160" data-tool-material-preview aria-label="Prévia esférica do material"></canvas></div>`
        : "";
      const controlMarkup = groups.length
        ? `
          <div class="tool-slider-tabs" role="tablist" aria-label="Categorias do material">
            ${groups.map((group, index) => `
              <button type="button" class="tool-slider-tab ${index === 0 ? "is-active" : ""}" role="tab" aria-selected="${index === 0}" data-slider-group="${escapeHtml(group)}">${escapeHtml(group)}</button>
            `).join("")}
          </div>
          ${groups.map((group, index) => `
            <div class="tool-slider-group" role="tabpanel" data-slider-panel="${escapeHtml(group)}" ${index ? "hidden" : ""}>
              ${controls.filter((control) => control.group === group).map(renderControl).join("")}
            </div>
          `).join("")}
        `
        : controls.map(renderControl).join("");

      container.insertAdjacentHTML("beforeend", `
        <div class="tool-slider-panel ${isExpanded ? "is-expanded" : ""}" aria-hidden="${!isExpanded}">
          ${previewMarkup}
          <strong class="tool-slider-title">${escapeHtml(panelTitle)}</strong>
          ${controlMarkup}
        </div>
      `);

      const renderPreview = () => {
        const canvas = container.querySelector("[data-tool-material-preview]");
        engineMap.get(area)?.module?.renderMaterialPreview?.(canvas);
      };
      renderPreview();

      container.querySelectorAll("[data-slider-group]").forEach((tab) => {
        tab.addEventListener("click", () => {
          const selectedGroup = tab.dataset.sliderGroup;
          container.querySelectorAll("[data-slider-group]").forEach((item) => {
            const active = item === tab;
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-selected", String(active));
          });
          container.querySelectorAll("[data-slider-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.sliderPanel !== selectedGroup;
          });
        });
      });

      container.querySelectorAll("[data-tool-slider]").forEach((input) => {
        let transaction = null;
        const control = controls.find((item) => item.id === input.dataset.parameter);
        const numberInput = input.closest(".tool-slider-control")?.querySelector("[data-tool-slider-number]");
        let targetLayer = Core.findLayer(Core.state.selectedLayerId);
        if (targetLayer?.area !== area) targetLayer = Core.findLayer(Core.state.selectedLayerByArea[area]);

        const syncPresentation = () => {
          const min = Number(input.min);
          const max = Number(input.max);
          const value = Number(input.value);
          const progress = max > min ? ((value - min) / (max - min)) * 100 : 0;
          const segments = input.closest(".tool-slider-range-wrap")?.querySelector(".tool-slider-segments");
          segments?.style.setProperty("--slider-progress", `${Math.max(0, Math.min(100, progress))}%`);
          if (numberInput) numberInput.value = input.value;
        };

        const begin = () => {
          if (!transaction && targetLayer) {
            transaction = documentModel.beginLayerMutation(targetLayer.id, `Parâmetro · ${control.label}`);
          }
        };
        const preview = () => {
          const value = Number(input.value);
          syncPresentation();
          begin();
          if (targetLayer) documentModel.previewParameter(targetLayer.id, control.id, value);
          Core.setSliderValue(area, stage, input.dataset.toolSlider, value);
          const callback = engineMap.get(area)?.module?.onToolParameterChange;
          if (typeof callback === "function") callback(control.id, value, { area, stage, toolId });
          Core.emit("tool:parameter", { area, stage, toolId, parameter: control.id, value });
          renderPreview();
        };

        syncPresentation();
        input.addEventListener("pointerdown", begin);
        input.addEventListener("input", preview);
        input.addEventListener("change", () => {
          preview();
          if (transaction) {
            documentModel.commitLayerMutation(transaction, {
              area,
              stage,
              toolId,
              parameter: control.id,
              value: Number(input.value),
            });
            transaction = null;
          }
        });
        numberInput?.addEventListener("change", () => {
          if (numberInput.value === "") {
            numberInput.value = input.value;
            return;
          }
          input.value = numberInput.value;
          numberInput.value = input.value;
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });
      });

      container.querySelectorAll("[data-tool-color]").forEach((input) => {
        let transaction = null;
        const control = controls.find((item) => item.id === input.dataset.parameter);
        const valueLabel = input.closest(".tool-slider-control")?.querySelector("[data-tool-color-value]");
        let targetLayer = Core.findLayer(Core.state.selectedLayerId);
        if (targetLayer?.area !== area) targetLayer = Core.findLayer(Core.state.selectedLayerByArea[area]);

        const begin = () => {
          if (!transaction && targetLayer) {
            transaction = documentModel.beginLayerMutation(targetLayer.id, `Parâmetro · ${control.label}`);
          }
        };
        const preview = () => {
          const value = input.value;
          if (valueLabel) valueLabel.textContent = value.toUpperCase();
          begin();
          if (targetLayer) documentModel.previewParameter(targetLayer.id, control.id, value);
          const callback = engineMap.get(area)?.module?.onToolParameterChange;
          if (typeof callback === "function") callback(control.id, value, { area, stage, toolId });
          Core.emit("tool:parameter", { area, stage, toolId, parameter: control.id, value });
          renderPreview();
        };

        input.addEventListener("pointerdown", begin);
        input.addEventListener("input", preview);
        input.addEventListener("change", () => {
          preview();
          if (transaction) {
            documentModel.commitLayerMutation(transaction, {
              area,
              stage,
              toolId,
              parameter: control.id,
              value: input.value,
            });
            transaction = null;
          }
        });
      });
    },
  };

  function layerContainer(area) {
    let parent = Core.findLayer(area === "3d" ? "grp-3d" : "grp-2d");
    if (!parent) {
      parent = {
        id: `grp-${area}`,
        name: Core.getAreaMeta(area).label,
        kind: "group",
        area,
        visible: true,
        expanded: true,
        children: [],
      };
      Core.state.layersTree.push(parent);
    }
    parent.children = parent.children || [];
    return parent;
  }

  function updateParentMeta(parent) {
    if (parent?.children) parent.meta = `${parent.children.filter((node) => node.kind === "item").length} Layers`;
  }

  function findContainer(layerId, list = Core.state.layersTree) {
    for (const node of list) {
      for (const key of ["children", "sublayers"]) {
        const children = node[key];
        if (!Array.isArray(children)) continue;
        const index = children.findIndex((item) => item.id === layerId);
        if (index >= 0) return { list: children, index, parent: node };
        const nested = findContainer(layerId, children);
        if (nested) return nested;
      }
    }
    return null;
  }

  function snapshotLayer(layer) {
    return clone({
      name: layer.name,
      visible: layer.visible,
      isolated: layer.isolated,
      plane: layer.plane,
      locked: layer.locked,
      opacity: layer.opacity,
      blendMode: layer.blendMode,
      fill: layer.fill,
      stroke: layer.stroke,
      strokeWidth: layer.strokeWidth,
      parameters: layer.parameters || {},
      transform: layer.transform || {},
      payload: layer.payload || {},
    });
  }

  function restoreLayer(layer, snapshot) {
    const liveMedia = layer.payload?.videoEl;
    const restorableKeys = [
      "name", "visible", "isolated", "plane", "locked", "opacity", "blendMode",
      "fill", "stroke", "strokeWidth", "parameters", "transform", "payload",
    ];
    restorableKeys.forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(snapshot, key)) layer[key] = clone(snapshot[key]);
      else delete layer[key];
    });
    layer.payload = layer.payload || {};
    if (snapshot.payload) layer.payload = clone(snapshot.payload);
    if (liveMedia) layer.payload.videoEl = liveMedia;
    layer.dirty = true;
  }

  function newOperation(type, details = {}) {
    return {
      id: `op-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      area: details.area || Core.state.activeArea,
      stage: details.stage || Core.state.activeStageByArea[details.area || Core.state.activeArea],
      label: details.label || type,
      layerId: details.layerId || Core.state.selectedLayerId || null,
      params: clone(details.params || {}),
      createdAt: new Date().toISOString(),
      applied: true,
      ...details,
    };
  }

  function insertLayerAt(layer, parentId, index) {
    const parent = Core.findLayer(parentId) || layerContainer(layer.area || Core.state.activeArea);
    const list = parent.children || (parent.children = []);
    const safeIndex = Math.max(0, Math.min(Number(index) || 0, list.length));
    list.splice(safeIndex, 0, Core.hydrateSceneNode(clone(layer)));
  }

  function moveToIndex(layerId, parentId, index) {
    const current = findContainer(layerId);
    const node = Core.findLayer(layerId);
    if (!current || !node) return false;
    current.list.splice(current.index, 1);
    const parent = Core.findLayer(parentId) || current.parent;
    const nextList = parent.children || (parent.children = []);
    nextList.splice(Math.max(0, Math.min(index, nextList.length)), 0, node);
    node.dirty = true;
    return true;
  }

  const documentModel = {
    schemaVersion: 1,
    id: `doc-${Date.now().toString(36)}`,
    name: "Projeto sem título",
    get layers() {
      return Core.state.layersTree;
    },
    get history() {
      return Core.state.historyEntries;
    },
    get operations() {
      return Core.state.documentOperations;
    },
    get revision() {
      return Core.state.documentOperations.length;
    },

    getLayout(area, stage) {
      return Core.getStageLayout(area, stage);
    },

    setLayout(area, stage, layout) {
      const existing = clone(Core.getStageLayout(area, stage)) || {};
      const merged = mergeObjects(existing, layout);
      if (JSON.stringify(existing) === JSON.stringify(merged)) return true;
      const valid = Core.setStageLayout(area, stage, merged);
      if (valid) {
        this.pushOperation(newOperation("layout:update", {
          area,
          stage,
          label: `Layout · ${Core.getStageMeta(area, stage)?.label || stage}`,
          contextId: Core.getStageContext(area, stage),
          before: existing,
          after: merged,
          params: clone(layout),
        }));
        Core.emit("document:changed", { type: "layout", area, stage, layout: merged });
        Core.emit("ui:update");
        Core.emit("render:request");
      }
      return valid;
    },

    getLayers(area = null) {
      const result = [];
      Core.walkLayers((node) => {
        if (node.kind === "item" && (!area || node.area === area)) result.push(node);
      });
      return result;
    },

    addLayer(raw, { area = Core.state.activeArea, index = 0 } = {}) {
      const parent = layerContainer(area);
      const previousSelectionId = Core.state.selectedLayerId;
      const layerData = clone(raw || {});
      delete layerData.cacheCanvas;
      const layer = Core.hydrateSceneNode({
        kind: "item",
        area,
        name: raw?.name || `Camada ${this.getLayers(area).length + 1}`,
        visible: true,
        locked: false,
        opacity: 100,
        blendMode: "normal",
        parameters: {},
        modifiers: [],
        ...layerData,
        id: layerData.id || `layer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      });
      const actualIndex = Math.max(0, Math.min(index, parent.children.length));
      parent.children.splice(actualIndex, 0, layer);
      updateParentMeta(parent);
      const operation = newOperation("layer:add", {
        label: `Camada criada · ${layer.name}`,
        area,
        layerId: layer.id,
        parentId: parent.id,
        index: actualIndex,
        layer: clone(layer),
        previousSelectionId,
      });
      this.pushOperation(operation);
      Core.state.selectedLayerId = layer.id;
      Core.state.selectedLayerIds = [layer.id];
      Core.state.globalSelectionMode = "object";
      Core.state.selectedLayerByArea[area] = layer.id;
      this.notify("layer:add", layer);
      return layer;
    },

    removeLayer(layerId) {
      const found = findContainer(layerId);
      const layer = Core.findLayer(layerId);
      if (!found || !layer || layer.kind !== "item") return false;
      const serialized = clone(layer);
      const parentId = found.parent.id;
      const index = found.index;
      const previousSelectionId = Core.state.selectedLayerId;
      found.list.splice(index, 1);
      updateParentMeta(found.parent);
      const operation = newOperation("layer:remove", {
        label: `Camada removida · ${layer.name}`,
        area: layer.area,
        layerId,
        parentId,
        index,
        layer: serialized,
        previousSelectionId,
      });
      this.pushOperation(operation);
      if (Core.state.selectedLayerId === layerId) {
        const replacement = this.getLayers(layer.area)[0];
        Core.state.selectedLayerId = replacement?.id || null;
        Core.state.selectedLayerIds = replacement ? [replacement.id] : [];
        Core.state.globalSelectionMode = "object";
        Core.state.selectedLayerByArea[layer.area] = Core.state.selectedLayerId;
      }
      this.notify("layer:remove", layer);
      return true;
    },

    moveLayer(layerId, deltaOrIndex, targetId = null) {
      const found = findContainer(layerId);
      const layer = Core.findLayer(layerId);
      if (!found || !layer) return false;
      const target = targetId ? findContainer(targetId) : found;
      if (!target || target.parent.id !== found.parent.id || (targetId && Core.findLayer(targetId)?.area !== layer.area)) {
        return false;
      }
      const nextIndex = targetId ? target.index : found.index + deltaOrIndex;
      if (nextIndex < 0 || nextIndex >= found.list.length || nextIndex === found.index) return false;
      const fromIndex = found.index;
      found.list.splice(fromIndex, 1);
      found.list.splice(nextIndex, 0, layer);
      this.pushOperation(newOperation("layer:move", {
        label: `Ordem alterada · ${layer.name}`,
        area: layer.area,
        layerId,
        parentId: found.parent.id,
        fromIndex,
        toIndex: nextIndex,
      }));
      this.notify("layer:move", layer);
      return true;
    },

    updateLayer(layerId, patch, label = "Camada atualizada") {
      const layer = Core.findLayer(layerId);
      if (!layer || !patch || typeof patch !== "object") return false;
      const transaction = this.beginLayerMutation(layerId, label);
      Object.assign(layer, patch);
      layer.dirty = true;
      this.commitLayerMutation(transaction, { area: layer.area, params: patch });
      this.notify("layer:update", layer);
      return true;
    },

    updateLayers(changes, label = "Camadas atualizadas") {
      if (!Array.isArray(changes) || changes.length === 0) return false;
      const before = [];
      const after = [];
      changes.forEach(({ id, patch }) => {
        const layer = Core.findLayer(id);
        if (!layer || !patch || typeof patch !== "object") return;
        before.push({ id, state: snapshotLayer(layer) });
        Object.assign(layer, patch);
        layer.dirty = true;
        after.push({ id, state: snapshotLayer(layer) });
      });
      if (before.length === 0) return false;
      this.pushOperation(newOperation("layer:batch", {
        label,
        area: Core.findLayer(before[0].id)?.area,
        layerId: before[0].id,
        before,
        after,
      }));
      this.notify("layer:batch", { before, after });
      return true;
    },

    applyModuleMutation(area, label, mutate, params = {}) {
      const module = Core.modules[area];
      if (
        typeof mutate !== "function" ||
        typeof module?.serializeDocument !== "function" ||
        typeof module?.loadDocument !== "function"
      ) return false;
      const beforeModuleState = clone(module.serializeDocument());
      if (mutate() === false) return false;
      const afterModuleState = clone(module.serializeDocument());
      if (JSON.stringify(beforeModuleState) === JSON.stringify(afterModuleState)) return false;
      const operation = newOperation("module:state", {
        area,
        label,
        params: clone(params),
        beforeModuleState,
        afterModuleState,
      });
      this.pushOperation(operation);
      this.notify("module:state", operation);
      return true;
    },

    beginLayerMutation(layerId, label = "Parâmetro alterado") {
      const layer = Core.findLayer(layerId);
      if (!layer) return null;
      return {
        layerId,
        label,
        area: layer.area,
        stage: Core.state.activeStageByArea[layer.area],
        before: snapshotLayer(layer),
        beforeLayout: clone(Core.getStageLayout(layer.area, Core.state.activeStageByArea[layer.area])),
        beforeMeasures: clone(Core.state.measuresByArea[layer.area]),
        beforeFps: Core.state.timeline.fps,
        beforeVisibility: this.getLayers(layer.area).map((item) => ({
          id: item.id,
          visible: item.visible !== false,
        })),
      };
    },

    previewParameter(layerId, key, value) {
      const layer = Core.findLayer(layerId);
      const isMaterialColor = key === "materialColor" &&
        typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
      if (!layer || (!Number.isFinite(value) && !isMaterialColor)) return false;
      layer.parameters = layer.parameters || {};
      layer.parameters[key] = value;
      if (["w", "h", "d"].includes(key) && layer.payload?.dimensions) {
        layer.payload.dimensions[key] = value;
      } else if (key === "strokeWidth" && Array.isArray(layer.payload?.paths)) {
        layer.payload.paths.forEach((path) => { path.strokeWidth = value; });
      } else if (key === "opacity") {
        layer.opacity = value;
      } else if (key === "fps" && layer.payload) {
        layer.payload.fps = value;
        Core.state.timeline.fps = value;
      } else if (key === "duration" && layer.payload) {
        layer.payload.duration = value;
      }
      layer.dirty = true;
      Core.emit("render:request");
      return true;
    },

    commitLayerMutation(transaction, details = {}) {
      if (!transaction) return null;
      const layer = Core.findLayer(transaction.layerId);
      if (!layer) return null;
      const after = snapshotLayer(layer);
      if (JSON.stringify(transaction.before) === JSON.stringify(after)) return null;
      const operation = newOperation("layer:parameter", {
        label: transaction.label,
        area: transaction.area,
        stage: transaction.stage,
        layerId: transaction.layerId,
        before: transaction.before,
        after,
        beforeLayout: transaction.beforeLayout,
        afterLayout: clone(Core.getStageLayout(transaction.area, transaction.stage)),
        beforeMeasures: transaction.beforeMeasures,
        afterMeasures: clone(Core.state.measuresByArea[transaction.area]),
        beforeFps: transaction.beforeFps,
        afterFps: Core.state.timeline.fps,
        beforeVisibility: transaction.beforeVisibility,
        afterVisibility: this.getLayers(transaction.area).map((item) => ({
          id: item.id,
          visible: item.visible !== false,
        })),
        params: details.params || {},
        toolId: details.toolId || null,
        parameter: details.parameter || null,
        value: details.value,
      });
      layer.modifiers = layer.modifiers || [];
      layer.modifiers.push(operation);
      this.pushOperation(operation);
      this.notify("layer:parameter", layer);
      return operation;
    },

    trackLayerMutation(layerId, label, apply) {
      const transaction = this.beginLayerMutation(layerId, label);
      if (!transaction) return false;
      apply(Core.findLayer(layerId));
      this.commitLayerMutation(transaction);
      this.notify("layer:update", Core.findLayer(layerId));
      return true;
    },

    pushOperation(operation) {
      Core.state.documentOperations = Core.state.documentOperations || [];
      Core.state.documentOperations.push(operation);
      this.undoStack = this.undoStack || [];
      this.redoStack = this.redoStack || [];
      this.undoStack.push(operation.id);
      this.redoStack.length = 0;
      const history = Core.recordHistory(operation.area, operation.label, {
        layerId: operation.layerId,
        stage: operation.stage,
        operationId: operation.id,
        params: operation.params,
      });
      operation.historyEntryId = history?.id || null;
      Core.emit("operation:changed", { operation });
      return operation;
    },

    undo() {
      const id = this.undoStack?.pop();
      if (!id) return false;
      const operation = this.operations.find((item) => item.id === id);
      if (!operation || !operation.applied) return false;
      this.applyOperation(operation, false);
      this.redoStack.push(id);
      operation.applied = false;
      this.notify("undo", operation);
      return true;
    },

    redo() {
      const id = this.redoStack?.pop();
      if (!id) return false;
      const operation = this.operations.find((item) => item.id === id);
      if (!operation || operation.applied) return false;
      this.applyOperation(operation, true);
      this.undoStack.push(id);
      operation.applied = true;
      this.notify("redo", operation);
      return true;
    },

    applyOperation(operation, forward) {
      if (operation.type === "layer:parameter") {
        const layer = Core.findLayer(operation.layerId);
        if (layer) restoreLayer(layer, forward ? operation.after : operation.before);
        const layout = forward ? operation.afterLayout : operation.beforeLayout;
        if (layout && operation.area && operation.stage) {
          Core.state.layoutContextByStage[Core.getStageContext(operation.area, operation.stage)] = clone(layout);
        }
        const measures = forward ? operation.afterMeasures : operation.beforeMeasures;
        if (measures && operation.area) Core.state.measuresByArea[operation.area] = clone(measures);
        const fps = forward ? operation.afterFps : operation.beforeFps;
        if (Number.isFinite(fps)) Core.state.timeline.fps = fps;
        const visibility = forward ? operation.afterVisibility : operation.beforeVisibility;
        visibility?.forEach(({ id, visible }) => {
          const item = Core.findLayer(id);
          if (item) item.visible = visible;
        });
        if (operation.parameter && operation.toolId && operation.stage) {
          const snapshot = forward ? operation.after : operation.before;
          const value = snapshot?.parameters?.[operation.parameter] ??
            (["w", "h", "d"].includes(operation.parameter)
              ? snapshot?.payload?.dimensions?.[operation.parameter]
              : undefined);
          const sliderId = `${operation.toolId}:${operation.parameter}`;
          const toolContext = Core.getToolContext(operation.area, operation.stage);
          const isMaterialColor = operation.parameter === "materialColor" &&
            typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
          if (Number.isFinite(value) || isMaterialColor) {
            if (Number.isFinite(value)) toolContext.sliderValues[sliderId] = value;
            else delete toolContext.sliderValues[sliderId];
            const callback = Core.modules[operation.area]?.onToolParameterChange;
            if (typeof callback === "function") {
              callback(operation.parameter, value, {
                area: operation.area,
                stage: operation.stage,
                toolId: operation.toolId,
              });
            }
          } else {
            delete toolContext.sliderValues[sliderId];
          }
        }
      } else if (operation.type === "layer:batch") {
        (forward ? operation.after : operation.before).forEach(({ id, state }) => {
          const layer = Core.findLayer(id);
          if (layer) restoreLayer(layer, state);
        });
      } else if (operation.type === "layer:add") {
        if (forward) {
          insertLayerAt(operation.layer, operation.parentId, operation.index);
          updateParentMeta(Core.findLayer(operation.parentId));
        } else {
          const found = findContainer(operation.layerId);
          if (found) {
            found.list.splice(found.index, 1);
            updateParentMeta(found.parent);
          }
        }
        const selectionId = forward ? operation.layerId : operation.previousSelectionId;
        if (selectionId && Core.findLayer(selectionId)) {
          Core.state.selectedLayerId = selectionId;
          Core.state.selectedLayerIds = [selectionId];
          Core.state.globalSelectionMode = "object";
          Core.state.selectedLayerByArea[Core.findLayer(selectionId).area] = selectionId;
        } else if (operation.area) {
          const fallback = this.getLayers(operation.area)[0];
          Core.state.selectedLayerId = fallback?.id || null;
          Core.state.selectedLayerIds = fallback ? [fallback.id] : [];
          Core.state.globalSelectionMode = "object";
          Core.state.selectedLayerByArea[operation.area] = Core.state.selectedLayerId;
        }
      } else if (operation.type === "layer:remove") {
        if (forward) {
          const found = findContainer(operation.layerId);
          if (found) {
            found.list.splice(found.index, 1);
            updateParentMeta(found.parent);
          }
        } else {
          insertLayerAt(operation.layer, operation.parentId, operation.index);
          updateParentMeta(Core.findLayer(operation.parentId));
        }
        const selectionId = forward
          ? this.getLayers(operation.area)[0]?.id || null
          : operation.previousSelectionId;
        if (selectionId && Core.findLayer(selectionId)) {
          Core.state.selectedLayerId = selectionId;
          Core.state.selectedLayerIds = [selectionId];
          Core.state.globalSelectionMode = "object";
          Core.state.selectedLayerByArea[Core.findLayer(selectionId).area] = selectionId;
        } else if (operation.area) {
          const fallback = this.getLayers(operation.area)[0];
          Core.state.selectedLayerId = fallback?.id || null;
          Core.state.selectedLayerIds = fallback ? [fallback.id] : [];
          Core.state.globalSelectionMode = "object";
          Core.state.selectedLayerByArea[operation.area] = Core.state.selectedLayerId;
        }
      } else if (operation.type === "layer:move") {
        moveToIndex(operation.layerId, operation.parentId, forward ? operation.toIndex : operation.fromIndex);
      } else if (operation.type === "module:state") {
        const module = Core.modules[operation.area];
        const snapshot = forward ? operation.afterModuleState : operation.beforeModuleState;
        if (typeof module?.loadDocument === "function" && snapshot) module.loadDocument(clone(snapshot));
      } else if (operation.type === "layout:update") {
        const layout = forward ? operation.after : operation.before;
        Core.state.layoutContextByStage[operation.contextId] = clone(layout);
        Core.emit("layout:changed", {
          area: operation.area,
          stage: operation.stage,
          contextId: operation.contextId,
          layout,
        });
      }
    },

    notify(type, detail) {
      Core.emit("document:changed", { type, detail });
      Core.emit("layers:update", { type, detail });
      Core.invalidateAll();
      Core.modules[Core.state.activeArea]?.renderBars?.();
      Core.emit("ui:update");
    },

    serialize() {
      const moduleStates = {};
      Object.entries(Core.modules).forEach(([area, module]) => {
        if (typeof module.serializeDocument === "function") {
          moduleStates[area] = clone(module.serializeDocument());
        }
      });
      return {
        schemaVersion: this.schemaVersion,
        id: this.id,
        name: this.name,
        revision: this.revision,
        state: {
          activeArea: Core.state.activeArea,
          activeStageByArea: clone(Core.state.activeStageByArea),
          toolContextByStage: clone(Core.state.toolContextByStage),
          layoutContextByStage: clone(Core.state.layoutContextByStage),
          selectedLayerId: Core.state.selectedLayerId,
          selectedLayerByArea: clone(Core.state.selectedLayerByArea),
          activePreset: Core.state.activePreset,
          activeColor: Core.state.activeColor,
          activeBottomAction: Core.state.activeBottomAction,
          activeLeftAction: Core.state.activeLeftAction,
          activeSecondaryAction: Core.state.activeSecondaryAction,
          settings: clone(Core.state.settings),
          measuresByArea: clone(Core.state.measuresByArea),
          camera: clone(Core.state.camera),
          camera2D: clone(Core.state.camera2D),
          timeline: clone(Core.state.timeline),
          layersTree: clone(Core.state.layersTree),
          historyEntries: clone(Core.state.historyEntries),
          documentOperations: clone(Core.state.documentOperations),
          moduleStates,
          undoStack: clone(this.undoStack || []),
          redoStack: clone(this.redoStack || []),
        },
      };
    },

    load(serialized) {
      const source = serialized?.state;
      if (!source || typeof source !== "object" || !Array.isArray(source.layersTree)) {
        throw new TypeError("Invalid RobliDocument data.");
      }
      Core.state.layersTree = source.layersTree.map(Core.hydrateSceneNode);
      Core.state.activeStageByArea = { ...Core.state.activeStageByArea, ...clone(source.activeStageByArea || {}) };
      Core.AREAS.forEach(({ id }) => {
        const stage = Core.state.activeStageByArea[id];
        if (!Core.STAGES_BY_AREA[id]?.some((item) => item.id === stage)) {
          Core.state.activeStageByArea[id] = Core.STAGES_BY_AREA[id][0].id;
        }
      });
      Core.state.toolContextByStage = clone(source.toolContextByStage || {});
      Core.state.layoutContextByStage = clone(source.layoutContextByStage || {});
      Core.state.selectedLayerByArea = { ...Core.state.selectedLayerByArea, ...clone(source.selectedLayerByArea || {}) };
      for (const key of ["settings", "measuresByArea", "camera", "camera2D", "timeline"]) {
        if (source[key] && typeof source[key] === "object") {
          Core.state[key] = { ...Core.state[key], ...clone(source[key]) };
        }
      }
      Core.state.historyEntries = Array.isArray(source.historyEntries) ? clone(source.historyEntries) : [];
      Core.state.documentOperations = Array.isArray(source.documentOperations) ? clone(source.documentOperations) : [];
      Core.state.activeArea = Core.AREAS.some((item) => item.id === source.activeArea) ? source.activeArea : "vector";
      Core.state.activePreset = source.activePreset || Core.state.activePreset;
      Core.state.activeColor = source.activeColor || Core.state.activeColor;
      Core.state.activeBottomAction = source.activeBottomAction || Core.state.activeBottomAction;
      Core.state.activeLeftAction = source.activeLeftAction || Core.state.activeLeftAction;
      Core.state.activeSecondaryAction = source.activeSecondaryAction || Core.state.activeSecondaryAction;
      Core.AREAS.forEach(({ id }) => {
        if (!Core.findLayer(Core.state.selectedLayerByArea[id])) {
          Core.state.selectedLayerByArea[id] =
            Core.getLayersForArea(id)[0]?.id || null;
        }
      });
      Core.state.selectedLayerId =
        Core.findLayer(source.selectedLayerId)?.id ||
        Core.state.selectedLayerByArea[Core.state.activeArea] ||
        Core.getLayersForArea(Core.state.activeArea)[0]?.id ||
        null;
      this.id = serialized.id || this.id;
      this.name = serialized.name || this.name;
      this.undoStack = Array.isArray(source.undoStack) ? source.undoStack.slice() : [];
      this.redoStack = Array.isArray(source.redoStack) ? source.redoStack.slice() : [];
      this.undoStack = this.undoStack.filter((id) => Core.state.documentOperations.some((operation) => operation.id === id));
      this.redoStack = this.redoStack.filter((id) => Core.state.documentOperations.some((operation) => operation.id === id));
      Core.walkLayers((layer) => {
        if (Array.isArray(layer.modifiers)) {
          layer.modifiers = layer.modifiers
            .map((modifier) => Core.state.documentOperations.find((operation) => operation.id === modifier.id))
            .filter(Boolean);
        }
      });
      Object.entries(source.moduleStates || {}).forEach(([area, moduleState]) => {
        const module = Core.modules[area];
        if (typeof module?.loadDocument === "function") module.loadDocument(clone(moduleState));
      });
      Core.emit("stage:changed", {
        area: Core.state.activeArea,
        stage: Core.state.activeStageByArea[Core.state.activeArea],
        contextId: Core.getStageContext(Core.state.activeArea),
      });
      Core.emit("area:changed", Core.state.activeArea);
      Core.invalidateAll();
      Core.emit("document:loaded", { document: this });
      Core.emit("ui:update");
      return this;
    },
  };

  Object.assign(EngineRegistry, { definitions: ENGINE_DEFINITIONS });
  for (const [area, definition] of Object.entries(ENGINE_DEFINITIONS)) {
    EngineRegistry.register(area, definition);
  }

  Core.on("module:registered", ({ area, module }) => {
    const definition = ENGINE_DEFINITIONS[area] || {};
    EngineRegistry.register(area, { ...definition, module });
  });

  Core.state.documentOperations = Core.state.documentOperations || [];
  documentModel.undoStack = [];
  documentModel.redoStack = [];
  Core.state.doc = documentModel;
  Core.state.document = documentModel;
  window.RobliDocument = documentModel;
  window.RoblesEngineRegistry = EngineRegistry;

  document.addEventListener("pointerdown", (event) => {
    if (event.target.closest?.(".tool-slider-panel")) return;

    const area = Core.state?.activeArea;
    const stage = Core.state?.activeStageByArea?.[area];
    if (!area || !stage || !Core.getToolContext(area, stage)?.expandedSliderId) return;

    Core.setExpandedSlider(area, stage, null);
    document.querySelectorAll(".tool-slider-panel.is-expanded, .tool-slider-panel[aria-hidden='false']")
      .forEach((panel) => {
        panel.classList.remove("is-expanded");
        panel.setAttribute("aria-hidden", "true");
      });
  }, true);
})();
