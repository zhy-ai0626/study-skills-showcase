(() => {
  const example = document.querySelector("#detail-example");
  if (!example) return;

  const scrollObserver = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const region = target.closest(".preview-scroll");
      if (region.scrollWidth > region.clientWidth || region.scrollHeight > region.clientHeight) {
        region.tabIndex = 0;
      } else {
        region.removeAttribute("tabindex");
      }
    }
  });

  function makeScrollRegion(content, label, className = "") {
    const region = document.createElement("div");
    region.className = `preview-scroll ${className}`.trim();
    region.setAttribute("role", "region");
    region.setAttribute("aria-label", label);
    content.before(region);
    region.append(content);
    scrollObserver.observe(region);
    scrollObserver.observe(content);
    return region;
  }

  for (const table of example.querySelectorAll(".note-table")) {
    makeScrollRegion(table, "预览表格");
  }

  const selector = ".note-preview, .note-code, .flashcard-deck, .quiz-list, .canvas-preview, .reading-stages";
  const previews = example.querySelectorAll(`.example-output > :is(${selector})`);
  previews.forEach((preview, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "example-preview";
    const window = document.createElement("div");
    window.className = "preview-window";
    window.id = `example-preview-${index + 1}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "preview-toggle";
    button.setAttribute("aria-controls", window.id);
    preview.before(wrapper);
    wrapper.append(window, button);
    window.append(preview);

    let expanded = false;
    function update() {
      const long = preview.getBoundingClientRect().height > 560;
      const collapsed = long && !expanded;
      wrapper.classList.toggle("is-collapsed", collapsed);
      button.hidden = !long;
      button.setAttribute("aria-expanded", String(!collapsed));
      button.textContent = collapsed ? "展开全文" : "收起";
    }

    button.addEventListener("click", () => {
      expanded = !expanded;
      update();
      if (!expanded && button.getBoundingClientRect().top < 0) {
        button.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    });
    window.addEventListener("focusin", (event) => {
      const cutoff = window.getBoundingClientRect().bottom - 40;
      if (wrapper.classList.contains("is-collapsed") && event.target.getBoundingClientRect().bottom > cutoff) {
        expanded = true;
        update();
      }
    });

    update();
    // 展开按钮会改变外层布局，等下一帧再改高度，避免重复触发同一轮尺寸观察。
    const observer = new ResizeObserver(() => requestAnimationFrame(update));
    observer.observe(preview);
  });

  for (const figure of example.querySelectorAll(".canvas-preview[data-canvas-src]")) {
    renderCanvasPreview(figure, makeScrollRegion);
  }
})();
