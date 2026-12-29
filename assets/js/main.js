/* ==========================================================================
   Girraj Jangid — Portfolio
   main.js · interactions, motion & progressive enhancement
   ========================================================================== */
(() => {
  'use strict';

  const html = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     Preloader
     ------------------------------------------------------------------------ */
  const preloader = document.querySelector('.preloader');
  const preloaderCount = document.querySelector('.preloader__count');
  const preloaderBar = document.querySelector('.preloader__bar span');

  function releasePage() {
    html.classList.remove('is-loading', 'is-complete');
    html.classList.add('is-ready');
  }

  function finishPreloader() {
    if (!html.classList.contains('is-loading')) {
      html.classList.add('is-ready');
      return;
    }
    html.classList.add('is-complete');
    window.setTimeout(releasePage, reduceMotion ? 0 : 560);
  }

  if (html.classList.contains('is-loading') && preloader && preloaderCount && preloaderBar) {
    const duration = 1250;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      preloaderCount.textContent = String(Math.round(eased * 100)).padStart(2, '0');
      preloaderBar.style.transform = `scaleX(${eased})`;
      if (p < 1) requestAnimationFrame(tick);
      else window.setTimeout(finishPreloader, 200);
    };
    requestAnimationFrame(tick);
  } else {
    html.classList.add('is-ready');
  }

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Custom cursor
     ------------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const ringLabel = ring ? ring.querySelector('span') : null;

    if (dot && ring) {
      html.classList.add('has-cursor');
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;

      const renderCursor = () => {
        ringX += (mouseX - ringX) * 0.17;
        ringY += (mouseY - ringY) * 0.17;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        requestAnimationFrame(renderCursor);
      };
      requestAnimationFrame(renderCursor);

      window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }, { passive: true });

      const interactiveSelector = 'a, button, [role="tab"], .skill, .sys-node, .role__toggle';
      const labelSelector = '[data-cursor]';

      document.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const labelTarget = e.target.closest(labelSelector);
        const interactive = e.target.closest(interactiveSelector);

        ring.classList.remove('is-hover', 'is-label');
        dot.style.opacity = '';

        if (labelTarget) {
          ring.classList.add('is-label');
          ringLabel.textContent = labelTarget.getAttribute('data-cursor') || 'View';
          dot.style.opacity = '0';
        } else if (interactive) {
          ring.classList.add('is-hover');
        }
      });

      document.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const from = e.target.closest(`${labelSelector}, ${interactiveSelector}`);
        if (!from) return;
        const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(`${labelSelector}, ${interactiveSelector}`) : null;
        if (from !== to) {
          ring.classList.remove('is-hover', 'is-label');
          dot.style.opacity = '';
        }
      });

      document.addEventListener('mouseleave', () => {
        ring.classList.remove('is-hover', 'is-label');
        dot.style.opacity = '';
      });
    }
  }

  /* ------------------------------------------------------------------------
     Header, scroll progress & active nav
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const progressBar = document.querySelector('.scroll-progress span');
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const trackedSections = navLinks
    .map((link) => document.getElementById(`#${link.dataset.nav}`.slice(1)))
    .filter(Boolean);

  let lastScrollY = window.scrollY;
  let scrollTicking = false;
  let activeNavId = '';

  function updateOnScroll() {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      const menuOpen = html.classList.contains('menu-open');
      const loading = html.classList.contains('is-loading');
      if (!menuOpen && !loading && y > lastScrollY + 4 && y > 760) {
        header.classList.add('is-hidden');
      } else if (y < lastScrollY - 4 || y < 120 || menuOpen) {
        header.classList.remove('is-hidden');
      }
    }

    if (progressBar) {
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    }

    const probe = y + window.innerHeight * 0.34;
    let current = '';
    for (const section of trackedSections) {
      if (probe >= section.offsetTop && probe < section.offsetTop + section.offsetHeight) {
        current = section.id;
        break;
      }
    }
    if (current !== activeNavId) {
      activeNavId = current;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.nav === current));
    }

    lastScrollY = y;
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  let lastFocusedBeforeMenu = null;

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    html.classList.toggle('menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (header) header.classList.remove('is-hidden');
    if (open) {
      lastFocusedBeforeMenu = document.activeElement;
    } else if (lastFocusedBeforeMenu && lastFocusedBeforeMenu !== document.body) {
      lastFocusedBeforeMenu.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        if (href.charAt(0) !== '#') {
          setMenu(false);
          return;
        }
        e.preventDefault();
        const target = document.querySelector(href);
        setMenu(false);
        if (target) {
          window.setTimeout(() => {
            target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
          }, 60);
        }
      });
    });

    // Header links (brand, Let's talk) must close the overlay before scrolling
    if (header) {
      header.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
          if (!mobileMenu.classList.contains('is-open')) return;
          e.preventDefault();
          const target = document.querySelector(link.getAttribute('href'));
          setMenu(false);
          if (target) {
            window.setTimeout(() => {
              target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }, 60);
          }
        });
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100 && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll (+ staggered delays)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  revealEls.forEach((el) => {
    if (el.dataset.delay) el.style.setProperty('--reveal-delay', `${el.dataset.delay}ms`);
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Animated counters
     ------------------------------------------------------------------------ */
  const counters = Array.from(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';
    const target = parseFloat(el.dataset.count || '0');
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = `${prefix}${Math.round(eased * target)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (counters.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.55 });
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     Cursor spotlight on cards
     ------------------------------------------------------------------------ */
  if (finePointer) {
    document.querySelectorAll('.spotlight').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3D tilt (hero system card)
     ------------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1200px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Magnetic buttons
     ------------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${(x * 0.16).toFixed(2)}px, ${(y * 0.24).toFixed(2)}px)`;
      });
      const reset = () => { el.style.transform = ''; };
      el.addEventListener('pointerleave', reset);
      el.addEventListener('blur', reset);
    });
  }

  /* ------------------------------------------------------------------------
     Stack tabs (ARIA tabs pattern + keyboard navigation)
     ------------------------------------------------------------------------ */
  const stackTabs = Array.from(document.querySelectorAll('.stack-tab'));
  const stackPanels = Array.from(document.querySelectorAll('.stack-panel'));

  document.querySelectorAll('.skill-cloud').forEach((cloud) => {
    Array.from(cloud.children).forEach((skill, index) => skill.style.setProperty('--i', String(index)));
  });

  function activateStackTab(nextTab, moveFocus) {
    stackTabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    stackPanels.forEach((panel) => {
      const active = panel.id === nextTab.getAttribute('aria-controls');
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
      if (active) {
        // Restart the staggered skill animation each time a panel is shown
        panel.style.animation = 'none';
        void panel.offsetWidth;
        panel.style.animation = '';
      }
    });
    if (moveFocus) nextTab.focus();
  }

  stackTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateStackTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      let nextIndex = index;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIndex = (index + 1) % stackTabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIndex = (index - 1 + stackTabs.length) % stackTabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = stackTabs.length - 1;
      else return;
      e.preventDefault();
      activateStackTab(stackTabs[nextIndex], true);
    });
  });

  /* ------------------------------------------------------------------------
     Journey accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.role').forEach((role) => {
    const toggle = role.querySelector('.role__toggle');
    const panel = role.querySelector('.role__panel');
    if (!toggle || !panel) return;

    const syncState = (open) => {
      role.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (open) {
        panel.removeAttribute('inert');
        panel.removeAttribute('aria-hidden');
      } else {
        panel.setAttribute('inert', '');
        panel.setAttribute('aria-hidden', 'true');
      }
    };

    syncState(role.classList.contains('is-open'));

    toggle.addEventListener('click', () => {
      syncState(!role.classList.contains('is-open'));
    });
  });

  /* ------------------------------------------------------------------------
     Copy email
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyEmail');
  const copyFeedback = document.getElementById('copyFeedback');
  let copyResetTimer = null;

  function legacyCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    area.remove();
    return ok;
  }

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      const label = copyBtn.querySelector('.copy-label');
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (err) {
          copied = legacyCopy(email);
        }
      } else {
        copied = legacyCopy(email);
      }

      if (label) label.textContent = copied ? 'Copied!' : 'Copy failed';
      copyFeedback.textContent = copied
        ? 'Copied — the email address is on your clipboard.'
        : 'Could not copy automatically. Please use the email link instead.';
      copyFeedback.classList.add('is-visible');

      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        if (label) label.textContent = 'Copy email';
        copyFeedback.classList.remove('is-visible');
      }, 2800);
    });
  }

  /* ------------------------------------------------------------------------
     Hero neural canvas
     ------------------------------------------------------------------------ */
  (function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    const hero = canvas ? canvas.closest('.hero') : null;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let running = false;
    let inView = true;
    const mouse = { x: 0, y: 0, active: false };

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(66, Math.max(24, Math.round((width * height) / 27000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.5 + 0.6,
        tone: Math.random() > 0.5 ? 'lime' : 'cream',
        phase: Math.random() * Math.PI * 2
      }));

      if (reduceMotion) {
        ctx.clearRect(0, 0, width, height);
        draw(0);
      }
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      const linkDist = Math.min(160, Math.max(104, width * 0.085));
      const mouseRadius = 180;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!reduceMotion) {
          p.vx += Math.sin(time * 0.00035 + p.phase) * 0.0012;
          p.vy += Math.cos(time * 0.0003 + p.phase) * 0.0012;

          if (mouse.active) {
            const mdx = p.x - mouse.x;
            const mdy = p.y - mouse.y;
            const md = Math.hypot(mdx, mdy);
            if (md > 1 && md < mouseRadius) {
              const force = (1 - md / mouseRadius) * 0.035;
              p.vx += (mdx / md) * force;
              p.vy += (mdy / md) * force;
            }
          }

          p.vx = Math.max(-0.42, Math.min(0.42, p.vx * 0.996));
          p.vy = Math.max(-0.42, Math.min(0.42, p.vy * 0.996));
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -24) p.x = width + 24;
          if (p.x > width + 24) p.x = -24;
          if (p.y < -24) p.y = height + 24;
          if (p.y > height + 24) p.y = -24;
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.strokeStyle = `rgba(210, 255, 82, ${((1 - dist / linkDist) * 0.15).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (mouse.active && !reduceMotion) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouseRadius) {
            ctx.strokeStyle = `rgba(210, 255, 82, ${((1 - dist / mouseRadius) * 0.3).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        const alpha = 0.42 + Math.sin(time * 0.001 + p.phase) * 0.2;
        ctx.fillStyle = p.tone === 'lime'
          ? `rgba(210, 255, 82, ${alpha.toFixed(3)})`
          : `rgba(242, 239, 230, ${(alpha * 0.7).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(time) {
      if (!running) return;
      draw(time);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduceMotion || !inView || document.hidden) return;
      running = true;
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }

    resize();

    if (reduceMotion) {
      draw(0);
    } else {
      start();
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          resize();
          if (reduceMotion) draw(0);
        }, 160);
      });

      hero.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = hero.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { mouse.active = false; });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          inView = entries[0].isIntersecting;
          if (inView) start();
          else stop();
        }, { threshold: 0.01 }).observe(hero);
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else start();
      });
    }
  })();
})();
