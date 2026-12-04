(() => {
  window.Robles3DToolFamilies = window.Robles3DToolFamilies || {};
  window.Robles3DToolFamilies['hardsurface'] = [
      {
        id: "hsSelectModeGroup",
        label: "1. Modo de Seleção Poligonal (Valence3D)",
        variants: [
          {
            id: "hsSelObject",
            label: "Seleção de Objeto / Órbita",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3l14 9-6.5 1.5L10 20z"/></svg>`,
          },
          {
            id: "hsSelFaces",
            label: "Seleção de Polígonos / Faces",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/><polygon points="12 3 20 8 12 13 4 8" fill="currentColor" fill-opacity="0.3"/></svg>`,
          },
          {
            id: "hsSelEdges",
            label: "Seleção de Arestas (Edge Loops)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/><line x1="12" y1="13" x2="12" y2="21" stroke-width="2.6"/></svg>`,
          },
          {
            id: "hsSelVertices",
            label: "Seleção de Vértices",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="5" width="14" height="14"/><circle cx="5" cy="5" r="2" fill="currentColor"/><circle cx="19" cy="5" r="2" fill="currentColor"/><circle cx="19" cy="19" r="2" fill="currentColor"/><circle cx="5" cy="19" r="2" fill="currentColor"/></svg>`,
          },
        ],
      },
      {
        id: "hsSubdivGroup",
        label: "2. Subdivisão & Topologia",
        variants: [
          {
            id: "hsSubdivideMesh",
            label: "Subdividir Malha (Catmull-Clark +1)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`,
          },
          {
            id: "hsBevelPoly",
            label: "Bevel Poligonal (Chanfro de Aresta)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="8 3 16 3 21 8 21 16 16 21 8 21 3 16 3 8"/></svg>`,
          },
          {
            id: "hsToggleWire",
            label: "Alternar Visão de Topologia (Wireframe)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="3.5" ry="9"/></svg>`,
          },
        ],
      },
      {
        id: "hsDeformGroup",
        label: "3. Extrusão & Taper Hard-Surface",
        variants: [
          {
            id: "hsTaperTop",
            label: "Afinar Topo (Taper Industrial)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="7 4 17 4 20 20 4 20"/></svg>`,
          },
          {
            id: "hsTwistMesh",
            label: "Torção Axial (Twist 15°)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4c6 4 6 12 12 16"/><path d="M18 4c-6 4-6 12-12 16"/></svg>`,
          },
          {
            id: "hsResetTopo",
            label: "Reconstruir Malha Limpa",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
          },
        ],
      },
    ];
})();
