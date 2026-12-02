(() => {
  window.RoblesVideoToolFamilies = window.RoblesVideoToolFamilies || {};
  window.RoblesVideoToolFamilies['animation'] = [
      {
        id: "animationInlineGroup",
        label: "1. Editor Inline (HTML / CSS / JS)",
        variants: [
          {
            id: "toggleInlineEditor",
            label: "Abrir / Fechar Editor Inline (SVG + CSS + JS)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
          },
          {
            id: "importAnimationFile",
            label: "Importar Arquivo (.svg, .css, .js)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
          },
          {
            id: "exportAnimationBundle",
            label: "Exportar Animação (.html Inline)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
          },
        ],
      },
      {
        id: "animationSvgGroup",
        label: "2. Vetor & Camada SVG",
        variants: [
          {
            id: "svgAddSeal",
            label: "SVG Selo Botânico N°07",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>`,
          },
          {
            id: "svgAddWave",
            label: "SVG Traço Orgânico / Path",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 14c4-7 14 7 18 0"/></svg>`,
          },
          {
            id: "svgAddBadge",
            label: "SVG Moldura Neo-Brutalista",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="14" rx="2"/></svg>`,
          },
        ],
      },
      {
        id: "animationCssGroup",
        label: "3. Presets CSS @keyframes",
        variants: [
          {
            id: "cssPulse",
            label: "CSS @keyframes Pulso Suave",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9" stroke-dasharray="3 2"/></svg>`,
          },
          {
            id: "cssRotate",
            label: "CSS @keyframes Rotação Contínua",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`,
          },
          {
            id: "cssFloat",
            label: "CSS @keyframes Levitação Vertical",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>`,
          },
        ],
      },
      {
        id: "animationJsGroup",
        label: "4. Engine JS (requestAnimationFrame)",
        variants: [
          {
            id: "jsSpring",
            label: "JS Física Mola (Spring)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18c2-12 4 12 6 0s4 12 6 0 4 12 4 0"/></svg>`,
          },
          {
            id: "jsOrbit",
            label: "JS Órbita Paramétrica",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-25 12 12)"/><circle cx="18" cy="9" r="2" fill="currentColor"/></svg>`,
          },
          {
            id: "jsStrokeDraw",
            label: "JS Desenho Progressivo",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17L10 7l5 8 5-9"/></svg>`,
          },
        ],
      },
      {
        id: "animationEasingGroup",
        label: "5. Curva de Easing",
        variants: [
          {
            id: "easeCubic",
            label: "cubic-bezier(0.22, 1, 0.36, 1)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20C4 8 12 4 20 4"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="4" r="2"/></svg>`,
          },
          {
            id: "easeLinear",
            label: "linear",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="4" y1="20" x2="20" y2="4"/></svg>`,
          },
        ],
      },
    ];
})();
