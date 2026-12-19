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
     1. Curved Fan Photo Gallery + Lightbox
     ========================================================================= */
  const galleryItems = [
    { src: '../assets/img/produtos/8CC/foto (11).jpg', label: 'Proa Catamarã' },
    { src: '../assets/img/produtos/8CC/foto (8).jpg', label: 'Popa & Parelha' },
    { src: '../assets/img/produtos/8CC/foto (5).jpg', label: 'Console Central' },
    { src: '../assets/img/produtos/8CC/foto (7).jpg', label: 'Assentos Premium' },
    { src: '../assets/img/produtos/8CC/foto (10).jpg', label: 'Perfil em Navegação' },
    { src: '../assets/img/produtos/8CC/foto (3).jpg', label: 'Convés de Pesca' },
    { src: '../assets/img/produtos/8CC/foto (6).jpg', label: 'Posto de Comando' },
    { src: '../assets/img/produtos/8CC/foto (16).jpg', label: 'Pronta para o Mar' }
  ];

  const galleryTrack = document.getElementById('galleryTrack');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');

  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let galleryOffset = 0;
  let activeLightboxIndex = 0;

  function renderGallery(animate = false) {
    if (!galleryTrack) return;

    const buildCards = () => {
      galleryTrack.innerHTML = '';
      for (let slot = 0; slot < 4; slot += 1) {
        const idx = (galleryOffset + slot) % galleryItems.length;
        const item = galleryItems[idx];

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'gallery-card';
        card.dataset.slot = String(slot);
        card.setAttribute('aria-label', `Ampliar foto: ${item.label}`);

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = `Nomad 8CC — ${item.label}`;
        img.loading = slot < 4 ? 'eager' : 'lazy';

        const caption = document.createElement('span');
        caption.className = 'gallery-card-caption';
        caption.textContent = item.label;

        card.appendChild(img);
        card.appendChild(caption);
        card.addEventListener('click', () => openLightbox(idx));
        galleryTrack.appendChild(card);
      }
    };

    if (!animate) {
      buildCards();
      return;
    }

    galleryTrack.querySelectorAll('.gallery-card').forEach((card) => {
      card.classList.add('is-swapping');
    });

    window.setTimeout(() => {
      buildCards();
    }, 180);
  }

  function shiftGallery(delta) {
    galleryOffset = (galleryOffset + delta + galleryItems.length) % galleryItems.length;
    renderGallery(true);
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

  renderGallery(false);

  if (galleryPrev) galleryPrev.addEventListener('click', () => shiftGallery(-1));
  if (galleryNext) galleryNext.addEventListener('click', () => shiftGallery(1));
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
