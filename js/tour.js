/* Tour do site: r = área destacada, em % da imagem (x, y, largura, altura) */
const PASSOS = {
 "pc": [
  {
   "i": "d-ajustes",
   "r": [
    2.61,
    13.26,
    94.06,
    18.24
   ],
   "t": "Entre com a sua conta",
   "p": "Google ou Microsoft, a mesma no computador e no celular. A planilha fica na sua nuvem e os dois gravam nela. Quem prefere o Dropbox escolhe uma pasta de dados."
  },
  {
   "i": "d-ajustes",
   "r": [
    2.61,
    33.1,
    94.06,
    19.19
   ],
   "t": "Baixe ou envie a planilha",
   "p": "Salve uma cópia para abrir no Excel ou mande pelo WhatsApp ou por e-mail."
  },
  {
   "i": "d-ajustes",
   "r": [
    2.61,
    53.6,
    94.06,
    30.41
   ],
   "t": "Um backup por dia",
   "p": "O Esmerion guarda as cópias na sua nuvem, e você volta para qualquer uma pela data."
  },
  {
   "i": "d-dashboard",
   "r": [
    28.38,
    89.04,
    43.25,
    8.82
   ],
   "t": "O dock leva a cada tela",
   "p": "Passe o mouse para ver o nome e clique para abrir. “Mais” mostra o menu completo."
  },
  {
   "i": "d-dashboard",
   "r": [
    87.56,
    3.21,
    10.11,
    6.42
   ],
   "t": "Um perfil para cada pessoa",
   "p": "Ana e Bruno usam a mesma planilha. Cada lançamento guarda quem o fez, e cada perfil tem as próprias preferências."
  },
  {
   "i": "d-estrutura",
   "r": [
    3,
    15.24,
    30.39,
    61.9
   ],
   "t": "Cadastre contas e categorias",
   "p": "Banco, carteira e cartão, com o saldo inicial. As categorias já vêm prontas e podem ser mudadas."
  },
  {
   "i": "d-lancamento",
   "r": [
    3,
    15.24,
    93.17,
    83.66
   ],
   "t": "Registre uma compra parcelada",
   "p": "Valor da parcela, conta, categoria e número de vezes. O Esmerion distribui as parcelas pelos meses seguintes."
  },
  {
   "i": "d-transacoes",
   "r": [
    4.42,
    25,
    90.33,
    58.68
   ],
   "t": "Confira o mês em Transações",
   "p": "Filtre por conta, tipo ou texto. Edite, exclua ou marque como efetivado o que estava pendente."
  },
  {
   "i": "d-dashboard",
   "r": [
    3,
    15.24,
    93.17,
    17.67
   ],
   "t": "Veja o resumo do mês",
   "p": "Despesas, saldo do orçamento, receitas, projeção e a categoria que mais pesou."
  },
  {
   "i": "d-dashboard",
   "r": [
    57.93,
    34.52,
    38.24,
    47.59
   ],
   "t": "Descubra onde o orçamento aperta",
   "p": "O traço marca o limite. A etiqueta muda quando a categoria se aproxima dele ou passa."
  },
  {
   "i": "d-poupanca",
   "r": [
    3,
    59.65,
    93.17,
    27.01
   ],
   "t": "Acompanhe o que você guardou",
   "p": "Informe o valor aplicado e o valor atual. O Esmerion calcula o lucro e a rentabilidade."
  },
  {
   "i": "d-trabalho",
   "r": [
    3,
    28.74,
    93.17,
    70.16
   ],
   "t": "Organize a escala de trabalho",
   "p": "O calendário marca trabalho, folga, salário e fatura do cartão. Um alarme avisa antes do início do turno."
  },
  {
   "i": "d-avisos",
   "r": [
    3,
    30.21,
    93.17,
    68.69
   ],
   "t": "Deixe recados no quadro",
   "p": "Post-its coloridos por perfil. Arraste para mover e puxe o canto para mudar o tamanho."
  },
  {
   "i": "d-mobile",
   "r": [
    3,
    15.24,
    94,
    71.39
   ],
   "t": "Usa o Dropbox? Receba por aqui",
   "p": "Sem a conta conectada, os arquivos enviados pelo celular aparecem nesta tela. Você confere e inclui na planilha, sem duplicar."
  },
  {
   "i": "d-paisagens",
   "r": [
    50.2,
    11,
    48,
    55
   ],
   "t": "Uma paisagem para cada cor",
   "p": "São dez cores, cada uma com o seu fundo claro e escuro. Trocou a cor, o fundo troca junto."
  },
  {
   "i": "d-personalizacao",
   "r": [
    2.61,
    35,
    94.06,
    39.19
   ],
   "t": "Deixe com a sua cara",
   "p": "Tema, cores, fundo e a curvatura do dock. Tudo fica salvo no seu perfil."
  },
  {
   "i": "d-vidro",
   "r": [
    4.42,
    30.75,
    43.25,
    47.06
   ],
   "t": "Escolha o vidro",
   "p": "Do ultratransparente ao fosco, com prévia na hora. A escolha vale para o programa todo e também no celular."
  }
 ],
 "cel": [
  {
   "i": "m-dashboard",
   "r": [
    4.44,
    12.18,
    91.11,
    46.87
   ],
   "t": "O mesmo resumo, no bolso",
   "p": "Os números do mês aparecem ao abrir, com os mesmos cálculos do computador."
  },
  {
   "i": "m-dashboard",
   "r": [
    3.33,
    89.45,
    93.33,
    8.93
   ],
   "t": "O dock fica sempre à mão",
   "p": "Home, novo lançamento, funções, ajustes e perfil num toque."
  },
  {
   "i": "m-novo",
   "r": [
    4.44,
    12.18,
    91.11,
    86.72
   ],
   "t": "Lance na hora da compra",
   "p": "Tipo, data, valor, conta e categoria. Funciona sem sinal."
  },
  {
   "i": "m-transacoes",
   "r": [
    4.44,
    12.18,
    91.11,
    86.72
   ],
   "t": "Consulte e corrija",
   "p": "Busque por descrição, conta ou categoria e toque num lançamento para editar."
  },
  {
   "i": "m-ajustes",
   "r": [
    4.44,
    10.28,
    91.11,
    32
   ],
   "t": "A mesma planilha do computador",
   "p": "Entre com a mesma conta, e o celular grava direto na planilha. O que mudou no computador também vem para cá."
  },
  {
   "i": "m-ajustes",
   "r": [
    4.44,
    53,
    91.11,
    37
   ],
   "t": "Backup e convite",
   "p": "O backup é feito de madrugada. Com o Google, dá para convidar outra pessoa para a mesma planilha."
  },
  {
   "i": "m-widget",
   "r": [
    4.44,
    10.28,
    91.11,
    23.82
   ],
   "t": "Lance sem abrir o aplicativo",
   "p": "Coloque o widget na tela inicial e anote a despesa ali mesmo. Ela entra na planilha quando você abrir o Esmerion."
  },
  {
   "i": "m-enviar",
   "r": [
    4.44,
    12.18,
    91.11,
    86.72
   ],
   "t": "Usa o Dropbox? Envie por aqui",
   "p": "Sem a conta conectada, selecione os lançamentos novos e salve o arquivo na pasta de dados. Reenviar o mesmo lançamento não duplica."
  },
  {
   "i": "m-trabalho",
   "r": [
    4.44,
    22.46,
    91.11,
    55.21
   ],
   "t": "O alarme toca com o app fechado",
   "p": "O celular avisa antes do turno, conforme a sua escala. Você autoriza as notificações se quiser usar."
  },
  {
   "i": "m-personalizacao",
   "r": [
    4.44,
    10.55,
    91.11,
    56.16
   ],
   "t": "Escolha a forma do dock",
   "p": "De reta a cápsula, com ajuste fino, como no computador."
  },
  {
   "i": "m-vidro",
   "r": [
    7,
    32,
    86,
    50
   ],
   "t": "Escolha o vidro",
   "p": "Arraste para deixar o aplicativo mais transparente ou mais fosco. Vale também no computador."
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
