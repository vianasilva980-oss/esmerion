/* Passo a passo ilustrado: do celular ao computador (Dropbox, Google Drive, OneDrive ou outra nuvem com pasta sincronizada).
   O MESMO arquivo é usado no Esmerion Desktop, no Esmerion Mobile e no site. Os aparelhos são desenhos, não capturas.
   window.abrirGuiaEnvio('celular' | 'computador')  abre como janela;  window.montarGuiaEnvio(elemento)  monta na página. */
(function(){
  'use strict';
  const NUVENS = {
    dropbox:  { nome:'Dropbox', o:'o Dropbox', de:'do Dropbox', sigla:'Db', icone:'Dropbox', titulo:'Salvar no Dropbox', botao:'Salvar',
      pasta:'Abra a pasta <b>Esmerion-Sincronização</b>, entre em <b>mobile</b> e confirme no botão de salvar.' },
    drive:    { nome:'Google Drive', o:'o Google Drive', de:'do Google Drive', sigla:'Dr', icone:'Drive', titulo:'Salvar no Drive', botao:'Salvar',
      pasta:'Toque no local, abra <b>Esmerion-Sincronização</b>, entre em <b>mobile</b> e confirme no botão de salvar. Não mude o nome do arquivo.' },
    onedrive: { nome:'OneDrive', o:'o OneDrive', de:'do OneDrive', sigla:'On', icone:'OneDrive', titulo:'Carregar para o OneDrive', botao:'✓',
      pasta:'Abra a pasta <b>Esmerion-Sincronização</b>, entre em <b>mobile</b> e toque no <b>✓</b> para enviar.' },
    icloud:   { nome:'iCloud Drive', o:'o iCloud Drive', de:'do iCloud', sigla:'Aq', icone:'Salvar em Arquivos', titulo:'iCloud Drive', botao:'Salvar', iphone:true,
      pasta:'Escolha <b>iCloud Drive</b>, abra <b>Esmerion-Sincronização</b>, entre em <b>mobile</b> e toque em <b>Salvar</b>.',
      antes:'No iPhone, o Esmerion é o Web App: abra pelo Safari a página Baixar do site e adicione à Tela de Início.' },
    outra:    { nome:'Outra nuvem', o:'a sua nuvem', de:'da sua nuvem', sigla:'Nu', icone:'Sua nuvem', titulo:'Salvar na nuvem', botao:'Salvar',
      pasta:'Abra a pasta <b>Esmerion-Sincronização</b>, entre em <b>mobile</b> e confirme no botão de salvar ou enviar.',
      antes:'Serve qualquer nuvem, como MEGA, Nextcloud ou pCloud, que tenha aplicativo no celular e uma pasta sincronizada no computador. A pasta de dados do Esmerion precisa estar dentro dela.' },
  };
  const LANC = [['Padaria','- R$ 32,50',0],['Freelance','+ R$ 250,00',1],['Farmácia','- R$ 75,00',0]];
  const cel = (tit, c) => `<div class="ge-cel"><div class="ge-tit">${tit}</div>${c}</div>`;
  const pc  = (tit, c) => `<div class="ge-pc"><div class="ge-tit">${tit}</div>${c}</div>`;
  const doca = '<div class="ge-doca"><i></i><i></i><i class="ge-alvo"></i><i></i><i></i></div>';
  const app = (s, n, on) => `<div class="ge-app${on ? ' on' : ''}"><i${on ? ' class="ge-alvo"' : ''}>${s}</i><span>${n}</span></div>`;
  const pasta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';

  const PASSOS = [
    { onde:'celular', t:'Abra Enviar ao Desktop', p:()=>'No Esmerion do celular, toque em <b>Funções</b>, no dock, e depois em <b>Enviar ao Desktop</b>.', dica:n=>n.antes,
      d:()=>cel('Funções','<div class="ge-grade"><span>Período</span><span>Tema</span><span class="ge-alvo">Enviar ao Desktop</span><span>Escala</span><span>Avisos</span><span>Lixeira</span></div>'+doca) },
    { onde:'celular', t:'Confira e toque em Enviar', p:()=>'Os lançamentos novos já vêm marcados. Desmarque o que não quiser levar e toque em <b>Enviar via Dropbox / compartilhar</b>. O botão é o mesmo para todas as nuvens.',
      d:()=>cel('Enviar ao Desktop', LANC.map(l=>`<div class="ge-lin"><b class="ge-ok">✓</b><span>${l[0]}</span><em class="${l[2]?'mais':'menos'}">${l[1]}</em></div>`).join('')+'<div class="ge-bt ge-alvo">Enviar 3 via Dropbox / compartilhar</div>') },
    { onde:'celular', t:n=>n.iphone ? 'Toque em Salvar em Arquivos' : `Escolha ${n.o}`, p:n=>`O ${n.iphone ? 'iPhone' : 'Android'} abre a tela de compartilhar. Toque ${n.antes && !n.iphone ? 'no aplicativo da sua nuvem' : `em <b>${n.icone}</b>`}.`,
      dica:n=>n.iphone ? 'Se o iPhone baixar o arquivo em vez de abrir essa tela, abra o app <b>Arquivos</b>, vá em Downloads e mova o arquivo para a pasta do próximo passo.' : `Não apareceu? Deslize a lista ou toque em <b>Mais</b>. O aplicativo ${n.de} precisa estar instalado e com a sua conta aberta.`,
      d:n=>`<div class="ge-cel ge-fundo"><div class="ge-folha"><div class="ge-arq">esmerion-mobile_ana.json</div><div class="ge-apps">${app('Ms','Mensagens')}${app(n.sigla,n.icone,1)}${app('Em','E-mail')}${app('Bt','Bluetooth')}${app('Nt','Notas')}${app('•••','Mais')}</div></div></div>` },
    { onde:'celular', t:'Salve na pasta mobile', p:n=>n.pasta,
      dica:()=>'Não achou a pasta <b>mobile</b>? Salve direto em Esmerion-Sincronização. O computador lê as duas.',
      d:n=>cel(n.titulo,`<div class="ge-lin">${pasta}<span>Esmerion-Sincronização</span></div><div class="ge-lin ge-dentro">${pasta}<span><b>mobile</b></span><b class="ge-ok">✓</b></div><div class="ge-arq">esmerion-mobile_ana.json</div><div class="ge-bt ge-alvo${n.botao==='✓'?' ge-red':''}">${n.botao}</div>`) },
    { onde:'celular', t:'Espere o envio terminar', p:n=>`Fique com internet até ${n.o} avisar que enviou. No Esmerion, os lançamentos passam para <b>Já enviados</b>.`,
      dica:()=>'Desistiu na tela da nuvem? Eles podem constar como enviados mesmo assim. Em <b>Já enviados</b>, marque e toque em <b>Reenviar</b>. Nada é duplicado.',
      d:n=>cel('Enviar ao Desktop',`<div class="ge-abas"><span>A enviar (0)</span><span class="on">Já enviados (3)</span></div>${LANC.map(l=>`<div class="ge-lin"><span>${l[0]}<small>enviado hoje</small></span><em class="${l[2]?'mais':'menos'}">${l[1]}</em></div>`).join('')}<div class="ge-aviso">${n.antes && !n.iphone ? 'Nuvem' : n.nome}: envio concluído</div>`) },
    { onde:'computador', t:'Abra Lançamento do Mobile', p:n=>`Deixe o programa ${n.de} aberto até ele terminar de sincronizar. No Esmerion, clique em <b>Mais</b>, no dock, e em <b>Lançamento do Mobile</b>.`,
      dica:n=>n.iphone ? 'No Windows, instale o iCloud para Windows. No Linux não há programa do iCloud: baixe o arquivo em <b>icloud.com</b> e coloque na pasta mobile do computador.' : 'O botão com um celular, no alto da tela, abre a mesma lista e mostra quantos arquivos chegaram.',
      d:()=>pc('Esmerion','<div class="ge-duas"><div class="ge-menu"><span>Transações</span><span>Estrutura</span><span class="ge-alvo">Lançamento do Mobile</span><span>Lixeira</span></div><div class="ge-vazio"></div></div>'+doca.replace('<i></i><i></i></div>','<i></i><i></i><i></i></div>').replace(' class="ge-alvo"','').replace(/<i><\/i><\/div>$/,'<i class="on">Mais</i></div>')) },
    { onde:'computador', t:'Clique em Incluir na planilha', p:()=>'Confira a lista e clique em <b>Incluir na planilha</b>. Confirme na janela que aparece.',
      dica:n=>`A lista está vazia? Veja se ${n.o} terminou de sincronizar e clique em <b>Atualizar</b>. A pasta de dados em Ajustes precisa ser a mesma onde você salvou o arquivo.`,
      d:()=>pc('Lançamento do Mobile',`<div class="ge-cab"><span>esmerion-mobile_ana.json<small>3 lançamentos</small></span><div class="ge-bt ge-alvo">Incluir na planilha</div></div>${LANC.map((l,i)=>`<div class="ge-lin"><span>${l[0]}</span><small class="ge-st">${i===2?'Pendente':'Efetivado'}</small><em class="${l[2]?'mais':'menos'}">${l[1]}</em></div>`).join('')}`) },
    { onde:'computador', t:'Pronto, está na planilha', p:()=>'Os lançamentos aparecem em Transações e no Dashboard. O arquivo some da pasta porque já foi usado.',
      dica:()=>'Quem estava <b>Pendente</b> no celular chega como Pendente. Quando pagar, clique em <b>Efetivar</b>, em Transações.',
      d:()=>pc('Transações',`<div class="ge-aviso">Incluídos na planilha: 3 de 3 lançamentos</div>${LANC.map((l,i)=>`<div class="ge-lin"><span>${l[0]}</span>${i===2?'<b class="ge-mini ge-alvo">Efetivar</b>':'<small class="ge-st">Efetivado</small>'}<em class="${l[2]?'mais':'menos'}">${l[1]}</em></div>`).join('')}`) },
  ];
  const LUGARES = [['celular','No celular'],['computador','No computador']];
  const CHAVE = 'esmerion-guia-nuvem';
  const lerNuvem = () => { try{ const v = localStorage.getItem(CHAVE); return NUVENS[v] ? v : 'dropbox'; }catch{ return 'dropbox'; } };

  function montar(el, op){
    op = op || {};
    let nuvem = lerNuvem(), i = op.inicio === 'computador' ? PASSOS.findIndex(p=>p.onde === 'computador') : 0;
    el.classList.add('ge');
    el.innerHTML = `<div class="ge-nuvens" role="group" aria-label="Qual nuvem você usa?"><span>Qual nuvem você usa?</span><div>${Object.entries(NUVENS).map(([k,n])=>`<button type="button" data-nuvem="${k}">${n.nome}</button>`).join('')}</div></div>
      <div class="ge-corpo"><div class="ge-cena" aria-hidden="true"></div><div class="ge-texto"><ol class="ge-trilha">${LUGARES.map(([k,n])=>`<li><b>${n}</b><span>${PASSOS.map((p,x)=>p.onde===k?`<button type="button" data-passo="${x}">${x+1}</button>`:'').join('')}</span></li>`).join('')}</ol><div class="ge-fala" aria-live="polite"></div></div></div>
      <div class="ge-pe"><small>Desenho ilustrativo. Os nomes dos botões mudam um pouco conforme o celular e a versão do aplicativo.</small><div><button type="button" class="ge-b" data-ir="-1">Voltar</button><button type="button" class="ge-b ge-b1" data-ir="1"></button></div></div>`;
    const q = s => el.querySelector(s);
    function mostrar(){
      const p = PASSOS[i], n = NUVENS[nuvem], dica = p.dica && p.dica(n);
      q('.ge-cena').innerHTML = p.d(n);
      q('.ge-fala').innerHTML = `<h3>${typeof p.t === 'function' ? p.t(n) : p.t}</h3><p>${p.p(n)}</p>${dica ? `<p class="ge-dica">${dica}</p>` : ''}`;
      el.querySelectorAll('[data-nuvem]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.nuvem === nuvem));
      el.querySelectorAll('[data-passo]').forEach(b=>{ const x = +b.dataset.passo; b.classList.toggle('feito', x < i); x === i ? b.setAttribute('aria-current','step') : b.removeAttribute('aria-current'); b.setAttribute('aria-label', 'Passo ' + (x+1)); });
      q('[data-ir="-1"]').disabled = i === 0;
      q('[data-ir="1"]').textContent = i < PASSOS.length-1 ? 'Próximo' : op.fechar ? 'Concluir' : 'Recomeçar';
    }
    el.addEventListener('click', e=>{
      const b = e.target.closest('button'); if(!b || !el.contains(b)) return;
      if(b.dataset.nuvem){ nuvem = b.dataset.nuvem; try{ localStorage.setItem(CHAVE, nuvem); }catch{} }
      else if(b.dataset.passo) i = +b.dataset.passo;
      else if(b.dataset.ir){ const x = i + Number(b.dataset.ir); if(x >= PASSOS.length){ if(op.fechar) return op.fechar(); i = 0; } else i = Math.max(0, x); }
      else return;
      mostrar(); const j = el.closest('.ge-caixa'); if(j) j.scrollTop = 0;
    });
    mostrar();
  }

  function abrir(inicio){
    if(document.querySelector('.ge-janela')) return;
    const antes = document.activeElement, j = document.createElement('div');
    j.className = 'ge-janela';
    j.innerHTML = '<div class="ge-caixa" role="dialog" aria-modal="true" aria-labelledby="geTit" tabindex="-1"><header><h2 id="geTit">Do celular ao computador</h2><button type="button" class="ge-x" aria-label="Fechar">✕</button></header><div></div></div>';
    const cx = j.firstChild;
    const fechar = () => { document.removeEventListener('keydown', tecla, true); j.remove(); antes && antes.focus && antes.focus({ preventScroll:true }); };
    const tecla = e => {
      if(e.key === 'Escape'){ e.stopPropagation(); fechar(); }
      else if(e.key === 'Tab'){
        const f = [...cx.querySelectorAll('button:not(:disabled)')], a = document.activeElement, fora = !cx.contains(a) || a === cx;
        if(e.shiftKey ? (a === f[0] || fora) : (a === f[f.length-1] || fora)){ e.preventDefault(); f[e.shiftKey ? f.length-1 : 0].focus(); }
      }
    };
    montar(cx.lastChild, { inicio, fechar });
    j.addEventListener('click', e=>{ if(e.target === j || e.target.closest('.ge-x')) fechar(); });
    document.addEventListener('keydown', tecla, true);
    document.body.append(j); cx.focus({ preventScroll:true });
  }
  window.montarGuiaEnvio = montar;
  window.abrirGuiaEnvio = abrir;
  const pag = document.getElementById('guiaEnvio'); if(pag) montar(pag, { inicio: location.hash === '#computador' ? 'computador' : 'celular' });
})();
