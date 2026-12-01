(() => {
  window.RoblesVideoToolFamilies = window.RoblesVideoToolFamilies || {};
  window.RoblesVideoToolFamilies['3d'] = [
      {
        id: "d3ImportGroup",
        label: "1. Importar Modelo 3D (GLB / OBJ / STL)",
        variants: [
          {
            id: "import3DFile",
            label: "Importar Arquivo (.glb, .gltf, .obj, .stl)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
          },
          {
            id: "presetSoapBar",
            label: "Malha Sabonete 120g (70×84×23mm)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="4" width="14" height="16" rx="3"/><line x1="8" y1="8" x2="16" y2="8"/></svg>`,
          },
          {
            id: "presetBottle",
            label: "Malha Frasco Perfume / Difusor",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="8" width="10" height="13" rx="2"/><rect x="10" y="3" width="4" height="5"/></svg>`,
          },
          {
            id: "presetBox",
            label: "Malha Caixa Cartão (73×87×23mm)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
          },
        ],
      },
      {
        id: "d3OrbitGroup",
        label: "2. Câmera & Órbita 360°",
        variants: [
          {
            id: "orbitToggle",
            label: "Alternar Rotação Turntable 360°",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M12 3v18"/></svg>`,
          },
          {
            id: "camIso",
            label: "Vista Isométrica 3/4",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/></svg>`,
          },
          {
            id: "camFront",
            label: "Vista Frontal Ortográfica",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="5" width="14" height="14"/></svg>`,
          },
        ],
      },
      {
        id: "d3MaterialGroup",
        label: "3. Materiais PBR & Textura",
        variants: [
          {
            id: "matSage",
            label: "Material Sálvia Matte (#84987E)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#84987E"/></svg>`,
          },
          {
            id: "matKraft",
            label: "Material Papelão Apothecary (#CEC8B8)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#CEC8B8"/></svg>`,
          },
          {
            id: "matAmber",
            label: "Material Vidro Âmbar (#5C3A21)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#5C3A21"/></svg>`,
          },
          {
            id: "matWireframe",
            label: "Alternar Wireframe / Malha",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="4" y1="8" x2="20" y2="16"/></svg>`,
          },
        ],
      },
      {
        id: "d3LightGroup",
        label: "4. Iluminação de Estúdio",
        variants: [
          {
            id: "lightStudio",
            label: "Luz Suave de Estúdio",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>`,
          },
          {
            id: "lightDramatic",
            label: "Luz Lateral Dramática",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a9 9 0 1 0 9 9c0-4.97-4.03-9-9-9z"/></svg>`,
          },
        ],
      },
    ];
})();
