(() => {
  window.RoblesVideoToolFamilies = window.RoblesVideoToolFamilies || {};
  window.RoblesVideoToolFamilies['audio'] = [
    {
      id: "audioImportGroup",
      label: "1. Importar & Faixas de Áudio",
      variants: [
        {
          id: "importAudioFile",
          label: "Importar Áudio (.wav, .mp3, .ogg, .m4a)",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
        },
        {
          id: "addAudioTrack",
          label: "Adicionar Faixa de Áudio (A2)",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><line x1="12" y1="9" x2="12" y2="15"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`,
        },
        {
          id: "exportAudioMix",
          label: "Exportar Mixagem (.wav)",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
        },
      ],
    },
    {
      id: "audioEditGroup",
      label: "2. Corte & Edição de Onda",
      variants: [
        {
          id: "audioSelect",
          label: "Selecionar / Mover Clipe de Áudio",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4l7 16 2.5-6.5L20 11z"/></svg>`,
        },
        {
          id: "audioSplit",
          label: "Cortar Áudio no Playhead",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/></svg>`,
        },
        {
          id: "audioMuteToggle",
          label: "Silenciar / Ativar Faixa (Mute)",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
        },
      ],
    },
    {
      id: "audioDynamicsGroup",
      label: "3. Volume, Ganho & Fades",
      variants: [
        {
          id: "audioFadeIn",
          label: "Aplicar Fade In Suave",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 19C9 19 13 6 21 5"/><line x1="3" y1="19" x2="21" y2="19"/></svg>`,
        },
        {
          id: "audioFadeOut",
          label: "Aplicar Fade Out Suave",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5C11 6 15 19 21 19"/><line x1="3" y1="19" x2="21" y2="19"/></svg>`,
        },
        {
          id: "audioNormalize",
          label: "Normalizar Volume (0 dB)",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="4" y1="12" x2="20" y2="12"/><line x1="8" y1="6" x2="8" y2="18"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="16" y1="8" x2="16" y2="16"/></svg>`,
        },
      ],
    },
    {
      id: "audioEqGroup",
      label: "4. Equalização & Ambiência",
      variants: [
        {
          id: "eqFlat",
          label: "EQ Natural (Flat)",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="12" x2="21" y2="12"/><circle cx="7" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="17" cy="12" r="2"/></svg>`,
        },
        {
          id: "eqVoice",
          label: "EQ Clareza de Voz",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg>`,
        },
        {
          id: "eqWarmAmbient",
          label: "EQ Ambiente Quente / Lo-Fi",
          icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 4-4 5 0"/></svg>`,
        },
      ],
    },
  ];
})();
