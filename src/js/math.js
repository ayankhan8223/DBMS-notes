// Renders every [data-tex] element with KaTeX. KaTeX (and its CSS/fonts) is loaded
// only on pages that actually contain a formula.
async function renderMath() {
  const els = Array.from(document.querySelectorAll('[data-tex]'));
  if (!els.length) return;
  const [mod] = await Promise.all([import('katex'), import('katex/dist/katex.min.css')]);
  const katex = mod.default || mod;
  els.forEach((el) => {
    try {
      katex.render(el.getAttribute('data-tex'), el, { displayMode: el.hasAttribute('data-display'), throwOnError: false });
    } catch (e) { /* leave empty */ }
  });
  // global `.lesson svg{height:auto}` would stretch KaTeX's root-sign SVGs; restore their own height
  document.querySelectorAll('.katex svg').forEach((v) => { const h = v.getAttribute('height'); if (h) v.style.height = h; });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderMath); else renderMath();
