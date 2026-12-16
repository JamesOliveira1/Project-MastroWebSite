
(function () {

  // Atualizado para a data de hoje para forçar atualização imediata
  const SITE_VERSION = "202606232028";

  const pastasPermitidas = [
    "/assets/page/",
    "/assets/js/",
    "/assets/css/",
    "/progenese/page/",
    "/progenese/javascript/",
    "/review/titan-cabin/",
    "/titan-cabin/",
    "/assets/locales/"
  ];

  const pastasBloqueadas = [
    "/assets/vendor/"
  ];

  function ehCDN(url) {
    try {
      const urlObj = new URL(url, window.location.origin);
      return urlObj.hostname !== window.location.hostname;
    } catch {
      return false;
    }
  }

  function deveVersionar(url) {
    if (!url) return false;
    if (ehCDN(url)) return false;
    if (pastasBloqueadas.some(p => url.includes(p))) return false;
    return pastasPermitidas.some(p => url.includes(p));
  }

  function adicionarVersao(url) {
    if (!url || url.includes("?v=")) return url;
    const separador = url.includes("?") ? "&" : "?";
    return url + separador + "v=" + SITE_VERSION;
  }

  function aplicarVersionamento() {
    // Versionar CSS
    document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
      const href = link.getAttribute("href");
      if (!deveVersionar(href)) return;
      link.setAttribute("href", adicionarVersao(href));
    });

    // Versionar JS
    document.querySelectorAll('script[src]').forEach(script => {
      const src = script.getAttribute("src");
      if (!src || src.includes("cachebuster.js")) return;
      if (!deveVersionar(src)) return;
      script.setAttribute("src", adicionarVersao(src));
    });
  }

  // Usar MutationObserver para detectar novos elementos adicionados dinamicamente
  function observarNovosElementos() {
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.addedNodes.length) {
          aplicarVersionamento();
        }
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  // Executa imediatamente
  aplicarVersionamento();

  // Garante a execução quando o DOM estiver pronto
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      aplicarVersionamento();
      observarNovosElementos();
    });
  } else {
    aplicarVersionamento();
    observarNovosElementos();
  }

  // Executa novamente após o carregamento completo da página
  window.addEventListener("load", aplicarVersionamento);

})();
