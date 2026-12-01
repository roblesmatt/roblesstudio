(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls.video = window.RoblesStageControls.video || {};
  window.RoblesStageControls.video['clipe'] = [
          { id: "duration", label: "Duração", min: 1, max: 60, step: 0.5, initial: 10, unit: "s" },
          { id: "fps", label: "Quadros/s", min: 12, max: 120, step: 1, initial: 30, unit: "fps" },
        ];
})();
