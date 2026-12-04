import { nonLinearNodes } from "./nodes_nonlinear.js";
import { linearNodes } from "./nodes_linear.js";
import { edges } from "./edges.js";

const nodes = [...nonLinearNodes, ...linearNodes];
const viewport = document.getElementById("viewport");
const nodesLayer = document.getElementById("nodes-layer");
const svgLines = document.getElementById("svg-lines");
const container = document.getElementById("canvas-container");
const revealedNodeIds = new Set([
  "Q1",
  ...edges.filter(edge => edge.from === "Q1").map(edge => edge.to)
]);

svgLines.setAttribute("width", "3400");
svgLines.setAttribute("height", "1150");
viewport.style.width = "3400px";
viewport.style.height = "1150px";

let scale = 0.62, tx = -650, ty = 15, isDragging = false, startX = 0, startY = 0;

function render() {
  nodesLayer.innerHTML = "";
  let pathsHtml = "";

  edges.filter(e => revealedNodeIds.has(e.from) && revealedNodeIds.has(e.to)).forEach(e => {
    const a = nodes.find(n => n.id === e.from);
    const b = nodes.find(n => n.id === e.to);
    if (!a || !b) return;
    const x1 = a.x + a.w / 2, y1 = a.y + a.h;
    const x2 = b.x + b.w / 2, y2 = b.y;
    const midY = (y1 + y2) / 2;

    pathsHtml += `<path d="M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}" fill="none" stroke="#64748b" stroke-width="2" />`;

    const badge = document.createElement("div");
    badge.className = "edge-badge";
    badge.style.left = `${(x1 + x2) / 2}px`;
    badge.style.top = `${midY}px`;
    badge.textContent = e.label;
    nodesLayer.appendChild(badge);
  });

  svgLines.innerHTML = pathsHtml;

  nodes.filter(n => revealedNodeIds.has(n.id)).forEach(n => {
    const div = document.createElement("div");
    div.className = `node-box ${n.type}`;
    div.dataset.id = n.id;
    div.style.left = `${n.x}px`;
    div.style.top = `${n.y}px`;
    div.style.width = `${n.w}px`;
    div.style.height = `${n.h}px`;
    div.textContent = n.title;
    div.onclick = ev => {
      ev.stopPropagation();
      edges.filter(edge => edge.from === n.id).forEach(edge => revealedNodeIds.add(edge.to));
      render();
      selectNode(n);
    };
    nodesLayer.appendChild(div);
  });

  updateTransform();
}

function selectNode(n) {
  if (!n) return;
  document.querySelectorAll(".node-box").forEach(el => el.classList.remove("active"));
  const active = document.querySelector(`.node-box[data-id="${n.id}"]`);
  if (active) active.classList.add("active");

  document.getElementById("node-type").textContent = n.type === "question" ? "Decision Node" : "Target Pattern";
  document.getElementById("node-title").textContent = n.title;
  document.getElementById("node-desc").textContent = n.desc;
  document.getElementById("node-clues").innerHTML = n.clues.map(c => `<li>${c}</li>`).join("");
  document.getElementById("node-examples").innerHTML = n.examples.map(e => `<li>${e}</li>`).join("");
  document.getElementById("node-link").href = n.sheet;

  const tplBox = document.getElementById("template-box");
  if (n.code) {
    tplBox.style.display = "block";
    document.getElementById("node-code").textContent = n.code;
  } else {
    tplBox.style.display = "none";
  }
}

document.getElementById("btn-copy").onclick = () => {
  navigator.clipboard.writeText(document.getElementById("node-code").textContent);
  const btn = document.getElementById("btn-copy");
  btn.textContent = "Copié !";
  setTimeout(() => btn.textContent = "Copier", 1500);
};

function updateTransform() {
  viewport.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
}

function zoom(factor) {
  scale = Math.min(2, Math.max(0.3, scale * factor));
  updateTransform();
}

document.getElementById("btn-zoom-in").onclick = () => zoom(1.15);
document.getElementById("btn-zoom-out").onclick = () => zoom(0.85);
document.getElementById("btn-reset").onclick = () => { scale = 0.62; tx = -650; ty = 15; updateTransform(); };

container.addEventListener("mousedown", e => { isDragging = true; startX = e.clientX - tx; startY = e.clientY - ty; });
window.addEventListener("mousemove", e => { if (!isDragging) return; tx = e.clientX - startX; ty = e.clientY - startY; updateTransform(); });
window.addEventListener("mouseup", () => { isDragging = false; });
container.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.08 : 0.92); }, { passive: false });

render();
selectNode(nodes.at(0));
