(() => {
  const CORE = () => window.RoblesCore || window.RoblesStudio || null;

  const VIDEO_SUBMODES = [
    {
      id: "clipe",
      label: "Clipe · Edição Não-Linear (FilmCraft)",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="7" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="17" y2="20"/><line x1="2" y1="9" x2="7" y2="9"/><line x1="2" y1="15" x2="7" y2="15"/><line x1="17" y1="9" x2="22" y2="9"/><line x1="17" y1="15" x2="22" y2="15"/></svg>`,
    },
    {
      id: "animation",
      label: "Animation · Animação CSS, SVG & JS Inline",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 21 12 12 21 3 12"/><circle cx="12" cy="12" r="3"/></svg>`,
    },
    {
      id: "audio",
      label: "Audio · Processamento de Áudio (WAV, MP3, OGG)",
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    },
  ];

  const TOOL_FAMILIES_BY_SUBMODE = window.RoblesVideoToolFamilies;

  const DEFAULT_ANIMATION_INLINE = {
    svg: `<svg viewBox="0 0 240 240" width="220" height="220" xmlns="http://www.w3.org/2000/svg">
  <circle cx="120" cy="120" r="92" fill="#84987E" fill-opacity="0.25" stroke="#3d2d2d" stroke-width="2.5"/>
  <rect x="66" y="66" width="108" height="108" rx="16" fill="#CEC8B8" stroke="#3d2d2d" stroke-width="2"/>
  <text x="120" y="128" text-anchor="middle" font-family="system-ui" font-weight="700" font-size="34" fill="#3d2d2d">07</text>
</svg>`,
    css: `/* CSS @keyframes Inline */
@keyframes roblesFloat {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-10px) scale(1.04); }
}
.animation-target {
  animation: roblesFloat 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}`,
    js: `// JS Animation Hook (t = tempo em segundos)
function animate(t, state) {
  return {
    y: Math.sin(t * 2.6) * 12,
    rotation: Math.sin(t * 1.3) * 0.12,
    scale: 1 + Math.sin(t * 2.6) * 0.04
  };
}`,
  };

  const state = {
    submode: "clipe",
    activeFamilyBySubmode: {
      clipe: "selectGroup",
      animation: "animationInlineGroup",
      audio: "audioImportGroup",
    },
    activeVariantByFamily: {
      selectGroup: "selectTool",
      razorGroup: "razorSplit",
      rippleGroup: "rippleDelete",
      keyframeGroup: "addKeyframe",
      transformGroup: "scaleUp",
      titleGroup: "addCenterTitle",
      transitionGroup: "transDissolve",
      colorLutGroup: "lutNatural",
      aspectGroup: "aspect16x9",
      zoomTimelineGroup: "tlZoomIn",
      animationInlineGroup: "toggleInlineEditor",
      animationSvgGroup: "svgAddSeal",
      animationCssGroup: "cssPulse",
      animationJsGroup: "jsSpring",
      animationEasingGroup: "easeCubic",
      audioImportGroup: "importAudioFile",
      audioEditGroup: "audioSelect",
      audioDynamicsGroup: "audioFadeIn",
      audioEqGroup: "eqFlat",
    },
    isPlaying: false,
    playhead: 2.0,
    duration: 24,
    pxPerSec: 34,
    lastFrameTs: 0,
    rafId: null,
    clipe: {
      aspectRatio: "16:9",
      lut: "none",
      selectedClipId: "clip-v1-1",
      clips: [
        {
          id: "clip-v2-1",
          track: "V2",
          type: "title",
          label: "TÍTULO · ATELIER N° 07",
          text: "ATELIER N° 07 · FORMULAÇÃO BOTÂNICA",
          subtext: "Coleção Artisanal 2026",
          style: "center",
          start: 1.0,
          duration: 6.5,
          scale: 1,
          transition: "dissolve",
        },
        {
          id: "clip-v1-1",
          track: "V1",
          type: "scene",
          label: "CENA 01 · Abertura Sálvia",
          bg: "#84987E",
          accent: "#CEC8B8",
          start: 0.0,
          duration: 8.0,
          scale: 1,
          transition: "dissolve",
          keyframes: [{ t: 0, scale: 1.0 }, { t: 8, scale: 1.12 }],
        },
        {
          id: "clip-v1-2",
          track: "V1",
          type: "scene",
          label: "CENA 02 · Textura Apothecary",
          bg: "#3d2d2d",
          accent: "#e0d4b9",
          start: 8.0,
          duration: 8.5,
          scale: 1,
          transition: "fade",
          keyframes: [],
        },
        {
          id: "clip-a1-1",
          track: "A1",
          type: "audio",
          label: "TRILHA · Ambient Minimal",
          start: 0.0,
          duration: 16.5,
        },
      ],
    },
    animation: {
      inlineOpen: false,
      amplitude: 24,
      activeCodeTab: "svg",
      svgCode: DEFAULT_ANIMATION_INLINE.svg,
      cssCode: DEFAULT_ANIMATION_INLINE.css,
      jsCode: DEFAULT_ANIMATION_INLINE.js,
      svgImage: null,
      presetCss: "pulse",
      presetJs: "spring",
      easing: "cubic",
      shapeMode: "seal",
      customFn: null,
    },
    audio: {
      fileName: "Trilha_Botanica_01.wav",
      tracks: 1,
      muted: false,
      volume: 100,
      pan: 0,
      fadeIn: false,
      fadeOut: false,
      normalized: false,
      eqPreset: "flat",
      cuts: [],
      peaks: Array.from({ length: 96 }, (_, i) =>
        +(0.22 + 0.65 * Math.abs(Math.sin(i * 0.27) * Math.cos(i * 0.09))).toFixed(3)
      ),
    },
  };

  function compileAnimationInline() {
    try {
      const blob = new Blob([state.animation.svgCode], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        state.animation.svgImage = img;
        syncWithCore();
      };
      img.src = url;
    } catch (_) {}

    try {
      const fn = new Function(
        "t",
        "state",
        `${state.animation.jsCode}; return typeof animate === "function" ? animate(t, state) : null;`
      );
      state.animation.customFn = fn;
    } catch (_) {
      state.animation.customFn = null;
    }
  }
  compileAnimationInline();

  function getFamilies() {
    return TOOL_FAMILIES_BY_SUBMODE[state.submode] || TOOL_FAMILIES_BY_SUBMODE.clipe;
  }

  function getActiveFamily() {
    const list = getFamilies();
    const famId = state.activeFamilyBySubmode[state.submode];
    return list.find((f) => f.id === famId) || list[0];
  }

  function getActiveVariantForFamily(family) {
    const chosenId = state.activeVariantByFamily[family.id] || family.variants[0].id;
    return family.variants.find((v) => v.id === chosenId) || family.variants[0];
  }

  function getSelectedClip(fallback = true) {
    return state.clipe.clips.find((c) => c.id === state.clipe.selectedClipId) ||
      (fallback ? state.clipe.clips[0] : null);
  }

  function formatTimecode(sec) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    const frames = Math.floor((s - Math.floor(s)) * 24);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(mins)}:${pad(secs)}:${pad(frames)}`;
  }

  function syncWithCore() {
    const core = CORE();
    if (!core) return;
    if (typeof core.invalidateNode === "function") core.invalidateNode("l-vid-frame");
    if (typeof core.emit === "function") core.emit("render:request");
    if (typeof core.render === "function") core.render();
  }

  function startPlaybackLoop() {
    if (state.rafId) return;
    state.lastFrameTs = performance.now();
    const tick = (now) => {
      if (!state.isPlaying) {
        state.rafId = null;
        return;
      }
      const dt = (now - state.lastFrameTs) / 1000;
      state.lastFrameTs = now;
      state.playhead += dt;
      if (state.playhead >= state.duration) state.playhead = 0;

      updateTimelinePlayheadUI();
      syncWithCore();
      state.rafId = requestAnimationFrame(tick);
    };
    state.rafId = requestAnimationFrame(tick);
  }

  function togglePlay() {
    state.isPlaying = !state.isPlaying;
    if (state.isPlaying) startPlaybackLoop();
    renderTimelineDock();
    syncWithCore();
  }

  function setVideoSubmode(submodeId) {
    if (!TOOL_FAMILIES_BY_SUBMODE[submodeId]) return;
    state.submode = submodeId;
    CORE()?.setActiveStage?.("video", submodeId);
    const activeFamily = getActiveFamily();
    const activeVariant = activeFamily && getActiveVariantForFamily(activeFamily);
    if (activeFamily) {
      CORE()?.setToolSelection?.("video", submodeId, "primary", activeFamily.id);
      if (activeVariant) CORE()?.setToolSelection?.("video", submodeId, "secondary", activeVariant.id);
    }
    if (submodeId !== "animation") state.animation.inlineOpen = false;
    const meta = VIDEO_SUBMODES.find((m) => m.id === submodeId);
    CORE()?.recordHistory?.("video", meta ? meta.label : submodeId);
    renderAllVideoBars();
    syncWithCore();
  }

  function splitClipAtPlayhead(targetClip) {
    const clip = targetClip || getSelectedClip();
    if (!clip) return;
    const t = state.playhead;
    if (t <= clip.start + 0.25 || t >= clip.start + clip.duration - 0.25) return;

    const firstDur = +(t - clip.start).toFixed(2);
    const secondDur = +(clip.duration - firstDur).toFixed(2);
    clip.duration = firstDur;

    const secondClip = {
      ...JSON.parse(JSON.stringify(clip)),
      id: `clip-${Date.now().toString(36)}`,
      label: `${clip.label} (Parte 2)`,
      start: +t.toFixed(2),
      duration: secondDur,
    };
    state.clipe.clips.push(secondClip);
    state.clipe.selectedClipId = secondClip.id;
    renderTimelineDock();
    syncWithCore();
  }

  function selectFamily(familyId) {
    const fam = getFamilies().find((f) => f.id === familyId);
    if (!fam) return;
    state.activeFamilyBySubmode[state.submode] = fam.id;
    CORE()?.setToolSelection?.("video", state.submode, "primary", fam.id);
    const activeVariant = getActiveVariantForFamily(fam);
    if (activeVariant) {
      CORE()?.setToolSelection?.("video", state.submode, "secondary", activeVariant.id);
    }
    renderAllVideoBars();
    syncWithCore();
  }

  function selectVariant(variantId) {
    const fam = getActiveFamily();
    const variant = fam.variants.find((v) => v.id === variantId);
    if (!variant) return;

    state.activeVariantByFamily[fam.id] = variant.id;
    if (CORE()?.getToolContext?.("video", state.submode)?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("video", state.submode, "primary", fam.id);
    }
    CORE()?.setToolSelection?.("video", state.submode, "secondary", variant.id);
    const clip = getSelectedClip();

    if (variantId === "duplicateClip" && clip) {
      const copy = {
        ...JSON.parse(JSON.stringify(clip)),
        id: `clip-${Date.now().toString(36)}`,
        label: `${clip.label} (Cópia)`,
        start: Math.min(state.duration - clip.duration, +(clip.start + clip.duration).toFixed(2)),
      };
      state.clipe.clips.push(copy);
      state.clipe.selectedClipId = copy.id;
    } else if (variantId === "razorSplit") {
      splitClipAtPlayhead(clip);
    } else if (variantId === "trimStart" && clip && state.playhead > clip.start && state.playhead < clip.start + clip.duration - 0.3) {
      const diff = state.playhead - clip.start;
      clip.start = +state.playhead.toFixed(2);
      clip.duration = +(clip.duration - diff).toFixed(2);
    } else if (variantId === "trimEnd" && clip && state.playhead > clip.start + 0.3 && state.playhead < clip.start + clip.duration) {
      clip.duration = +(state.playhead - clip.start).toFixed(2);
    } else if (variantId === "rippleDelete" && clip) {
      const removedDur = clip.duration, removedStart = clip.start, track = clip.track;
      state.clipe.clips = state.clipe.clips.filter((c) => c.id !== clip.id);
      state.clipe.clips.forEach((c) => {
        if (c.track === track && c.start > removedStart) c.start = Math.max(0, +(c.start - removedDur).toFixed(2));
      });
      state.clipe.selectedClipId = state.clipe.clips[0]?.id || null;
    } else if (variantId === "addKeyframe" && clip) {
      clip.keyframes = clip.keyframes || [];
      clip.keyframes.push({ t: +(state.playhead - clip.start).toFixed(2), scale: +(clip.scale * 1.08).toFixed(2) });
    } else if (variantId === "clearKeyframes" && clip) {
      clip.keyframes = [];
    } else if (variantId === "scaleUp" && clip) {
      clip.scale = Math.min(2.5, +((clip.scale || 1) + 0.1).toFixed(2));
    } else if (variantId === "scaleDown" && clip) {
      clip.scale = Math.max(0.4, +((clip.scale || 1) - 0.1).toFixed(2));
    } else if (variantId === "resetTransform" && clip) {
      clip.scale = 1;
    } else if (variantId === "addCenterTitle" || variantId === "addLowerThird") {
      const txt = prompt("Texto do Título / Legenda:", variantId === "addLowerThird" ? "SABONETE SÁLVIA · 120G" : "ROBLES ATELIER");
      if (txt && txt.trim()) {
        const newTitle = {
          id: `clip-t-${Date.now().toString(36)}`,
          track: "V2",
          type: "title",
          label: `${variantId === "addLowerThird" ? "LEGENDA" : "TÍTULO"} · ${txt.slice(0, 14)}`,
          text: txt,
          subtext: "Edição FilmCraft",
          style: variantId === "addLowerThird" ? "lower" : "center",
          start: +state.playhead.toFixed(2),
          duration: 5.0,
          scale: 1,
          transition: "dissolve",
        };
        state.clipe.clips.push(newTitle);
        state.clipe.selectedClipId = newTitle.id;
      }
    } else if (variantId === "transDissolve" || variantId === "transFade" || variantId === "transCut") {
      if (clip) clip.transition = variantId.replace("trans", "").toLowerCase();
    } else if (variantId === "lutNatural") {
      state.clipe.lut = "none";
    } else if (variantId === "lutWarm") {
      state.clipe.lut = "warm";
    } else if (variantId === "lutSage") {
      state.clipe.lut = "sage";
    } else if (variantId === "lutMono") {
      state.clipe.lut = "mono";
    } else if (variantId === "aspect16x9") {
      state.clipe.aspectRatio = "16:9";
    } else if (variantId === "aspect9x16") {
      state.clipe.aspectRatio = "9:16";
    } else if (variantId === "aspect1x1") {
      state.clipe.aspectRatio = "1:1";
    } else if (variantId === "tlZoomIn") {
      state.pxPerSec = Math.min(80, state.pxPerSec + 10);
    } else if (variantId === "tlZoomOut") {
      state.pxPerSec = Math.max(16, state.pxPerSec - 10);
    }

    if (variantId === "toggleInlineEditor") {
      state.animation.inlineOpen = !state.animation.inlineOpen;
    } else if (variantId === "importAnimationFile") {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".svg,.css,.js,image/svg+xml,text/css,text/javascript";
      inp.onchange = async () => {
        const file = inp.files?.[0];
        if (!file) return;
        const txt = await file.text();
        if (file.name.endsWith(".svg")) state.animation.svgCode = txt;
        else if (file.name.endsWith(".css")) state.animation.cssCode = txt;
        else if (file.name.endsWith(".js")) state.animation.jsCode = txt;
        compileAnimationInline();
        state.animation.inlineOpen = true;
        renderAnimationInlinePanel();
      };
      inp.click();
    } else if (variantId === "exportAnimationBundle") {
      const htmlOut = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${state.animation.cssCode}</style></head><body style="display:grid;place-items:center;min-height:100vh;background:#CEC8B8;"><div class="animation-target">${state.animation.svgCode}</div><script>${state.animation.jsCode}</script></body></html>`;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([htmlOut], { type: "text/html" }));
      a.download = "robles-animation-inline.html";
      a.click();
    } else if (variantId === "svgAddSeal" || variantId === "svgAddWave" || variantId === "svgAddBadge") {
      state.animation.shapeMode = variantId.replace("svgAdd", "").toLowerCase();
      if (!state.isPlaying) togglePlay();
    } else if (variantId === "cssPulse" || variantId === "cssRotate" || variantId === "cssFloat") {
      state.animation.presetCss = variantId.replace("css", "").toLowerCase();
      if (!state.isPlaying) togglePlay();
    } else if (variantId === "jsSpring" || variantId === "jsOrbit" || variantId === "jsStrokeDraw") {
      state.animation.presetJs = variantId.replace("js", "").toLowerCase();
      if (!state.isPlaying) togglePlay();
    } else if (variantId === "easeCubic" || variantId === "easeLinear") {
      state.animation.easing = variantId.replace("ease", "").toLowerCase();
    }

    if (variantId === "importAudioFile") {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".wav,.mp3,.ogg,.m4a,audio/*";
      inp.onchange = async () => {
        const file = inp.files?.[0];
        if (!file) return;
        state.audio.fileName = file.name;
        state.audio.cuts = [];
        try {
          const arrBuf = await file.arrayBuffer();
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            const actx = new AudioCtx();
            const decoded = await actx.decodeAudioData(arrBuf);
            const ch0 = decoded.getChannelData(0);
            const buckets = 96;
            const block = Math.max(1, Math.floor(ch0.length / buckets));
            state.audio.peaks = Array.from({ length: buckets }, (_, b) => {
              let peak = 0;
              for (let j = 0; j < block; j++) {
                const v = Math.abs(ch0[b * block + j] || 0);
                if (v > peak) peak = v;
              }
              return +Math.min(1, Math.max(0.06, peak)).toFixed(3);
            });
            actx.close?.();
          }
        } catch (_) {}
        renderTimelineDock();
        syncWithCore();
      };
      inp.click();
    } else if (variantId === "addAudioTrack") {
      state.audio.tracks += 1;
    } else if (variantId === "exportAudioMix") {
      const payload = JSON.stringify(
        {
          fileName: state.audio.fileName,
          tracks: state.audio.tracks,
          volume: state.audio.volume,
          pan: state.audio.pan,
          fadeIn: state.audio.fadeIn,
          fadeOut: state.audio.fadeOut,
          eqPreset: state.audio.eqPreset,
          cuts: state.audio.cuts,
        },
        null,
        2
      );
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
      a.download = "robles-audio-mix.json";
      a.click();
    } else if (variantId === "audioSplit") {
      const tCut = +state.playhead.toFixed(2);
      if (!state.audio.cuts.includes(tCut)) {
        state.audio.cuts.push(tCut);
        state.audio.cuts.sort((a, b) => a - b);
      }
    } else if (variantId === "audioMuteToggle") {
      state.audio.muted = !state.audio.muted;
    } else if (variantId === "audioFadeIn") {
      state.audio.fadeIn = !state.audio.fadeIn;
    } else if (variantId === "audioFadeOut") {
      state.audio.fadeOut = !state.audio.fadeOut;
    } else if (variantId === "audioNormalize") {
      state.audio.normalized = !state.audio.normalized;
      if (state.audio.normalized) state.audio.volume = 100;
    } else if (variantId === "eqFlat") {
      state.audio.eqPreset = "flat";
    } else if (variantId === "eqVoice") {
      state.audio.eqPreset = "voice";
    } else if (variantId === "eqWarmAmbient") {
      state.audio.eqPreset = "warm";
    }

    renderAllVideoBars();
    syncWithCore();
  }

  function renderTopRightSubmodes() {
    const vectorTopRight = document.querySelector(".hud-top-right:not(#video-hud-top-right)");
    let videoTopRight = document.getElementById("video-hud-top-right");
    const isVideoActive = CORE()?.state?.activeArea === "video";

    if (!isVideoActive) {
      if (videoTopRight) videoTopRight.style.display = "none";
      if (vectorTopRight && CORE()?.state?.activeArea === "vector") {
        vectorTopRight.style.display = "inline-flex";
      }
      return;
    }

    if (vectorTopRight) {
      vectorTopRight.style.display = "none";
    }

    if (!videoTopRight) {
      videoTopRight = document.createElement("nav");
      videoTopRight.id = "video-hud-top-right";
      videoTopRight.className = "hud-pill hud-top-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(videoTopRight);
    }

    videoTopRight.style.display = "inline-flex";
    videoTopRight.innerHTML = VIDEO_SUBMODES.map(
      (mode) => `
        <button
          type="button"
          class="tool-btn ${state.submode === mode.id ? "is-active" : ""}"
          data-vid-submode="${mode.id}"
          title="${mode.label}"
        >${mode.icon}</button>
      `
    ).join("");

    videoTopRight.querySelectorAll("[data-vid-submode]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setVideoSubmode(btn.dataset.vidSubmode);
      });
    });
  }

  function renderLeftPrimaryBar() {
    const leftBar = document.querySelector(".hud-left");
    if (!leftBar) return;

    const isVideoActive = CORE()?.state?.activeArea === "video";
    leftBar.classList.toggle("is-video-carousel", isVideoActive);
    if (!isVideoActive) return;

    const families = getFamilies();
    leftBar.innerHTML = families
      .map((fam) => {
        const activeVar = getActiveVariantForFamily(fam);
        const isSelected = state.activeFamilyBySubmode[state.submode] === fam.id;
        return `
          <button
            type="button"
            class="tool-btn vid-family-btn ${isSelected ? "is-active" : ""}"
            data-vid-family="${fam.id}"
            title="${fam.label} · ${activeVar.label}"
          >
            ${activeVar.icon}
            ${fam.variants.length > 1 ? `<span class="vid-variant-corner"></span>` : ""}
          </button>
        `;
      })
      .join("");

    if (!leftBar.dataset.vidCarouselBound) {
      leftBar.dataset.vidCarouselBound = "true";
      let isDown = false, startY = 0, startScrollTop = 0, moved = false;
      leftBar.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch") return;
        isDown = true; moved = false; startY = e.clientY; startScrollTop = leftBar.scrollTop;
        leftBar.style.scrollBehavior = "auto";
      });
      window.addEventListener("pointermove", (e) => {
        if (!isDown) return;
        const dy = e.clientY - startY;
        if (Math.abs(dy) > 4) moved = true;
        leftBar.scrollTop = startScrollTop - dy;
      });
      window.addEventListener("pointerup", () => {
        if (!isDown) return;
        isDown = false; leftBar.style.scrollBehavior = "smooth";
        if (moved) {
          leftBar.dataset.justDragged = "true";
          setTimeout(() => { leftBar.dataset.justDragged = "false"; }, 60);
        }
      });
    }

    leftBar.querySelectorAll("[data-vid-family]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (leftBar.dataset.justDragged === "true") return;
        selectFamily(btn.dataset.vidFamily);
        btn.scrollIntoView({ block: "center", behavior: "smooth" });
      });
    });
  }

  function renderSecondaryRightBar() {
    let rightBar = document.querySelector(".hud-right");
    if (!rightBar) {
      rightBar = document.createElement("aside");
      rightBar.className = "hud-pill hud-right";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(rightBar);
    }

    const fam = getActiveFamily();
    const activeVar = getActiveVariantForFamily(fam);

    rightBar.innerHTML = fam.variants
      .map(
        (v) => `
          <button
            type="button"
            class="tool-btn ${activeVar.id === v.id ? "is-active" : ""}"
            data-vid-variant="${v.id}"
            title="${v.label}"
          >${v.icon}</button>
        `
      )
      .join("");

    rightBar.querySelectorAll("[data-vid-variant]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const variantId = btn.dataset.vidVariant;
        selectVariant(variantId);
        const controls = window.RoblesStageControls?.video?.[state.submode] || [];
        if (controls.some((control) => !control.toolIds || control.toolIds.includes(variantId))) {
          CORE()?.setExpandedSlider?.("video", state.submode, variantId);
          renderSecondaryRightBar();
        }
      });
    });
    const toolContext = CORE()?.getToolContext?.("video", state.submode);
    if (toolContext?.primaryToolId !== fam.id) {
      CORE()?.setToolSelection?.("video", state.submode, "primary", fam.id);
    }
    if (CORE()?.getToolContext?.("video", state.submode)?.secondaryToolId !== activeVar.id) {
      CORE()?.setToolSelection?.("video", state.submode, "secondary", activeVar.id);
    }
    window.RoblesEngineRegistry?.renderControls?.(
      rightBar,
      "video",
      state.submode,
      activeVar?.id
    );
  }

  function renderAnimationInlinePanel() {
    let panel = document.getElementById("animation-inline-editor");
    const visible = CORE()?.state?.activeArea === "video" && state.submode === "animation" && state.animation.inlineOpen;

    if (!visible) {
      if (panel) panel.classList.remove("is-open");
      return;
    }

    if (!panel) {
      panel = document.createElement("div");
      panel.id = "animation-inline-editor";
      panel.className = "vid-inline-panel";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(panel);
    }

    panel.classList.add("is-open");
    const tab = state.animation.activeCodeTab;
    const currentCode = tab === "svg" ? state.animation.svgCode : tab === "css" ? state.animation.cssCode : state.animation.jsCode;

    panel.innerHTML = `
      <div class="vid-inline-header">
        <div class="vid-inline-tabs">
          <button type="button" class="vid-inline-tab ${tab === "svg" ? "is-active" : ""}" data-code-tab="svg">SVG</button>
          <button type="button" class="vid-inline-tab ${tab === "css" ? "is-active" : ""}" data-code-tab="css">CSS</button>
          <button type="button" class="vid-inline-tab ${tab === "js" ? "is-active" : ""}" data-code-tab="js">JS</button>
        </div>
        <button type="button" id="animation-close-inline" class="vid-inline-close">✕</button>
      </div>
      <textarea id="animation-code-area" class="vid-inline-textarea" spellcheck="false">${currentCode}</textarea>
      <div class="vid-inline-footer">
        <button type="button" id="animation-apply-inline" class="vid-inline-apply">Aplicar Inline</button>
      </div>
    `;

    panel.querySelectorAll("[data-code-tab]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.animation.activeCodeTab = btn.dataset.codeTab;
        renderAnimationInlinePanel();
      });
    });

    panel.querySelector("#animation-close-inline")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.animation.inlineOpen = false;
      renderAnimationInlinePanel();
    });

    panel.querySelector("#animation-apply-inline")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const val = panel.querySelector("#animation-code-area")?.value || "";
      if (tab === "svg") state.animation.svgCode = val;
      else if (tab === "css") state.animation.cssCode = val;
      else state.animation.jsCode = val;
      compileAnimationInline();
      syncWithCore();
    });
  }

  function applyTimelineMetrics(dock) {
    const timelineWidth = Math.max(680, Math.round(state.duration * state.pxPerSec));
    const playheadX = Math.round(state.playhead * state.pxPerSec);
    dock.style.setProperty("--tl-px-per-sec", `${state.pxPerSec}px`);
    dock.style.setProperty("--tl-width", `${timelineWidth}px`);
    dock.style.setProperty("--tl-playhead-x", `${playheadX}px`);
    return { timelineWidth, playheadX };
  }

  function renderTimelineDock() {
    let dock = document.getElementById("filmcraft-timeline");
    const isVideoActive = CORE()?.state?.activeArea === "video";

    if (!isVideoActive) {
      if (dock) dock.style.display = "none";
      return;
    }

    if (!dock) {
      dock = document.createElement("section");
      dock.id = "filmcraft-timeline";
      dock.className = "vid-timeline";
      document.querySelector(".viewport, .studio-shell, body")?.appendChild(dock);
    }

    dock.style.display = "flex";
    const { timelineWidth } = applyTimelineMetrics(dock);

    const ticksHtml = Array.from({ length: Math.floor(state.duration) + 1 }, (_, sec) => {
      const left = sec * state.pxPerSec;
      const isMajor = sec % 5 === 0;
      return `
        <div class="vid-tl-tick ${isMajor ? "vid-tl-tick--major" : ""}" style="left:${left}px;">
          ${sec % 2 === 0 ? `<span class="vid-tl-tick-label">${sec}s</span>` : ""}
        </div>
      `;
    }).join("");

    let tracksBodyHtml = "";
    if (state.submode === "clipe") {
      const tracks = [
        { id: "V2", name: "V2 · Texto", modClass: "vid-tl-track--v2", clipClass: "vid-tl-clip--v2" },
        { id: "V1", name: "V1 · Vídeo", modClass: "vid-tl-track--v1", clipClass: "vid-tl-clip--v1" },
        { id: "A1", name: "A1 · Áudio", modClass: "vid-tl-track--a1", clipClass: "vid-tl-clip--a1" },
      ];
      tracksBodyHtml = tracks
        .map((tr) => {
          const trackClips = state.clipe.clips.filter((c) => c.track === tr.id);
          const clipsHtml = trackClips
            .map((clip) => {
              const left = Math.round(clip.start * state.pxPerSec);
              const width = Math.max(24, Math.round(clip.duration * state.pxPerSec));
              const isSel = clip.id === state.clipe.selectedClipId;
              return `
                <div data-tl-clip="${clip.id}" class="vid-tl-clip ${tr.clipClass} ${isSel ? "is-selected" : ""}" style="left:${left}px;width:${width}px;">
                  ${clip.label}
                </div>
              `;
            })
            .join("");
          return `
            <div class="vid-tl-track ${tr.modClass}">
              <div class="vid-tl-track-label">${tr.name}</div>
              <div class="vid-tl-track-lane">${clipsHtml}</div>
            </div>
          `;
        })
        .join("");
    } else if (state.submode === "animation") {
      const mTracks = [
        { name: "SVG · Layer", label: `SVG (${state.animation.shapeMode.toUpperCase()})`, dur: 24, clipClass: "vid-tl-clip--sage" },
        { name: "CSS · @key", label: `@keyframes (${state.animation.presetCss})`, dur: 24, clipClass: "vid-tl-clip--dark" },
        { name: "JS · Engine", label: `animate(t) · ${state.animation.presetJs}`, dur: 24, clipClass: "vid-tl-clip--light" },
      ];
      tracksBodyHtml = mTracks
        .map(
          (tr) => `
          <div class="vid-tl-track">
            <div class="vid-tl-track-label">${tr.name}</div>
            <div class="vid-tl-track-lane">
              <div class="vid-tl-clip ${tr.clipClass}" style="left:0;width:${tr.dur * state.pxPerSec}px;">
                ${tr.label} · Inline Ativo
              </div>
            </div>
          </div>
        `
        )
        .join("");
    } else {
      const aTracks = [
        {
          name: "A1 · Master",
          label: `${state.audio.fileName} (${state.audio.muted ? "MUTE" : `${state.audio.volume}%`})`,
          clipClass: "vid-tl-clip--dark",
        },
        {
          name: "A2 · Camadas",
          label: `${state.audio.tracks} faixa(s) · Pan ${state.audio.pan}`,
          clipClass: "vid-tl-clip--sage",
        },
        {
          name: "FX · EQ/Fade",
          label: `EQ ${state.audio.eqPreset.toUpperCase()} · FadeIn ${state.audio.fadeIn ? "ON" : "OFF"} · FadeOut ${state.audio.fadeOut ? "ON" : "OFF"}`,
          clipClass: "vid-tl-clip--light",
        },
      ];
      tracksBodyHtml = aTracks
        .map(
          (tr) => `
          <div class="vid-tl-track">
            <div class="vid-tl-track-label">${tr.name}</div>
            <div class="vid-tl-track-lane">
              <div class="vid-tl-clip ${tr.clipClass}" style="left:0;width:${24 * state.pxPerSec}px;">
                ${tr.label}
              </div>
            </div>
          </div>
        `
        )
        .join("");
    }

    const modeBadge =
      state.submode === "clipe"
        ? `CLIPE · ${state.clipe.aspectRatio}`
        : state.submode === "animation"
        ? "ANIMATION · SVG/CSS/JS"
        : "AUDIO · WAV/MP3/OGG";

    dock.innerHTML = `
      <div class="vid-tl-header">
        <div class="vid-tl-transport">
          <button type="button" id="tl-btn-start" class="vid-tl-btn" title="Início (00:00)">⏮</button>
          <button type="button" id="tl-btn-play" class="vid-tl-btn vid-tl-btn--play" title="Reproduzir / Pausar">${state.isPlaying ? "❚❚ PAUSE" : "▶ PLAY"}</button>
          ${
            state.submode === "clipe"
              ? `<button type="button" id="tl-btn-split" class="vid-tl-btn">✂ Cortar</button>`
              : state.submode === "animation"
              ? `<button type="button" id="tl-btn-code" class="vid-tl-btn">&lt;/&gt; Inline</button>`
              : `<button type="button" id="tl-btn-audio" class="vid-tl-btn">+ WAV/MP3/OGG</button>`
          }
        </div>
        <div class="vid-tl-meta">
          <span class="vid-tl-badge">${modeBadge}</span>
          <span id="tl-timecode" class="vid-tl-timecode">${formatTimecode(state.playhead)}</span>
        </div>
      </div>

      <div id="tl-scroll-area" class="vid-tl-scroll">
        <div class="vid-tl-canvas">
          <div id="tl-ruler" class="vid-tl-ruler">${ticksHtml}</div>
          ${tracksBodyHtml}
          <div id="tl-playhead" class="vid-tl-playhead"></div>
        </div>
      </div>
    `;

    dock.querySelector("#tl-btn-play")?.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });

    dock.querySelector("#tl-btn-start")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.playhead = 0;
      updateTimelinePlayheadUI();
      syncWithCore();
    });

    dock.querySelector("#tl-btn-split")?.addEventListener("click", (e) => {
      e.stopPropagation();
      splitClipAtPlayhead();
    });

    dock.querySelector("#tl-btn-code")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.animation.inlineOpen = !state.animation.inlineOpen;
      renderAnimationInlinePanel();
    });

    dock.querySelector("#tl-btn-audio")?.addEventListener("click", (e) => {
      e.stopPropagation();
      selectVariant("importAudioFile");
    });

    const ruler = dock.querySelector("#tl-ruler");
    if (ruler) {
      const scrub = (clientX) => {
        const rect = ruler.getBoundingClientRect();
        const x = Math.max(0, Math.min(timelineWidth, clientX - rect.left));
        state.playhead = +(x / state.pxPerSec).toFixed(2);
        updateTimelinePlayheadUI();
        syncWithCore();
      };
      ruler.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        scrub(e.clientX);
        const onMove = (ev) => scrub(ev.clientX);
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
    }

    dock.querySelectorAll("[data-tl-clip]").forEach((el) => {
      el.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        state.clipe.selectedClipId = el.dataset.tlClip;
        const clip = getSelectedClip();
        if (!clip) return;
        const startX = e.clientX;
        const origStart = clip.start;
        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          clip.start = Math.max(0, +(origStart + dx / state.pxPerSec).toFixed(2));
          el.style.left = `${Math.round(clip.start * state.pxPerSec)}px`;
          syncWithCore();
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          renderTimelineDock();
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
    });
  }

  function updateTimelinePlayheadUI() {
    const dock = document.getElementById("filmcraft-timeline");
    const tc = document.getElementById("tl-timecode");
    if (dock) {
      dock.style.setProperty("--tl-playhead-x", `${Math.round(state.playhead * state.pxPerSec)}px`);
    }
    if (tc) tc.textContent = formatTimecode(state.playhead);
  }

  function renderAllVideoBars() {
    renderTopRightSubmodes();
    renderLeftPrimaryBar();
    renderSecondaryRightBar();
    renderAnimationInlinePanel();
    renderTimelineDock();
  }

  function hideVideoOnlyUI() {
    state.isPlaying = false;
    state.animation.inlineOpen = false;
    const leftBar = document.querySelector(".hud-left");
    const videoTopRight = document.getElementById("video-hud-top-right");
    const vectorTopRight = document.querySelector(".hud-top-right:not(#video-hud-top-right)");
    const dock = document.getElementById("filmcraft-timeline");
    const inline = document.getElementById("animation-inline-editor");
    if (leftBar) leftBar.classList.remove("is-video-carousel");
    if (videoTopRight) videoTopRight.style.display = "none";
    if (vectorTopRight && CORE()?.state?.activeArea === "vector") {
      vectorTopRight.style.display = "inline-flex";
    }
    if (dock) dock.style.display = "none";
    if (inline) inline.classList.remove("is-open");
  }

  function renderClipeStage(ctx) {
    const t = state.playhead;
    const ar = state.clipe.aspectRatio;
    const frameW = ar === "9:16" ? 200 : ar === "1:1" ? 280 : 390;
    const frameH = ar === "9:16" ? 320 : ar === "1:1" ? 280 : 215;

    ctx.save();
    ctx.fillStyle = "#1c1717";
    ctx.fillRect(-frameW / 2, -frameH / 2 - 48, frameW, frameH);
    ctx.beginPath();
    ctx.rect(-frameW / 2, -frameH / 2 - 48, frameW, frameH);
    ctx.clip();

    if (state.clipe.lut === "warm") ctx.filter = "sepia(0.28) contrast(1.06)";
    else if (state.clipe.lut === "sage") ctx.filter = "hue-rotate(18deg) saturate(0.85)";
    else if (state.clipe.lut === "mono") ctx.filter = "grayscale(1) contrast(1.25)";

    const v1Clip = state.clipe.clips.find((c) => c.track === "V1" && t >= c.start && t <= c.start + c.duration);
    if (v1Clip) {
      const localT = t - v1Clip.start;
      let sc = v1Clip.scale || 1;
      if (v1Clip.keyframes?.length >= 2) {
        const k0 = v1Clip.keyframes[0], k1 = v1Clip.keyframes[v1Clip.keyframes.length - 1];
        sc = k0.scale + (k1.scale - k0.scale) * Math.min(1, localT / Math.max(0.1, v1Clip.duration));
      }
      ctx.save();
      ctx.translate(v1Clip.x || 0, (v1Clip.y || 0) - 48);
      ctx.rotate(((v1Clip.rotation || 0) * Math.PI) / 180);
      ctx.transform(1, Math.tan(((v1Clip.skew || 0) * Math.PI) / 180), 0, 1, 0, 0);
      const sceneScaleX = v1Clip.width ? v1Clip.width / frameW : 1;
      const sceneScaleY = v1Clip.height ? v1Clip.height / frameH : 1;
      ctx.scale(sc * sceneScaleX * (v1Clip.flipH ? -1 : 1), sc * sceneScaleY * (v1Clip.flipV ? -1 : 1));
      const grad = ctx.createLinearGradient(-frameW / 2, -frameH / 2, frameW / 2, frameH / 2);
      grad.addColorStop(0, v1Clip.bg || "#84987E");
      grad.addColorStop(1, v1Clip.accent || "#CEC8B8");
      ctx.fillStyle = grad;
      ctx.fillRect(-frameW / 2, -frameH / 2, frameW, frameH);
      ctx.restore();
    }

    ctx.filter = "none";

    const selectedV2Clip = getSelectedClip();
    const v2Clip = selectedV2Clip?.track === "V2" && t >= selectedV2Clip.start && t <= selectedV2Clip.start + selectedV2Clip.duration
      ? selectedV2Clip
      : state.clipe.clips.find((c) => c.track === "V2" && t >= c.start && t <= c.start + c.duration);
    if (v2Clip) {
      ctx.save();
      ctx.translate(v2Clip.x || 0, (v2Clip.y || 0) - 48);
      ctx.rotate(((v2Clip.rotation || 0) * Math.PI) / 180);
      ctx.transform(1, Math.tan(((v2Clip.skew || 0) * Math.PI) / 180), 0, 1, 0, 0);
      const naturalWidth = Math.max(1, String(v2Clip.text || "").length * (v2Clip.fontSize || 14) * 0.6);
      const naturalHeight = Math.max(1, (v2Clip.fontSize || 14) * 1.25);
      const scaleX = v2Clip.width ? v2Clip.width / naturalWidth : 1;
      const scaleY = v2Clip.height ? v2Clip.height / naturalHeight : 1;
      ctx.scale(scaleX * (v2Clip.flipH ? -1 : 1), scaleY * (v2Clip.flipV ? -1 : 1));
      ctx.fillStyle = v2Clip.color || "#f5f0e6";
      ctx.font = `700 ${v2Clip.fontSize || 14}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      if (v2Clip.strokeColor) {
        ctx.strokeStyle = v2Clip.strokeColor;
        ctx.lineWidth = v2Clip.strokeWidth || 1;
        ctx.setLineDash(v2Clip.strokeStyle === "dash" ? [6, 4] : v2Clip.strokeStyle === "dot" ? [1.5, 4.5] : []);
        ctx.strokeText(v2Clip.text, 0, v2Clip.style === "lower" ? frameH / 2 - 24 : 0);
        ctx.setLineDash([]);
      }
      ctx.fillText(v2Clip.text, 0, v2Clip.style === "lower" ? frameH / 2 - 24 : 0);
      ctx.restore();
    }

    ctx.restore();
    ctx.save();
    ctx.strokeStyle = "rgba(61, 45, 45, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-frameW / 2, -frameH / 2 - 48, frameW, frameH);
    ctx.fillStyle = "rgba(61, 45, 45, 0.78)";
    ctx.font = "600 10px monospace";
    ctx.fillText(`CLIPE · ${formatTimecode(t)} · ${ar}`, -frameW / 2, -frameH / 2 - 54);
    ctx.restore();
  }

  function renderAnimationStage(ctx) {
    const t = state.playhead;
    const stageW = 360, stageH = 230;

    ctx.save();
    ctx.strokeStyle = "rgba(61, 45, 45, 0.45)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-stageW / 2, -stageH / 2 - 48, stageW, stageH);

    let dy = 0, rot = 0, sc = 1;
    const amplitude = Number(state.animation.amplitude) || 24;
    if (state.animation.presetCss === "pulse") sc = 1 + Math.sin(t * 3) * (amplitude / 500);
    else if (state.animation.presetCss === "rotate") rot = t * 0.9;
    else if (state.animation.presetCss === "float") dy = Math.sin(t * 2.8) * amplitude * 0.6;

    if (state.animation.presetJs === "spring") dy += Math.cos(t * 4.2) * amplitude / 3;
    else if (state.animation.presetJs === "orbit") {
      dy += Math.sin(t * 2.2) * 16;
      rot += Math.cos(t * 2.2) * 0.25;
    }

    if (typeof state.animation.customFn === "function") {
      try {
        const res = state.animation.customFn(t, state.animation);
        if (res && typeof res === "object") {
          if (typeof res.y === "number") dy = res.y;
          if (typeof res.rotation === "number") rot = res.rotation;
          if (typeof res.scale === "number") sc = res.scale;
        }
      } catch (_) {}
    }

    ctx.save();
    ctx.translate(0, -48 + dy);
    ctx.rotate(rot);
    ctx.scale(sc, sc);

    if (state.animation.svgImage) {
      ctx.drawImage(state.animation.svgImage, -85, -85, 170, 170);
    } else {
      ctx.fillStyle = "rgba(132, 152, 126, 0.35)";
      ctx.strokeStyle = "#3d2d2d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = "#3d2d2d";
    ctx.font = "600 10px monospace";
    ctx.fillText(`ANIMATION STAGE · SVG + CSS (${state.animation.presetCss}) + JS (${state.animation.presetJs})`, -stageW / 2, -stageH / 2 - 54);
    ctx.restore();
  }

  function renderAudioStage(ctx) {
    const stageW = 360, stageH = 230;
    const topY = -stageH / 2 - 48;
    const { fileName, tracks, muted, volume, pan, fadeIn, fadeOut, eqPreset, cuts, peaks } = state.audio;
    const gain = muted ? 0 : volume / 100;
    const progress = Math.max(0, Math.min(1, state.playhead / Math.max(1, state.duration)));

    ctx.save();
    ctx.fillStyle = "rgba(28, 23, 23, 0.92)";
    ctx.fillRect(-stageW / 2, topY, stageW, stageH);

    ctx.strokeStyle = "rgba(206, 200, 184, 0.35)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-stageW / 2, topY, stageW, stageH);

    const midY = topY + stageH / 2 + 8;
    ctx.strokeStyle = "rgba(206, 200, 184, 0.14)";
    ctx.lineWidth = 1;
    [-54, 0, 54].forEach((offset) => {
      ctx.beginPath();
      ctx.moveTo(-stageW / 2 + 16, midY + offset);
      ctx.lineTo(stageW / 2 - 16, midY + offset);
      ctx.stroke();
    });

    const waveW = stageW - 36;
    const barStep = waveW / peaks.length;
    const barW = Math.max(2, barStep - 1.5);

    peaks.forEach((p, idx) => {
      let env = gain;
      const normX = idx / Math.max(1, peaks.length - 1);
      if (fadeIn && normX < 0.2) env *= normX / 0.2;
      if (fadeOut && normX > 0.8) env *= (1 - normX) / 0.2;

      const eqBoost =
        eqPreset === "voice"
          ? normX > 0.25 && normX < 0.75 ? 1.15 : 0.85
          : eqPreset === "warm"
          ? normX < 0.45 ? 1.18 : 0.82
          : 1;

      const amp = Math.max(3, Math.min(stageH * 0.38, p * env * eqBoost * (stageH * 0.34)));
      const x = -stageW / 2 + 18 + idx * barStep;
      ctx.fillStyle = normX <= progress ? "#84987E" : "rgba(206, 200, 184, 0.52)";
      ctx.fillRect(x, midY - amp, barW, amp * 2);
    });

    cuts.forEach((cutSec) => {
      const cutRatio = Math.max(0, Math.min(1, cutSec / Math.max(1, state.duration)));
      const cutX = -stageW / 2 + 18 + cutRatio * waveW;
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cutX, topY + 28);
      ctx.lineTo(cutX, topY + stageH - 14);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    const cursorX = -stageW / 2 + 18 + progress * waveW;
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cursorX, topY + 26);
    ctx.lineTo(cursorX, topY + stageH - 14);
    ctx.stroke();

    ctx.fillStyle = "rgba(206, 200, 184, 0.78)";
    ctx.font = "600 9px monospace";
    ctx.fillText(
      `FAIXAS: ${tracks}  |  PAN: ${pan === 0 ? "CENTRO" : pan < 0 ? `L ${Math.abs(pan)}` : `R ${pan}`}  |  EQ: ${eqPreset.toUpperCase()}`,
      -stageW / 2 + 16,
      topY + 18
    );

    ctx.fillStyle = "#3d2d2d";
    ctx.font = "600 10px monospace";
    ctx.fillText(
      `AUDIO WORKSPACE · ${fileName} · ${muted ? "MUTE" : `${volume}%`}`,
      -stageW / 2,
      topY - 6
    );
    ctx.restore();
  }

  function renderActiveStage(ctx) {
    if (state.submode === "animation") renderAnimationStage(ctx);
    else if (state.submode === "audio") renderAudioStage(ctx);
    else renderClipeStage(ctx);
  }

  function handlePointerDown() {}
  function handlePointerMove() {}
  function handlePointerUp() {}

  const moduleApi = {
    onGlobalSelection(mode, color) {
      if (mode === "text") {
        const title = state.clipe.clips.find((clip) => clip.type === "title");
        if (title) state.clipe.selectedClipId = title.id;
        else state.clipe.selectedClipId = null;
        return Boolean(title);
      }
      if (mode === "color") {
        const clip = state.clipe.clips.find((item) =>
          [item.color, item.strokeColor, item.bg, item.accent].some((value) =>
            typeof value === "string" && value.toLowerCase() === String(color).toLowerCase()
          )
        );
        if (clip) state.clipe.selectedClipId = clip.id;
        else state.clipe.selectedClipId = null;
        return Boolean(clip);
      }
      if (mode === "locked") {
        state.clipe.selectedClipId = null;
        return false;
      }
      if (["object", "all", "unlocked", "shapes"].includes(mode) && !state.clipe.selectedClipId) {
        state.clipe.selectedClipId = state.clipe.clips[0]?.id || null;
      }
      return true;
    },
    getGlobalSelectionBounds() {
      const clip = getSelectedClip(false);
      if (!clip) return null;
      if (clip.type !== "title") {
        const frameW = state.clipe.aspectRatio === "9:16" ? 200 : state.clipe.aspectRatio === "1:1" ? 280 : 390;
        const frameH = state.clipe.aspectRatio === "9:16" ? 320 : state.clipe.aspectRatio === "1:1" ? 280 : 215;
        return {
          x: clip.x || 0,
          y: clip.y || 0,
          width: clip.width || frameW,
          height: clip.height || frameH,
          rotation: clip.rotation || 0,
          skew: clip.skew || 0,
        };
      }
      const fontSize = clip.fontSize || 14;
      return {
        x: clip.x || 0,
        y: clip.y || 0,
        width: clip.width || Math.max(1, String(clip.text || "").length * fontSize * 0.6),
        height: clip.height || Math.max(1, fontSize * 1.25),
        rotation: clip.rotation || 0,
        skew: clip.skew || 0,
      };
    },
    onGlobalText(text, fontSize) {
      if (state.submode !== "clipe") return false;
      const cleanText = String(text || "Texto").trim().slice(0, 120) || "Texto";
      const title = {
        id: `clip-t-${Date.now().toString(36)}`,
        track: "V2",
        type: "title",
        label: `TÍTULO · ${cleanText.slice(0, 14)}`,
        text: cleanText,
        subtext: "",
        style: "center",
        start: +state.playhead.toFixed(2),
        duration: 5,
        scale: 1,
        fontSize: Math.max(8, Math.min(240, Number(fontSize) || 24)),
        transition: "dissolve",
      };
      state.clipe.clips.push(title);
      state.clipe.selectedClipId = title.id;
      renderTimelineDock();
      syncWithCore();
      return true;
    },
    onGlobalAdjust(operation) {
      const clip = getSelectedClip(false);
      if (!clip) return false;
      const frameW = state.clipe.aspectRatio === "9:16" ? 200 : state.clipe.aspectRatio === "1:1" ? 280 : 390;
      const frameH = state.clipe.aspectRatio === "9:16" ? 320 : state.clipe.aspectRatio === "1:1" ? 280 : 215;
      const width = clip.width || (clip.type === "title" ? Math.max(1, String(clip.text || "").length * (clip.fontSize || 14) * 0.6) : frameW);
      const height = clip.height || (clip.type === "title" ? Math.max(1, (clip.fontSize || 14) * 1.25) : frameH);
      if (operation === "align-left") clip.x = -frameW / 2 + width / 2;
      else if (operation === "align-center-h") clip.x = 0;
      else if (operation === "align-right") clip.x = frameW / 2 - width / 2;
      else if (operation === "align-top") clip.y = -frameH / 2 + height / 2;
      else if (operation === "align-center-v") clip.y = 0;
      else if (operation === "align-bottom") clip.y = frameH / 2 - height / 2;
      else if (operation === "rotate-cw") clip.rotation = ((clip.rotation || 0) + 90) % 360;
      else if (operation === "rotate-ccw") clip.rotation = (((clip.rotation || 0) - 90) % 360 + 360) % 360;
      else if (operation === "flip-h") clip.flipH = !clip.flipH;
      else if (operation === "flip-v") clip.flipV = !clip.flipV;
      else if (operation === "flip-center") {
        clip.x = 0;
        clip.y = 0;
      } else return false;
      syncWithCore();
      return true;
    },
    onGlobalTransform(next, previous) {
      const clip = getSelectedClip(false);
      if (!clip) return false;
      const scale = Math.sqrt(Math.abs(
        (next.width / Math.max(1, previous.width)) * (next.height / Math.max(1, previous.height))
      ));
      clip.x = next.x;
      clip.y = next.y;
      clip.width = next.width;
      clip.height = next.height;
      clip.rotation = next.rotation;
      clip.skew = next.skew;
      if (clip.type === "title") clip.fontSize = Math.max(8, (clip.fontSize || 14) * scale);
      syncWithCore();
      return true;
    },
    onGlobalToolStyleChange(property, value, { target } = {}) {
      const clip = getSelectedClip(false);
      if (!clip) return false;
      if (property === "fontSize" && clip.type === "title") clip.fontSize = value;
      else if (property === "color") {
        if (clip.type === "title" && target === "stroke") clip.strokeColor = value;
        else if (clip.type === "title") clip.color = value;
        else if (target === "stroke") clip.accent = value;
        else clip.bg = value;
      } else if (clip.type === "title" && property === "strokeWidth") clip.strokeWidth = value;
      else if (clip.type === "title" && property === "strokeStyle") clip.strokeStyle = value;
      else return false;
      syncWithCore();
      return true;
    },
    onActivate() {
      state.submode = CORE()?.state?.activeStageByArea?.video || "clipe";
      if (!state.clipe.selectedClipId && CORE()?.state?.globalSelectionMode === "object") {
        state.clipe.selectedClipId = state.clipe.clips[0]?.id || null;
      }
      renderAllVideoBars();
      syncWithCore();
    },
    onDeactivate() {
      hideVideoOnlyUI();
    },
    renderBars: renderAllVideoBars,
    serializeDocument() {
      return JSON.parse(JSON.stringify(state, (key, value) => {
        if (
          typeof value === "function" ||
          ["videoEl", "audioEl", "image", "svgImage", "customFn", "rafId", "lastFrameTs"].includes(key)
        ) {
          return undefined;
        }
        return value;
      }));
    },
    loadDocument(snapshot) {
      if (!snapshot || typeof snapshot !== "object") return;
      Object.assign(state, snapshot);
      state.submode = CORE()?.state?.activeStageByArea?.video || "clipe";
      renderAllVideoBars();
      renderTimelineDock();
      syncWithCore();
    },
    onToolParameterChange(parameter, value) {
      if (parameter === "duration") {
        const clip = getSelectedClip();
        if (clip) {
          clip.duration = value;
          state.duration = Math.max(state.duration, clip.start + value);
        }
        renderTimelineDock();
      } else if (parameter === "fps") {
        CORE()?.state && (CORE().state.timeline.fps = value);
      } else if (parameter === "animationAmplitude") {
        state.animation.amplitude = value;
      } else if (parameter === "audioVolume") {
        state.audio.volume = value;
        renderTimelineDock();
      } else if (parameter === "audioPan") {
        state.audio.pan = value;
        renderTimelineDock();
      }
      syncWithCore();
    },
    renderNode(node, bCtx) {
      const w = bCtx.canvas.width, h = bCtx.canvas.height;
      bCtx.clearRect(0, 0, w, h);
      bCtx.save();
      bCtx.translate(w / 2, h / 2);
      renderActiveStage(bCtx);
      bCtx.restore();
    },
    render(ctx, width, height) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      renderActiveStage(ctx);
      ctx.restore();
    },
    onMouseDown: handlePointerDown,
    onMouseMove: handlePointerMove,
    onMouseUp: handlePointerUp,
  };

  window.RoblesCore?.registerModule?.("video", moduleApi);
  window.RoblesStudio?.registerModule?.("video", moduleApi);

  window.RoblesCore?.on?.("area:changed", (area) => {
    if (area === "video") {
      state.submode = window.RoblesCore?.state?.activeStageByArea?.video || "clipe";
      renderAllVideoBars();
    } else {
      hideVideoOnlyUI();
    }
  });

  window.RoblesCore?.on?.("stage:changed", ({ area, stage }) => {
    if (area !== "video" || !TOOL_FAMILIES_BY_SUBMODE[stage]) return;
    state.submode = stage;
    renderAllVideoBars();
  });

  if (window.RoblesCore?.state?.activeArea === "video") {
    state.submode = window.RoblesCore?.state?.activeStageByArea?.video || "clipe";
    renderAllVideoBars();
  }
})();
