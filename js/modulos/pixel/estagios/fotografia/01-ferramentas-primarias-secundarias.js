(() => {
  const iconOrFallback = (key, group, fallback) =>
    window.RoblesIcons?.get?.(key, group) || fallback;
  window.RoblesPixelToolFamilies = window.RoblesPixelToolFamilies || {};
  window.RoblesPixelToolFamilies['fotografia'] = [
      {
        id: "lcExposureGroup",
        label: "1. Exposição & Luz",
        variants: [
          {
            id: "lcExpUp",
            label: "Aumentar Exposição (+0.25 EV)",
            icon: iconOrFallback(
              "exposureUp",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>`
            ),
          },
          {
            id: "lcExpDown",
            label: "Reduzir Exposição (-0.25 EV)",
            icon: iconOrFallback(
              "exposureDown",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
            ),
          },
          {
            id: "lcResetAll",
            label: "Resetar Revelação (Original)",
            icon: iconOrFallback(
              "reset",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`
            ),
          },
        ],
      },
      {
        id: "lcContrastGroup",
        label: "2. Contraste & Curvas",
        variants: [
          {
            id: "lcContrastUp",
            label: "Aumentar Contraste (+15%)",
            icon: iconOrFallback(
              "contrastUp",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/></svg>`
            ),
          },
          {
            id: "lcContrastDown",
            label: "Suavizar Contraste (-15%)",
            icon: iconOrFallback(
              "contrastDown",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M4 18C8 14 16 10 20 6"/></svg>`
            ),
          },
        ],
      },
      {
        id: "lcTempGroup",
        label: "3. Balanço de Branco (Kelvin)",
        variants: [
          {
            id: "lcWarmUp",
            label: "Aquecer Temperatura (+K Âmbar)",
            icon: iconOrFallback(
              "warm",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>`
            ),
          },
          {
            id: "lcCoolDown",
            label: "Esfriar Temperatura (-K Azul)",
            icon: iconOrFallback(
              "cool",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>`
            ),
          },
        ],
      },
      {
        id: "lcSatGroup",
        label: "4. Saturação & Vibração",
        variants: [
          {
            id: "lcSatUp",
            label: "Aumentar Saturação (+15%)",
            icon: iconOrFallback(
              "satUp",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><circle cx="8.5" cy="15" r="4"/><circle cx="15.5" cy="15" r="4"/></svg>`
            ),
          },
          {
            id: "lcSatDown",
            label: "Dessaturar / Filme Suave (-20%)",
            icon: iconOrFallback(
              "satDown",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" stroke-dasharray="3 2"/></svg>`
            ),
          },
        ],
      },
      {
        id: "lcPresetsGroup",
        label: "5. Presets LightCraft",
        variants: [
          {
            id: "lcPresetApothecary",
            label: "Preset Apothecary Warm (#CEC8B8)",
            icon: iconOrFallback(
              "presetApothecary",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3" fill="#CEC8B8"/></svg>`
            ),
          },
          {
            id: "lcPresetBotanical",
            label: "Preset Sálvia Botânico",
            icon: iconOrFallback(
              "presetBotanical",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3" fill="#84987E"/></svg>`
            ),
          },
          {
            id: "lcPresetMono",
            label: "Preset Filme P&B Editorial",
            icon: iconOrFallback(
              "presetMono",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3" fill="#3d2d2d"/></svg>`
            ),
          },
        ],
      },
      {
        id: "lcVignetteGroup",
        label: "6. Vinheta & Óptica",
        variants: [
          {
            id: "lcVignetteToggle",
            label: "Alternar Vinheta de Lente",
            icon: iconOrFallback(
              "vignette",
              "pixel",
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="5"/></svg>`
            ),
          },
        ],
      },
    ];
})();
