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
/* Vidro: 0 = ultratransparente, 50 = padrão, 100 = fosco, como em Personalização no aplicativo */
(() => {
  const K = 'esmerion-site-vidro', r = document.getElementById('vidro'), n = document.getElementById('vidroNome'), e = document.documentElement.style;
  const aplicar = v => {
    v = Math.max(0, Math.min(100, Number(v))); if (Math.abs(v - 50) <= 3) v = 50; const t = (v - 50) / 50;
    e.setProperty('--v-b', Math.min(0, t)); e.setProperty('--v-c', Math.max(0, t));
    if (r) { r.value = v; r.setAttribute('aria-valuetext', n.textContent = v <= 5 ? 'Ultratransparente' : v < 45 ? 'Transparente' : v <= 55 ? 'Padrão' : v < 95 ? 'Mais fosco' : 'Fosco'); }
    return v;
  };
  let s = null; try { s = localStorage.getItem(K); } catch {}
  aplicar(s === null ? 50 : s);
  r?.addEventListener('input', () => { const v = aplicar(r.value); try { localStorage.setItem(K, v); } catch {} });
})();
