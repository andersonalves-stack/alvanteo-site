(function () {
  "use strict";

  var D = window.ALVANTEO_DADOS;
  if (!D) return;

  // ---------- WhatsApp ----------
  var PEDACOS = ["55", "35", "9974", "69151"];
  function linkWa(texto) {
    return "https://wa.me/" + PEDACOS.join("") + "?text=" + encodeURIComponent(texto);
  }
  function ligarWa(el, texto) {
    el.setAttribute("href", linkWa(texto));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  }
  function ligarTodos() {
    var els = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < els.length; i++) {
      if (els[i].id === "res-botao") continue;
      ligarWa(els[i], D.mensagemGeral);
    }
  }

  function porId(lista, id) {
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  // ---------- Montador ----------
  var estado = { passo: 1, negocio: null, solucao: null };
  var $ = function (id) { return document.getElementById(id); };
  var paineis = [null, $("passo-1"), $("passo-2"), $("passo-3")];
  var voltar = $("mont-voltar");
  var aviso = $("mont-aviso");
  var pre = $("mont-pre");
  var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function criarOpcoes() {
    var ln = $("lista-negocios");
    D.negocios.forEach(function (n) {
      var b = el("button", "opcao", n.botao);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.dataset.id = n.id;
      b.addEventListener("click", function () { escolherNegocio(n.id); });
      ln.appendChild(b);
    });
    var ld = $("lista-dores");
    D.solucoes.forEach(function (s) {
      var b = el("button", "opcao opcao--dor");
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.dataset.id = s.id;
      b.appendChild(el("span", null, s.dor));
      var seta = el("span", "opcao__seta", "→");
      seta.setAttribute("aria-hidden", "true");
      b.appendChild(seta);
      b.addEventListener("click", function () { escolherSolucao(s.id); });
      b.addEventListener("mouseenter", function () { previa(s.id); });
      b.addEventListener("focus", function () { previa(s.id); });
      ld.appendChild(b);
    });
  }

  function marcar(listaId, id) {
    var bs = $(listaId).querySelectorAll(".opcao");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].dataset.id === id ? "true" : "false");
  }

  function irPara(passo, focar) {
    estado.passo = passo;
    for (var i = 1; i <= 3; i++) paineis[i].hidden = i !== passo;
    $("mont-n").textContent = String(passo);
    $("montador").setAttribute("data-passo", String(passo));
    var trilha = document.querySelectorAll(".mont__trilha li");
    for (var k = 0; k < trilha.length; k++) {
      trilha[k].className = k + 1 === passo ? "ativo" : (k + 1 < passo ? "feito" : "");
    }
    voltar.hidden = passo === 1;
    if (passo === 1) {
      var s = estado.solucao && porId(D.solucoes, estado.solucao);
      if (s) {
        pre.innerHTML = "";
        pre.appendChild(document.createTextNode("Solução escolhida: "));
        pre.appendChild(el("strong", null, s.nome));
        pre.hidden = false;
      } else pre.hidden = true;
    }
    if (focar !== false) {
      var t = paineis[passo].querySelector(".mont__titulo");
      if (t) t.focus({ preventScroll: true });
      garantirVisivel();
    }
  }

  function garantirVisivel() {
    var m = $("montador");
    var r = m.getBoundingClientRect();
    var barra = 64;
    if (r.top < barra || r.top > window.innerHeight * 0.6) {
      window.scrollTo({ top: window.pageYOffset + r.top - barra - 16, behavior: reduzir ? "auto" : "smooth" });
    }
  }

  function escolherNegocio(id) {
    estado.negocio = id;
    marcar("lista-negocios", id);
    var neg = porId(D.negocios, id);
    etiqueta("etq-neg", neg.botao);
    if (!(estado.solucao && estado.pularPasso2)) { etiqueta("etq-dor", null); etiqueta("etq-tela", null); telaVazia(neg.naTela); }
    if (estado.solucao && estado.pularPasso2) {
      estado.pularPasso2 = false;
      mostrarResultado();
    } else {
      irPara(2);
    }
  }

  function escolherSolucao(id) {
    estado.solucao = id;
    estado.pularPasso2 = false;
    estado.previa = null;
    marcar("lista-dores", id);
    mostrarResultado();
  }

  function mostrarResultado() {
    var n = porId(D.negocios, estado.negocio);
    var s = porId(D.solucoes, estado.solucao);
    if (!n || !s) return;
    marcar("lista-dores", s.id);
    $("res-titulo").textContent = s.nome + " para " + n.naTela.toLowerCase();
    $("res-nome").textContent = s.nome;
    var ul = $("res-itens");
    ul.innerHTML = "";
    s.itens.forEach(function (t) { ul.appendChild(el("li", null, t)); });
    var msg = D.mensagemMontador.replace("{negocio}", n.naMensagem).replace("{solucao}", s.naMensagem);
    var botao = $("res-botao");
    ligarWa(botao, msg);
    botao.dataset.mensagem = msg;
    desenharTela(n, s);
    etiqueta("etq-neg", n.botao);
    etiqueta("etq-dor", s.dor);
    etiqueta("etq-tela", s.nome);
    irPara(3);
    aviso.textContent = "";
    setTimeout(function () {
      aviso.textContent = "Pronto. " + s.nome + " para " + n.naTela.toLowerCase() + ": " + s.itens.join("; ") + ".";
    }, 60);
  }

  voltar.addEventListener("click", function () {
    if (estado.passo === 3) {
      estado.previa = null;
      irPara(2);
    } else if (estado.passo === 2) {
      irPara(1);
    }
  });

  // ---------- Celular do passo 3 ----------
  function h(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var TELAS = {
    agenda: function (n) {
      return '<div class="ct-corpo">' +
        '<p class="ct-rot">Escolha um horário · amanhã</p>' +
        '<div class="ct-chips"><span class="ct-chip ct-chip--off">09:00</span><span class="ct-chip">10:30</span><span class="ct-chip ct-chip--on">14:00</span><span class="ct-chip">15:30</span><span class="ct-chip ct-chip--off">17:00</span><span class="ct-chip">18:30</span></div>' +
        '<div class="ct-card ct-ok"><b>✓</b><div><strong>Confirmado</strong><small>Amanhã às 14:00 · lembrete no WhatsApp</small></div></div>' +
        '<div class="ct-botao">Remarcar</div>' +
        '</div>';
    },
    whats: function () {
      return '<div class="ct-corpo">' +
        '<div class="ct-msg ct-msg--cli">Que horas abre amanhã?</div>' +
        '<div class="ct-msg ct-msg--bot">Abrimos às 9h e fechamos às 19h.<small>Resposta automática</small></div>' +
        '<div class="ct-msg ct-msg--cli">Onde fica?</div>' +
        '<div class="ct-msg ct-msg--bot">Rua do Comércio, 120. Quer o mapa?<small>Resposta automática</small></div>' +
        '</div>';
    },
    sistema: function () {
      return '<div class="ct-corpo">' +
        '<div class="ct-nums"><div class="ct-card ct-num ct-num--azul"><span class="ct-rot">Entrou na semana</span><strong>R$ 4.380</strong></div><div class="ct-card ct-num"><span class="ct-rot">Em aberto</span><strong>3</strong></div></div>' +
        '<p class="ct-rot">Hoje</p>' +
        '<div class="ct-lista"><div class="ct-linha"><span>Ana · 09:30</span><span class="ct-st ct-st--ok">Pago</span></div><div class="ct-linha"><span>Bruno · 11:00</span><span class="ct-st ct-st--ab">Aberto</span></div><div class="ct-linha"><span>Carla · 14:00</span><span class="ct-st ct-st--ok">Pago</span></div><div class="ct-linha"><span>Diego · 16:30</span><span class="ct-st ct-st--ab">Aberto</span></div></div>' +
        '</div>';
    },
    site: function (n) {
      return '<div class="ct-corpo">' +
        '<div class="ct-hero"><strong>' + esc(n.naTela) + '</strong><span>Aberto hoje até as 19h</span></div>' +
        '<p class="ct-info"><i></i>Rua do Comércio, 120 · Centro</p>' +
        '<p class="ct-info"><i></i>Seg a sáb, das 9h às 19h</p>' +
        '<div class="ct-botao ct-botao--verde">Chamar no WhatsApp</div>' +
        '</div>';
    },
    app: function () {
      return '<div class="ct-corpo">' +
        '<p class="ct-rot">Escreva do seu jeito</p>' +
        '<div class="ct-campo"><span>uber 18,50 ontem</span><em>OK</em></div>' +
        '<p class="ct-seta" aria-hidden="true">↓</p>' +
        '<div class="ct-card ct-reg"><span class="ct-tag">Registrado</span><div><span>Categoria</span><b>Transporte</b></div><div><span>Valor</span><b>R$ 18,50</b></div><div><span>Data</span><b>Ontem</b></div></div>' +
        '</div>';
    }
  };

  function etiqueta(id, texto) {
    var b = $(id);
    if (!b) return;
    b.textContent = texto || "—";
    b.parentNode.classList.toggle("cheia", !!texto);
  }

  function telaVazia(nome) {
    var tela = $("cel-tela");
    tela.classList.remove("montando");
    tela.innerHTML = '<div class="ct-topo"><strong>' + esc(nome || "Seu negócio") + '</strong><span>Montador</span></div>' +
      '<div class="ct-vazio"><i></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><i class="l5"></i>' +
      '<p>' + (nome ? "Agora escolha a tarefa" : "Escolha o seu negócio") + '</p></div>';
  }

  function previa(id) {
    if (estado.passo !== 2 || !estado.negocio) return;
    if (!window.matchMedia("(min-width: 960px)").matches) return;
    var n = porId(D.negocios, estado.negocio), s = porId(D.solucoes, id);
    if (!n || !s || estado.previa === id) return;
    estado.previa = id;
    desenharTela(n, s);
    etiqueta("etq-dor", s.dor);
    etiqueta("etq-tela", s.nome);
  }

  function desenharTela(n, s, alvo) {
    var tela = alvo || $("cel-tela");
    tela.classList.remove("montando");
    tela.innerHTML = '<div class="ct-topo"><strong>' + esc(n.naTela) + '</strong><span>' + esc(s.nome) + '</span></div>' + TELAS[s.id](n);
    // reinicia a animação
    void tela.offsetWidth;
    if (!reduzir) tela.classList.add("montando");
  }

  // ---------- Cartões "O que a gente monta" ----------
  function criarCartoes() {
    var ul = $("lista-cartoes");
    var exemplo = porId(D.negocios, "barbearia") || D.negocios[0];
    D.solucoes.forEach(function (s, i) {
      var li = el("li", "cartao revelar");
      var vit = el("div", "cartao__vitrine");
      vit.setAttribute("aria-hidden", "true");
      vit.appendChild(el("span", "cartao__n", "0" + (i + 1)));
      var cel = el("div", "cel");
      var tela = el("div", "cel__tela");
      cel.appendChild(tela);
      vit.appendChild(cel);
      li.appendChild(vit);
      var corpo = el("div", "cartao__corpo");
      corpo.appendChild(el("h3", null, s.nome));
      var antes = el("p", "cartao__par");
      antes.appendChild(el("span", null, "Antes"));
      antes.appendChild(el("span", "cartao__dor", s.dor));
      corpo.appendChild(antes);
      var depois = el("p", "cartao__par cartao__par--depois");
      depois.appendChild(el("span", null, "Depois"));
      depois.appendChild(el("span", "cartao__res", s.resultado));
      corpo.appendChild(depois);
      var b = el("button", "botao botao--escuro", "Montar esta →");
      b.type = "button";
      b.setAttribute("aria-label", "Montar esta: " + s.nome);
      b.addEventListener("click", function () { montarEsta(s.id); });
      corpo.appendChild(b);
      li.appendChild(corpo);
      ul.appendChild(li);
      desenharTela(exemplo, s, tela);
      tela.classList.remove("montando");
    });
    var cta = el("li", "cartao cartao--cta revelar");
    var topo = el("div");
    topo.appendChild(el("h3", null, "Ainda não sabe qual é o seu?"));
    var p = el("p", null, "Conta como você marca horário hoje. A gente indica o plano certo, com valor fechado por escrito.");
    p.style.marginTop = "12px";
    topo.appendChild(p);
    cta.appendChild(topo);
    var a = el("a", "botao botao--papel", "Falar no WhatsApp →");
    a.setAttribute("data-wa", "");
    a.href = "https://instagram.com/alvanteo.studio";
    cta.appendChild(a);
    ul.appendChild(cta);
  }

  function montarEsta(id) {
    estado.solucao = id;
    var sol = porId(D.solucoes, id);
    etiqueta("etq-dor", sol.dor);
    etiqueta("etq-tela", sol.nome);
    marcar("lista-dores", id);
    if (estado.negocio) {
      mostrarResultado();
    } else {
      estado.pularPasso2 = true;
      irPara(1);
    }
  }

  // ---------- Entrada ao rolar ----------
  function revelar() {
    var els = document.querySelectorAll(".revelar");
    if (!("IntersectionObserver" in window) || reduzir) {
      for (var i = 0; i < els.length; i++) els[i].classList.add("visto");
      return;
    }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  }

  // ---------- Botão flutuante ----------
  function flutuante() {
    var f = $("flutuante"), topo = $("topo");
    if (!f || !topo) return;
    if (!("IntersectionObserver" in window)) { f.classList.add("visivel"); return; }
    new IntersectionObserver(function (e) {
      f.classList.toggle("visivel", !e[0].isIntersecting);
    }, { threshold: 0 }).observe(topo);
  }

  function barra() {
    var b = $("barra");
    if (!b) return;
    var marcarBarra = function () { b.classList.toggle("rolou", window.pageYOffset > 24); };
    window.addEventListener("scroll", marcarBarra, { passive: true });
    marcarBarra();
  }

  criarOpcoes();
  telaVazia(null);
  barra();
  criarCartoes();
  ligarTodos();
  revelar();
  flutuante();
})();
