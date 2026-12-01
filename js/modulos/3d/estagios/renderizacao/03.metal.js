(() => {
  const family = {
    id: "rtMetalGroup",
    label: "Material Metal · Ferrugem",
    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v14H4z"/><path d="m4 15 5-5 3 3 3-4 5 6"/><circle cx="8" cy="8" r="1"/></svg>`,
    variants: [
      {
        id: "shMetal",
        label: "Metal polido",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#AEB7BA"/><path d="M7 15c2-4 5-6 10-6"/></svg>`,
      },
      {
        id: "shRust",
        label: "Ferrugem",
        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" fill="#8B4513"/><path d="m7 9 3 1-1 4m5-7 2 2-1 2m-5 4 3-1 2 2"/></svg>`,
      },
    ],
  };

  window.Robles3DToolFamilies = window.Robles3DToolFamilies || {};
  const families = window.Robles3DToolFamilies.renderizacao;
  if (Array.isArray(families) && !families.some((item) => item.id === family.id)) {
    families.unshift(family);
  }

  window.RoblesStageControls = window.RoblesStageControls || {};
  window.RoblesStageControls["3d"] = window.RoblesStageControls["3d"] || {};
  const controls = window.RoblesStageControls["3d"].renderizacao || [];
  const materialToolIds = ["shMetal", "shRust"];
  const materialControls = [
    { id: "materialColor", label: "Cor Base", type: "color", initial: "#8B4513", group: "Superfície", toolIds: materialToolIds },
    { id: "metallic", label: "Metallicidade", min: 0, max: 1, step: 0.01, initial: 0.85, group: "Superfície", toolIds: materialToolIds },
    { id: "roughness", label: "Rugosidade", min: 0, max: 1, step: 0.01, initial: 0.62, group: "Superfície", toolIds: materialToolIds },
    { id: "rustAmount", label: "Ferrugem", min: 0, max: 1, step: 0.01, initial: 0.45, group: "Superfície", toolIds: materialToolIds },
    { id: "relief", label: "Relevo", min: 0, max: 1, step: 0.01, initial: 0.70, group: "Superfície", toolIds: materialToolIds },
    { id: "patternScale", label: "Escala", min: 0.25, max: 3, step: 0.01, initial: 1.5, group: "Mapeamento", toolIds: materialToolIds },
    { id: "patternX", label: "Posição X", min: -1, max: 1, step: 0.01, initial: 0.25, group: "Mapeamento", toolIds: materialToolIds },
    { id: "patternY", label: "Posição Y", min: -1, max: 1, step: 0.01, initial: -0.10, group: "Mapeamento", toolIds: materialToolIds },
    { id: "patternRotation", label: "Rotação", min: -180, max: 180, step: 1, initial: 45, unit: "°", group: "Mapeamento", toolIds: materialToolIds },
    { id: "variation", label: "Variação", min: 0, max: 1, step: 0.01, initial: 0.80, group: "Mapeamento", toolIds: materialToolIds },
    { id: "edgeWear", label: "Desgaste Borda", min: 0, max: 1, step: 0.01, initial: 0.60, group: "Detalhes", toolIds: materialToolIds },
    { id: "scratches", label: "Riscos", min: 0, max: 1, step: 0.01, initial: 0.30, group: "Detalhes", toolIds: materialToolIds },
    { id: "dirt", label: "Sujeira", min: 0, max: 1, step: 0.01, initial: 0.25, group: "Detalhes", toolIds: materialToolIds },
  ];

  materialControls.forEach((control) => {
    control.panelTitle = { shMetal: "Shader Metal", shRust: "Shader Ferrugem" };
    control.preview = "material";
    if (!controls.some((item) => item.id === control.id)) controls.push(control);
  });
  window.RoblesStageControls["3d"].renderizacao = controls;
})();
