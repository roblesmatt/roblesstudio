(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls["3d"] = window.RoblesStageControls["3d"] || {};
  window.RoblesStageControls["3d"]['parametricos'] = [
          { id: "w", label: "Largura", min: 0.1, max: 20, step: 0.1, initial: 4, unit: "u" },
          { id: "h", label: "Altura", min: 0.1, max: 20, step: 0.1, initial: 2.2, unit: "u" },
          { id: "d", label: "Profundidade", min: 0.1, max: 20, step: 0.1, initial: 3, unit: "u" },
        ];
})();
