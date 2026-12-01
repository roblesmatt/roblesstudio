(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls.vector = window.RoblesStageControls.vector || {};
  window.RoblesStageControls.vector['layout'] = [
          { id: "gridColumns", label: "Colunas", min: 1, max: 12, step: 1, initial: 2 },
          { id: "gridGap", label: "Espaçamento", min: 0, max: 64, step: 2, initial: 16, unit: "px" },
        ];
})();
