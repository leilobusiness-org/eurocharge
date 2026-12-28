(function () {
  var reduzido = false;
  var primeira = true;
  var continua = false;
  try {
    reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    primeira = !sessionStorage.getItem("ec-carga");
    sessionStorage.setItem("ec-carga", "1");
    continua = sessionStorage.getItem("ec-saida") === "1";
    sessionStorage.removeItem("ec-saida");
  } catch (e) {}
  if (reduzido) return;
  var raiz = document.documentElement;
  var inicio = Date.now();
  var minimo = primeira ? 700 : continua ? 250 : 400;
  var feito = false;
  raiz.classList.add("a-carregar");
  if (continua) raiz.classList.add("a-continuar");

  function sair() {
    if (feito) return;
    feito = true;
    setTimeout(function () {
      raiz.classList.add("carregado");
      setTimeout(function () {
        raiz.classList.remove("a-carregar", "a-continuar", "carregado");
      }, 450);
    }, Math.max(0, minimo - (Date.now() - inicio)));
  }
  if (document.readyState === "complete") sair();
  else addEventListener("load", sair);
  setTimeout(sair, 3000);
  document.addEventListener("click", function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
    ev.preventDefault();
    raiz.classList.remove("carregado");
    raiz.classList.add("a-carregar", "a-sair");
    try {
      sessionStorage.setItem("ec-saida", "1");
    } catch (e) {}
    setTimeout(function () {
      location.href = url.href;
    }, 280);
  });
  addEventListener("pageshow", function (ev) {
    if (ev.persisted) raiz.classList.remove("a-carregar", "a-sair", "carregado");
  });
})();
