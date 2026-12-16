/**
 * Titan Cabin Scripts
 * Initializes GSAP ScrollTrigger and Swiper plugins
 */

document.addEventListener('DOMContentLoaded', () => {
  "use strict";

  // Register GSAP Plugins
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

  // Initialize ScrollSmoother
  const smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1.8,
    effects: true,
    smoothTouch: 0.1
  });

  const smoothContent = document.querySelector('#smooth-content');
  if (smoother && smoothContent) {
    const updateGridOffset = () => {
      const y = gsap.getProperty(smoothContent, 'y') || 0;
      smoothContent.style.setProperty('--grid-offset-y', `${-y}px`);
    };

    updateGridOffset();
    gsap.ticker.add(updateGridOffset);
    ScrollTrigger.addEventListener('refresh', updateGridOffset);
  }

  // 1. Hero Section Enhanced - Typewriter effect on title
  const heroTitle = document.querySelector('.titan-title');
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    const typewriterTl = gsap.timeline();
    let charIndex = 0;
    
    function typeNextChar() {
      if (charIndex < originalText.length) {
        heroTitle.textContent += originalText[charIndex];
        charIndex++;
        typewriterTl.call(typeNextChar, null, `+=${0.08}`);
      }
    }
    
    typewriterTl.call(typeNextChar);
  }

  // 2. Enhanced Smooth Fade & Slide for single [data-aos] elements
  const aosElements = document.querySelectorAll('[data-aos]:not(.stagger-item)');
  aosElements.forEach(el => {
    const animation = el.getAttribute('data-aos');
    const delay = el.getAttribute('data-aos-delay') / 1000 || 0;
    const duration = el.getAttribute('data-aos-duration') / 1000 || 1.2;

    let vars = {
      opacity: 0,
      duration: duration,
      delay: delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        end: "top 55%",
        scrub: 0.8,
        toggleActions: "play reverse play reverse"
      }
    };

    if (animation === 'fade-up') {
      vars.y = 80;
      vars.rotateX = -10;
    } else if (animation === 'fade-down') {
      vars.y = -80;
      vars.rotateX = 10;
    } else if (animation === 'fade-left') {
      vars.x = 80;
      vars.rotateY = 5;
    } else if (animation === 'fade-right') {
      vars.x = -80;
      vars.rotateY = -5;
    } else if (animation === 'zoom-in') {
      vars.scale = 0.85;
    } else if (animation === 'zoom-out') {
      vars.scale = 1.15;
    }

    gsap.from(el, vars);
  });

  // 3. Enhanced Staggered Reveals with 3D effect
  const staggerContainers = [
    { container: '.dna-section .row', items: '.col-md-4' },
    { container: '.perf-boxes-container', items: '.col-lg-4' },
    { container: '.options-list', items: '.chalk-checkbox' }
  ];

  staggerContainers.forEach(group => {
    const trigger = document.querySelector(group.container);
    if (!trigger) return;

    gsap.from(trigger.querySelectorAll(group.items), {
      y: 70,
      x: -30,
      opacity: 0,
      rotateX: 15,
      scale: 0.9,
      duration: 1.4,
      stagger: 0.18,
      ease: "power4.out",
      scrollTrigger: {
        trigger: trigger,
        start: "top 80%",
        end: "bottom 75%",
        scrub: 0.8,
        toggleActions: "play reverse play reverse"
      }
    });
  });

  // 4. Enhanced Hero Section Timeline
  const heroRevealSection = document.querySelector('#hero-titan');
  const heroImgs = document.querySelectorAll('.hero-reveal-img');

  if (heroRevealSection && heroImgs.length > 0) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRevealSection,
        start: "top top",
        end: "+=4500",
        scrub: 0.3,
        pin: true,
        anticipatePin: 1
      }
    });

    tl.from('.subtitle-tech', {
      x: -80,
      opacity: 0,
      duration: 2,
      ease: "power3.out"
    });

    tl.from('.titan-desc', {
      x: -60,
      opacity: 0,
      duration: 1.8,
      ease: "power3.out"
    }, "-=0.8");

    // Botão entra BEM DEPOIS, com efeito mais destacado
    tl.from('.btn-tech', {
      x: -60,
      y: 20,
      opacity: 0,
      scale: 0.95,
      duration: 1.2,
      ease: "back.out(1.7)"
    }, "+=0.5");

    tl.to({}, { duration: 1.5 });

    tl.to('.hero-reveal-img.img-0', { opacity: 1, ease: "power2.out", duration: 3.5 });

    tl.to('.hero-reveal-img.img-0', { opacity: 0, ease: "power1.inOut", duration: 4 }, "crossfade0")
      .to('.hero-reveal-img.img-1', { opacity: 1, ease: "power1.inOut", duration: 4 }, "crossfade0");

    tl.to('.hero-reveal-img.img-1', { opacity: 0, ease: "power1.inOut", duration: 4 }, "crossfade1")
      .to('.hero-reveal-img.img-2', { opacity: 1, ease: "power1.inOut", duration: 4 }, "crossfade1");

    tl.to('.hero-reveal-img.img-2', { opacity: 0, ease: "power1.inOut", duration: 4 }, "crossfade2")
      .to('.hero-reveal-img.img-3', { opacity: 1, ease: "power1.inOut", duration: 4.5 }, "crossfade2");

    tl.to({}, { duration: 3 });
  }

  const slider = document.querySelector('.hero-reveal-container');
  if (slider) {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
    });

    slider.addEventListener('mouseup', () => {
      isDown = false;
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    });
  }

  // 5. Enhanced Section Titles with letter animation
  const sectionTitles = document.querySelectorAll('.section-title:not(.specs-panel .section-title) h2:not(.title-no-char-split)');
  sectionTitles.forEach(title => {
    const text = title.textContent;
    title.innerHTML = text.split('').map(char => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
    
    gsap.from(title.querySelectorAll('.char'), {
      y: 50,
      opacity: 0,
      rotationX: -40,
      duration: 1.5,
      stagger: 0.03,
      ease: "power4.out",
      scrollTrigger: {
        trigger: title,
        start: "top 85%",
        end: "top 60%",
        scrub: 0.5
      }
    });
  });

  // 6. Enhanced DNA Section - Card hover effects and tech lines
  const techCards = document.querySelectorAll('.tech-card');
  techCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -10,
        scale: 1.02,
        duration: 0.4,
        ease: "power2.out"
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: "power2.out"
      });
    });
  });

  const techLines = document.querySelectorAll('.tech-line');
  techLines.forEach(line => {
    gsap.fromTo(line,
      { width: "0%" },
      {
        width: "100%",
        ease: "power3.out",
        duration: 1.2,
        scrollTrigger: {
          trigger: line.closest('.tech-card'),
          start: "top 75%",
          end: "bottom 70%",
          scrub: 0.5
        }
      }
    );
  });

  // 7. Enhanced Performance Section
  const hotspots = document.querySelectorAll('.perf-hotspot');
  if (hotspots.length > 0) {
    gsap.from(hotspots, {
      scale: 0,
      opacity: 0,
      y: 30,
      stagger: 0.25,
      ease: "back.out(2.5)",
      duration: 1,
      scrollTrigger: {
        trigger: ".performance-scanner",
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });
  }

  const perfBorderTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".perf-featured-container",
      start: "top 85%",
      end: "top 15%",
      scrub: 0.5
    }
  });

  perfBorderTl
    .to(".pt-top", { width: "100%", ease: "power2.out" })
    .to(".pt-right", { height: "100%", ease: "power2.out" })
    .to(".pt-bottom", { width: "100%", ease: "power2.out" })
    .to(".pt-left", { height: "100%", ease: "power2.out" });

  // Enhanced Scan Line effect
  const scanLine = document.querySelector('.scan-line');
  if (scanLine) {
    gsap.to(scanLine, {
      y: "100%",
      repeat: -1,
      yoyo: true,
      duration: 3,
      ease: "power2.inOut"
    });
  }


  // 9. FAQ Accordion Enhanced
  const faqItems = document.querySelectorAll('.accordion-item');
  faqItems.forEach(item => {
    gsap.from(item, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
        end: "top 60%",
        scrub: 0.5
      }
    });
  });

  // 10. Form Section - Floating Input Effect
  const formInputs = document.querySelectorAll('.tech-form input, .tech-form textarea');
  formInputs.forEach(input => {
    gsap.from(input, {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: input.closest('form'),
        start: "top 85%",
        end: "top 60%",
        scrub: 0.5
      }
    });
  });

  // Initialize PureCounter
  new PureCounter();

  // Initialize Swiper for Photo Background Section
  new Swiper('.photoBgSwiper', {
    direction: 'vertical',
    speed: 1000,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.photo-bg-pagination',
      clickable: true
    }
  });

  const specsPanel = document.querySelector('.specs-panel');
  const specsPanelToggle = document.querySelector('.specs-panel-toggle');
  const specsMobileMedia = window.matchMedia('(max-width: 991px)');

  if (specsPanel && specsPanelToggle) {
    const closeSpecsPanel = () => {
      specsPanel.classList.remove('is-open');
      specsPanelToggle.setAttribute('aria-expanded', 'false');
    };

    const syncSpecsPanelState = () => {
      if (specsMobileMedia.matches) {
        closeSpecsPanel();
      } else {
        specsPanel.classList.remove('is-open');
        specsPanelToggle.setAttribute('aria-expanded', 'true');
      }
    };

    specsPanelToggle.addEventListener('click', (event) => {
      if (!specsMobileMedia.matches) return;

      event.preventDefault();
      event.stopPropagation();

      const isOpen = specsPanel.classList.toggle('is-open');
      specsPanelToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (event) => {
      if (!specsMobileMedia.matches) return;
      if (!specsPanel.classList.contains('is-open')) return;
      if (specsPanel.contains(event.target)) return;

      closeSpecsPanel();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && specsMobileMedia.matches) {
        closeSpecsPanel();
      }
    });

    if (typeof specsMobileMedia.addEventListener === 'function') {
      specsMobileMedia.addEventListener('change', syncSpecsPanelState);
    } else if (typeof specsMobileMedia.addListener === 'function') {
      specsMobileMedia.addListener(syncSpecsPanelState);
    }

    syncSpecsPanelState();
  }

  // Initialize Swiper for Personalization Section
  const personalizationSwiper = new Swiper('.personalizationSwiper', {
    grabCursor: true,
    speed: 1000,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.personalization-progress',
      type: 'progressbar',
    },
    touchStartPreventDefault: false,
    simulateTouch: true,
    allowTouchMove: true,
  });

  // Sync custom personalization bullets (dots)
  const personalizationBullets = document.querySelectorAll('.personalization-bullets .bullet');
  if (personalizationBullets.length > 0) {
    personalizationSwiper.on('slideChange', () => {
      const activeIndex = personalizationSwiper.realIndex;
      personalizationBullets.forEach((bullet, index) => {
        if (index === activeIndex) {
          bullet.classList.add('active');
        } else {
          bullet.classList.remove('active');
        }
      });
    });

    personalizationBullets.forEach(bullet => {
      bullet.addEventListener('click', () => {
        const index = parseInt(bullet.getAttribute('data-index'));
        personalizationSwiper.slideToLoop(index);
      });
    });
  }

  // Initialize Swiper for Social Section (Effect Cards)
  new Swiper('.social-swiper', {
    effect: 'cards',
    grabCursor: true,
    speed: 600,
    loop: true
  });

  // Initialize Swiper for Engine Selection — continuous marquee, never stops
  const engineSwiper = new Swiper('.engineSwiper', {
    speed: 3500,
    loop: true,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      stopOnLastSlide: false
    },
    grabCursor: false,
    allowTouchMove: true,
    preventClicks: true,
    preventClicksPropagation: true,
    slidesPerView: 2,
    spaceBetween: 16,
    centeredSlides: true,
    on: {
      // After any touch/drag ends, force autoplay to resume immediately
      touchEnd: function () {
        setTimeout(() => this.autoplay.start(), 50);
      }
    },
    breakpoints: {
      480: {
        slidesPerView: 2.5,
        spaceBetween: 18
      },
      576: {
        slidesPerView: 3,
        spaceBetween: 20
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 30
      },
      992: {
        slidesPerView: 6,
        spaceBetween: 40
      },
      1200: {
        slidesPerView: 8,
        spaceBetween: 40
      }
    }
  });

  // Engine selection: distinguish tap from drag, never stop carousel
  let enginePointerStartX = 0;
  let enginePointerStartY = 0;
  const DRAG_THRESHOLD = 8; // pixels

  document.querySelectorAll('.engine-card').forEach(card => {
    card.addEventListener('pointerdown', (e) => {
      enginePointerStartX = e.clientX;
      enginePointerStartY = e.clientY;
    });

    card.addEventListener('pointerup', (e) => {
      const dx = Math.abs(e.clientX - enginePointerStartX);
      const dy = Math.abs(e.clientY - enginePointerStartY);

      // Only treat as a tap/click if pointer barely moved
      if (dx < DRAG_THRESHOLD && dy < DRAG_THRESHOLD) {
        const radio = card.querySelector('input[type="radio"]');
        if (!radio) return;

        if (radio.checked) {
          // Toggle off
          radio.checked = false;
          radio.dispatchEvent(new Event('change'));
        } else {
          // Deselect any previously selected and select this one
          document.querySelectorAll('input[name="engine_selection"]').forEach(r => {
            r.checked = false;
          });
          radio.checked = true;
          radio.dispatchEvent(new Event('change'));
        }

        // Always keep carousel running — small timeout avoids Swiper race condition
        setTimeout(() => engineSwiper.autoplay.start(), 50);
      }
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('.scrollto').forEach(link => {
    link.addEventListener('click', function (e) {
      if (this.hash !== "") {
        e.preventDefault();
        const target = document.querySelector(this.hash);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Dynamic year for footer legal text
  const currentYear = document.getElementById('current-year');
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Floating WhatsApp Visibility (Shows after scrolling to FAQ)
  const floatingWhatsapp = document.querySelector('.titan-whatsapp-float');
  const faqSection = document.getElementById('faq');

  if (floatingWhatsapp && faqSection) {
    window.addEventListener('scroll', () => {
      const faqTop = faqSection.offsetTop;
      const scrollPosition = window.scrollY + window.innerHeight;

      if (scrollPosition >= faqTop) {
        floatingWhatsapp.classList.add('show-float');
      } else {
        floatingWhatsapp.classList.remove('show-float');
      }
    });
  }
  // Form Submission Handling
  const titanForm = document.getElementById('titanForm');
  const formMessage = document.getElementById('formMessage');

  if (titanForm) {
    const recaptchaInput = document.getElementById('titanRecaptcha');

    const getRecaptchaToken = async () => {
      if (typeof grecaptcha === 'undefined' || !recaptchaInput) {
        return '';
      }

      try {
        await new Promise(resolve => grecaptcha.ready(resolve));
        return await grecaptcha.execute('6LfEIoYqAAAAAH-P0jb0mVzWDm4bkbmgXHpk7jsL', { action: 'titan_cabin_lead' });
      } catch (error) {
        console.warn('reCAPTCHA indisponivel:', error);
        return '';
      }
    };

    // Clear message when user starts typing
    titanForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        formMessage.innerHTML = '';
      });
    });

    titanForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = this.querySelector('.btn-submit-tech2');
      const originalBtnText = submitBtn.innerHTML;

      // Clear previous messages
      formMessage.innerHTML = '';

      // Collect selected engine
      const selectedEngine = document.querySelector('input[name="engine_selection"]:checked');
      document.getElementById('hiddenEngine').value = selectedEngine ? selectedEngine.value : 'Nenhum selecionado';

      // Collect selected optionals
      const selectedOptionals = [];
      document.querySelectorAll('.options-panel .chalk-checkbox input:checked').forEach(checkbox => {
        const text = checkbox.parentElement.textContent.trim();
        selectedOptionals.push(text);
      });
      document.getElementById('hiddenOptionals').value = selectedOptionals.join(', ') || 'Nenhum selecionado';

      if (recaptchaInput) {
        recaptchaInput.value = await getRecaptchaToken();
      }

      const formData = new FormData(this);

      try {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border" role="status" aria-hidden="true"></span> PROCESSANDO DADOS...';

        const response = await fetch(this.action, {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
          formMessage.innerHTML = '<div class="alert alert-success">Solicitação enviada com sucesso. Nossa equipe técnica entrará em contato em breve.</div>';
          titanForm.reset();
          // Clear selections
          document.querySelectorAll('input[name="engine_selection"]').forEach(r => r.checked = false);
          document.querySelectorAll('.options-panel .chalk-checkbox input').forEach(c => c.checked = false);
          if (recaptchaInput) {
            recaptchaInput.value = '';
          }
        } else {
          formMessage.innerHTML = `<div class="alert alert-danger">ERRO NO PROCESSAMENTO: ${result.error || 'Tente novamente.'}</div>`;
        }
      } catch (error) {
        console.error('Error:', error);
        formMessage.innerHTML = '<div class="alert alert-danger">FALHA NA CONEXÃO: Verifique sua internet e tente novamente.</div>';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // Performance Hotspots Interactivity
  const perfHotspots = document.querySelectorAll('.perf-hotspot');
  const perfBoxes = document.querySelectorAll('.perf-callout-box');

  if (perfHotspots.length > 0) {
    const toggleState = (id) => {
      const hotspot = document.querySelector(`.perf-hotspot[data-target="${id}"]`);
      const box = document.getElementById(id);

      if (hotspot && box) {
        const isActive = hotspot.classList.contains('active');
        if (isActive) {
          hotspot.classList.remove('active');
          box.classList.remove('highlight-active');
        } else {
          hotspot.classList.add('active');
          box.classList.add('highlight-active');
        }
      }
    };

    perfHotspots.forEach(hotspot => {
      const targetId = hotspot.getAttribute('data-target');
      hotspot.addEventListener('click', () => toggleState(targetId));
    });

    perfBoxes.forEach(box => {
      box.addEventListener('click', () => toggleState(box.id));
    });
  }

  // Language Selector Interaction
  const langFlags = document.querySelectorAll('.lang-flag');
  const langMsg = document.querySelector('.lang-message');
  let langTimeout;

  langFlags.forEach(flag => {
    flag.addEventListener('click', () => {
      // Toggle active class
      langFlags.forEach(f => f.classList.remove('active'));
      flag.classList.add('active');

      // Show message
      if (langMsg) {
        langMsg.classList.add('show');

        // Reset timeout if already running
        clearTimeout(langTimeout);

        // Hide message after 3 seconds
        langTimeout = setTimeout(() => {
          langMsg.classList.remove('show');
        }, 3000);
      }
    });
  });
});
