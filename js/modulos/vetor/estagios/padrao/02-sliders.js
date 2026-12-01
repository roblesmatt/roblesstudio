(() => {
  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls.vector = window.RoblesStageControls.vector || {};
  window.RoblesStageControls.vector.normal = [
    {
      id: "strokeWidth",
      label: "Espessura",
      min: 0,
      max: 24,
      step: 0.1,
      initial: 2.2,
      unit: "px",
      toolIds: ["shapeRect", "shapeEllipse", "shapeTriangle", "shapePoly", "shapeStar"],
    },
    {
      id: "cornerRadius",
      label: "Raio do canto",
      min: 0,
      max: 80,
      step: 1,
      initial: 0,
      unit: "px",
      toolIds: ["shapeRect", "shapePoly", "shapeStar", "cornerRound"],
    },
    {
      id: "polygonSides",
      label: "Lados / pontas",
      min: 3,
      max: 12,
      step: 1,
      initial: 6,
      toolIds: ["shapePoly", "shapeStar"],
    },
    {
      id: "artboardWidth",
      label: "Largura",
      min: 100,
      max: 800,
      step: 10,
      initial: 340,
      unit: "px",
      toolIds: ["artboardDraw"],
    },
    {
      id: "artboardHeight",
      label: "Altura",
      min: 100,
      max: 800,
      step: 10,
      initial: 340,
      unit: "px",
      toolIds: ["artboardDraw"],
    },
  ];
})();
