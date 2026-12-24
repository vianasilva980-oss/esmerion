/* Paisagens do Esmerion: cada uma das 10 cores tem a sua, com tema claro e escuro. Em todas, o sol ou a lua é a moeda do logotipo.
   O MESMO arquivo no Desktop e no Mobile. Valor guardado (gf-fundo-escuro / gf-fundo-claro): 'padrao' = acompanha a cor, 'solida', ou a paisagem fixada (id da cor). */
(function(){
  'use strict';
  var LISTA=[['verde-turquesa','Geométrico','#14b8a6'],['azul-royal','Cidade','#1e40af'],['azul-turquesa','Praia','#0891b2'],['ciano','Montanhas','#22d3ee'],['roxo','Espaço','#8b5cf6'],['coral','Pôr do sol','#fb7185'],['coral-intenso','Estrada','#ef4444'],['damasco','Deserto','#fb923c'],['ouro','Viagem','#f59e0b'],['lima','Floresta','#84cc16']];
  var H=document.documentElement, POR={}, HEX={}; LISTA.forEach(function(x){ POR[x[0]]=x; HEX[x[2]]=x[0]; });
  var ler=function(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, gravar=function(k,v){ try{ localStorage.setItem(k,v); }catch(e){} };
  var emPe=function(){ return window.innerHeight>window.innerWidth*1.1; };
  function normal(v){ return v==='solida' || POR[v] ? v : 'padrao'; }
  function daCor(){ return HEX[String(ler('gf-cor-acento')||'').toLowerCase()] || 'verde-turquesa'; }
  function endereco(id,claro,mini){
    var t=claro?'claro':'escuro', n=id==='verde-turquesa' ? (claro?'fundo-claro-padrao.jpg':'fundo-escuro-padrao.png') : id+'-'+t+(mini?'-mini':window.EsmerionAndroid||H.hasAttribute('data-celular')?(emPe()?'-cel':''):'')+'.webp';
    return 'url("'+new URL('./img/fundos/'+n,document.baseURI).href+'")';
  }
  function qual(claro){ var v=normal(ler(claro?'gf-fundo-claro':'gf-fundo-escuro')); return POR[v] ? v : daCor(); }
  function atual(claro){ return endereco(qual(claro),claro); }
  /** o: { escuro, claro } para guardar antes de aplicar; sem nada, usa o que está guardado */
  function aplicar(o){
    if(o && o.escuro) gravar('gf-fundo-escuro',normal(o.escuro)); if(o && o.claro) gravar('gf-fundo-claro',normal(o.claro));
    H.style.setProperty('--fundo-escuro',atual(false)); H.style.setProperty('--fundo-claro',atual(true));
  }
  var CSS='.fd-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--fd-l,132px),1fr));gap:10px}.fd-gal button{position:relative;display:block;padding:0;border:2px solid var(--ui-line,rgba(128,128,128,.3));border-radius:14px;overflow:hidden;background:var(--ghost,transparent);color:var(--ui-text);font:inherit;text-align:left;cursor:pointer;min-width:0}.fd-gal button:hover{border-color:color-mix(in srgb,var(--cor-acento) 55%,transparent)}.fd-gal button[aria-pressed=true]{border-color:var(--cor-acento);box-shadow:0 0 0 2px color-mix(in srgb,var(--cor-acento) 35%,transparent)}.fd-gal button:focus-visible{outline:2px solid var(--cor-acento);outline-offset:2px}.fd-im{display:block;position:relative;height:78px}.fd-im i{position:absolute;inset:0;background-size:cover;background-position:center}.fd-im i+i{clip-path:polygon(56% 0,100% 0,100% 100%,44% 100%)}.fd-gal b{display:flex;align-items:center;gap:7px;padding:8px 10px;font-size:12.5px;line-height:1.25;font-weight:700}.fd-gal b u{flex:none;width:11px;height:11px;border-radius:50%;box-shadow:0 0 0 1px rgba(128,128,128,.35)}.fd-gal button .fd-ok{position:absolute;right:7px;top:7px;width:22px;height:22px;border-radius:50%;display:none;place-items:center;background:var(--cor-acento);color:#fff;font:700 13px/1 sans-serif}.fd-gal button[aria-pressed=true] .fd-ok{display:grid}';
  /** Galeria em Personalização. atual() devolve o valor guardado; escolher(v) aplica e salva no perfil. */
  function galeria(el,atualV,escolher){
    if(!document.getElementById('fdCss')){ var s=document.createElement('style'); s.id='fdCss'; s.textContent=CSS; document.head.append(s); }
    el.classList.add('fd-gal');
    var im=function(id){ return "<i style='background-image:"+endereco(id,false,true)+"'></i><i style='background-image:"+endereco(id,true,true)+"'></i>"; };
    function pintar(){ var v=atualV(); el.innerHTML='<button type="button" data-f="padrao" aria-pressed="'+(v==='padrao')+'"><span class="fd-im">'+im(daCor())+'</span><b><span class="material-symbols-outlined" style="font-size:15px" aria-hidden="true">palette</span>Acompanha a cor</b><span class="fd-ok" aria-hidden="true">✓</span></button>'+
      LISTA.map(function(x){ return '<button type="button" data-f="'+x[0]+'" aria-pressed="'+(v===x[0])+'"><span class="fd-im">'+im(x[0])+'</span><b><u style="background:'+x[2]+'"></u>'+x[1]+'</b><span class="fd-ok" aria-hidden="true">✓</span></button>'; }).join(''); }
    el.onclick=function(e){ var b=e.target.closest('[data-f]'); if(!b) return; escolher(b.dataset.f); pintar(); };
    pintar(); return pintar;
  }
  window.EsmerionFundos={ LISTA:LISTA, aplicar:aplicar, atual:atual, qual:qual, normal:normal, galeria:galeria, nome:function(claro){ return POR[qual(claro)][1]; } };
  aplicar();
  if(window.EsmerionAndroid||H.hasAttribute('data-celular')){ var pe=emPe(); addEventListener('resize',function(){ if(emPe()!==pe && innerWidth>300){ pe=!pe; aplicar(); } }); }
})();
