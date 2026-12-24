/* O convite vem depois do "#": essa parte do endereço não é enviada ao site. */
(() => {
  const $ = id => document.getElementById(id), id = (location.hash.match(/^#([\w-]{20,100})$/) || [])[1];
  if (!id) {
    $('titulo').textContent = 'Este convite não está completo'; $('lead').textContent = 'Peça para a pessoa enviar o link de novo e abra o endereço inteiro.'; $('aceitar').hidden = true; return;
  }
  $('abrir').href = 'esmerion-convite://aceitar/' + id;
  if (/Android/i.test(navigator.userAgent)) $('celular').hidden = false;
  if (/iPhone|iPad/i.test(navigator.userAgent)) { $('iphone').hidden = false; $('abrir').hidden = true; }
  $('copiar').onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(location.href); b.textContent = 'Copiado'; }
    catch { prompt('Copie o convite:', location.href); }
  };
})();
