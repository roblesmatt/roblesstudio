(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls.video = window.RoblesStageControls.video || {};
  window.RoblesStageControls.video['audio'] = [
    { id: "audioVolume", label: "Volume", min: 0, max: 150, step: 1, initial: 100, unit: "%" },
    { id: "audioPan", label: "Pan (L/R)", min: -100, max: 100, step: 1, initial: 0, unit: "" },
  ];
})();
