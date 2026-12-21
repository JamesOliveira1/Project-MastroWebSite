/**
 * Nomad 8CC Landing Page — Dedicated Scripts
 * Handles curved photo gallery, lightbox, engine carousel,
 * optional customization preview/sync, scroll reveals, and lead form submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* =========================================================================
     0. Footer Year & Scroll Reveal
     ========================================================================= */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================================================
     0b. Parallax background layers (GPU-composited translate3d, batched reads)
     ========================================================================= */
  const parallaxLayers = Array.from(
    document.querySelectorAll('.parallax-bg-element[data-speed]')
  );
  if (parallaxLayers.length) {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let parallaxTicking = false;

    const resetParallax = () => {
      parallaxLayers.forEach((layer) => {
        layer.style.transform = '';
      });
    };

    const updateParallax = () => {
      parallaxTicking = false;
      if (reducedMotionQuery.matches) {
        resetParallax();
        return;
      }

      const vh = window.innerHeight;
      // Batch DOM reads before writes to avoid forced synchronous layout
      const updates = parallaxLayers.map((layer) => {
        const host = layer.parentElement;
        if (!host) return null;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < -320 || rect.top > vh + 320) return null;
        const speed = parseFloat(layer.dataset.speed) || 0.5;
        const maxShift = parseFloat(layer.dataset.maxShift) || 100;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-maxShift, Math.min(maxShift, -centerOffset * speed * 0.26));
        return { layer, shift };
      });

      updates.forEach((entry) => {
        if (!entry) return;
        entry.layer.style.transform = `translate3d(0, ${entry.shift.toFixed(2)}px, 0)`;
      });
    };

    const requestParallax = () => {
      if (!parallaxTicking) {
        parallaxTicking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax, { passive: true });
    window.addEventListener('load', requestParallax);
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', requestParallax);
    }
    updateParallax();
  }

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* =========================================================================
     1. Draggable Photo Gallery Carousel + Pagination Dots + Lightbox
     ========================================================================= */
  const galleryItems = [
    { src: '../assets/img/produtos/8CC/foto (11).jpg', label: 'Proa Catamarã' },
    { src: '../assets/img/produtos/8CC/foto (8).jpg', label: 'Popa' },
    { src: '../assets/img/produtos/8CC/foto (5).jpg', label: 'Console Central' },
    { src: '../assets/img/produtos/8CC/foto (7).jpg', label: 'Conforto da Cabine' },
    { src: '../assets/img/produtos/8CC/foto (10).jpg', label: 'Perfil em Navegação' },
    { src: '../assets/img/produtos/8CC/foto (3).jpg', label: 'Convés de Pesca' },
    { src: '../assets/img/produtos/8CC/foto (6).jpg', label: 'Posto de Comando' },
    { src: '../assets/img/produtos/8CC/foto (16).jpg', label: 'Pronta para o Mar' },
    { src: '../assets/img/produtos/8CC/foto (2).jpg', label: 'Vista Superior do Deck' },
    { src: '../assets/img/produtos/8CC/foto (4).jpg', label: 'Pegando velocidade' },
    { src: '../assets/img/produtos/8CC/foto (9).jpg', label: 'Vista Aérea' },
    { src: '../assets/img/produtos/8CC/foto (13).jpg', label: 'Perfil em Água' },
    { src: '../assets/img/produtos/8CC/foto (14).jpg', label: 'Vista Frontal' },
    { src: '../assets/img/produtos/8CC/foto (15).jpg', label: 'Tamanho ideal' },
    { src: '../assets/img/produtos/8CC/desempenho.jpg', label: 'Desempenho' }
  ];

  const galleryTrack = document.getElementById('galleryTrack');
  const galleryDots = document.getElementById('galleryDots');

  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeLightboxIndex = 0;
  let galleryDidDrag = false;
  let galleryPageCount = 1;

  function renderGallery() {
    if (!galleryTrack) return;
    galleryTrack.innerHTML = '';

    galleryItems.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gallery-card';
      card.setAttribute('aria-label', `Ampliar foto: ${item.label}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = `Nomad 8CC — ${item.label}`;
      img.loading = idx < 4 ? 'eager' : 'lazy';
      img.draggable = false;

      const caption = document.createElement('span');
      caption.className = 'gallery-card-caption';
      caption.textContent = item.label;

      card.appendChild(img);
      card.appendChild(caption);
      card.addEventListener('click', () => {
        if (galleryDidDrag) return;
        openLightbox(idx);
      });
      galleryTrack.appendChild(card);
    });
  }

  function getGalleryMetrics() {
    if (!galleryTrack) return { maxScroll: 0, pageCount: 1, step: 1 };
    const maxScroll = Math.max(0, galleryTrack.scrollWidth - galleryTrack.clientWidth);
    const pageWidth = Math.max(galleryTrack.clientWidth * 0.92, 1);
    const pageCount = maxScroll <= 4 ? 1 : Math.ceil(maxScroll / pageWidth) + 1;
    const step = pageCount > 1 ? maxScroll / (pageCount - 1) : 1;
    return { maxScroll, pageCount, step };
  }

  function renderGalleryDots() {
    if (!galleryTrack || !galleryDots) return;
    const { pageCount } = getGalleryMetrics();
    galleryPageCount = pageCount;
    galleryDots.innerHTML = '';

    if (pageCount <= 1) return;

    for (let i = 0; i < pageCount; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'gallery-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Ir para página ${i + 1} da galeria`);
      dot.addEventListener('click', () => {
        const { step, maxScroll } = getGalleryMetrics();
        const targetLeft = i === pageCount - 1 ? maxScroll : i * step;
        galleryTrack.scrollTo({ left: targetLeft, behavior: 'smooth' });
      });
      galleryDots.appendChild(dot);
    }

    updateActiveDot();
  }

  function updateGalleryCurve() {
    if (!galleryTrack) return;
    const cards = galleryTrack.querySelectorAll('.gallery-card');
    if (!cards.length) return;

    // On tablet/mobile keep clean flat cards matching responsive CSS
    if (window.innerWidth <= 900) {
      cards.forEach((card) => {
        card.style.removeProperty('--fan-h');
        card.style.removeProperty('--fan-ry');
        card.style.removeProperty('--fan-ty');
      });
      return;
    }

    const trackRect = galleryTrack.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    const halfSpan = Math.max(trackRect.width * 0.42, 1);

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      // Normalized position across viewport: -1 (far left) .. 0 (center) .. +1 (far right)
      const norm = Math.max(-1.15, Math.min(1.15, (cardCenter - trackCenter) / halfSpan));
      const absNorm = Math.abs(norm);

      // Exact original silhouette:
      // center pair (~±0.32): height ~390px, rotateY ~±4deg, translateY ~-6px
      // outer pair  (~±0.95): height ~360px, rotateY ~±10deg, translateY ~+8px
      const ry = (-norm * 10.5).toFixed(2);
      const t = Math.max(0, Math.min(1, (absNorm - 0.3) / 0.65));
      const height = (390 - t * 30).toFixed(1);
      const ty = (-6 + t * 14).toFixed(1);

      card.style.setProperty('--fan-h', `${height}px`);
      card.style.setProperty('--fan-ry', `${ry}deg`);
      card.style.setProperty('--fan-ty', `${ty}px`);
    });
  }

  function updateActiveDot() {
    if (!galleryTrack || !galleryDots) return;
    const dots = Array.from(galleryDots.querySelectorAll('.gallery-dot'));
    if (!dots.length) return;
    const { maxScroll, step } = getGalleryMetrics();
    const rawIdx = maxScroll <= 4 ? 0 : Math.round(galleryTrack.scrollLeft / step);
    const activeIdx = Math.max(0, Math.min(dots.length - 1, rawIdx));

    dots.forEach((dot, idx) => {
      const isActive = idx === activeIdx;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  function enableGalleryDrag() {
    if (!galleryTrack) return;
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    galleryTrack.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      isPointerDown = true;
      galleryDidDrag = false;
      startX = event.clientX;
      startScrollLeft = galleryTrack.scrollLeft;
      galleryTrack.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (event) => {
      if (!isPointerDown) return;
      const deltaX = event.clientX - startX;
      if (Math.abs(deltaX) > 6) {
        galleryDidDrag = true;
      }
      if (galleryDidDrag) {
        galleryTrack.scrollLeft = startScrollLeft - deltaX;
      }
    });

    const stopDrag = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      galleryTrack.classList.remove('is-dragging');
      window.setTimeout(() => {
        galleryDidDrag = false;
      }, 40);
    };

    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);

    let scrollRaf = null;
    galleryTrack.addEventListener('scroll', () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        updateActiveDot();
        updateGalleryCurve();
        scrollRaf = null;
      });
    });

    window.addEventListener('resize', () => {
      const { pageCount } = getGalleryMetrics();
      if (pageCount !== galleryPageCount) {
        renderGalleryDots();
      } else {
        updateActiveDot();
      }
      updateGalleryCurve();
    });
  }

  function openLightbox(index) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    activeLightboxIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const item = galleryItems[activeLightboxIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = `Nomad 8CC — ${item.label}`;
    lightboxCaption.textContent = item.label;
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function shiftLightbox(delta) {
    activeLightboxIndex = (activeLightboxIndex + delta + galleryItems.length) % galleryItems.length;
    updateLightbox();
  }

  renderGallery();
  renderGalleryDots();
  updateGalleryCurve();
  enableGalleryDrag();
  window.addEventListener('load', () => {
    renderGalleryDots();
    updateGalleryCurve();
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => shiftLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => shiftLightbox(1));

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') shiftLightbox(-1);
    if (event.key === 'ArrowRight') shiftLightbox(1);
  });

  /* =========================================================================
     2. Customization State (Engines + Optionals synced to Summary & Form)
     ========================================================================= */
  const photoCheckBadge = document.getElementById('photoCheckBadge');
  const summaryEmpty = document.getElementById('summaryEmpty');
  const summarySelected = document.getElementById('summarySelected');

  const summaryEngine = document.getElementById('summaryEngine');
  const engineActionLink = document.getElementById('engineActionLink');
  const inlineEngineBtn = document.getElementById('inlineEngineBtn');

  const summaryOptionalsCount = document.getElementById('summaryOptionalsCount');
  const summaryOptionalsList = document.getElementById('summaryOptionalsList');
  const optionalsActionLink = document.getElementById('optionalsActionLink');
  const inlineOptionalsBtn = document.getElementById('inlineOptionalsBtn');

  const optionalsCounter = document.getElementById('optionalsCounter');
  const hiddenEngine = document.getElementById('hiddenEngine');
  const hiddenOptionals = document.getElementById('hiddenOptionals');

  const engineCarousel = document.getElementById('engineCarousel');
  const enginePrev = document.getElementById('enginePrev');
  const engineNext = document.getElementById('engineNext');
  const engineCards = Array.from(document.querySelectorAll('.engine-card'));

  const optionalChips = Array.from(document.querySelectorAll('.optional-chip'));

  let selectedEngine = '';

  function getSelectedOptionals() {
    const chosen = [];
    optionalChips.forEach((chip) => {
      const checkbox = chip.querySelector('input[type="checkbox"]');
      const checked = Boolean(checkbox && checkbox.checked);
      chip.classList.toggle('is-checked', checked);
      if (checked) chosen.push(checkbox.value);
    });
    return chosen;
  }

  function syncCustomization() {
    const chosen = getSelectedOptionals();
    const optCount = chosen.length;
    const hasEngine = Boolean(selectedEngine);
    const hasOptionals = optCount > 0;
    const hasAny = hasEngine || hasOptionals;

    // Counter next to optionals list
    const optLabel =
      optCount === 0
        ? '0 selecionados'
        : optCount === 1
          ? '1 selecionado'
          : `${optCount} selecionados`;
    if (optionalsCounter) optionalsCounter.textContent = optLabel;

    // Photo check badge & empty vs filled summary states
    if (photoCheckBadge) photoCheckBadge.hidden = !hasAny;
    if (summaryEmpty) summaryEmpty.hidden = hasAny;
    if (summarySelected) summarySelected.hidden = !hasAny;

    // Engine row
    if (summaryEngine) {
      summaryEngine.textContent = hasEngine ? selectedEngine : 'Não selecionada';
    }
    if (engineActionLink) engineActionLink.hidden = !hasEngine;
    if (inlineEngineBtn) inlineEngineBtn.hidden = hasEngine;

    // Optionals row
    if (summaryOptionalsCount) {
      summaryOptionalsCount.textContent = hasOptionals ? optLabel : 'Nenhum selecionado';
    }
    if (optionalsActionLink) optionalsActionLink.hidden = !hasOptionals;
    if (inlineOptionalsBtn) inlineOptionalsBtn.hidden = hasOptionals;

    if (summaryOptionalsList) {
      summaryOptionalsList.innerHTML = '';
      if (hasOptionals) {
        summaryOptionalsList.hidden = false;
        chosen.forEach((item) => {
          const tag = document.createElement('span');
          tag.className = 'summary-opt-tag';
          tag.textContent = item;
          summaryOptionalsList.appendChild(tag);
        });
      } else {
        summaryOptionalsList.hidden = true;
      }
    }

    // Hidden inputs for form submission
    if (hiddenEngine) {
      hiddenEngine.value = hasEngine ? selectedEngine : 'Não informado';
    }
    if (hiddenOptionals) {
      hiddenOptionals.value = hasOptionals ? chosen.join(', ') : 'Nenhum selecionado';
    }
  }

  function selectEngine(card) {
    const engineName = card.dataset.engine || '';
    if (!engineName) return;

    // Clicking the active card again clears the selection
    selectedEngine = selectedEngine === engineName ? '' : engineName;

    engineCards.forEach((item) => {
      const isActive = Boolean(selectedEngine) && item.dataset.engine === selectedEngine;
      item.classList.toggle('is-selected', isActive);
      item.setAttribute('aria-checked', String(isActive));
    });

    syncCustomization();
  }

  engineCards.forEach((card) => {
    card.addEventListener('click', () => selectEngine(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectEngine(card);
      }
    });
  });

  if (engineCarousel && enginePrev && engineNext) {
    const scrollAmount = () => Math.max(engineCarousel.clientWidth * 0.65, 280);
    enginePrev.addEventListener('click', () => {
      engineCarousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
    engineNext.addEventListener('click', () => {
      engineCarousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
  }

  optionalChips.forEach((chip) => {
    const checkbox = chip.querySelector('input[type="checkbox"]');
    if (checkbox) {
      checkbox.addEventListener('change', syncCustomization);
    }
  });

  syncCustomization();

  /* =========================================================================
     3. Lead Form Validation & AJAX Submission (with reCAPTCHA v3)
     ========================================================================= */
  const form = document.getElementById('nomadForm');
  const fullNameInput = document.getElementById('full_name');
  const phoneInput = document.getElementById('phone');
  const formMessage = document.getElementById('formMessage');
  const submitBtn = document.getElementById('nomadSubmitBtn');
  const recaptchaInput = document.getElementById('nomadRecaptcha');

  if (fullNameInput) {
    fullNameInput.addEventListener('input', () => {
      fullNameInput.value = fullNameInput.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 11);
    });
  }

  function showFormMessage(html, type) {
    if (!formMessage) return;
    formMessage.innerHTML = html;
    formMessage.className = `form-feedback is-${type}`;
  }

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        showFormMessage('Por favor, preencha corretamente nome, WhatsApp e e-mail.', 'error');
        return;
      }

      syncCustomization();

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'ENVIANDO...';
      }
      showFormMessage('Enviando sua configuração personalizada...', 'info');

      try {
        if (window.grecaptcha && typeof window.grecaptcha.execute === 'function') {
          await new Promise((resolve) => window.grecaptcha.ready(resolve));
          const token = await window.grecaptcha.execute(
            '6LfEIoYqAAAAAH-P0jb0mVzWDm4bkbmgXHpk7jsL',
            { action: 'nomad8cc_lead' }
          );
          if (recaptchaInput) recaptchaInput.value = token;
        }

        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form)
        });

        const data = await response.json();
        if (data && data.success) {
          showFormMessage(
            'Recebemos sua configuração da Nomad 8CC! Nossa equipe entrará em contato em breve.',
            'success'
          );
          form.reset();
          syncCustomization();
        } else {
          showFormMessage(
            (data && data.error) ||
            'Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.',
            'error'
          );
        }
      } catch (err) {
        showFormMessage(
          'Erro de comunicação ao enviar. Você também pode falar diretamente pelo <a href="https://api.whatsapp.com/send?phone=5548991466864&text=Ol%C3%A1%2C%20vim%20pela%20landing%20da%20Nomad%208CC" target="_blank" rel="noopener noreferrer">WhatsApp</a>.',
          'error'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }
});
