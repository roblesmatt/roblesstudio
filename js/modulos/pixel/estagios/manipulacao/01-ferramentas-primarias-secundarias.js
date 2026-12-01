(() => {
  const iconOrFallback = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;
  window.RoblesPixelToolFamilies = window.RoblesPixelToolFamilies || {};
  window.RoblesPixelToolFamilies['manipulacao'] = [
      {
        id: "pcImportGroup",
        label: "1. Imagem & Camada Base",
        variants: [
          {
            id: "pcImportImage",
            label: "Importar Imagem (PNG, JPG, WebP)",
            icon: iconOrFallback(
              "upload",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`
            ),
          },
          {
            id: "pcNewCanvas",
            label: "Novo Quadro Limpo (Papel Algodão)",
            icon: iconOrFallback(
              "newCanvas",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`
            ),
          },
          {
            id: "pcExportPng",
            label: "Exportar Composição (.PNG)",
            icon: iconOrFallback(
              "export",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
            ),
          },
        ],
      },
      {
        id: "pcSelectGroup",
        label: "2. Seleção & Recorte (M)",
        variants: [
          {
            id: "pcMarqueeRect",
            label: "Seleção Retangular (M)",
            icon: iconOrFallback(
              "marquee",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" stroke-dasharray="3 2"/></svg>`
            ),
          },
          {
            id: "pcCropToSel",
            label: "Cortar Imagem pela Seleção",
            icon: iconOrFallback(
              "crop",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>`
            ),
          },
          {
            id: "pcClearSel",
            label: "Limpar Seleção",
            icon: iconOrFallback(
              "clearSelection",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`
            ),
          },
        ],
      },
      {
        id: "pcTransformGroup",
        label: "3. Transformação & Posição (V)",
        variants: [
          {
            id: "pcMoveLayer",
            label: "Mover / Arrastar Camada (V)",
            icon: iconOrFallback(
              "move",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`
            ),
          },
          {
            id: "pcFlipH",
            label: "Espelhar Horizontal",
            icon: iconOrFallback(
              "flipH",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="3" x2="12" y2="21" stroke-dasharray="2 2"/><polygon points="8 7 3 12 8 17 8 7"/><polygon points="16 7 21 12 16 17 16 7"/></svg>`
            ),
          },
          {
            id: "pcRotate90",
            label: "Rotacionar 90° Horário",
            icon: iconOrFallback(
              "rotate90",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`
            ),
          },
        ],
      },
      {
        id: "pcRetouchGroup",
        label: "4. Retoque, Carimbo & Borracha",
        variants: [
          {
            id: "pcEraser",
            label: "Borracha de Pixel (E)",
            icon: iconOrFallback(
              "eraser",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/></svg>`
            ),
          },
          {
            id: "pcBlurBrush",
            label: "Pincel Desfoque / Suavizar",
            icon: iconOrFallback(
              "blur",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
            ),
          },
          {
            id: "pcLiquify",
            label: "Liquify / Empurrar Pixels",
            icon: iconOrFallback(
              "liquify",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12c3-5 6 5 9 0s6 5 9 0"/></svg>`
            ),
          },
        ],
      },
      {
        id: "pcBlendGroup",
        label: "5. Efeitos & Mesclagem",
        variants: [
          {
            id: "pcInvertColors",
            label: "Inverter Cores (Negativo)",
            icon: iconOrFallback(
              "invert",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>`
            ),
          },
          {
            id: "pcPixelate",
            label: "Pixelizar / Mosaico",
            icon: iconOrFallback(
              "pixelate",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></svg>`
            ),
          },
        ],
      },
    ];
})();
