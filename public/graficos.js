"use strict";

/* Gráficos em SVG próprio (sem biblioteca; a CSP só permite 'self'). Cores e fontes vêm das classes .g-* de styles.css.
 * Todo texto entra por createTextNode/setAttribute, nunca por innerHTML. */

const SVGNS = "http://www.w3.org/2000/svg";
const PALETA = ["#1f8a5b", "#3b6fd4", "#d49a2f", "#8a4fd1", "#17a2b8", "#d64545", "#6b8e23", "#c0762f", "#e0559b", "#4d7ea8", "#7a8f3d", "#b0763a"];
const COR_OUTROS = "#9aa7a0";

function svg(tag, attrs = {}, ...filhos) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) el.setAttribute(k, v);
  for (const f of filhos.flat()) if (f != null) el.append(f instanceof Node ? f : document.createTextNode(String(f)));
  return el;
}

/** Ícone do sprite de index.html (<symbol id="i-nome">). */
function icone(nome) {
  return svg("svg", { class: "ic", "aria-hidden": "true" }, svg("use", { href: `#i-${nome}` }));
}

const corDaFatia = (rotulo, i) => (rotulo === "Outros" ? COR_OUTROS : PALETA[i % PALETA.length]);

function arco(cx, cy, R, r, a0, a1) {
  const p = (a, raio) => `${(cx + raio * Math.sin(a)).toFixed(2)} ${(cy - raio * Math.cos(a)).toFixed(2)}`;
  const g = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(a0, R)}A${R} ${R} 0 ${g} 1 ${p(a1, R)}L${p(a1, r)}A${r} ${r} 0 ${g} 0 ${p(a0, r)}Z`;
}

/** Rosca: fatias = [{rotulo, valor}]; devolve a lista com a cor usada (para montar a legenda). */
function rosca(alvo, fatias, textoCentro, formatar) {
  const total = fatias.reduce((s, f) => s + f.valor, 0);
  const cores = fatias.map((f, i) => ({ ...f, cor: corDaFatia(f.rotulo, i) }));
  const raiz = svg("svg", { viewBox: "0 0 180 180", class: "g-rosca", role: "img", "aria-label": `Gastos por categoria, total ${formatar(total)}` });
  let a = 0;
  for (const f of cores) {
    const ang = total ? Math.min((f.valor / total) * 2 * Math.PI, 2 * Math.PI - 0.0001) : 0;
    if (ang > 0) raiz.append(svg("path", { d: arco(90, 90, 84, 58, a, a + ang), fill: f.cor }, svg("title", {}, `${f.rotulo}: ${formatar(f.valor)}`)));
    a += ang;
  }
  raiz.append(svg("text", { x: 90, y: 84, "text-anchor": "middle", class: "g-centro-rotulo" }, textoCentro || "Total"));
  raiz.append(svg("text", { x: 90, y: 106, "text-anchor": "middle", class: "g-centro-valor" }, formatar(total)));
  alvo.replaceChildren(raiz);
  return cores;
}
