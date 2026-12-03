(() => {
  const Toolbar = window.RoblesGlobalToolbar;
  if (!Toolbar) throw new Error("A infraestrutura das barras globais não foi carregada.");

  const TEXT_STYLES = ["[Sem Estilo]", "Título", "Subtítulo", "Corpo"];
  const FONT_FAMILIES = ["Arial", "Helvetica Neue", "Inter", "Georgia", "Times New Roman", "Courier New"];
  const FONT_WEIGHTS = [
    { id: "300", label: "Leve" },
    { id: "400", label: "Regular" },
    { id: "500", label: "Médio" },
    { id: "600", label: "Seminegrito" },
    { id: "700", label: "Negrito" },
    { id: "800", label: "Extranegrito" },
  ];
  const ALIGNS = ["left", "center", "right", "justify"];
  const LISTS = ["bullet", "number", "roman", "alpha"];
  const FRAME_ALIGNS = ["top", "middle", "bottom", "justify"];

  function fmtPt(v) {
    const n = Number(v) || 0;
    return `${String(Math.round(n * 10) / 10).replace(".", ",")} pt`;
  }

  function fmtMm(v) {
    const n = Number(v) || 0;
    return `${String(Math.round(n * 10) / 10).replace(".", ",")} mm`;
  }

  function getState(Core) {
    const s = Core.state.globalToolSettings || (Core.state.globalToolSettings = {});
    return {
      textStyle: s.textStyle || "[Sem Estilo]",
      fontFamily: s.fontFamily || "Arial",
      fontWeight: String(s.fontWeight || "700"),
      fontSize: Number.isFinite(Number(s.textSize)) ? Number(s.textSize) : 6.3,
      bold: s.fontBold ?? true,
      italic: Boolean(s.fontItalic),
      underline: Boolean(s.fontUnderline),
      strike: Boolean(s.fontStrike),
      align: s.textAlign || "center",
      listType: s.textListType || null,
      indentMm: Number.isFinite(Number(s.textIndentMm)) ? Number(s.textIndentMm) : 0,
      leadingPt: Number.isFinite(Number(s.leadingPt)) ? Number(s.leadingPt) : 7.2,
      smallCaps: Boolean(s.smallCaps),
      baselineGrid: s.baselineGrid ?? true,
      frameStrokePt: Number.isFinite(Number(s.frameStrokePt)) ? Number(s.frameStrokePt) : 0,
      columns: Math.max(1, Number(s.textColumns) || 1),
      frameAlign: s.frameAlign || "top",
      textColor: s.fillColor || s.textColor || "#3F3F37",
      strokeColor: s.strokeColor || "#3F3F37",
      detailOpen: s.typographyDetail || null,
    };
  }

  const chevronSvg = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>`;

  Toolbar.registerPanel("5f-typography", {
    render({ Core, getGlobalColor, normalizeHex }) {
      const st = getState(Core);
      const fillHex =
        (typeof normalizeHex === "function" &&
          typeof getGlobalColor === "function" &&
          normalizeHex(getGlobalColor("fill"))) ||
        st.textColor;
      const strokeHex =
        (typeof normalizeHex === "function" &&
          typeof getGlobalColor === "function" &&
          normalizeHex(getGlobalColor("stroke"))) ||
        st.strokeColor;

      return `
        <div class="rtypo-vpanel" data-typo-panel>
          <!-- Estilo -->
          <div class="rtypo-vrow">
            <select class="rtypo-vselect full" data-typo-style aria-label="Estilo de texto">
              ${TEXT_STYLES.map((x) => `<option value="${x}" ${st.textStyle === x ? "selected" : ""}>${x}</option>`).join("")}
            </select>
            <button type="button" class="rtypo-vchevron" data-typo-detail="style" title="Detalhes do estilo">${chevronSvg}</button>
          </div>

          <!-- Família + Cor -->
          <div class="rtypo-vrow">
            <select class="rtypo-vselect full" data-typo-font aria-label="Fonte">
              ${FONT_FAMILIES.map((f) => `<option value="${f}" ${st.fontFamily === f ? "selected" : ""}>${f}</option>`).join("")}
            </select>
            <button type="button" class="rtypo-vcolor-box" data-typo-open-color title="Cor" style="--t-color:${fillHex}"></button>
          </div>

          <!-- Peso + Tamanho -->
          <div class="rtypo-vrow">
            <select class="rtypo-vselect grow" data-typo-weight aria-label="Peso da fonte">
              ${FONT_WEIGHTS.map((w) => `<option value="${w.id}" ${st.fontWeight === w.id ? "selected" : ""}>${w.label}</option>`).join("")}
            </select>
            <div class="rtypo-vstepper">
              <button type="button" data-typo-step="size:-1" title="Diminuir tamanho">−</button>
              <span class="rtypo-vval" data-typo-size-val>${fmtPt(st.fontSize)}</span>
              <button type="button" data-typo-step="size:1" title="Aumentar tamanho">+</button>
            </div>
          </div>

          <!-- B / I / U / S -->
          <div class="rtypo-vrow">
            <div class="rtypo-vgrid4">
              <button type="button" class="rtypo-vbtn b ${st.bold ? "is-active" : ""}" data-typo-toggle="bold" title="Negrito">B</button>
              <button type="button" class="rtypo-vbtn i ${st.italic ? "is-active" : ""}" data-typo-toggle="italic" title="Itálico">I</button>
              <button type="button" class="rtypo-vbtn u ${st.underline ? "is-active" : ""}" data-typo-toggle="underline" title="Sublinhado">U</button>
              <button type="button" class="rtypo-vbtn s ${st.strike ? "is-active" : ""}" data-typo-toggle="strike" title="Riscado">S</button>
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="deco" title="Detalhes de decoração">${chevronSvg}</button>
          </div>

          <!-- Alinhamento -->
          <div class="rtypo-vrow">
            <div class="rtypo-vgrid4">
              ${ALIGNS.map((a) => `
                <button type="button" class="rtypo-vbtn ${st.align === a ? "is-active" : ""}" data-typo-align="${a}" title="Alinhar ${a}">
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                    <line x1="3" y1="5" x2="17" y2="5"/>
                    <line x1="3" y1="9" x2="${a === "center" ? "14" : a === "right" ? "17" : "13"}" y2="9"/>
                    <line x1="3" y1="13" x2="17" y2="13"/>
                    <line x1="3" y1="17" x2="${a === "center" ? "13" : a === "right" ? "17" : "11"}" y2="17"/>
                  </svg>
                </button>
              `).join("")}
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="align" title="Detalhes de alinhamento">${chevronSvg}</button>
          </div>

          <!-- Listas -->
          <div class="rtypo-vrow">
            <div class="rtypo-vgrid4">
              ${LISTS.map((l, idx) => `
                <button type="button" class="rtypo-vbtn ${st.listType === l ? "is-active" : ""}" data-typo-list="${l}" title="Lista ${l}">
                  ${idx === 0
                    ? `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="10" r="1" fill="currentColor"/><circle cx="4" cy="14" r="1" fill="currentColor"/><line x1="8" y1="6" x2="17" y2="6"/><line x1="8" y1="10" x2="17" y2="10"/><line x1="8" y1="14" x2="17" y2="14"/></svg>`
                    : `<span class="rtypo-vlist-badge">${idx === 1 ? "1·2·3" : idx === 2 ? "i·ii" : "a·b·c"}</span>`
                  }
                </button>
              `).join("")}
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="list" title="Detalhes de lista">${chevronSvg}</button>
          </div>

          <!-- Recuo -->
          <div class="rtypo-vrow">
            <div class="rtypo-vpair2">
              <button type="button" class="rtypo-vbtn" data-typo-indent="-2" title="Diminuir recuo">⇤</button>
              <button type="button" class="rtypo-vbtn" data-typo-indent="2" title="Aumentar recuo">⇥</button>
            </div>
            <div class="rtypo-vstepper">
              <button type="button" data-typo-step="indent:-1" title="Diminuir mm">−</button>
              <span class="rtypo-vval" data-typo-indent-val>${fmtMm(st.indentMm)}</span>
              <button type="button" data-typo-step="indent:1" title="Aumentar mm">+</button>
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="indent" title="Detalhes de recuo">${chevronSvg}</button>
          </div>

          <!-- Entrelinhamento -->
          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Entrelinhamento</span>
            <div class="rtypo-vstepper">
              <button type="button" data-typo-step="leading:-0.5" title="Diminuir entrelinhamento">−</button>
              <span class="rtypo-vval" data-typo-leading-val>${fmtPt(st.leadingPt)}</span>
              <button type="button" data-typo-step="leading:0.5" title="Aumentar entrelinhamento">+</button>
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="leading" title="Detalhes de entrelinhamento">${chevronSvg}</button>
          </div>

          <div class="rtypo-vdivider"></div>

          <!-- Capitulares -->
          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Capitulares</span>
            <button type="button" class="rtypo-vswitch ${st.smallCaps ? "is-on" : ""}" data-typo-switch="smallCaps" aria-pressed="${st.smallCaps}"><span></span></button>
            <button type="button" class="rtypo-vchevron" data-typo-detail="smallCaps" title="Opções de capitulares">${chevronSvg}</button>
          </div>

          <!-- Grade de linha de base -->
          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Grade de linha de base</span>
            <button type="button" class="rtypo-vswitch ${st.baselineGrid ? "is-on" : ""}" data-typo-switch="baselineGrid" aria-pressed="${st.baselineGrid}"><span></span></button>
            <button type="button" class="rtypo-vchevron" data-typo-detail="baselineGrid" title="Opções de grade de linha de base">${chevronSvg}</button>
          </div>

          <div class="rtypo-vdivider"></div>

          <!-- Quadro de texto -->
          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Quadro de texto</span>
            <button type="button" class="rtypo-vchevron" data-typo-detail="frame" title="Opções do quadro de texto">${chevronSvg}</button>
          </div>

          <div class="rtypo-vrow">
            <button type="button" class="rtypo-vframe-chip" data-typo-frame-clear title="Sem preenchimento" style="--f-col:${fillHex}">
              <svg viewBox="0 0 28 28"><line x1="4" y1="24" x2="24" y2="4" stroke="#2b82ff" stroke-width="2"/></svg>
            </button>
            <button type="button" class="rtypo-vframe-chip" data-typo-frame-fill title="Preenchimento do quadro" style="--f-col:${strokeHex}">
              <span class="inner"></span>
              <svg viewBox="0 0 28 28"><line x1="4" y1="24" x2="24" y2="4" stroke="#2b82ff" stroke-width="2"/></svg>
            </button>
            <input type="range" class="rtypo-vrange" min="0" max="24" step="0.5" value="${st.frameStrokePt}" data-typo-frame-stroke />
            <span class="rtypo-vunit" data-typo-frame-stroke-val>${fmtPt(st.frameStrokePt)}</span>
          </div>

          <!-- Colunas -->
          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Colunas</span>
            <div class="rtypo-vstepper">
              <button type="button" data-typo-step="cols:-1" title="Menos colunas">−</button>
              <span class="rtypo-vval" data-typo-cols-val>${st.columns}</span>
              <button type="button" data-typo-step="cols:1" title="Mais colunas">+</button>
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="cols" title="Detalhes de colunas">${chevronSvg}</button>
          </div>

          <!-- Alinhamento vertical do quadro -->
          <div class="rtypo-vrow">
            <div class="rtypo-vgrid4">
              ${FRAME_ALIGNS.map((fa) => `
                <button type="button" class="rtypo-vbtn ${st.frameAlign === fa ? "is-active" : ""}" data-typo-frame-align="${fa}" title="Alinhar quadro: ${fa}">
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                    <line x1="3" y1="5" x2="17" y2="5"/>
                    <line x1="3" y1="9" x2="14" y2="9"/>
                    <line x1="3" y1="13" x2="16" y2="13"/>
                    <line x1="3" y1="17" x2="12" y2="17"/>
                  </svg>
                </button>
              `).join("")}
            </div>
            <button type="button" class="rtypo-vchevron" data-typo-detail="frameAlign" title="Detalhes do quadro">${chevronSvg}</button>
          </div>

          <div class="rtypo-vdivider"></div>

          <!-- Navegador de glifos + Decorações -->
          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Navegador de glifos</span>
            <button type="button" class="rtypo-vchevron" data-typo-detail="glyphs" title="Abrir navegador de glifos">${chevronSvg}</button>
          </div>

          <div class="rtypo-vrow">
            <span class="rtypo-vlabel">Decorações</span>
            <button type="button" class="rtypo-vchevron" data-typo-detail="decorations" title="Abrir decorações">${chevronSvg}</button>
          </div>

          ${
            st.detailOpen
              ? `
            <div class="rtypo-vdetail">
              <span>Secção: <strong>${st.detailOpen}</strong></span>
            </div>
          `
              : ""
          }

          <div class="rtypo-vdivider"></div>

          <!-- Inserção de texto -->
          <div class="rtypo-vinsert">
            <input type="text" value="Texto" maxlength="120" data-text-value placeholder="Escrever texto..." />
            <button type="button" class="rtypo-vadd-btn" data-add-text>Adicionar texto</button>
          </div>
        </div>
      `;
    },

    mount(panel, { Core, refresh }) {
      const settings = Core.state.globalToolSettings || (Core.state.globalToolSettings = {});

      const emitStyle = (prop, value) => {
        Core.applyGlobalStyle?.(prop, value);
        Core.dispatchCommand?.("typography:style", { [prop]: value });
        Core.emit?.("typography:update", { [prop]: value });
        Core.emit?.("render:request");
      };

      panel.querySelector("[data-typo-style]")?.addEventListener("change", (e) => {
        settings.textStyle = e.target.value;
        emitStyle("textStyle", settings.textStyle);
      });

      panel.querySelector("[data-typo-font]")?.addEventListener("change", (e) => {
        settings.fontFamily = e.target.value;
        emitStyle("fontFamily", settings.fontFamily);
      });

      panel.querySelector("[data-typo-weight]")?.addEventListener("change", (e) => {
        settings.fontWeight = e.target.value;
        settings.fontBold = Number(e.target.value) >= 700;
        emitStyle("fontWeight", settings.fontWeight);
      });

      panel.querySelector("[data-typo-open-color]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelector(".hud-bottom-center [data-bottom-action='3f-color']")?.click();
      });

      panel.querySelectorAll("[data-typo-step]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const [kind, rawDelta] = btn.dataset.typoStep.split(":");
          const delta = Number(rawDelta) || 0;
          if (kind === "size") {
            const next = Math.max(1, Math.min(400, Math.round(((Number(settings.textSize) || 6.3) + delta) * 10) / 10));
            settings.textSize = next;
            const out = panel.querySelector("[data-typo-size-val]");
            if (out) out.textContent = fmtPt(next);
            emitStyle("fontSize", next);
          } else if (kind === "indent") {
            const next = Math.max(0, Math.round(((Number(settings.textIndentMm) || 0) + delta) * 10) / 10);
            settings.textIndentMm = next;
            const out = panel.querySelector("[data-typo-indent-val]");
            if (out) out.textContent = fmtMm(next);
            emitStyle("textIndentMm", next);
          } else if (kind === "leading") {
            const next = Math.max(1, Math.round(((Number(settings.leadingPt) || 7.2) + delta) * 10) / 10);
            settings.leadingPt = next;
            const out = panel.querySelector("[data-typo-leading-val]");
            if (out) out.textContent = fmtPt(next);
            emitStyle("leadingPt", next);
          } else if (kind === "cols") {
            const next = Math.max(1, Math.min(12, (Number(settings.textColumns) || 1) + delta));
            settings.textColumns = next;
            const out = panel.querySelector("[data-typo-cols-val]");
            if (out) out.textContent = String(next);
            emitStyle("textColumns", next);
          }
        });
      });

      panel.querySelectorAll("[data-typo-toggle]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const key = btn.dataset.typoToggle;
          const map = {
            bold: ["fontBold", "fontWeight", "700", "400"],
            italic: ["fontItalic", "fontStyle", "italic", "normal"],
            underline: ["fontUnderline", "textDecoration", "underline", "none"],
            strike: ["fontStrike", "textStrike", true, false],
          };
          const [flagKey, styleKey, onVal, offVal] = map[key];
          settings[flagKey] = !Boolean(settings[flagKey]);
          btn.classList.toggle("is-active", settings[flagKey]);
          emitStyle(styleKey, settings[flagKey] ? onVal : offVal);
        });
      });

      panel.querySelectorAll("[data-typo-align]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const a = btn.dataset.typoAlign;
          settings.textAlign = a;
          panel.querySelectorAll("[data-typo-align]").forEach((b) => b.classList.toggle("is-active", b.dataset.typoAlign === a));
          emitStyle("textAlign", a);
        });
      });

      panel.querySelectorAll("[data-typo-list]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const l = btn.dataset.typoList;
          settings.textListType = settings.textListType === l ? null : l;
          panel.querySelectorAll("[data-typo-list]").forEach((b) => b.classList.toggle("is-active", b.dataset.typoList === settings.textListType));
          emitStyle("listType", settings.textListType);
        });
      });

      panel.querySelectorAll("[data-typo-indent]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const delta = Number(btn.dataset.typoIndent) || 0;
          const next = Math.max(0, Math.round(((Number(settings.textIndentMm) || 0) + delta) * 10) / 10);
          settings.textIndentMm = next;
          const out = panel.querySelector("[data-typo-indent-val]");
          if (out) out.textContent = fmtMm(next);
          emitStyle("textIndentMm", next);
        });
      });

      panel.querySelectorAll("[data-typo-switch]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const key = btn.dataset.typoSwitch;
          settings[key] = !Boolean(settings[key]);
          btn.classList.toggle("is-on", settings[key]);
          btn.setAttribute("aria-pressed", String(settings[key]));
          emitStyle(key, settings[key]);
        });
      });

      const frameRange = panel.querySelector("[data-typo-frame-stroke]");
      frameRange?.addEventListener("input", () => {
        const val = Number(frameRange.value) || 0;
        settings.frameStrokePt = val;
        const out = panel.querySelector("[data-typo-frame-stroke-val]");
        if (out) out.textContent = fmtPt(val);
        emitStyle("frameStrokePt", val);
      });

      panel.querySelectorAll("[data-typo-frame-align]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const fa = btn.dataset.typoFrameAlign;
          settings.frameAlign = fa;
          panel.querySelectorAll("[data-typo-frame-align]").forEach((b) => b.classList.toggle("is-active", b.dataset.typoFrameAlign === fa));
          emitStyle("frameAlign", fa);
        });
      });

      panel.querySelectorAll("[data-typo-detail]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const d = btn.dataset.typoDetail;
          settings.typographyDetail = settings.typographyDetail === d ? null : d;
          refresh?.();
        });
      });

      panel.querySelector("[data-add-text]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const text = panel.querySelector("[data-text-value]")?.value.trim() || "Texto";
        const st = getState(Core);
        Core.dispatchCommand?.("typography", {
          text,
          fontFamily: st.fontFamily,
          fontWeight: st.fontWeight,
          fontSize: st.fontSize,
          textAlign: st.align,
        });
      });
    },
  });
})();
