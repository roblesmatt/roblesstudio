(() => {
  window.Robles3DToolFamilies = window.Robles3DToolFamilies || {};
  window.Robles3DToolFamilies['escultura'] = [
      {
        id: "scBrushesGroup",
        label: "1. Pincéis de Escultura (Nomad Sculpt)",
        variants: [
          {
            id: "brushClay",
            label: "Clay / Argila (Adicionar Volume Orgânico)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17c3-7 13-7 16 0"/><line x1="3" y1="19" x2="21" y2="19"/></svg>`,
          },
          {
            id: "brushInflate",
            label: "Inflate / Inflar Superfície",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7"/><path d="M12 5V2M12 22v-3M5 12H2M22 12h-3"/></svg>`,
          },
          {
            id: "brushCarve",
            label: "Crease / Escavar Sulco (-Volume)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7c4 8 12 8 16 0"/><line x1="3" y1="5" x2="21" y2="5"/></svg>`,
          },
          {
            id: "brushSmooth",
            label: "Smooth / Relaxar & Alisar Malha",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 13c4-3 6 3 9 0s5 3 9 0"/></svg>`,
          },
        ],
      },
      {
        id: "scBaseClayGroup",
        label: "2. Bloco Base de Escultura",
        variants: [
          {
            id: "sculptSphereBase",
            label: "Esfera de Argila (Alta Densidade)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/></svg>`,
          },
          {
            id: "sculptSoapOrganic",
            label: "Barra Orgânica Artesanal",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="14" rx="5"/></svg>`,
          },
        ],
      },
      {
        id: "scBrushSettingsGroup",
        label: "3. Raio, Intensidade & Simetria X",
        variants: [
          {
            id: "scRadiusUp",
            label: "Aumentar Raio do Pincel (+)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><line x1="12" y1="9" x2="12" y2="15"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`,
          },
          {
            id: "scRadiusDown",
            label: "Diminuir Raio do Pincel (-)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`,
          },
          {
            id: "scSymmetryToggle",
            label: "Alternar Simetria Espelhada (Eixo X)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="3" x2="12" y2="21" stroke-dasharray="2 2"/><path d="M8 7l-4 5 4 5M16 7l4 5-4 5"/></svg>`,
          },
        ],
      },
    ];
})();
