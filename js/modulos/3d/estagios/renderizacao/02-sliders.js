(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls["3d"] = window.RoblesStageControls["3d"] || {};
  window.RoblesStageControls["3d"]['renderizacao'] = [
    { id: "renderSamples", label: "Amostras", min: 16, max: 256, step: 16, initial: 64, unit: "spp", toolIds: ["rtToggleSamples"] },
  ];
})();
