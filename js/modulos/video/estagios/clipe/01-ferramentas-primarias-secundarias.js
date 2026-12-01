(() => {
  window.RoblesVideoToolFamilies = window.RoblesVideoToolFamilies || {};
  window.RoblesVideoToolFamilies['clipe'] = [
      {
        id: "selectGroup",
        label: "1. Seleção & Trilha (V)",
        variants: [
          {
            id: "selectTool",
            label: "Ferramenta Seleção (V)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3l14 9-6.5 1.5L10 20z"/></svg>`,
          },
          {
            id: "duplicateClip",
            label: "Duplicar Clipe Selecionado",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>`,
          },
        ],
      },
      {
        id: "razorGroup",
        label: "2. Lâmina & Corte (C)",
        variants: [
          {
            id: "razorSplit",
            label: "Dividir Clipe no Playhead (C)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/></svg>`,
          },
          {
            id: "trimStart",
            label: "Aparar Início até Playhead",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="5" y1="4" x2="5" y2="20"/><polyline points="14 8 10 12 14 16"/><line x1="10" y1="12" x2="20" y2="12"/></svg>`,
          },
          {
            id: "trimEnd",
            label: "Aparar Fim até Playhead",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="19" y1="4" x2="19" y2="20"/><polyline points="10 8 14 12 10 16"/><line x1="4" y1="12" x2="14" y2="12"/></svg>`,
          },
        ],
      },
      {
        id: "rippleGroup",
        label: "3. Ripple Delete (B)",
        variants: [
          {
            id: "rippleDelete",
            label: "Excluir & Fechar Lacuna",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M9 12h6"/></svg>`,
          },
        ],
      },
      {
        id: "keyframeGroup",
        label: "4. Keyframes de Vídeo (P)",
        variants: [
          {
            id: "addKeyframe",
            label: "Adicionar Keyframe de Zoom",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 21 12 12 21 3 12"/></svg>`,
          },
          {
            id: "clearKeyframes",
            label: "Limpar Keyframes",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 21 12 12 21 3 12" stroke-dasharray="2 2"/></svg>`,
          },
        ],
      },
      {
        id: "transformGroup",
        label: "5. Escala & Enquadramento",
        variants: [
          {
            id: "scaleUp",
            label: "Aumentar Escala (+10%)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
          },
          {
            id: "scaleDown",
            label: "Diminuir Escala (-10%)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
          },
          {
            id: "resetTransform",
            label: "Resetar 100%",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="14" rx="1.5"/><circle cx="12" cy="12" r="2"/></svg>`,
          },
        ],
      },
      {
        id: "titleGroup",
        label: "6. Títulos & Legendas (T)",
        variants: [
          {
            id: "addCenterTitle",
            label: "Título Central (V2)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 6h14M12 6v13M9 19h6"/></svg>`,
          },
          {
            id: "addLowerThird",
            label: "Legenda Inferior (Lower Third)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="6" y1="15" x2="15" y2="15"/></svg>`,
          },
        ],
      },
      {
        id: "transitionGroup",
        label: "7. Transições",
        variants: [
          {
            id: "transDissolve",
            label: "Cross Dissolve",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="10" height="14" rx="1"/><rect x="11" y="5" width="10" height="14" rx="1" fill="currentColor" fill-opacity="0.2"/></svg>`,
          },
          {
            id: "transFade",
            label: "Fade In / Out",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="4 18 12 6 20 18"/></svg>`,
          },
          {
            id: "transCut",
            label: "Corte Seco",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
          },
        ],
      },
      {
        id: "colorLutGroup",
        label: "8. Color Grading & LUTs",
        variants: [
          {
            id: "lutNatural",
            label: "LUT Natural",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><circle cx="8.5" cy="15" r="4"/><circle cx="15.5" cy="15" r="4"/></svg>`,
          },
          {
            id: "lutWarm",
            label: "LUT Apothecary Warm",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#CEC8B8"/></svg>`,
          },
          {
            id: "lutSage",
            label: "LUT Sálvia Botânico",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#84987E"/></svg>`,
          },
          {
            id: "lutMono",
            label: "LUT Filme P&B",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7"/><path d="M12 5a7 7 0 0 1 0 14z" fill="currentColor"/></svg>`,
          },
        ],
      },
      {
        id: "aspectGroup",
        label: "9. Proporção de Tela",
        variants: [
          {
            id: "aspect16x9",
            label: "16:9 Widescreen",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="20" height="12" rx="1.5"/></svg>`,
          },
          {
            id: "aspect9x16",
            label: "9:16 Vertical (Reels)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="2" width="12" height="20" rx="1.5"/></svg>`,
          },
          {
            id: "aspect1x1",
            label: "1:1 Quadrado",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1.5"/></svg>`,
          },
        ],
      },
      {
        id: "zoomTimelineGroup",
        label: "10. Zoom Timeline (Z)",
        variants: [
          {
            id: "tlZoomIn",
            label: "Aproximar Timeline (+)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
          },
          {
            id: "tlZoomOut",
            label: "Afastar Timeline (-)",
            icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
          },
        ],
      },
    ];
})();
