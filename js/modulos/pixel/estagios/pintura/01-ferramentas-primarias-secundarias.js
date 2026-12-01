(() => {
  const iconOrFallback = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;
  window.RoblesPixelToolFamilies = window.RoblesPixelToolFamilies || {};
  window.RoblesPixelToolFamilies['pintura'] = [
      {
        id: "krSketchGroup",
        label: "1. Pincéis de Esboço (Grafite & Carvão)",
        variants: [
          {
            id: "krPencilHB",
            label: "Lápis Grafite HB (Traço Seco Texturizado)",
            icon: iconOrFallback(
              "pencil",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`
            ),
          },
          {
            id: "krCharcoal",
            label: "Carvão Artístico (Grão Orgânico)",
            icon: iconOrFallback(
              "charcoal",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20L19 5l2 2L6 22H4v-2z"/></svg>`
            ),
          },
          {
            id: "krInkPen",
            label: "Caneta Nanquim G-Pen (Contorno Preciso)",
            icon: iconOrFallback(
              "inkPen",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`
            ),
          },
        ],
      },
      {
        id: "krWatercolorGroup",
        label: "2. Aquarela (Wet Engine Krita)",
        variants: [
          {
            id: "krWatercolorWash",
            label: "Aquarela Lavagem Úmida (Watercolor Wash)",
            icon: iconOrFallback(
              "watercolorWash",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
            ),
          },
          {
            id: "krWatercolorEdge",
            label: "Aquarela Borda Pigmentada (Bloom)",
            icon: iconOrFallback(
              "watercolorEdge",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" stroke-dasharray="2 2"/></svg>`
            ),
          },
          {
            id: "krWaterBlender",
            label: "Pincel Água Limpa (Diluir & Mesclar)",
            icon: iconOrFallback(
              "waterBlender",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/></svg>`
            ),
          },
        ],
      },
      {
        id: "krRgbaGroup",
        label: "3. Pincéis RGBA (Empasto & Cerdas)",
        variants: [
          {
            id: "krRgbaImpasto",
            label: "Pincel RGBA Empasto Óleo/Acrílico",
            icon: iconOrFallback(
              "impasto",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>`
            ),
          },
          {
            id: "krRgbaBristle",
            label: "Pincel RGBA Cerdas Abertas (Dry Bristle)",
            icon: iconOrFallback(
              "bristle",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="10" x2="20" y2="10"/><line x1="4" y1="14" x2="20" y2="14"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`
            ),
          },
          {
            id: "krRgbaAirbrush",
            label: "Aerógrafo RGBA Suave (Soft Airbrush)",
            icon: iconOrFallback(
              "airbrush",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" stroke-dasharray="1 3"/></svg>`
            ),
          },
        ],
      },
      {
        id: "krColorGroup",
        label: "4. Paleta & Pigmentos",
        variants: [
          {
            id: "krColorDarkBrown",
            label: "Pigmento Marrom Café (#3d2d2d)",
            icon: iconOrFallback(
              "swatchBrown",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#3d2d2d"/></svg>`
            ),
          },
          {
            id: "krColorSage",
            label: "Pigmento Sálvia Botânico (#84987E)",
            icon: iconOrFallback(
              "swatchSage",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#84987E"/></svg>`
            ),
          },
          {
            id: "krColorTerracotta",
            label: "Pigmento Terracota (#B86B4B)",
            icon: iconOrFallback(
              "swatchTerracotta",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7" fill="#B86B4B"/></svg>`
            ),
          },
          {
            id: "krColorCustom",
            label: "Escolher Cor Livre...",
            icon: iconOrFallback(
              "colorPicker",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>`
            ),
          },
        ],
      },
      {
        id: "krSizeGroup",
        label: "5. Tamanho do Pincel & Borracha",
        variants: [
          {
            id: "krBrushPlus",
            label: "Aumentar Pincel (+6px)",
            icon: iconOrFallback(
              "sizePlus",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><line x1="12" y1="9" x2="12" y2="15"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`
            ),
          },
          {
            id: "krBrushMinus",
            label: "Diminuir Pincel (-6px)",
            icon: iconOrFallback(
              "sizeMinus",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`
            ),
          },
          {
            id: "krEraser",
            label: "Borracha de Pintura",
            icon: iconOrFallback(
              "eraser",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/></svg>`
            ),
          },
        ],
      },
    ];
})();
