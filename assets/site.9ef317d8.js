(function () {
  // botão flutuante: só depois de rolar a primeira tela
  var flut = document.querySelector('.flutuante');
  function rolar() { if (flut) flut.classList.toggle('visivel', window.scrollY > 520); }
  window.addEventListener('scroll', rolar, { passive: true });
  rolar();

  // filtro da página de resultados
  var botoes = document.querySelectorAll('[data-filtro]');
  botoes.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filtro');
      botoes.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      b.closest('[data-view]').querySelectorAll('[data-casos]').forEach(function (g) {
        g.hidden = f !== 'todos' && g.getAttribute('data-casos') !== f;
      });
    });
  });
  // endereço do mapa sempre em uma linha: usa o maior tamanho que cabe no cartão
  function ajustarEndereco() {
    document.querySelectorAll('.mapa-end').forEach(function (el) {
      var caixa = el.parentElement;
      if (!caixa || !caixa.clientWidth) return;
      var cs = getComputedStyle(caixa);
      var livre = caixa.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var teto = parseFloat(getComputedStyle(document.documentElement).fontSize) * (window.innerWidth < 640 ? 1.5 : 1.85);
      el.style.display = 'inline-block';
      el.style.fontSize = teto + 'px';
      var largura = el.getBoundingClientRect().width;
      var tam = largura > livre ? Math.floor(teto * livre / largura * 10) / 10 : teto;
      el.style.display = '';
      el.style.fontSize = tam + 'px';
    });
  }
  ajustarEndereco();
  window.addEventListener('resize', ajustarEndereco);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarEndereco);
  // menu do celular: abre e fecha pelo botão
  var topo = document.querySelector('.topo');
  var botaoMenu = document.querySelector('.menu-btn');
  function menu(aberto) {
    if (!topo || !botaoMenu) return;
    topo.classList.toggle('aberto', aberto);
    botaoMenu.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  }
  if (botaoMenu) {
    botaoMenu.addEventListener('click', function () { menu(!topo.classList.contains('aberto')); });
    document.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') menu(false); });
  }
  // procedimentos no celular: cada cartão abre a lista do seu grupo
  var abrir = document.querySelectorAll('.grupo-abrir');
  function grupo(b, aberto) {
    b.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    var c = b.closest('.grupo-cartao');
    if (c) c.classList.toggle('aberto', aberto);
    var p = document.getElementById(b.getAttribute('aria-controls'));
    if (p) p.hidden = !aberto;
  }
  abrir.forEach(function (b) {
    grupo(b, false);
    b.addEventListener('click', function () {
      var estava = b.getAttribute('aria-expanded') === 'true';
      abrir.forEach(function (o) { grupo(o, false); });
      if (!estava) grupo(b, true);
    });
  });
  // resultados da página inicial no celular: um caso por vez, trocado pelos pontos
  document.querySelectorAll('.res-home .tres').forEach(function (g) {
    var casos = g.querySelectorAll('.caso');
    if (!casos.length) return;
    var nav = document.createElement('div');
    nav.className = 'res-pontos';
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', 'Escolher resultado');
    function ir(n) {
      casos.forEach(function (c, i) { c.classList.toggle('ativo', i === n); });
      nav.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === n ? 'true' : 'false'); });
    }
    casos.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'res-ponto';
      b.setAttribute('aria-label', 'Resultado ' + (i + 1) + ' de ' + casos.length);
      b.addEventListener('click', function () { ir(i); });
      nav.appendChild(b);
    });
    if (casos.length > 1) g.appendChild(nav);
    ir(0);
  });
})();
