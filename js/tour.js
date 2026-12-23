/* Tour do site: r = área destacada, em % da imagem (x, y, largura, altura) */
const PASSOS = {
 "pc": [
  {
   "i": "d-ajustes",
   "r": [
    2.08,
    12.19,
    95.11,
    36.36
   ],
   "t": "Tudo começa pela pasta de dados",
   "p": "Na primeira abertura você cria uma pasta nova ou conecta a que já usa. Nela ficam a planilha, os perfis e a aparência."
  },
  {
   "i": "d-dashboard",
   "r": [
    30.6,
    89.57,
    38.81,
    9.43
   ],
   "t": "O dock leva a cada tela",
   "p": "Passe o mouse para ver o nome e clique para abrir. “Mais” mostra o menu completo."
  },
  {
   "i": "d-dashboard",
   "r": [
    88.51,
    1.89,
    9.99,
    7.38
   ],
   "t": "Um perfil para cada pessoa",
   "p": "Ana e Bruno usam a mesma planilha. Cada lançamento guarda quem o fez, e cada perfil tem as próprias preferências."
  },
  {
   "i": "d-estrutura",
   "r": [
    2.08,
    12.47,
    31.92,
    55.64
   ],
   "t": "Cadastre contas e categorias",
   "p": "Banco, carteira e cartão, com o saldo inicial. As categorias já vêm prontas e podem ser mudadas."
  },
  {
   "i": "d-lancamento",
   "r": [
    2.08,
    12.47,
    95.11,
    86.53
   ],
   "t": "Registre uma compra parcelada",
   "p": "Valor da parcela, conta, categoria e número de vezes. O Esmerion distribui as parcelas pelos meses seguintes."
  },
  {
   "i": "d-transacoes",
   "r": [
    3.31,
    20.96,
    93.37,
    59.61
   ],
   "t": "Confira o mês em Transações",
   "p": "Filtre por conta, tipo ou texto. Edite, exclua ou marque como efetivado o que estava pendente."
  },
  {
   "i": "d-dashboard",
   "r": [
    2.08,
    12.47,
    95.11,
    17.85
   ],
   "t": "Veja o resumo do mês",
   "p": "Despesas, saldo do orçamento, receitas, projeção e a categoria que mais pesou."
  },
  {
   "i": "d-dashboard",
   "r": [
    57.8,
    33.1,
    38.8,
    41.8
   ],
   "t": "Descubra onde o orçamento aperta",
   "p": "O traço marca o limite. A etiqueta muda quando a categoria se aproxima dele ou passa."
  },
  {
   "i": "d-poupanca",
   "r": [
    2.08,
    63.87,
    95.11,
    25.29
   ],
   "t": "Acompanhe o que você guardou",
   "p": "Informe o valor aplicado e o valor atual. O Esmerion calcula o lucro e a rentabilidade."
  },
  {
   "i": "d-trabalho",
   "r": [
    2.08,
    24.22,
    95.11,
    63.2
   ],
   "t": "Organize a escala de trabalho",
   "p": "O calendário marca trabalho, folga, salário e fatura do cartão. Um alarme avisa antes do início do turno."
  },
  {
   "i": "d-avisos",
   "r": [
    2.08,
    23.75,
    95.11,
    66.92
   ],
   "t": "Deixe recados no quadro",
   "p": "Post-its coloridos por perfil. Arraste para mover e puxe o canto para mudar o tamanho."
  },
  {
   "i": "d-mobile",
   "r": [
    2.08,
    12.47,
    95.84,
    76.68
   ],
   "t": "Receba o que foi lançado no celular",
   "p": "Os arquivos enviados pelo telefone aparecem aqui. Você confere e inclui na planilha, sem duplicar."
  },
  {
   "i": "d-personalizacao",
   "r": [
    2.08,
    41.77,
    95.11,
    25.64
   ],
   "t": "Deixe com a sua cara",
   "p": "Tema, cores, fundo e a curvatura do dock. Tudo fica salvo no seu perfil."
  }
 ],
 "cel": [
  {
   "i": "m-dashboard",
   "r": [
    3.5,
    10.48,
    92.99,
    41.33
   ],
   "t": "O mesmo resumo, no bolso",
   "p": "Os números do mês aparecem ao abrir, com os mesmos cálculos do computador."
  },
  {
   "i": "m-dashboard",
   "r": [
    2.5,
    89.3,
    95.0,
    9.7
   ],
   "t": "O dock fica sempre à mão",
   "p": "Home, novo lançamento, funções, ajustes e perfil num toque."
  },
  {
   "i": "m-novo",
   "r": [
    3.5,
    10.48,
    92.99,
    88.52
   ],
   "t": "Lance na hora da compra",
   "p": "Tipo, data, valor, conta e categoria. Funciona sem sinal."
  },
  {
   "i": "m-transacoes",
   "r": [
    3.5,
    10.48,
    92.99,
    88.52
   ],
   "t": "Consulte e corrija",
   "p": "Busque por descrição, conta ou categoria e toque num lançamento para editar."
  },
  {
   "i": "m-ajustes",
   "r": [
    3.5,
    39.73,
    92.99,
    59.27
   ],
   "t": "Traga os dados do computador",
   "p": "Conecte a planilha e as configurações da mesma pasta usada no Esmerion Desktop. Um resumo aparece antes de trocar qualquer dado."
  },
  {
   "i": "m-enviar",
   "r": [
    3.5,
    10.48,
    92.99,
    70.93
   ],
   "t": "Envie de volta ao computador",
   "p": "Selecione os lançamentos novos e salve o arquivo na pasta de dados. Reenviar o mesmo lançamento não duplica."
  },
  {
   "i": "m-trabalho",
   "r": [
    0.7,
    8.73,
    98.6,
    90.27
   ],
   "t": "O alarme toca com o app fechado",
   "p": "O celular avisa antes do turno, conforme a sua escala. Você autoriza as notificações se quiser usar."
  },
  {
   "i": "m-personalizacao",
   "r": [
    7.35,
    20.23,
    85.3,
    12.8
   ],
   "t": "Escolha a forma do dock",
   "p": "De reta a cápsula, com ajuste fino, como no computador."
  }
 ]
};
(() => {
  const $ = id => document.getElementById(id), palco = $('palco'), im = $('tImg'), foco = $('tFoco'), lista = $('tLista');
  const abas = [...document.querySelectorAll('.abas button')];
  let v = location.hash.startsWith('#celular') || (!location.hash && innerWidth < 700) ? 'cel' : 'pc', i = Math.max(0, (parseInt(location.hash.split('-')[1], 10) || 1) - 1);
  function mostrar(n, rolar) {
    const P = PASSOS[v]; i = Math.max(0, Math.min(P.length - 1, n)); const p = P[i];
    palco.classList.toggle('fone', v === 'cel');
    im.width = v === 'cel' ? 640 : 1800; im.height = v === 'cel' ? 1313 : 1122;
    im.src = 'img/' + p.i + '.webp'; im.alt = 'Tela do Esmerion: ' + p.t;
    ['left', 'top', 'width', 'height'].forEach((k, j) => foco.style[k] = p.r[j] + '%');
    $('tConta').textContent = 'Passo ' + (i + 1) + ' de ' + P.length; $('tTit').textContent = p.t; $('tTxt').textContent = p.p;
    $('tAnt').disabled = i === 0; $('tSeg').textContent = i < P.length - 1 ? 'Próximo' : v === 'pc' ? 'Ver no celular' : 'Recomeçar';
    abas.forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    lista.innerHTML = P.map((x, k) => '<li><button type="button" data-k="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '>' + x.t + '</button></li>').join('');
    history.replaceState(null, '', '#' + (v === 'cel' ? 'celular' : 'computador') + '-' + (i + 1));
    if (P[i + 1]) new Image().src = 'img/' + P[i + 1].i + '.webp';
    if (rolar) $('tour').scrollIntoView({ block: 'start' });
  }
  const trocar = x => { v = x; mostrar(0); };
  const seguir = () => i < PASSOS[v].length - 1 ? mostrar(i + 1) : trocar(v === 'pc' ? 'cel' : 'pc');
  $('tSeg').onclick = seguir; $('tAnt').onclick = () => mostrar(i - 1);
  abas.forEach(b => b.onclick = () => trocar(b.dataset.v));
  lista.onclick = e => { const b = e.target.closest('button'); if (b) mostrar(+b.dataset.k, true); };
  addEventListener('keydown', e => { if (e.target.closest('input')) return; if (e.key === 'ArrowRight') seguir(); if (e.key === 'ArrowLeft') mostrar(i - 1); });
  mostrar(i);
})();
