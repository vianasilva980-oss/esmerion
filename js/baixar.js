/* Lista as versões publicadas em GitHub Releases. O repositório é descoberto pelo endereço do site
   (usuario.github.io/repositorio). Com domínio próprio, preencha REPO = 'usuario/repositorio'.
   Etiquetas esperadas: desktop-v1.0.19 e mobile-v0.2.4 (o script publicar-versao.sh já cria assim). */
const REPO = '';
(async () => {
  const $ = id => document.getElementById(id), host = location.hostname;
  const dono = host.endsWith('.github.io') ? host.split('.')[0] : '';
  const repo = REPO || (dono && dono + '/' + (location.pathname.split('/').filter(x => x && !x.endsWith('.html'))[0] || host));
  const ua = navigator.userAgent, meu = /iPhone|iPad/i.test(ua) ? 'iphone' : /Android/i.test(ua) ? 'android' : /Windows/i.test(ua) ? 'windows' : /Linux/i.test(ua) ? 'linux' : '';
  const SIS = [
    { id: 'windows', nome: 'Windows', info: 'Windows 10 ou 11, 64 bits', app: 'desktop', tipos: [['.exe', 'Baixar para Windows']] },
    { id: 'linux', nome: 'Linux', info: 'Ubuntu, Debian, Mint e outras, 64 bits', app: 'desktop', tipos: [['.deb', 'Baixar .deb'], ['.appimage', 'AppImage'], ['.snap', 'Snap']] },
    { id: 'android', nome: 'Android', info: 'Android 5.1 ou mais novo', app: 'mobile', tipos: [['.apk', 'Baixar APK']] },
  ];
  const el = (t, txt, a = {}) => { const e = document.createElement(t); if (txt) e.textContent = txt; Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const mb = n => (n / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' MB';
  const quando = d => new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  let rs = [], erro = '';
  try {
    if (!repo) throw new Error('local');
    const r = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=100', { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('http');
    rs = (await r.json()).filter(x => !x.draft && !x.prerelease).map(x => ({ ...x, app: /^mobile/i.test(x.tag_name) ? 'mobile' : 'desktop', v: x.tag_name.replace(/^\D*/, '') }))
      .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
  } catch (e) { erro = e.message; }
  const ordem = meu ? [...SIS].sort((a, b) => (b.id === meu) - (a.id === meu)) : SIS;
  for (const s of ordem) {
    const c = el('article', '', s.id === meu ? { class: 'meu' } : {}); c.append(el('h2', s.nome));
    const achar = t => { for (const r of rs) if (r.app === s.app) { const a = r.assets.find(x => x.name.toLowerCase().endsWith(t)); if (a) return { a, r }; } };
    const op = s.tipos.map(([t, n]) => [n, achar(t)]).filter(x => x[1]);
    c.append(el('p', s.info));
    if (op.length) {
      const { a, r } = op[0][1]; c.append(el('p', 'Versão ' + r.v + ', ' + mb(a.size)), el('a', op[0][0], { class: 'bt ' + (s.id === meu ? 'bt-c' : 'bt-p'), href: a.browser_download_url }));
      op.slice(1).forEach(([n, x]) => c.append(el('a', n + ' ' + x.r.v + ' (' + mb(x.a.size) + ')', { href: x.a.browser_download_url })));
    } else c.append(el('p', erro ? 'Não foi possível consultar a versão.' : 'Versão ainda não publicada.'));
    $('sis').append(c);
  }
  document.querySelector('details[data-sis="' + (meu || 'windows') + '"]').open = true;
  const v = $('versoes'); v.textContent = '';
  if (erro) {
    v.append(el('p', erro === 'local' ? 'As versões aparecem aqui quando o site está no GitHub Pages.' : 'O GitHub não respondeu. Tente de novo em alguns minutos ou abra a lista direto no GitHub.'));
  } else if (!rs.length) v.append(el('p', 'Nenhuma versão foi publicada ainda.'));
  for (const r of rs) {
    const b = el('article', '', { class: 'ver' }), cab = el('div'), cor = el('div'), ul = el('ul');
    cab.append(el('h3', 'Esmerion ' + (r.app === 'mobile' ? 'Mobile ' : 'Desktop ') + r.v), el('time', quando(r.published_at), { datetime: r.published_at }));
    if (r.body) cor.append(el('div', r.body.trim(), { class: 'txt' }));
    r.assets.filter(a => /\.(exe|deb|appimage|snap|apk)$/i.test(a.name)).forEach(a => { const li = el('li'); li.append(el('a', a.name + ' (' + mb(a.size) + ')', { href: a.browser_download_url })); ul.append(li); });
    cor.append(ul); b.append(cab, cor); v.append(b);
  }
  if (repo) v.append(el('a', 'Ver no GitHub', { href: 'https://github.com/' + repo + '/releases' }));
})();
