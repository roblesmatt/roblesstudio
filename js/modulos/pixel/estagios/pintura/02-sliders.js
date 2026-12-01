(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls.pixel = window.RoblesStageControls.pixel || {};
  window.RoblesStageControls.pixel['pintura'] = [
          { id: "brushSize", label: "Pincel", min: 1, max: 120, step: 1, initial: 16, unit: "px" },
          { id: "opacity", label: "Opacidade", min: 0, max: 100, step: 1, initial: 100, unit: "%" },
        ];
})();
