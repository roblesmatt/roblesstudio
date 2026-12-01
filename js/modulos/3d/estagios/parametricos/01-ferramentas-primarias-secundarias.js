(() => {
  window.Robles3DToolFamilies = window.Robles3DToolFamilies || {};
  window.Robles3DToolFamilies['parametricos'] = [
      {
        id: "cadPrimitivesGroup",
        label: "1. Primitivas Paramétricas (SolidCraft)",
        variants: [
          {
            id: "primSoapBar",
            label: "Sabonete 120g (70×84×23mm)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="4" width="14" height="16" rx="3"/><line x1="8" y1="8" x2="16" y2="8"/></svg>`,
          },
          {
            id: "primCardBox",
            label: "Caixa Cartão (73×87×23mm)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
          },
          {
            id: "primCube",
            label: "Cubo Paramétrico (60×60×60mm)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1.5"/></svg>`,
          },
          {
            id: "primCylinder",
            label: "Cilindro / Frasco Apothecary 100ml",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5"/></svg>`,
          },
        ],
      },
      {
        id: "cadExtrudeGroup",
        label: "2. Extrusão, Fillet & Baixo-Relevo",
        variants: [
          {
            id: "cadExtrudePlus",
            label: "Extrudar Profundidade (+Z)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="1"/><path d="M12 10V3m0 0-3 3m3-3 3 3"/></svg>`,
          },
          {
            id: "cadExtrudeMinus",
            label: "Reduzir Espessura (-Z)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="1"/><path d="M12 3v7m0 0-3-3m3 3 3-3"/></svg>`,
          },
          {
            id: "cadEdgeFillet",
            label: "Edge Fillet / Chanfro de Arestas",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9a5 5 0 0 1 5-5h10"/><path d="M4 19h15V4" stroke-dasharray="2 2"/></svg>`,
          },
          {
            id: "cadDebossSeven",
            label: "Baixo-Relevo '7' (Deboss Paramétrico)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 8h6l-4 8"/></svg>`,
          },
        ],
      },
      {
        id: "cadTransformGroup",
        label: "3. Escala & Cotas CAD",
        variants: [
          {
            id: "cadScaleUp",
            label: "Aumentar Escala (+12%)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
          },
          {
            id: "cadScaleDown",
            label: "Diminuir Escala (-12%)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
          },
          {
            id: "cadResetView",
            label: "Resetar Vista Isométrica & Origem",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
          },
        ],
      },
      {
        id: "cadIoGroup",
        label: "4. Importar / Exportar CAD (.OBJ)",
        variants: [
          {
            id: "ioImportObj",
            label: "Importar Arquivo 3D (.OBJ, .STL, .GLB)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
          },
          {
            id: "ioExportObj",
            label: "Exportar Malha Sólida (.OBJ)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
          },
        ],
      },
    ];
})();
