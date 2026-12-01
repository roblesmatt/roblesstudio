(() => {
  const toolButtonSelector = ".hud-top-left button.tool-btn, .hud-top-right button.tool-btn, .hud-left button.tool-btn, .hud-right button.tool-btn";
  let tooltipId = 0;

  function positionTooltip(button, tooltip) {
    const buttonRect = button.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const width = Math.min(tooltipRect.width || 220, window.innerWidth - 16);
    const height = Math.min(tooltipRect.height || 44, window.innerHeight - 16);
    const margin = 8;
    const gap = 12;
    const toolbar = button.closest(".hud-top-left, .hud-top-right, .hud-left, .hud-right");

    let left;
    let top;
    if (toolbar?.classList.contains("hud-left")) {
      left = buttonRect.right + gap;
      if (left + width > window.innerWidth - margin) left = buttonRect.left - width - gap;
      top = buttonRect.top + (buttonRect.height - height) / 2;
    } else if (toolbar?.classList.contains("hud-right")) {
      left = buttonRect.left - width - gap;
      if (left < margin) left = buttonRect.right + gap;
      top = buttonRect.top + (buttonRect.height - height) / 2;
    } else {
      left = buttonRect.left + (buttonRect.width - width) / 2;
      top = buttonRect.bottom + gap;
      if (top + height > window.innerHeight - margin) top = buttonRect.top - height - gap;
    }

    left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
    top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));
    tooltip.style.left = `${left - buttonRect.left}px`;
    tooltip.style.top = `${top - buttonRect.top}px`;
    tooltip.style.right = "auto";
    tooltip.style.bottom = "auto";
    tooltip.style.transform = "none";
  }

  function bindTooltipPositioning(button, tooltip) {
    const toolbar = button.closest(".hud-top-left, .hud-top-right, .hud-left, .hud-right");
    const show = () => {
      toolbar?.classList.add("has-visible-tooltip");
      positionTooltip(button, tooltip);
      requestAnimationFrame(() => positionTooltip(button, tooltip));
    };
    const hide = () => {
      requestAnimationFrame(() => {
        if (button.matches(":hover") || button.contains(document.activeElement)) return;
        if (!toolbar?.querySelector(".tool-btn:hover") && !toolbar?.contains(document.activeElement)) {
          toolbar?.classList.remove("has-visible-tooltip");
        }
      });
    };

    button.addEventListener("pointerenter", show);
    button.addEventListener("focusin", show);
    button.addEventListener("pointerleave", hide);
    button.addEventListener("focusout", hide);
  }

  function decorateButton(button) {
    if (button.dataset.roblesTooltipReady === "true") return;

    let tooltip = button.querySelector(":scope > .tool-tip");
    const title = button.dataset.tooltipTitle ||
      tooltip?.querySelector(".tool-tip-title")?.textContent?.trim() ||
      button.getAttribute("aria-label") ||
      button.getAttribute("title") ||
      button.textContent.trim();
    if (!title) return;

    const description = button.dataset.tooltipDescription ||
      tooltip?.querySelector(".tool-tip-desc")?.textContent?.trim() ||
      "";
    button.setAttribute("aria-label", title);
    button.removeAttribute("title");

    if (!tooltip) {
      tooltip = document.createElement("span");
      tooltip.className = "tool-tip";
      tooltip.setAttribute("role", "tooltip");

      const body = document.createElement("span");
      body.className = "tool-tip-body";
      const heading = document.createElement("strong");
      heading.className = "tool-tip-title";
      heading.textContent = title;
      body.appendChild(heading);

      const detail = document.createElement("span");
      detail.className = "tool-tip-desc";
      detail.textContent = description;
      body.appendChild(detail);
      tooltip.appendChild(body);
      button.appendChild(tooltip);
    } else {
      tooltip.setAttribute("role", "tooltip");
    }

    if (!tooltip.id) tooltip.id = `robles-tool-tooltip-${++tooltipId}`;
    tooltip.style.left = "0px";
    tooltip.style.top = "0px";
    tooltip.style.right = "auto";
    tooltip.style.bottom = "auto";
    const describedBy = button.getAttribute("aria-describedby")?.split(/\s+/) || [];
    if (!describedBy.includes(tooltip.id)) {
      button.setAttribute("aria-describedby", [...describedBy, tooltip.id].filter(Boolean).join(" "));
    }
    button.dataset.roblesTooltipReady = "true";
    bindTooltipPositioning(button, tooltip);
  }

  function scan(root = document) {
    if (root instanceof Element && root.matches(toolButtonSelector)) decorateButton(root);
    root.querySelectorAll?.(toolButtonSelector).forEach(decorateButton);
  }

  const observer = new MutationObserver((records) => {
    records.forEach((record) => {
      record.addedNodes.forEach((node) => {
        if (node instanceof Element) scan(node);
      });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
  scan();
  window.addEventListener("resize", () => {
    document.querySelectorAll(toolButtonSelector).forEach((button) => {
      if (button.dataset.roblesTooltipReady !== "true") return;
      if (!button.matches(":hover") && !button.contains(document.activeElement)) return;
      const tooltip = button.querySelector(":scope > .tool-tip");
      if (tooltip) positionTooltip(button, tooltip);
    });
  });

  window.RoblesToolPopovers = { refresh: scan };
})();
