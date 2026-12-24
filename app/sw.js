/* Gerado por scripts/webapp.mjs. Guarda o Esmerion no aparelho para abrir sem internet. Não envia dados. */
const CACHE = 'esmerion-web-5b04ca3298a9';
const BASE = ["./","./assets/index-BKung18H.css","./assets/index-BaohtyaK.js","./assets/web-BcQZcaWa.js","./assets/web-DrW845tr.js","./assets/web-DtkbqbpM.js","./assets/web-Ps09r7IK.js","./assets/xlsx-CbTSpprj.js","./css/inter-local.css","./css/material-symbols-local.css","./fonts/inter/inter-latin-400-normal.woff2","./fonts/inter/inter-latin-500-normal.woff2","./fonts/inter/inter-latin-600-normal.woff2","./fonts/inter/inter-latin-700-normal.woff2","./fonts/inter/inter-latin-800-normal.woff2","./fonts/material-symbols-outlined.woff2","./icone-192.png","./icone-512.png","./icone-apple.png","./index.html","./manifest.webmanifest"];
const RESTO = ["./assets/fundo-claro-padrao-B6N-BbAO.jpg","./assets/fundo-escuro-padrao-BzemuxD3.png","./img/fundos/fundo-claro-padrao.jpg","./img/fundos/fundo-escuro-padrao.png","./img/logo-app.png","./img/manual/m-ajustes.webp","./img/manual/m-avisos.webp","./img/manual/m-dashboard.webp","./img/manual/m-enviar.webp","./img/manual/m-estrutura.webp","./img/manual/m-funcoes.webp","./img/manual/m-novo.webp","./img/manual/m-perfis.webp","./img/manual/m-permissoes.webp","./img/manual/m-personalizacao.webp","./img/manual/m-poupanca.webp","./img/manual/m-trabalho.webp","./img/manual/m-transacoes.webp","./img/sync-nuvem.svg","./politica-privacidade.html"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('esmerion-web-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'completar') e.waitUntil((async () => { const c = await caches.open(CACHE); for (const u of RESTO) if (!await c.match(u)) await c.add(u).catch(() => {}); })()); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const g = await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' ? await c.match('./') : null);
    if (g) return g;
    const n = await fetch(r); if (n.ok && n.status === 200) c.put(r, n.clone()); return n;
  })());
});
