<?php
// Landing Page Nomad 8CC - Mastro D'Ascia Náutica
?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
  <meta charset="utf-8">
  <meta content="width=device-width, initial-scale=1.0" name="viewport">
  <meta http-equiv="Content-Language" content="pt-BR">
  <meta name="robots" content="index, follow">
  <meta name="author" content="Mastro D'Ascia Náutica">

  <link href="../assets/img/favicon.png" rel="icon" type="image/png">
  <link href="../assets/img/apple-touch-icon.png" rel="apple-touch-icon">

  <title>Nomad 8CC — Lancha Catamarã de Pesca Oceânica | Mastro D'Ascia</title>
  <meta name="description"
    content="Conheça a Nomad 8CC, lancha catamarã de pesca oceânica com console central, infusão a vácuo, alta estabilidade feita sob medida">
  <meta property="og:title" content="Nomad 8CC | Mastro D'Ascia Náutica">
  <meta property="og:description"
    content="Personalize sua Nomad 8CC escolhendo motorização e opcionais exclusivos para pesca oceânica de alto desempenho.">
  <meta property="og:image" content="https://mastrodascia.com.br/assets/img/produtos/8CC/fotoprincipal.jpg">
  <meta property="og:url" content="https://mastrodascia.com.br/nomad8cc/">
  <meta property="og:type" content="product">
  <link rel="canonical" href="https://mastrodascia.com.br/nomad8cc/">

  <!-- Google Fonts (Outfit + Plus Jakarta Sans matching the clean geometric editorial aesthetic) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
    rel="stylesheet">

  <!-- Vendor Icons -->
  <link href="../assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet">

  <!-- reCAPTCHA v3 -->
  <script src="https://www.google.com/recaptcha/api.js?render=6LfEIoYqAAAAAH-P0jb0mVzWDm4bkbmgXHpk7jsL"></script>

  <!-- Nomad 8CC Dedicated Stylesheet -->
  <link href="nomad8cc-style.css" rel="stylesheet">
</head>

<body class="nomad-page">

  <!-- =========================================================
       1. HERO SECTION 
       ========================================================= -->
  <header class="hero-wrapper" id="top">
    <div class="hero-card">
      <div class="hero-bg" style="background-image: url('../assets/img/produtos/8CC/fotoprincipal.jpg');" role="img"
        aria-label="Catamarã Nomad 8CC navegando em mar aberto"></div>
      <div class="hero-overlay"></div>

      <!-- Recorte central superior para a logo (SVG único sem emendas) -->
      <div class="hero-top-notch">
        <svg class="hero-notch-bg" viewBox="0 0 228 68" fill="none" aria-hidden="true">
          <path
            d="M0 0 H228 C210 0 202 8 202 26 V32 C202 52 186 68 166 68 H62 C42 68 26 52 26 32 V26 C26 8 18 0 0 0 Z"
            fill="#f0f0f0" />
        </svg>
        <a href="../index.html" class="hero-brand" aria-label="Mastro D'Ascia Náutica - Página inicial">
          <img src="../assets/img/logo azul.png" alt="Mastro D'Ascia">
        </a>
      </div>

      <!-- Conteúdo central do Hero -->
      <div class="hero-content">
        <h1 class="hero-title">
          NOMAD 8CC
          <span class="hero-title-sub">
            PERFORMANCE OFFSHORE
          </span>
        </h1>
        <a href="#motorizacao" class="btn-pill btn-pill--dark hero-cta">
          CUSTOMIZAR O MODELO <i class="bi bi-arrow-down"></i>
        </a>
      </div>
    </div>

    <!-- Barra flutuante sobreposta à base do Hero (mesma geometria da barra de reserva do template) -->
    <div class="hero-specs-bar" aria-label="Especificações principais da Nomad 8CC">
      <div class="spec-cell">
        <span class="spec-label">VELOCIDADE DE CRUZEIRO</span>
        <span class="spec-value">26,4 NÓS <i class="bi bi-graph-up-arrow"></i></span>
      </div>
      <div class="spec-cell">
        <span class="spec-label">VELOCIDADE MÁXIMA</span>
        <span class="spec-value">43,7 NÓS <i class="bi bi-speedometer2"></i></span>
      </div>
      <div class="spec-cell">
        <span class="spec-label">AUTONOMIA</span>
        <span class="spec-value">360 Milhas <i class="bi bi-compass"></i></span>
      </div>
      <div class="spec-cell">
        <span class="spec-label">CAPACIDADE</span>
        <span class="spec-value">8 Passageiros <i class="bi bi-people"></i></span>
      </div>
      <a href="#resumo" class="btn-pill btn-pill--dark spec-bar-cta">
        ORÇAMENTO <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </header>

  <main>

    <!-- =========================================================
         2. GALERIA DE FOTOS (Carrossel arrastável com paginação por pontos)
         ========================================================= -->
    <section class="gallery-section" id="galeria">
      <div class="container">
        <div class="section-heading text-center reveal">
          <h2>CONHEÇA A NOMAD 8CC<br><span class="section-heading-sub">EM CADA DETALHE.</span></h2>
          <p class="section-subcopy gallery-lead">
            Catamarã de pesca oceânica com console central, construído por infusão a vácuo para unir planeio rápido,
            estabilidade superior e baixo custo operacional em mar aberto.
          </p>
        </div>

        <div class="gallery-stage" aria-live="polite">
          <div class="gallery-track" id="galleryTrack">
            <!-- Renderizado dinamicamente via JS com todas as fotos da 8CC -->
          </div>
        </div>

        <div class="gallery-dots" id="galleryDots" role="tablist" aria-label="Navegação da galeria"></div>
      </div>
    </section>

    <!-- =========================================================
         3. MONTAGEM, PEÇAS E MARCAS PARCEIRAS (Used & Trusted By)
         ========================================================= -->
    <section class="craft-section" id="montagem">
      <div class="container">
        <div class="craft-card reveal">
          <div class="craft-grid">
            <div class="craft-copy">
              <span class="eyebrow-tag">ENGENHARIA NAVAL E INFUSÃO A VÁCUO</span>
              <h2>CONSTRUÍDA PARA<br>SEGURANÇA, LEVEZA<br>E DURABILIDADE.</h2>
              <p>
                A Nomad 8CC é produzida com tecnologia de infusão a vácuo, reduzindo o peso total (2.200 kg) enquanto
                eleva a resistência estrutural do casco. Cada detalhe — da fiação elétrica estanhada e codificada às
                ferragens em aço inox e ao estofamento em courvin anti-mofo — é montado para enfrentar travessias
                offshore com máxima confiabilidade.
              </p>
            </div>

            <div class="craft-visual">
              <div class="craft-image-frame">
                <img src="../assets/img/produtos/8CC/fotox.jpg" alt="Perfil lateral do catamarã Nomad 8CC na água">
              </div>
              <div class="craft-mini-specs">
                <div class="mini-spec-item">
                  <span class="mini-spec-label">Comprimento</span>
                  <strong>8,7m</strong>
                </div>
                <div class="mini-spec-item">
                  <span class="mini-spec-label">Largura</span>
                  <strong>2,45m</strong>
                </div>
                <div class="mini-spec-item">
                  <span class="mini-spec-label">Calado</span>
                  <strong>0,36m</strong>
                </div>
                <div class="mini-spec-item">
                  <span class="mini-spec-label">Combustível</span>
                  <strong>400L</strong>
                </div>
                <div class="mini-spec-item">
                  <span class="mini-spec-label">Peso</span>
                  <strong>1800kg</strong>
                </div>
                <div class="mini-spec-item">
                  <span class="mini-spec-label">Água</span>
                  <strong>50L</strong>
                </div>
              </div>
            </div>
          </div>

          <!-- Faixa branca de marcas parceiras -->
          <div class="partners-bar">
            <span class="partners-label">Qualidade garantida por</span>
            <div class="partners-logos">
              <div class="partner-item" title="Yamaha Marine">
                <img src="../assets/img/suppliers/supp-1.png" alt="Yamaha">
              </div>
               <div class="partner-item" title="SIMRAD">
                <img src="../assets/img/suppliers/supp-4.png" alt="SIMRAD">
              </div>
              <div class="partner-item" title="Mercury Outboards">
                <img src="../assets/img/suppliers/supp-2.png" alt="Mercury">
              </div>
               <div class="partner-item" title="DIAB Structural Core">
                <img src="../assets/img/suppliers/client-5.png" alt="EQUINAUTIC">
              </div>
              <div class="partner-item" title="Suzuki Marine">
                <img src="../assets/img/suppliers/supp-3.png" alt="Suzuki Marine">
              </div>
              <div class="partner-item" title="DIAB Structural Core">
                <img src="../assets/img/diab-logo.png" alt="DIAB">
              </div>
            
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =========================================================
         4. CUSTOMIZAÇÃO — ESCOLHA DA MOTORIZAÇÃO (Exclusive Yachts Service)
         ========================================================= -->
    <section class="engines-section" id="motorizacao">
      <!-- Fundo parallax entre a seção 3 e a seção 4 -->
      <div class="parallax-bg-element nomad-parallax-bg nomad-parallax-bg--engines" data-speed="0.6" aria-hidden="true"></div>
      <div class="container">
        <div class="engines-header reveal">
          <div>
            <h2>ESCOLHA A<br>MOTORIZAÇÃO</h2>
            <p class="section-subcopy">Selecione a parelha ideal para a Nomad 8CC <br> (faixa recomendada de 2×115HP a
              2×150HP).</p>
          </div>
          <div class="engines-nav">
            <button type="button" class="circle-nav-btn" id="enginePrev" aria-label="Motores anteriores">
              <i class="bi bi-arrow-left"></i>
            </button>
            <button type="button" class="circle-nav-btn is-primary" id="engineNext" aria-label="Próximos motores">
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <div class="engines-carousel" id="engineCarousel" role="radiogroup" aria-label="Opções de motorização">

          <article class="engine-card" data-engine="2x Mercury EFI 115HP" role="radio" aria-checked="false" tabindex="0">
            <button type="button" class="engine-select-btn" aria-label="Selecionar 2x Mercury EFI 115HP">
              <i class="bi bi-check-lg"></i>
            </button>
            <div class="engine-media">
              <img src="../assets/img/motor/2 MERCURY EFI 115.jpg" alt="Parelha Mercury EFI 115HP">
            </div>
            <div class="engine-body">
              <span class="engine-meta"><i class="bi bi-lightning-charge"></i> MERCURY • 230HP TOTAL</span>
              <h3>2× MERCURY EFI 115HP</h3>
              <p>Configuração leve e econômica para pescarias costeiras e ótimo rendimento de combustível.</p>
            </div>
          </article>

          <article class="engine-card" data-engine="2x Mercury EFI 150HP" role="radio" aria-checked="false" tabindex="0">
            <button type="button" class="engine-select-btn" aria-label="Selecionar 2x Mercury EFI 150HP">
              <i class="bi bi-check-lg"></i>
            </button>
            <div class="engine-media">
              <img src="../assets/img/motor/2 MERCURY EFI 150.jpg" alt="Parelha Mercury EFI 150HP">
            </div>
            <div class="engine-body">
              <span class="engine-meta"><i class="bi bi-lightning-charge"></i> MERCURY • 300HP TOTAL</span>
              <h3>2× MERCURY EFI 150HP</h3>
              <p>Torque imediato, cruzeiro rápido e máxima confiabilidade em longas travessias offshore.</p>
            </div>
          </article>

          <article class="engine-card" data-engine="2x Yamaha 150HP" role="radio" aria-checked="false" tabindex="0">
            <button type="button" class="engine-select-btn" aria-label="Selecionar 2x Yamaha 150HP">
              <i class="bi bi-check-lg"></i>
            </button>
            <div class="engine-media">
              <img src="../assets/img/motor/2 YAMAHA 150hp.jpg" alt="Parelha Yamaha 150HP">
            </div>
            <div class="engine-body">
              <span class="engine-meta"><i class="bi bi-lightning-charge"></i> YAMAHA • 300HP TOTAL</span>
              <h3>2× YAMAHA 150HP</h3>
              <p>Suavidade de operação, alta durabilidade mecânica e excelente valor de revenda no mercado.</p>
            </div>
          </article>

          <article class="engine-card" data-engine="2x Suzuki 140HP" role="radio" aria-checked="false" tabindex="0">
            <button type="button" class="engine-select-btn" aria-label="Selecionar 2x Suzuki 140HP">
              <i class="bi bi-check-lg"></i>
            </button>
            <div class="engine-media">
              <img src="../assets/img/motor/2 SUZUKI 140hp.jpg" alt="Parelha Suzuki 140HP">
            </div>
            <div class="engine-body">
              <span class="engine-meta"><i class="bi bi-lightning-charge"></i> SUZUKI • 280HP TOTAL</span>
              <h3>2× SUZUKI 140HP</h3>
              <p>Excelente relação peso-potência com tecnologia Lean Burn para grande autonomia de cruzeiro.</p>
            </div>
          </article>

          <article class="engine-card" data-engine="Sem motorização" role="radio" aria-checked="false" tabindex="0">
            <button type="button" class="engine-select-btn" aria-label="Selecionar casco sem motorização">
              <i class="bi bi-check-lg"></i>
            </button>
            <div class="engine-media">
              <img src="../assets/img/motor/Sem motor.jpg" alt="Casco sem motorização">
            </div>
            <div class="engine-body">
              <span class="engine-meta"><i class="bi bi-sliders"></i> PERSONALIZADO • CASCO</span>
              <h3>SEM MOTORIZAÇÃO</h3>
              <p>Opção para quem já possui motores ou deseja negociar a instalação posteriormente.</p>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- =========================================================
         5. CUSTOMIZAÇÃO — ESCOLHA DE OPCIONAIS (We Deliver Exceptional Experiences)
         ========================================================= -->
    <section class="optionals-section" id="opcionais">
      <!-- Fundo parallax antes da seção 5 (lado esquerdo) -->
      <div class="parallax-bg-element nomad-parallax-bg nomad-parallax-bg--left" data-speed="0.5" aria-hidden="true"></div>
      <div class="container">
        <div class="optionals-layout">

          <!-- Coluna Esquerda: Título + Foto Fixa + Itens de série -->
          <div class="optionals-left reveal">
            <h2>PERSONALIZE CADA<br>DETALHE A BORDO.</h2>
            <div class="optionals-fixed-media">
              <div class="optionals-photo-card">
                <img src="../assets/img/produtos/8CC/foto (5).jpg" alt="Console central e cockpit da Nomad 8CC">
              </div>
              <div class="optionals-standard-box">
                <span class="standard-kicker"><i class="bi bi-shield-check"></i> Itens de série já incluídos</span>
                <p>
                  6 bombas de porão com automático, kit de lavagem de deck, escada de popa em aço inox, estofamento
                  em courvin anti-mofo, fiação elétrica estanhada e codificada, luzes de navegação e porta-caniço no
                  costado.
                </p>
              </div>
            </div>
          </div>

          <!-- Coluna Direita: Texto curto + Lista interativa de opcionais -->
          <div class="optionals-right reveal">
            <p class="optionals-intro">
              Configure a sua Nomad 8CC de acordo com o seu estilo de pesca e navegação. Marque os itens desejados para
              incluí-los automaticamente no seu pedido de orçamento.
            </p>

            <div class="optionals-kicker-row">
              <span class="optionals-kicker"><i class="bi bi-anchor"></i> Itens Opcionais Disponíveis</span>
              <span class="optionals-counter" id="optionalsCounter">0 selecionados</span>
            </div>

            <div class="optionals-checklist" id="optionalsChecklist">
              <label class="optional-chip">
                <input type="checkbox" value="Monitor multifuncional GO 12">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Monitor multifuncional GO 12</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Monitor multifuncional GO 9">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Monitor multifuncional GO 9</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Piloto automático">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Piloto automático</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Radar Halo20">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Radar Halo20</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Guincho elétrico">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Guincho elétrico</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Piso sintético em EVA">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Piso sintético em EVA</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Assentos rebatíveis de popa">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Assentos rebatíveis de popa</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Caixas de peixe removíveis">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Caixas de peixe removíveis</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Geladeira elétrica">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Geladeira elétrica</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Banheiro fechado">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Banheiro fechado</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Toldo articulado">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Toldo articulado</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Fechamento frontal">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Fechamento frontal</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Farol de busca">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Farol de busca</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Luz subaquática (par)">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Luz subaquática (par)</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Corrimão de popa">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Corrimão de popa</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Pintura antiencrustrante Coppercoat">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Pintura antiencrustrante Coppercoat</span>
              </label>

              <label class="optional-chip">
                <input type="checkbox" value="Carreta de encalhe">
                <span class="chip-check"><i class="bi bi-check-lg"></i></span>
                <span class="chip-text">Carreta de encalhe</span>
              </label>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- =========================================================
         6. EXPLORE BREATHTAKING COASTAL JOURNEYS (recriada fielmente ao layout S-curve)
         ========================================================= -->
    <section class="journey-section" id="jornada">
      <!-- Fundo parallax na seção 6 (lado direito) -->
      <div class="parallax-bg-element nomad-parallax-bg nomad-parallax-bg--right" data-speed="0.45" aria-hidden="true"></div>
      <div class="container">
        <div class="section-heading text-center reveal">
          <h2>Explore todas as possibilidades <br><span class="section-heading-sub">com a Mastro D'Ascia</span></h2>
          <p class="section-subcopy journey-sub">
            Cada etapa da jornada da sua embarcação é pensada para oferecer qualidade, conforto e liberdade para você aproveitar o mar do seu jeito.
          </p>
        </div>

        <div class="journey-timeline">
          <!-- Curva SVG tracejada em S conectando os 6 marcos (desktop) -->
          <svg class="journey-svg" viewBox="0 0 800 860" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M380 42 C 390 115, 455 120, 445 190 C 435 265, 325 260, 325 340 C 325 420, 470 420, 470 495 C 470 570, 330 575, 340 650 C 350 725, 445 730, 440 805"
              stroke="#7A8E9E" stroke-width="1.5" stroke-dasharray="4 5" stroke-linecap="round" />
          </svg>

          <!-- Nó 1 (Esquerda + Foto circular) -->
          <div class="journey-node journey-node--left reveal" style="--node-top: 2%;">
            <div class="journey-pill">
              <div class="journey-text">
                <h3>PREPARADA PARA A PESCA OCEÂNICA</h3>
                <p>Construída para longas jornadas, oferece autonomia e espaços dedicados para pesca, permitindo alcançar pontos distantes da costa.</p>
              </div>
              <div class="journey-badge journey-badge--photo">
                <img src="../assets/img/pescaoceanica.jpg" alt="Pesca oceânica com a Nomad 8CC">
              </div>
            </div>
          </div>

          <!-- Nó 2 (Direita + Foto circular) -->
          <div class="journey-node journey-node--right reveal" style="--node-top: 17%;">
            <div class="journey-pill">
              <div class="journey-badge journey-badge--photo">
                <img src="../assets/img/mergulho.jpg" alt="Estrutura para mergulho na Nomad 8CC">
              </div>
              <div class="journey-text">
                <h3>ESTRUTURA PARA MERGULHO</h3>
                <p>Com escadas e acessórios que facilitam o acesso à água, oferece estrutura adequada para a prática do mergulho.</p>
              </div>
            </div>
          </div>

          <!-- Nó 3 (Esquerda + Foto circular) -->
          <div class="journey-node journey-node--left reveal" style="--node-top: 33%;">
            <div class="journey-pill">
              <div class="journey-text">
                <h3>MAIS ESPAÇO PARA O LAZER</h3>
                <p>A arquitetura do catamarã tem um melhor aproveitamento dos espaços internos, dando mais liberdade para aproveitar com sua família e amigos.</p>
              </div>
              <div class="journey-badge journey-badge--photo">
                <img src="../assets/img/familia.jpg" alt="Espaço para lazer com família e amigos">
              </div>
            </div>
          </div>

          <!-- Nó 4 (Direita + Foto circular) -->
          <div class="journey-node journey-node--right reveal" style="--node-top: 49%;">
            <div class="journey-pill">
              <div class="journey-badge journey-badge--photo">
                <img src="../assets/img/produtos/8CC/foto (14).jpg" alt="Nomad 8CC pronta para navegar">
              </div>
              <div class="journey-text">
                <h3>PRONTA PARA NAVEGAR</h3>
                <p>Após os testes de mar e a preparação da documentação, sua embarcação é entregue pronta para você começar uma nova experiência no mar.</p>
              </div>
            </div>
          </div>

          <!-- Nó 5 (Esquerda + Foto circular) -->
          <div class="journey-node journey-node--left reveal" style="--node-top: 66%;">
            <div class="journey-pill">
              <div class="journey-text">
                <h3>CONSTRUÇÃO COM QUALIDADE</h3>
                <p>Sua lancha ganha forma em nosso estaleiro, com materiais de qualidade e tecnologia nos processos. Acompanhe de perto cada etapa da construção.</p>
              </div>
              <div class="journey-badge journey-badge--photo">
                <img src="../assets/img/estaleiro.jpg" alt="Construção com qualidade no estaleiro Mastro D'Ascia">
              </div>
            </div>
          </div>

          <!-- Nó 6 (Direita + Foto circular) -->
          <div class="journey-node journey-node--right reveal" style="--node-top: 82%;">
            <div class="journey-pill">
              <div class="journey-badge journey-badge--photo">
                <img src="../assets/img/produtos/Cabin/fotos projeto/projeto 1.jpeg" alt="Projeto personalizado da embarcação">
              </div>
              <div class="journey-text">
                <h3>PROJETO PERSONALIZADO</h3>
                <p>Defina cada detalhe da sua embarcação com nosso consultor, personalizando sua lancha de acordo com suas necessidades.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =========================================================
         7. RESUMO DA CUSTOMIZAÇÃO + FORMULÁRIO (Dark Teal Solid + Curvas Tracejadas)
         ========================================================= -->
    <section class="summary-section" id="resumo">
      <div class="container">
        <div class="summary-card reveal">
          <div class="summary-inner">
            <div class="summary-header">
              <h2>NOMAD 8CC<br><span class="section-heading-sub2">SUA CONFIGURAÇÃO</span></h2>
              <p class="summary-lead">
                <p>Os itens selecionados serão enviados automaticamente para um consultor prosseguir o atendimento.</p></p>
            </div>

            <!-- BLOCO 1: Foto + Resumo agrupados -->
            <div class="summary-config-box">
              <div class="summary-photo-wrap">
                <div class="summary-ring summary-ring--outer" aria-hidden="true"></div>
                <div class="summary-boat-frame">
                  <img src="../assets/img/produtos/8CC/fotoprincipal.jpg" alt="Sua Nomad 8CC customizada">
                  <!-- Check que aparece sobre a foto quando o cliente escolhe algo -->
                  <span class="photo-check-badge" id="photoCheckBadge" hidden aria-label="Barco customizado">
                    <i class="bi bi-check-circle-fill"></i> Customizado!
                  </span>
                </div>
              </div>

              <div class="summary-details">
                <!-- Estado vazio: nada customizado ainda -->
                <div class="summary-empty" id="summaryEmpty">
                  <h3>Nenhum item escolhido ainda</h3>
                  <p>Selecione uma motorização ou adicione opcionais acima para montar a sua Nomad 8CC ideal.</p>
                  <div class="summary-empty-actions">
                    <a href="#motorizacao" class="btn-pill btn-pill--outline-light">
                      <i class="bi bi-speedometer2"></i> Escolha seu motor
                    </a>
                    <a href="#opcionais" class="btn-pill btn-pill--outline-light">
                      <i class="bi bi-sliders"></i> Escolha os opcionais
                    </a>
                  </div>
                </div>

                <!-- Estado preenchido: exibe escolhas feitas -->
                <div class="summary-selected" id="summarySelected" hidden>
                  <span class="summary-step-tag">RESUMO DAS ESCOLHAS</span>

                  <div class="choice-row" id="summaryEngineRow">
                    <div class="choice-row-head">
                      <span class="pill-label">MOTORIZAÇÃO</span>
                      <a href="#motorizacao" class="choice-edit-link" id="engineActionLink">Alterar</a>
                    </div>
                    <strong id="summaryEngine">Não selecionada</strong>
                    <a href="#motorizacao" class="btn-inline-cta" id="inlineEngineBtn" hidden>
                      <i class="bi bi-plus-circle"></i> Escolha seu motor
                    </a>
                  </div>

                  <div class="choice-row" id="summaryOptionalsRow">
                    <div class="choice-row-head">
                      <span class="pill-label">OPCIONAIS</span>
                      <a href="#opcionais" class="choice-edit-link" id="optionalsActionLink">Alterar</a>
                    </div>
                    <strong id="summaryOptionalsCount">Nenhum selecionado</strong>
                    <div class="summary-optionals-list" id="summaryOptionalsList" hidden></div>
                    <a href="#opcionais" class="btn-inline-cta" id="inlineOptionalsBtn" hidden>
                      <i class="bi bi-plus-circle"></i> Escolha os opcionais
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- BLOCO 2: Formulário claramente separado em cartão claro -->
            <div class="summary-form-card">
              <div class="form-card-head">
                <h3>Entraremos em contato para fazer seu orçamento</h3>
              </div>

              <form class="summary-form" id="nomadForm" action="../forms/send_landingpage_nomad8cc-form.php" method="post"
                novalidate>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="full_name">Nome completo</label>
                    <input type="text" id="full_name" name="full_name" placeholder="Digite seu nome" required
                      pattern="^[A-Za-zÀ-ÿ\s]+$" title="Por favor, insira apenas letras">
                  </div>
                  <div class="form-field">
                    <label for="phone">WhatsApp com DDD</label>
                    <input type="tel" id="phone" name="phone" placeholder="Ex.: 48999999999" required
                      minlength="10" maxlength="11" inputmode="numeric">
                  </div>
                  <div class="form-field form-field--full">
                    <label for="email">E-mail</label>
                    <input type="email" id="email" name="email" placeholder="voce@exemplo.com" required>
                  </div>
                  <div class="form-field form-field--full">
                    <label for="message">Dúvidas ou observações </label>
                    <textarea id="message" name="message" rows="3"
                      placeholder="(Texto opcional)"></textarea>
                  </div>
                </div>

                <!-- Campos ocultos sincronizados com a customização -->
                <input type="hidden" name="engine" id="hiddenEngine" value="Não informado">
                <input type="hidden" name="optionals" id="hiddenOptionals" value="Nenhum selecionado">
                <input type="hidden" name="subject" value="Interesse na Nomad 8CC">
                <input type="hidden" name="g-recaptcha-response" id="nomadRecaptcha">

                <div class="form-submit-row">
                  <button type="submit" class="btn-pill btn-pill--dark summary-submit" id="nomadSubmitBtn">
                    SOLICITAR ORÇAMENTO <i class="bi bi-arrow-right"></i>
                  </button>
                </div>

                <div class="form-feedback" id="formMessage" role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- =========================================================
       8. RODAPÉ SIMPLES (Clean Light Footer matching template)
       ========================================================= -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a href="../index.html" class="footer-logo" aria-label="Mastro D'Ascia Náutica">
            <img src="../assets/img/logo.png" alt="Mastro D'Ascia">
          </a>
        </div>

        <div class="footer-col">
          <h4>PÁGINAS</h4>
          <ul>
            <li><a href="../index.html">Site Principal</a></li>
            <li><a href="../orcamento.html">Orçamento</a></li>
            <li><a href="../videos.html">Galeria de Vídeos</a></li>
            <li><a href="../artigos.html?artigo=manuais-tecnicos-para-download">Manuais Técnicos</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>OUTROS MODELOS</h4>
          <ul>
            <li><a href="../portfolio/7CC.html">Nomad 7 CC</a></li>
            <li><a href="../portfolio/85XF.html">Nomad 8.5 XF</a></li>
            <li><a href="../titan-cabin/">Titan Cabin</a></li>
            <li><a href="../portfolio/TitanCC.html">Titan CC</a></li>
            <li><a href="../portfolio/Commuter.html">Commuter</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>CONTATO</h4>
          <div class="footer-contact-list">
            <a href="mailto:comercial@mastrodascia.com.br" class="footer-contact-btn">
              <i class="bi bi-envelope"></i>
              <span>E-mail</span>
            </a>
            <a href="https://api.whatsapp.com/send?phone=5548991466864&text=Ol%C3%A1%2C%20vim%20pela%20landing%20da%20Nomad%208CC"
              target="_blank"               rel="noopener noreferrer" class="footer-contact-btn">
              <i class="bi bi-whatsapp"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div class="footer-social-col">
          <h4>SIGA-NOS</h4>
          <div class="footer-social-list">
            <a href="https://www.instagram.com/mastrodascia" target="_blank" rel="noopener noreferrer"
              aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="https://www.facebook.com/MastroDAscia" target="_blank" rel="noopener noreferrer"
              aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="https://www.youtube.com/@mastrodascia1115" target="_blank" rel="noopener noreferrer"
              aria-label="YouTube"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© <span id="currentYear"></span> Mastro D'Ascia Náutica. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>

  <!-- Lightbox Modal para ampliar fotos da galeria -->
  <div class="lightbox" id="galleryLightbox" hidden aria-modal="true" role="dialog" aria-label="Visualizar foto">
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Fechar foto">
      <i class="bi bi-x-lg"></i>
    </button>
    <button type="button" class="lightbox-nav lightbox-nav--prev" id="lightboxPrev" aria-label="Foto anterior">
      <i class="bi bi-chevron-left"></i>
    </button>
    <figure class="lightbox-figure">
      <img id="lightboxImg" src="" alt="">
      <figcaption id="lightboxCaption"></figcaption>
    </figure>
    <button type="button" class="lightbox-nav lightbox-nav--next" id="lightboxNext" aria-label="Próxima foto">
      <i class="bi bi-chevron-right"></i>
    </button>
  </div>

  <!-- Nomad 8CC Dedicated Scripts -->
  <script src="nomad8cc-scripts.js"></script>
</body>

</html>
