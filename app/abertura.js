/* Animação de abertura: o nome aparece, as letras "smerion" viram a moeda, a moeda completa o logotipo e o Esmerion abre.
   O MESMO arquivo no Desktop e no Mobile. Toque pula. Não aparece com as animações desligadas, e só uma vez cada vez que o programa é aberto.
   As letras são desenhos (Inter ExtraBold), então não dependem da fonte ter carregado. */
(function(){
  'use strict';
  var KEY='gf-abertura', SESSAO='esmerion-abriu', D=document, H=D.documentElement;
  var LETRAS=[[80.5,42.1,32.3,35.6,"M16.1 35.6Q11.7 35.6 8.3 34.3Q4.9 33.1 2.7 30.7Q0.6 28.4 0 25.1L10 23.5Q10.7 25.7 12.2 26.9Q13.7 28 16.5 28Q18.7 28 20 27.2Q21.3 26.5 21.3 25.2Q21.3 24 20.3 23.2Q19.3 22.5 17.1 22.1L11.1 20.9Q6 19.9 3.4 17.4Q0.9 14.9 0.9 11Q0.9 7.5 2.7 5.1Q4.6 2.6 8 1.3Q11.4 0 16.1 0Q20.4 0 23.6 1.2Q26.8 2.3 28.7 4.5Q30.7 6.6 31.3 9.6L21.8 11.1Q21.3 9.4 19.9 8.4Q18.4 7.4 16.2 7.4Q14.3 7.4 13 8.2Q11.6 9 11.6 10.3Q11.6 11.4 12.4 12.1Q13.3 12.9 15.5 13.4L22.1 14.6Q27.2 15.6 29.7 17.9Q32.3 20.2 32.3 23.9Q32.3 27.5 30.2 30.1Q28.1 32.7 24.5 34.2Q20.8 35.6 16.1 35.6Z"],[117.7,42.0,51.5,35.0,"M0 35V0.5H9.9L10.5 9.4H9.8Q10.6 6.1 12.2 4Q13.8 1.9 15.9 1Q18 0 20.3 0Q24 0 26.3 2.4Q28.6 4.8 29.8 10.2H28.6Q29.5 6.5 31.2 4.3Q33 2 35.4 1Q37.8 0 40.4 0Q43.7 0 46.2 1.4Q48.7 2.8 50.1 5.4Q51.5 8 51.5 11.7V35H40.8V14.1Q40.8 11.5 39.4 10.2Q38 8.8 35.9 8.8Q34.4 8.8 33.2 9.5Q32.1 10.2 31.5 11.4Q30.9 12.6 30.9 14.3V35H20.6V14Q20.6 11.6 19.3 10.2Q17.9 8.8 15.8 8.8Q14.3 8.8 13.2 9.5Q12 10.2 11.4 11.4Q10.8 12.7 10.8 14.5V35Z"],[174.4,42.1,33.7,35.6,"M17.4 35.6Q12 35.6 8.1 33.5Q4.2 31.3 2.1 27.3Q0 23.3 0 17.8Q0 12.5 2.1 8.5Q4.2 4.5 8 2.2Q11.8 0 17 0Q20.7 0 23.7 1.1Q26.7 2.3 29 4.5Q31.2 6.8 32.4 10Q33.7 13.3 33.7 17.6V20.3H3.8V14H28.5L23.5 15.5Q23.5 13.1 22.8 11.4Q22 9.7 20.6 8.7Q19.2 7.8 17.1 7.8Q15 7.8 13.6 8.8Q12.1 9.7 11.3 11.4Q10.6 13.1 10.6 15.3V19.8Q10.6 22.5 11.5 24.3Q12.3 26 13.9 26.9Q15.5 27.8 17.6 27.8Q19 27.8 20.2 27.4Q21.4 27 22.3 26.2Q23.1 25.4 23.6 24.2L33.2 25.8Q32.3 28.8 30.2 31Q28.1 33.2 24.8 34.4Q21.6 35.6 17.4 35.6Z"],[213.1,42.1,22.0,34.9,"M0 34.9V0.4H10.5V6.7H10.8Q11.8 3.3 13.9 1.7Q16.1 0 18.9 0Q19.6 0 20.5 0.1Q21.3 0.2 22 0.4V9.8Q21.2 9.5 19.9 9.3Q18.7 9.2 17.7 9.2Q15.7 9.2 14.1 10.1Q12.6 11 11.7 12.5Q10.8 14 10.8 16.1V34.9Z"],[238.9,28.1,11.1,48.9,"M0.2 48.9V14.4H11V48.9ZM5.6 10.4Q3.3 10.4 1.6 8.8Q0 7.3 0 5.2Q0 3 1.6 1.5Q3.3 0 5.6 0Q7.9 0 9.5 1.5Q11.1 3 11.1 5.2Q11.1 7.3 9.5 8.9Q7.9 10.4 5.6 10.4Z"],[255.0,42.1,34.7,35.6,"M17.4 35.6Q11.9 35.6 8.1 33.4Q4.2 31.1 2.1 27.1Q0 23.1 0 17.8Q0 12.5 2.1 8.5Q4.2 4.5 8.1 2.2Q11.9 0 17.4 0Q22.8 0 26.6 2.2Q30.5 4.5 32.6 8.5Q34.7 12.5 34.7 17.8Q34.7 23.1 32.6 27.1Q30.5 31.1 26.6 33.4Q22.8 35.6 17.4 35.6ZM17.4 27.4Q19.4 27.4 20.8 26.1Q22.3 24.9 23 22.8Q23.7 20.6 23.7 17.8Q23.7 14.9 23 12.7Q22.3 10.6 20.8 9.4Q19.4 8.2 17.4 8.2Q15.3 8.2 13.9 9.4Q12.4 10.6 11.7 12.7Q11 14.9 11 17.8Q11 20.6 11.7 22.8Q12.4 24.9 13.9 26.1Q15.3 27.4 17.4 27.4Z"],[294.9,42.1,33.1,34.9,"M10.8 15.3V34.9H0V0.4H10.1L10.3 9.1H9.9Q11.1 5 13.8 2.5Q16.5 0 21.1 0Q24.7 0 27.4 1.6Q30.1 3.2 31.6 6.1Q33.1 9.1 33.1 13V34.9H22.3V15.1Q22.3 12.2 20.8 10.5Q19.3 8.9 16.7 8.9Q14.9 8.9 13.6 9.6Q12.3 10.4 11.5 11.8Q10.8 13.2 10.8 15.3Z"]];
  var E='M3.5 0H40.5A3.5 3.5 0 0 1 44 3.5V7.5A3.5 3.5 0 0 1 40.5 11H11V17.5H29.5A3.5 3.5 0 0 1 33 21V25A3.5 3.5 0 0 1 29.5 28.5H11V35H18.5A3.5 3.5 0 0 1 22 38.5V42.5A3.5 3.5 0 0 1 18.5 46H3.5A3.5 3.5 0 0 1 0 42.5V3.5A3.5 3.5 0 0 1 3.5 0Z';
  function ler(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function calmo(){ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return false; } }
  var ligada=function(){ return ler(KEY)!=='off'; };
  /** pronto(): o programa já desenhou a tela? · fim(): chamado quando a animação sai */
  function tocar(o){
    o=o||{}; if(!D.body || !D.body.animate || D.getElementById('abertura')) return null;
    var vw=window.innerWidth, vh=window.innerHeight, T=Math.round(Math.max(96,Math.min(148,Math.min(vw,vh)*.3))), u=T/72;
    var cx=vw/2, cy=vh/2, larg=296*u, s0=Math.min(1,Math.min(vw*.8,520)/larg), ini=(54-180)*u*s0;
    var mx=cx+(68-54)*u, my=cy+(71.5-54)*u, longe=Math.hypot(Math.max(mx,vw-mx),Math.max(my,vh-my))+30;
    var el=D.createElement('div'); el.id='abertura'; el.setAttribute('aria-hidden','true');
    el.style.cssText='position:fixed;inset:0;z-index:2147483000;overflow:hidden;contain:strict;cursor:pointer;background:#07131f;touch-action:none';
    var px=function(v){ return (v*u).toFixed(2)+'px'; };
    var peca=function(x,y,w,h,d,cor){ return '<svg viewBox="0 0 '+w+' '+h+'" style="position:absolute;overflow:visible;display:block;left:'+px(x-18)+';top:'+px(y-18)+';width:'+px(w)+';height:'+px(h)+'"><path d="'+d+'" fill="'+cor+'"/></svg>'; };
    var bx=184, by=59.5, R=6.3; // onde as letras se encontram
    var desenho='<div class="ab-g" style="position:absolute;left:'+(cx-T/2)+'px;top:'+(cy-T/2)+'px;width:'+T+'px;height:'+T+'px">'+
      '<div class="ab-q" style="position:absolute;inset:0;border-radius:'+px(17)+';background:linear-gradient(135deg,#13b893,#056a68);box-shadow:0 '+px(5)+' '+px(18)+' rgba(8,150,125,.32);opacity:0"></div>'+
      '<div class="ab-e" style="position:absolute;inset:0">'+peca(32,31,44,46,E,'#fff')+'<div class="ab-b" style="position:absolute;left:'+px(25)+';top:'+px(48)+';width:'+px(32)+';height:'+px(11)+';border-radius:'+px(3.5)+';background:#fff;transform-origin:0 50%"></div></div>'+LETRAS.map(function(l){ return peca(l[0],l[1],l[2],l[3],l[4],'#fff').replace('<svg ','<svg class="ab-l" '); }).join('')+
      '<div class="ab-x" style="position:absolute;left:0;top:0;width:0;height:0"><div class="ab-y"><div class="ab-m" style="position:absolute;left:'+px(-R)+';top:'+px(-R)+';width:'+px(2*R)+';height:'+px(2*R)+';border-radius:50%;background:#ffc219;opacity:0"></div></div></div></div>';
    var an=[], LOGO=1690, ABRE=360, comecou=0, acabou=false, saindo=false;
    var q=function(c){ return el.querySelector('.ab-'+c); };
    var mover=function(x,q,op){ var a=x.animate(q,Object.assign({fill:'both',easing:'linear'},op)); an.push(a); return a; };
    var SAI='cubic-bezier(.2,.8,.25,1)', JUNTA='cubic-bezier(.55,0,.75,.35)', MOLA='cubic-bezier(.3,1.5,.5,1)';
    var comecar=function(){ comecou=performance.now(); el.innerHTML=desenho;
    /* 1. o nome aparece */
    mover(q('e'),[{opacity:0,transform:'translateY('+px(20)+')'},{opacity:1,transform:'none'}],{duration:300,easing:SAI});
    [].forEach.call(el.querySelectorAll('.ab-l'),function(p,i){
      var l=LETRAS[i], dx=(bx-l[0]-l[2]/2)*u, dy=(by-l[1]-l[3]/2)*u, dentro=640+[90,45,0,20,50,80,115][i];
      mover(p,[{opacity:0,transform:'translateY('+px(20)+')'},{opacity:1,transform:'none'}],{duration:300,delay:30+i*28,easing:SAI,fill:'backwards'});
      /* 2. as letras se juntam */
      mover(p,[{opacity:1,transform:'none',offset:0},{opacity:1,offset:.8},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate('+(dx>0?1:-1)*70+'deg) scale(.16)'}],{duration:230,delay:dentro,easing:JUNTA,fill:'forwards'});
    });
    /* 3. viram a moeda, que cresce a cada letra */
    var g=1/s0*1.05;
    mover(q('m'),[{opacity:0,transform:'scale(0)',offset:0},{opacity:1,transform:'scale('+g*.7+')',offset:.25},{transform:'scale('+g*1.35+')',offset:.75},{opacity:1,transform:'scale('+g*1.15+')'}],{duration:250,delay:800});
    /* 4. a moeda salta para o lugar dela enquanto o E vai para o centro e cresce */
    var x0=(bx-18)*u, x1=(68-18)*u, y0=(by-18)*u, y1=(71.5-18)*u;
    mover(q('g'),[{transform:'translateX('+ini+'px) scale('+s0+')'},{transform:'none'}],{duration:420,delay:990,easing:'cubic-bezier(.5,0,.15,1)'});
    mover(q('x'),[{transform:'translateX('+x0+'px)'},{transform:'translateX('+x1+'px)'}],{duration:400,delay:1040,easing:'cubic-bezier(.4,.1,.6,1)'});
    mover(q('y'),[{transform:'translateY('+y0+'px)',easing:'cubic-bezier(.2,.7,.5,1)'},{transform:'translateY('+(y0-62*u)+'px)',offset:.45,easing:'cubic-bezier(.5,0,.85,.4)'},{transform:'translateY('+y1+'px)'}],{duration:400,delay:1040});
    mover(q('m'),[{opacity:1,transform:'scale('+g*1.15+')'},{opacity:1,transform:'scale(1)',offset:.62},{opacity:1,transform:'scale(1.32,.66)',offset:.7},{opacity:1,transform:'scale(.9,1.14)',offset:.84},{opacity:1,transform:'scale(1)'}],{duration:600,delay:1050,fill:'forwards'});
    mover(q('b'),[{transform:'none'},{transform:'scaleX(.3)'}],{duration:260,delay:1080,easing:'cubic-bezier(.5,0,.3,1)'}); // a perna de baixo do E encolhe e abre o lugar da moeda
    /* 5. o quadro verde fecha o logotipo */
    mover(q('q'),[{opacity:0,transform:'scale(.7)'},{opacity:1,offset:.45},{opacity:1,transform:'none'}],{duration:300,delay:1240,easing:MOLA});
    };
    var tirar=function(){ if(acabou) return; acabou=true; try{ el.remove(); }catch(e){} removeEventListener('keydown',pular); if(o.fim) o.fim(); };
    /* 6. a moeda abre e mostra o programa */
    var abrir=function(rapido){
      if(saindo||acabou) return; saindo=true; el.style.pointerEvents='none';
      var ms=rapido?200:ABRE;
      try{ CSS.registerProperty({name:'--ab-r',syntax:'<length>',inherits:false,initialValue:'0px'}); }catch(e){}
      var furo='radial-gradient(circle at '+mx+'px '+my+'px,transparent var(--ab-r),#000 calc(var(--ab-r) + 1px))', iris=window.CSS && CSS.registerProperty && !rapido;
      if(iris){ el.style.webkitMaskImage=furo; el.style.maskImage=furo; el.style.background='radial-gradient(circle at '+mx+'px '+my+'px,#ffc219 calc(var(--ab-r) + '+px(4)+'),#07131f calc(var(--ab-r) + '+px(4)+' + 1px))'; }
      mover(el,iris?[{'--ab-r':'0px'},{'--ab-r':longe+'px'}]:[{opacity:1},{opacity:0}],{duration:ms,easing:'cubic-bezier(.6,0,.6,1)'});
      if(iris && comecou) mover(q('g'),[{transform:'none'},{transform:'scale(1.12)'}],{duration:ms,easing:'ease-in'});
      setTimeout(tirar,ms+20);
    };
    var pular=function(){ abrir(true); };
    el.addEventListener('pointerdown',pular); addEventListener('keydown',pular);
    D.body.appendChild(el);
    var espera=function(){ if(performance.now()-comecou<LOGO) setTimeout(espera,30); else abrir(); };
    // o programa carrega primeiro, atrás do fundo liso: num celular lento, desenhar os dois juntos faria a animação engasgar
    var t0=performance.now(), prepara=function(){ if(saindo) return; if(!o.pronto || o.pronto() || performance.now()-t0>1500) requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(!saindo){ comecar(); espera(); } }); }); else setTimeout(prepara,16); };
    if(o.filme) comecar(); else prepara();
    setTimeout(tirar,6000); // aconteça o que acontecer, a tela é liberada
    return { el:el, abrir:abrir, animacoes:an, logo:LOGO, abre:ABRE };
  }
  window.EsmerionAbertura={ ligada:ligada, ligar:function(v){ try{ v?localStorage.removeItem(KEY):localStorage.setItem(KEY,'off'); }catch(e){} }, tocar:tocar };
  var ja=true; try{ ja=!!sessionStorage.getItem(SESSAO); sessionStorage.setItem(SESSAO,'1'); }catch(e){}
  var s=D.currentScript; if(!s || !s.hasAttribute('data-ao-abrir')) return;
  if(ja || !ligada() || H.getAttribute('data-animacoes')==='off' || ler('gf-animacoes')==='off' || calmo()) return;
  try{ tocar({ pronto:function(){ var r=D.getElementById('root'); return !!D.querySelector('.ac-tela') || (r ? r.childElementCount>0 : D.readyState==='complete'); } }); }catch(e){ var x=D.getElementById('abertura'); if(x) x.remove(); }
})();
