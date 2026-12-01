(() => {
  window.Robles3DToolFamilies = window.Robles3DToolFamilies || {};
  window.Robles3DToolFamilies['renderizacao'] = [
      {
        id: "rtEngineGroup",
        label: "1. Motor Ray-Tracing (Blender Cycles)",
        variants: [
          {
            id: "rtTraceNow",
            label: "Renderizar Ray-Tracing (Traçado de Raios)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3"/></svg>`,
          },
          {
            id: "rtToggleSamples",
            label: "Alternar Qualidade (Preview 1x / Alta 2x)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
          },
          {
            id: "rtExportRenderPng",
            label: "Salvar Render Ray-Traced (.PNG)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
          },
        ],
      },
      {
        id: "rtShadersGroup",
        label: "2. Shaders PBR & Reflexos",
        variants: [
          {
            id: "shSageMatte",
            label: "Shader Sálvia Matte (Roughness 0.72)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#84987E"/></svg>`,
          },
          {
            id: "shAmberGlass",
            label: "Shader Vidro Âmbar Especular (IOR 1.52)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#6B4226"/></svg>`,
          },
          {
            id: "shApothecaryBeige",
            label: "Shader Cerâmica Apothecary (#CEC8B8)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#CEC8B8"/></svg>`,
          },
          {
            id: "shBrushedGold",
            label: "Shader Latão / Ouro Escovado (Metallic 0.9)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#C9A25B"/></svg>`,
          },
        ],
      },
      {
        id: "rtHdriGroup",
        label: "3. Iluminação HDRI & Sombras Ray-Traced",
        variants: [
          {
            id: "hdriStudioWarm",
            label: "HDRI Estúdio Apothecary Warm",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>`,
          },
          {
            id: "hdriDramaticNoir",
            label: "HDRI Contraste Editorial (Rim Light)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a9 9 0 1 0 9 9c0-4.97-4.03-9-9-9z"/></svg>`,
          },
          {
            id: "rtCameraTurntable",
            label: "Rotacionar Câmera de Render (+30°)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
          },
        ],
      },
    ];
})();
