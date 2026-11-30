const renderCanvasPreview = (() => {
  const namespace = "http://www.w3.org/2000/svg";
  const sides = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] };
  let nextDrawing = 0;

  function element(name, attributes = {}, text) {
    const node = document.createElementNS(namespace, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function writeText(svg, measure, text, x, y, width, lines, className, centered = false) {
    if (!text || width < 16 || lines < 1) return;
    const rows = [];
    for (const paragraph of text.trim().split(/\n\s*\n|\n/)) {
      let row = "";
      for (const character of paragraph.trim()) {
        if (row && measure(row + character) > width) {
          const space = row.lastIndexOf(" ");
          rows.push(space > 0 ? row.slice(0, space) : row);
          row = space > 0 ? row.slice(space + 1) : "";
        }
        row += character;
        if (rows.length === lines) break;
      }
      rows.push(row.trim());
      if (rows.length > lines) break;
    }
    if (rows.length > lines) {
      rows.length = lines;
      let last = rows[lines - 1];
      while (last && measure(`${last}…`) > width) last = last.slice(0, -1);
      rows[lines - 1] = `${last.trimEnd()}…`;
    }
    const label = element("text", { class: className, "text-anchor": centered ? "middle" : "start" });
    rows.forEach((row, index) => label.append(element("tspan", { x, y: y + index * 20 }, row)));
    svg.append(label);
  }

  function connect(edge, source, target) {
    const center = (node) => [node.x + node.width / 2, node.y + node.height / 2];
    const from = center(source);
    const to = center(target);
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const side = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? "right" : "left") : (dy >= 0 ? "bottom" : "top");
    const fromDirection = Object.hasOwn(sides, edge.fromSide) ? sides[edge.fromSide] : sides[side];
    const toDirection = Object.hasOwn(sides, edge.toSide) ? sides[edge.toSide] : sides[side].map((value) => -value);
    const anchor = (node, position, [x, y]) => [position[0] + x * node.width / 2, position[1] + y * node.height / 2];
    const start = anchor(source, from, fromDirection);
    const end = anchor(target, to, toDirection);
    const bend = Math.max(32, Math.min(92, Math.hypot(end[0] - start[0], end[1] - start[1]) * .4));
    const control = (point, direction) => point.map((value, axis) => value + direction[axis] * bend);
    const a = control(start, fromDirection);
    const b = control(end, toDirection);
    const label = start.map((value, axis) => (value + 3 * a[axis] + 3 * b[axis] + end[axis]) / 8);
    return { start, end, a, b, label };
  }

  function draw(data, id) {
    const { nodes, edges } = data;
    if (!Array.isArray(nodes) || !nodes.length || !Array.isArray(edges)) return null;
    const positions = new Map(nodes.map((node) => [node.id, node]));
    if (nodes.some(({ x, y, width, height }) => ![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0)) return null;

    const links = [];
    for (const edge of edges) {
      const source = positions.get(edge.fromNode);
      const target = positions.get(edge.toNode);
      if (source && target) links.push({ edge, ...connect(edge, source, target) });
    }

    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    function include(x, y) {
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
    for (const { x, y, width, height } of nodes) {
      include(x, y);
      include(x + width, y + height);
    }
    for (const { a, b, edge, label: [x, y] } of links) {
      include(...a);
      include(...b);
      if (edge.label) {
        include(x - 90, y - 35);
        include(x + 90, y + 15);
      }
    }

    const width = right - left + 32;
    const height = bottom - top + 32;
    const svg = element("svg", {
      viewBox: `${left - 16} ${top - 16} ${width} ${height}`,
      width: Math.ceil(width),
      role: "img",
      "aria-label": "画布预览",
    });
    const markerId = `${id}-arrow`;
    const marker = element("marker", { id: markerId, viewBox: "0 0 8 8", markerWidth: 6, markerHeight: 6, refX: 8, refY: 4, orient: "auto-start-reverse" });
    marker.append(element("path", { d: "M0 0L8 4L0 8Z", class: "canvas-arrow" }));
    const defs = element("defs");
    defs.append(marker);
    svg.append(defs);

    const context = document.createElement("canvas").getContext("2d");
    context.font = "16px system-ui, sans-serif";
    const measure = (text) => context.measureText(text).width;
    const nodeText = (node) => String(node.text ?? node.label ?? node.file ?? node.url ?? "")
      .replace(/^#{1,6}\s+/gm, "").replace(/\*\*([^*]+)\*\*/g, "$1");
    function drawNode(node, className) {
      const { x, y, width, height } = node;
      const box = element("rect", { x, y, width, height, rx: 7, class: className });
      const text = nodeText(node);
      if (text) box.append(element("title", {}, text));
      svg.append(box);
      writeText(svg, measure, text, x + 10, y + 24, width - 20, Math.floor((height - 12) / 20), "canvas-text");
    }
    const description = [...nodes.map(nodeText), ...links.map(({ edge }) => edge.label)].filter(Boolean).join("\n");
    svg.append(element("desc", {}, description));
    for (const node of nodes.filter(({ type }) => type === "group")) drawNode(node, "canvas-group");
    for (const { edge, start, end, a, b } of links) {
      const path = element("path", { d: `M${start.join(" ")} C${a.join(" ")} ${b.join(" ")} ${end.join(" ")}`, class: "canvas-edge" });
      const arrow = `url(#${markerId})`;
      if (edge.fromEnd === "arrow") path.setAttribute("marker-start", arrow);
      if ((edge.toEnd ?? "arrow") === "arrow") path.setAttribute("marker-end", arrow);
      svg.append(path);
    }
    for (const node of nodes.filter(({ type }) => type !== "group")) drawNode(node, "canvas-node");
    for (const { edge, label: [x, y] } of links) {
      if (edge.label) writeText(svg, measure, String(edge.label), x, y - 7, 180, 2, "canvas-edge-label", true);
    }
    return svg;
  }

  function addZoomControl(region, width) {
    const tools = document.createElement("div");
    tools.className = "canvas-tools";
    tools.hidden = true;
    const button = document.createElement("button");
    button.className = "canvas-zoom";
    button.type = "button";
    button.setAttribute("aria-controls", region.id);
    const hint = document.createElement("span");
    hint.textContent = "滑动查看节点和连线";
    tools.append(button, hint);
    region.before(tools);

    let preferReadableSize = true;
    function update() {
      const widerThanRegion = width > region.clientWidth;
      const readableSize = widerThanRegion && preferReadableSize;
      region.classList.toggle("is-zoomed", readableSize);
      tools.hidden = !widerThanRegion;
      button.textContent = readableSize ? "查看全图" : "放大画布";
      hint.hidden = !readableSize;
    }

    button.addEventListener("click", () => {
      preferReadableSize = !preferReadableSize;
      update();
    });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(region);
  }

  return async (figure, makeScrollRegion) => {
    try {
      const url = new URL(figure.dataset.canvasSrc, document.baseURI);
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
      const response = await fetch(url, { mode: "same-origin" });
      if (!response.ok) return;
      const id = `canvas-drawing-${++nextDrawing}`;
      const svg = draw(await response.json(), id);
      if (!svg) return;
      const fallback = figure.querySelector(".canvas-fallback");
      if (fallback) fallback.before(svg);
      else figure.prepend(svg);
      const region = makeScrollRegion(svg, "画布图", "canvas-drawing");
      region.id = id;
      addZoomControl(region, Number(svg.getAttribute("width")));
      if (fallback) fallback.hidden = true;
    } catch {
      // Keep the static preview if the canvas is missing or cannot be parsed.
    }
  };
})();
