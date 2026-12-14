/* ============================================================
   Sua área de postar — separada da página pública.

   A visitante nunca vê esta página: ela só visualiza a vitrine,
   curte e comenta. Aqui, com login, você posta foto com legenda
   e exclui suas postagens.

   Como funciona nesta demonstração:
   - Login de demonstração (usuário e senha definidos abaixo).
   - Os posts ficam salvos no navegador (localStorage), nas
     mesmas chaves que a página pública lê — por isso o post
     publicado aqui aparece lá, neste mesmo navegador.
   - A foto que você escolhe é reduzida no próprio navegador
     antes de salvar, para não estourar o espaço do localStorage.

   Para virar produção (ver README):
   - Trocar o login demo por autenticação real no servidor.
   - Trocar o localStorage por chamadas de API (listar, criar,
     excluir posts) com banco de dados.
   - Enviar a foto para um armazenamento de imagens no servidor
     em vez de guardar em base64 no navegador.
   O ponto de troca são as funções carregarPosts/salvarPosts.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- configuração da demonstração ---------- */
  /* conferência do login demo sem senha escrita no código */
  var LOGIN_DEMO = { usuario: "graziela", hash: 484695461 };
  function hashDemo(s) { var h = 5381; for (var r = 0; r < 1000; r++) { for (var i = 0; i < s.length; i++) { h = ((h * 33) + s.charCodeAt(i)) >>> 0; } } return h; }
  var CHAVE_POSTS = "graziela-vitrine-posts-v1";
  var CHAVE_SESSAO = "graziela-vitrine-logada";
  var CHAVE_INTERACOES = "graziela-vitrine-interacoes-v1";

  /* ---------- elementos da página ---------- */
  var formLogin = document.getElementById("formLogin");
  var formPost = document.getElementById("formPost");
  var loginErro = document.getElementById("loginErro");
  var postErro = document.getElementById("postErro");
  var postSucesso = document.getElementById("postSucesso");
  var postFoto = document.getElementById("postFoto");
  var postPrevia = document.getElementById("postPrevia");
  var adminLista = document.getElementById("adminLista");
  var galeriaAdmin = document.getElementById("galeriaAdmin");
  var galeriaAdminVazia = document.getElementById("galeriaAdminVazia");
  var fotoEscolhida = null; // data URL da foto já reduzida

  /* ---------- armazenamento (trocar por API na produção) ---------- */
  function carregarPosts() {
    try {
      var bruto = localStorage.getItem(CHAVE_POSTS);
      if (!bruto) return [];
      var lista = JSON.parse(bruto);
      return Array.isArray(lista) ? lista : [];
    } catch (e) {
      return [];
    }
  }

  function salvarPosts(posts) {
    localStorage.setItem(CHAVE_POSTS, JSON.stringify(posts));
  }

  /* Curtidas e comentários que as visitantes deixaram, só para
     você acompanhar aqui na lista. */
  function interacaoDoPost(postId) {
    try {
      var bruto = localStorage.getItem(CHAVE_INTERACOES);
      var dados = bruto ? JSON.parse(bruto) : {};
      var interacao = (dados && dados[postId]) || {};
      return {
        curtidas: typeof interacao.curtidas === "number" ? interacao.curtidas : 0,
        comentarios: Array.isArray(interacao.comentarios) ? interacao.comentarios : []
      };
    } catch (e) {
      return { curtidas: 0, comentarios: [] };
    }
  }

  function estaLogada() {
    try {
      return localStorage.getItem(CHAVE_SESSAO) === "1" || sessionStorage.getItem(CHAVE_SESSAO) === "1";
    } catch (e) { return false; }
  }

  /* ---------- suas postagens (prévia da vitrine, com excluir) ---------- */
  function formatarData(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  }

  function desenharLista() {
    var posts = carregarPosts();
    galeriaAdmin.innerHTML = "";
    galeriaAdminVazia.hidden = posts.length > 0;

    posts.forEach(function (post) {
      var cartao = document.createElement("article");
      cartao.className = "post";

      if (post.foto) {
        var img = document.createElement("img");
        img.className = "post-foto";
        img.src = post.foto;
        img.alt = post.legenda ? "Foto que você postou: " + post.legenda : "Foto que você postou";
        img.loading = "lazy";
        cartao.appendChild(img);
      }

      var corpo = document.createElement("div");
      corpo.className = "post-corpo";

      var legenda = document.createElement("p");
      legenda.className = "post-legenda";
      legenda.textContent = post.legenda || "";
      corpo.appendChild(legenda);

      var meta = document.createElement("div");
      meta.className = "post-meta";
      if (post.data) {
        var quando = document.createElement("span");
        quando.textContent = formatarData(post.data);
        meta.appendChild(quando);
      }

      var interacao = interacaoDoPost(post.id);
      var contagens = document.createElement("span");
      contagens.className = "post-contagens";
      contagens.innerHTML =
        "<span>" +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.3S4 15.4 4 9.6C4 6.8 6.1 4.8 8.6 4.8c1.5 0 2.7.8 3.4 1.9.7-1.1 1.9-1.9 3.4-1.9C17.9 4.8 20 6.8 20 9.6c0 5.8-8 10.7-8 10.7Z"/></svg>' +
        interacao.curtidas + "</span>" +
        "<span>" +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z"/></svg>' +
        interacao.comentarios.length + "</span>";
      meta.appendChild(contagens);

      /* Excluir só existe aqui, na sua área separada */
      var excluir = document.createElement("button");
      excluir.type = "button";
      excluir.className = "post-excluir";
      excluir.textContent = "Excluir";
      excluir.addEventListener("click", function () {
        if (!window.confirm("Quer excluir este post da sua vitrine?")) return;
        salvarPosts(carregarPosts().filter(function (p) { return p.id !== post.id; }));
        postSucesso.textContent = "Post excluído da sua vitrine.";
        desenharLista();
      });
      meta.appendChild(excluir);

      corpo.appendChild(meta);
      cartao.appendChild(corpo);
      galeriaAdmin.appendChild(cartao);
    });
  }

  /* ---------- alternar login / postar ---------- */
  function atualizarPainel() {
    var logada = estaLogada();
    document.documentElement.classList.toggle("adm-conectado", logada);
    formLogin.hidden = logada;
    formPost.hidden = !logada;
    adminLista.hidden = !logada;
    if (logada) desenharLista();
  }

  /* ---------- login de demonstração ---------- */
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();
    var usuario = document.getElementById("loginUsuario").value.trim().toLowerCase();
    var senha = document.getElementById("loginSenha").value;
    if (usuario === LOGIN_DEMO.usuario && hashDemo(usuario + ":" + senha) === LOGIN_DEMO.hash) {
      try { localStorage.setItem(CHAVE_SESSAO, "1"); } catch (e) { sessionStorage.setItem(CHAVE_SESSAO, "1"); }
      loginErro.textContent = "";
      document.getElementById("loginSenha").value = "";
      atualizarPainel();
    } else {
      loginErro.textContent = "Seu usuário ou sua senha não conferem. Tenta de novo.";
    }
  });

  document.getElementById("btnSair").addEventListener("click", function () {
    try { localStorage.removeItem(CHAVE_SESSAO); } catch (e) {}
    try { sessionStorage.removeItem(CHAVE_SESSAO); } catch (e) {}
    postSucesso.textContent = "";
    atualizarPainel();
  });

  /* ---------- foto: prévia + redução antes de salvar ---------- */
  postFoto.addEventListener("change", function () {
    var arquivo = postFoto.files && postFoto.files[0];
    fotoEscolhida = null;
    postPrevia.hidden = true;
    postErro.textContent = "";
    postSucesso.textContent = "";
    if (!arquivo) return;
    if (!/^image\//.test(arquivo.type)) {
      postErro.textContent = "Escolhe uma foto pra postar.";
      return;
    }

    var leitor = new FileReader();
    leitor.onload = function () {
      var imagem = new Image();
      imagem.onload = function () {
        /* Reduz para no máximo 1080px no maior lado e salva em JPEG,
           para caber no armazenamento do navegador nesta demonstração. */
        var maximo = 1080;
        var escala = Math.min(1, maximo / Math.max(imagem.width, imagem.height));
        var tela = document.createElement("canvas");
        tela.width = Math.round(imagem.width * escala);
        tela.height = Math.round(imagem.height * escala);
        tela.getContext("2d").drawImage(imagem, 0, 0, tela.width, tela.height);
        fotoEscolhida = tela.toDataURL("image/jpeg", 0.82);
        postPrevia.src = fotoEscolhida;
        postPrevia.hidden = false;
      };
      imagem.onerror = function () {
        postErro.textContent = "Não consegui ler essa foto. Tenta outra.";
      };
      imagem.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
  });

  /* ---------- publicar ---------- */
  formPost.addEventListener("submit", function (evento) {
    evento.preventDefault();
    var legenda = document.getElementById("postLegenda").value.trim();
    if (!fotoEscolhida) {
      postErro.textContent = "Escolhe uma foto pra publicar na sua vitrine.";
      return;
    }
    var posts = carregarPosts();
    posts.unshift({
      id: "post-" + Date.now(),
      foto: fotoEscolhida,
      legenda: legenda,
      data: new Date().toISOString()
    });
    try {
      salvarPosts(posts);
    } catch (e) {
      postErro.textContent = "Seu navegador ficou sem espaço pra salvar. Exclui um post antigo e tenta de novo.";
      return;
    }
    formPost.reset();
    fotoEscolhida = null;
    postPrevia.hidden = true;
    postErro.textContent = "";
    postSucesso.textContent = "Post publicado! Ele já está no topo da sua vitrine na página pública.";
    desenharLista();
  });

  /* ---------- início ---------- */
  atualizarPainel();
})();
