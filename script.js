/* =========================================================
   Oficina das Chaves — comportamento mínimo do site
   Regras do workspace: funções NOMEADAS, sem arrow functions,
   sem try/catch, cláusulas de guarda (early return).
   ========================================================= */

// Atualiza o ano no rodapé automaticamente.
function atualizarAnoDoRodape() {
  var elementoAno = document.getElementById("anoAtual");
  if (!elementoAno) {
    return;
  }
  elementoAno.textContent = String(new Date().getFullYear());
}

// Alterna a abertura do menu no celular.
function alternarMenuMobile() {
  var alternador = document.getElementById("alternadorMenu");
  var lista = document.getElementById("listaNavegacao");
  if (!alternador || !lista) {
    return;
  }

  function aoClicarNoAlternador() {
    var estavaAberto = lista.classList.contains("esta-aberta");
    lista.classList.toggle("esta-aberta");
    alternador.setAttribute("aria-expanded", String(!estavaAberto));
    alternador.setAttribute("aria-label", estavaAberto ? "Abrir menu" : "Fechar menu");
  }

  alternador.addEventListener("click", aoClicarNoAlternador);
}

// Fecha o menu mobile ao clicar em um link (melhor navegação por âncora).
function fecharMenuAoNavegar() {
  var lista = document.getElementById("listaNavegacao");
  var alternador = document.getElementById("alternadorMenu");
  if (!lista || !alternador) {
    return;
  }

  var links = lista.querySelectorAll("a");
  var indice = 0;
  while (indice < links.length) {
    links[indice].addEventListener("click", function aoClicarNoLink() {
      lista.classList.remove("esta-aberta");
      alternador.setAttribute("aria-expanded", "false");
      alternador.setAttribute("aria-label", "Abrir menu");
    });
    indice = indice + 1;
  }
}

// Inicialização geral quando o documento estiver pronto.
function inicializar() {
  atualizarAnoDoRodape();
  alternarMenuMobile();
  fecharMenuAoNavegar();
}

document.addEventListener("DOMContentLoaded", inicializar);
