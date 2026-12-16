(function () {
  // Atualize esta versao sempre que alterar CSS/JS versionados.
  const SITE_VERSION = "202606240002";
  const CSS_PRINCIPAL_SUFFIX = "/assets/css/style.css";
  const scriptAtual = document.currentScript;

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

  let observadorInicializado = false;

  function obterURL(url) {
    if (!url) return null;

    try {
      return new URL(url, window.location.href);
    } catch {
      return null;
    }
  }

  function obterPathname(url) {
    const urlObj = obterURL(url);
    return urlObj ? urlObj.pathname : "";
  }

  function pathnameContem(pathname, trecho) {
    return !!pathname && pathname.indexOf(trecho) !== -1;
  }

  function ehCDN(url) {
    const urlObj = obterURL(url);
    return !!urlObj && urlObj.origin !== window.location.origin;
  }

  function removerVersao(url) {
    const urlObj = obterURL(url);

    if (!urlObj) {
      return url;
    }

    urlObj.searchParams.delete("v");

    const busca = urlObj.searchParams.toString();
    return urlObj.pathname + (busca ? "?" + busca : "") + urlObj.hash;
  }

  function deveVersionar(url) {
    if (!url || ehCDN(url)) return false;

    const pathname = obterPathname(url);
    if (!pathname) return false;
    if (pastasBloqueadas.some(function (pasta) { return pathnameContem(pathname, pasta); })) return false;

    return pastasPermitidas.some(function (pasta) {
      return pathnameContem(pathname, pasta);
    });
  }

  function adicionarVersao(url) {
    if (!url) return url;

    const urlSemVersao = removerVersao(url);
    const separador = urlSemVersao.includes("?") ? "&" : "?";
    return urlSemVersao + separador + "v=" + SITE_VERSION;
  }

  function ehCSSPrincipal(url) {
    const pathname = obterPathname(url);
    return pathname.endsWith(CSS_PRINCIPAL_SUFFIX);
  }

  function resolverHrefFallbackCSSPrincipal() {
    if (scriptAtual && scriptAtual.src) {
      try {
        const urlCSS = new URL("./css/style.css", scriptAtual.src);
        return urlCSS.pathname + urlCSS.search + urlCSS.hash;
      } catch {
        // Usa o fallback absoluto logo abaixo.
      }
    }

    return CSS_PRINCIPAL_SUFFIX;
  }

  function encontrarLinksCSSPrincipal() {
    return Array.from(document.querySelectorAll('link[rel="stylesheet"][href]')).filter(function (link) {
      const href = link.getAttribute("href");
      return ehCSSPrincipal(href) || link.getAttribute("data-cachebuster-css-principal") === "true";
    });
  }

  function removerLinkDuplicado(link) {
    link.disabled = true;
    link.media = "not all";
    link.setAttribute("data-cachebuster-removido", "true");

    if (link.parentNode) {
      link.parentNode.removeChild(link);
    }
  }

  function criarLinkCSSPrincipal() {
    const head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return null;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = adicionarVersao(resolverHrefFallbackCSSPrincipal());
    link.setAttribute("data-cachebuster-css-principal", "true");

    const referencia = scriptAtual && scriptAtual.parentNode === head
      ? scriptAtual.nextSibling
      : head.querySelector('link[rel="stylesheet"], style');

    if (referencia) {
      head.insertBefore(link, referencia);
    } else {
      head.appendChild(link);
    }

    return link;
  }

  function garantirCSSPrincipal(permitirCriarFallback) {
    let linksCSS = encontrarLinksCSSPrincipal();

    if (!linksCSS.length) {
      if (!permitirCriarFallback) return;

      const novoLink = criarLinkCSSPrincipal();
      if (!novoLink) return;
      linksCSS = [novoLink];
    }

    const linkPrincipal = linksCSS[0];
    const hrefOriginal = linkPrincipal.getAttribute("href") || resolverHrefFallbackCSSPrincipal();
    linkPrincipal.setAttribute("data-cachebuster-css-principal", "true");
    linkPrincipal.setAttribute("href", adicionarVersao(hrefOriginal));

    linksCSS.slice(1).forEach(removerLinkDuplicado);
  }

  function versionarOutrosCSS() {
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function (link) {
      const href = link.getAttribute("href");
      if (!href) return;
      if (ehCSSPrincipal(href)) return;
      if (!deveVersionar(href)) return;

      link.setAttribute("href", adicionarVersao(href));
    });
  }

  function versionarJS() {
    document.querySelectorAll('script[src]').forEach(function (script) {
      const src = script.getAttribute("src");
      if (!src || src.includes("cachebuster.js")) return;
      if (!deveVersionar(src)) return;

      script.setAttribute("src", adicionarVersao(src));
    });
  }

  function aplicarVersionamento(permitirCriarFallbackCSS) {
    garantirCSSPrincipal(permitirCriarFallbackCSS);
    versionarOutrosCSS();
    versionarJS();
  }

  function observarNovosElementos() {
    if (observadorInicializado || !document.documentElement) return;

    const observer = new MutationObserver(function (mutations) {
      const houveInsercao = mutations.some(function (mutation) {
        return mutation.addedNodes && mutation.addedNodes.length > 0;
      });

      if (houveInsercao) {
        aplicarVersionamento(false);
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    observadorInicializado = true;
  }

  (function iniciarCedo() {
    if (document.head) {
      observarNovosElementos();
      aplicarVersionamento(false);
    } else {
      setTimeout(iniciarCedo, 10);
    }
  })();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      observarNovosElementos();
      aplicarVersionamento(true);
    });
  } else {
    observarNovosElementos();
    aplicarVersionamento(true);
  }

  window.addEventListener("load", function () {
    aplicarVersionamento(true);
  });
})();
