(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls["3d"] = window.RoblesStageControls["3d"] || {};
  window.RoblesStageControls["3d"]['escultura'] = [
          { id: "sculptStrength", label: "Força", min: 0.05, max: 1, step: 0.05, initial: 0.5 },
          { id: "brushSize", label: "Raio", min: 2, max: 80, step: 1, initial: 24, unit: "px" },
        ];
})();
