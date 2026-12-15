(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------
     Preferência de movimento (sistema ou ?motion=full)
     ------------------------------------------------------------ */
  const motionParam = new URLSearchParams(window.location.search).get('motion');

  try {
    if (motionParam === 'full') {
      localStorage.setItem('beckmann-motion', 'full');
    } else if (motionParam === 'system') {
      localStorage.removeItem('beckmann-motion');
    }
  } catch (error) {}

  let forceMotion = false;

  try {
    forceMotion = localStorage.getItem('beckmann-motion') === 'full';
  } catch (error) {}

  if (forceMotion) {
    document.documentElement.classList.add('force-motion');
  }

  const canAnimate = !reduceMotion.matches || forceMotion;

  /* ------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

  if (!canAnimate || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08,
    });

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------
     Cabeçalho: fundo ao rolar + esconder ao descer
     ------------------------------------------------------------ */
  const header = document.querySelector('[data-header]');

  if (header) {
    let lastY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 24);

      if (!header.classList.contains('is-menu-open')) {
        header.classList.toggle('is-hidden', y > 320 && y > lastY);
      }

      lastY = y;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    }, { passive: true });

    updateHeader();
  }

  /* ------------------------------------------------------------
     Menu mobile
     ------------------------------------------------------------ */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');

  if (toggle && menu) {
    const menuLinks = Array.from(menu.querySelectorAll('a'));
    let lastFocused = null;
    let closeTimer = 0;

    const openMenu = () => {
      lastFocused = document.activeElement;
      window.clearTimeout(closeTimer);
      menu.hidden = false;
      menu.setAttribute('aria-hidden', 'false');
      void menu.offsetWidth;
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Fechar menu');
      header?.classList.add('is-menu-open');
      document.body.style.overflow = 'hidden';

      window.requestAnimationFrame(() => {
        if (toggle.getAttribute('aria-expanded') === 'true') {
          menu.focus({ preventScroll: true });
        }
      });
    };

    const closeMenu = (returnFocus = true) => {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
      header?.classList.remove('is-menu-open');
      document.body.style.overflow = '';

      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (!menu.classList.contains('is-open')) menu.hidden = true;
      }, canAnimate ? 520 : 0);

      if (returnFocus) {
        const target = lastFocused instanceof HTMLElement ? lastFocused : toggle;
        target.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener('click', () => {
      if (toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuLinks.forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      if (document.activeElement === menu) {
        event.preventDefault();
        if (event.shiftKey) {
          toggle.focus();
        } else {
          menuLinks[0]?.focus();
        }
        return;
      }

      const focusable = [toggle, ...menuLinks];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu(false);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------
     Rolagem suave para âncoras internas
     ------------------------------------------------------------ */
  const root = document.documentElement;
  let scrollFrame = 0;
  let previousScrollBehavior = '';

  const stopScroll = () => {
    if (!scrollFrame) return;
    cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
    root.style.scrollBehavior = previousScrollBehavior;
  };

  const scrollToTarget = (target, instant = !canAnimate) => {
    if (!target) return;

    const headerOffset = header ? header.getBoundingClientRect().height : 0;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || headerOffset + 16;
    const rawTop = target.id === 'inicio'
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - padding;
    const maxTop = Math.max(0, root.scrollHeight - window.innerHeight);
    const top = Math.max(0, Math.min(maxTop, rawTop));
    const distance = top - window.scrollY;

    if (instant || !canAnimate || Math.abs(distance) < 2) {
      stopScroll();
      window.scrollTo(0, top);
      return;
    }

    stopScroll();
    previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';

    const duration = Math.min(1250, Math.max(620, Math.abs(distance) * 0.42));
    const started = performance.now();
    const ease = (value) => (
      value < 0.5
        ? 4 * value * value * value
        : 1 - Math.pow(-2 * value + 2, 3) / 2
    );
    const startY = window.scrollY;

    const step = (now) => {
      const progress = Math.min(1, (now - started) / duration);
      window.scrollTo(0, startY + distance * ease(progress));

      if (progress < 1) {
        scrollFrame = requestAnimationFrame(step);
      } else {
        scrollFrame = 0;
        root.style.scrollBehavior = previousScrollBehavior;
      }
    };

    scrollFrame = requestAnimationFrame(step);
  };

  if (canAnimate) {
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((eventName) => {
      window.addEventListener(eventName, stopScroll, { passive: true });
    });
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download')) return;

    const href = link.getAttribute('href');
    if (!href || href.charAt(0) !== '#' || href === '#') return;

    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;

    event.preventDefault();

    const menuToggle = document.querySelector('[data-menu-toggle]');
    const openMenuEl = document.querySelector('[data-menu]');
    if (
      openMenuEl &&
      menuToggle?.getAttribute('aria-expanded') === 'true' &&
      !link.closest('[data-menu]')
    ) {
      menuToggle.click();
    }

    if (window.location.hash !== href) {
      try {
        history.pushState(null, '', href);
      } catch (error) {
        window.location.hash = href;
      }
    }

    scrollToTarget(target);
  });

  window.addEventListener('popstate', () => {
    if (!window.location.hash) {
      stopScroll();
      window.scrollTo(0, 0);
      return;
    }

    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) scrollToTarget(target, true);
  });

  window.beckmannScrollTo = (target) => scrollToTarget(target);

  /* ------------------------------------------------------------
     Progresso de leitura, seção ativa e voltar ao topo
     ------------------------------------------------------------ */
  const progress = document.querySelector('[data-scroll-progress]');
  const sectionLinks = Array.from(document.querySelectorAll('[data-section-link]'));
  const toTop = document.querySelector('[data-to-top]');
  const sections = sectionLinks
    .map((link) => document.getElementById(link.getAttribute('data-section-link')))
    .filter(Boolean);

  if (progress || sectionLinks.length || toTop) {
    let ticking = false;

    const updateScrollUI = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      if (progress) {
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }

      if (sections.length) {
        const probe = y + window.innerHeight * 0.35;
        let active = sections[0];
        sections.forEach((section) => {
          if (section.offsetTop <= probe) active = section;
        });

        sectionLinks.forEach((link) => {
          const isActive = active && link.getAttribute('data-section-link') === active.id;
          link.classList.toggle('is-active', Boolean(isActive));
          if (isActive) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }

      if (toTop) {
        toTop.classList.toggle('is-visible', y > 600);
      }

      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }, { passive: true });

    window.addEventListener('resize', updateScrollUI, { passive: true });
    updateScrollUI();
  }

  /* ------------------------------------------------------------
     Contato/rodapé: recolhe controles flutuantes para não cobrir
     o formulário e os links de contato
     ------------------------------------------------------------ */
  const contactSection = document.getElementById('contato');
  const pageFooter = document.querySelector('.footer');

  if ('IntersectionObserver' in window && (contactSection || pageFooter)) {
    const visibleTargets = new Set();
    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      });

      document.body.classList.toggle('is-contact-visible', visibleTargets.size > 0);
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });

    if (contactSection) contactObserver.observe(contactSection);
    if (pageFooter) contactObserver.observe(pageFooter);
  }

  /* ------------------------------------------------------------
     Linhas: prévia grande no desktop
     ------------------------------------------------------------ */
  const previewImage = document.querySelector('[data-collection-image]');
  const previewCaption = document.querySelector('[data-collection-caption]');
  const collectionRows = Array.from(document.querySelectorAll('[data-collection]'));

  if (previewImage && collectionRows.length) {
    let currentSrc = previewImage.getAttribute('src');

    const setPreview = (row) => {
      const src = row.getAttribute('data-image');
      const caption = row.getAttribute('data-caption');
      if (!src || src === currentSrc) return;

      currentSrc = src;
      const loader = new Image();

      loader.onload = () => {
        previewImage.style.opacity = '0';
        window.requestAnimationFrame(() => {
          previewImage.src = src;
          previewImage.style.opacity = '1';
          if (previewCaption && caption) previewCaption.textContent = caption;
        });
      };

      loader.src = src;
    };

    collectionRows.forEach((row) => {
      row.addEventListener('mouseenter', () => setPreview(row));
      row.addEventListener('focus', () => setPreview(row));
    });
  }

  /* ------------------------------------------------------------
     Depoimentos: avaliações reais do Google
     ------------------------------------------------------------ */
  const reviews = [
    {
      text: '“Fui muito bem atendida pelo vendedor desde o primeiro contato via WhatsApp. O mesmo me tirou todas as dúvidas com a maior paciência do mundo. Os móveis chegaram muito rápido e bem embalados. Super recomendo e parabenizo pelo atendimento e qualidade do mobiliário.”',
      name: 'Cliente verificado',
      role: 'Google · 2022',
      location: '5,0 · avaliação verificada',
    },
    {
      text: '“Excelente atendimento e entrega rápida!! Móveis de primeiríssima qualidade!! Super indico a compra!”',
      name: 'Cliente verificado',
      role: 'Google · 2024',
      location: '5,0 · avaliação verificada',
    },
  ];

  const testimonialStage = document.querySelector('.testimonial__stage');
  const testimonialTabs = Array.from(document.querySelectorAll('[data-testimonial-tab]'));
  const testimonialText = document.querySelector('[data-testimonial-text]');
  const testimonialName = document.querySelector('[data-testimonial-name]');
  const testimonialRole = document.querySelector('[data-testimonial-role]');
  const testimonialLocation = document.querySelector('[data-testimonial-location]');

  const setReview = (index) => {
    const review = reviews[index];
    if (!review) return;

    const apply = () => {
      if (testimonialText) testimonialText.textContent = review.text;
      if (testimonialName) testimonialName.textContent = review.name;
      if (testimonialRole) testimonialRole.textContent = review.role;
      if (testimonialLocation) testimonialLocation.textContent = review.location;

      testimonialTabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });

      if (testimonialStage) testimonialStage.style.opacity = '1';
    };

    if (testimonialStage && canAnimate) {
      testimonialStage.style.transition = 'opacity 0.22s ease';
      testimonialStage.style.opacity = '0';
      window.setTimeout(apply, 200);
    } else {
      apply();
    }
  };

  testimonialTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setReview(Number(tab.getAttribute('data-testimonial-tab')));
    });
  });

  /* ------------------------------------------------------------
     Formulário → WhatsApp (com fallback por e-mail)
     ------------------------------------------------------------ */
  const form = document.querySelector('[data-contact-form]');
  const formStatus = document.querySelector('[data-form-status]');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const nome = String(data.get('nome') || '').trim();
      const email = String(data.get('email') || '').trim();
      const telefone = String(data.get('telefone') || '').trim();
      const projeto = String(data.get('projeto') || '').trim();

      const message = [
        'Olá! Gostaria de um orçamento da Beckmann.',
        '',
        `Nome: ${nome}`,
        `E-mail: ${email}`,
        `WhatsApp: ${telefone}`,
        '',
        projeto,
      ].join('\n');

      const phone = form.getAttribute('data-whatsapp') || '5541996072177';
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      if (formStatus) {
        formStatus.textContent = 'Mensagem pronta. ';
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Abrir WhatsApp';
        formStatus.appendChild(link);
        formStatus.appendChild(document.createTextNode(' para enviar.'));
      }

      window.open(url, '_blank', 'noopener');
    });
  }

  /* ------------------------------------------------------------
     GSAP: hero, parallax, linha do processo, reveal escuro
     ------------------------------------------------------------ */
  const initMotion = () => {
    const dark = document.querySelector('.reveal-dark');

    if (!canAnimate || !window.gsap || !window.ScrollTrigger) {
      dark?.classList.add('is-static');
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const heroTimeline = gsap.timeline({
      defaults: { ease: 'expo.out', duration: 1.2 },
    });

    heroTimeline
      .from('[data-hero-line]', {
        yPercent: 110,
        duration: 1.35,
        stagger: 0.12,
      })
      .from('.hero__figure img', {
        scale: 1.08,
        duration: 1.8,
        ease: 'power3.out',
      }, 0.1)
      .from('[data-hero-fade]', {
        opacity: 0,
        y: 18,
        duration: 1,
        stagger: 0.1,
      }, 0.45);

    gsap.utils.toArray('[data-parallax] > img:first-child').forEach((img) => {
      const trigger = img.closest('[data-parallax]');
      if (!trigger) return;

      gsap.to(img, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    const quoteImage = document.querySelector('[data-parallax-bg] img');
    if (quoteImage) {
      gsap.fromTo(quoteImage,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: quoteImage.closest('.parallax-quote'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
    }

    const veil = document.querySelector('[data-reveal-veil]');
    const after = document.querySelector('[data-reveal-after]');

    if (dark && veil && after) {
      gsap.timeline({
        scrollTrigger: {
          trigger: dark,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
        .to(veil, { opacity: 0, ease: 'none', duration: 0.6 })
        .fromTo(after,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, ease: 'none', duration: 0.4 },
          0.18)
        .to({}, { duration: 0.25 });
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', () => {
      gsap.fromTo('[data-process-line]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.process',
            start: 'top 72%',
            end: 'bottom 72%',
            scrub: true,
          },
        });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  };

  if (window.gsap && window.ScrollTrigger) {
    initMotion();
  } else {
    window.addEventListener('load', initMotion, { once: true });
  }
})();
