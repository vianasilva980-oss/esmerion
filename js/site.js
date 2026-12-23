/* Curvatura do dock: a mesma escolha vale para todas as páginas */
(() => {
  const K = 'esmerion-site-curva', r = document.getElementById('curva'), bs = [...document.querySelectorAll('[data-c]')];
  const aplicar = (v, salvar) => {
    v = Math.max(0, Math.min(40, Number(v))); document.documentElement.style.setProperty('--raio', v + 'px');
    if (r) r.value = v; bs.forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.c) === v));
    if (salvar) try { localStorage.setItem(K, v); } catch {}
  };
  let s = null; try { s = localStorage.getItem(K); } catch {}
  aplicar(s === null ? 40 : s);
  r?.addEventListener('input', () => aplicar(r.value, true));
  bs.forEach(b => b.addEventListener('click', () => aplicar(b.dataset.c, true)));
})();
