(function () {

  // ===============================
  // ATUALIZE ESTA VERSÃO SEMPRE QUE ALTERAR CSS/JS!
  // ===============================
  const SITE_VERSION = "202606240002";
  
  // Caminho do CSS principal (foco principal)
  const CSS_PRINCIPAL = "assets/css/style.css";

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
    if (!url) return url;
    // Remove qualquer versão anterior
    const urlSemVersao = url.replace(/[?&]v=[^&]*/g, "");
    const separador = urlSemVersao.includes("?") ? "&" : "?";
    return urlSemVersao + separador + "v=" + SITE_VERSION;
  }

  // ===============================
  // FUNÇÃO ESPECÍFICA PARA O STYLE.CSS (INJEÇÃO NO HEAD)
  // ===============================
  function garantirCSSPrincipal() {
    const head = document.head || document.getElementsByTagName('head')[0];
    
    // Procura o style.css existente
    let linkCSS = document.querySelector('link[rel="stylesheet"][href*="style.css"]');
    
    if (linkCSS) {
      // Atualiza o href com a versão
      const hrefOriginal = linkCSS.getAttribute('href');
      linkCSS.setAttribute('href', adicionarVersao(hrefOriginal));
    } else {
      // Cria o link se não existir (fallback)
      linkCSS = document.createElement('link');
      linkCSS.rel = 'stylesheet';
      linkCSS.href = adicionarVersao(CSS_PRINCIPAL);
      // Insere no início do head para manter ordem
      head.insertBefore(linkCSS, head.firstChild);
    }
  }

  function aplicarVersionamento() {
    // Primeiro: garante o CSS principal
    garantirCSSPrincipal();

    // Versionar outros CSS
    document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
      const href = link.getAttribute("href");
      if (!href || href.includes("style.css")) return; // Já tratado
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

  // ===============================
  // EXECUÇÃO (o mais cedo possível!)
  // ===============================
  
  // 1. Tenta executar IMEDIATAMENTE (mesmo antes do DOM completo)
  (function tentarAplicar() {
    if (document.head) {
      aplicarVersionamento();
    } else {
      // Tenta novamente em 10ms se o head ainda não existir
      setTimeout(tentarAplicar, 10);
    }
  })();

  // 2. Garante a execução quando o DOM estiver pronto
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      aplicarVersionamento();
      observarNovosElementos();
    });
  } else {
    aplicarVersionamento();
    observarNovosElementos();
  }

  // 3. Executa novamente após o carregamento completo da página
  window.addEventListener("load", aplicarVersionamento);

})();

/*

antigo cachebuster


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
*/
