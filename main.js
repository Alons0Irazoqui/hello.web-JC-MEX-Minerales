/* ============================================================
   JC-MEX MINERALES — main.js
   100% JavaScript nativo — sin librerías externas
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     EASING FUNCTIONS
     ============================================================ */
  const ease = {
    outExpo: t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
    outBack: t => {
      const c1 = 1.70158, c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    },
    outSine: t => Math.sin((t * Math.PI) / 2),
    inOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  };

  /* ============================================================
     UTILITY: animate a value over time
     fn(progress 0→1) called each frame
     ============================================================ */
  function tween(duration, easeFn, onUpdate, onComplete, delay = 0) {
    let start = null;
    const tick = (now) => {
      if (!start) start = now;
      const elapsed = now - start;
      if (elapsed < delay) { requestAnimationFrame(tick); return; }
      const t = Math.min((elapsed - delay) / duration, 1);
      onUpdate(easeFn(t));
      if (t < 1) requestAnimationFrame(tick);
      else if (onComplete) onComplete();
    };
    requestAnimationFrame(tick);
  }

  /* animate CSS property from → to */
  function animProp(el, prop, from, to, duration, easeFn = ease.outExpo, delay = 0) {
    tween(duration, easeFn, (p) => {
      el.style[prop] = from + (to - from) * p;
    }, null, delay);
  }

  /* reveal element: opacity 0→1, translateY from→0 */
  function revealEl(el, duration = 800, translateFrom = 30, delay = 0, scaleTo = null) {
    el.style.willChange = 'opacity, transform';
    const startScale = scaleTo ? 0.95 : 1;
    tween(duration, ease.outExpo, (p) => {
      const y = translateFrom * (1 - p);
      const s = scaleTo ? startScale + (1 - startScale) * p : 1;
      el.style.opacity = p;
      el.style.transform = scaleTo
        ? `translateY(${y}px) scale(${s})`
        : `translateY(${y}px)`;
    }, () => {
      el.style.willChange = 'auto';
    }, delay);
  }

  /* slide from X */
  function revealFromX(el, duration = 700, xFrom = -30, delay = 0) {
    tween(duration, ease.outExpo, (p) => {
      const x = xFrom * (1 - p);
      el.style.opacity = p;
      el.style.transform = `translateX(${x}px)`;
    }, null, delay);
  }

  /* ============================================================
     PAGE LOADER
     ============================================================ */
  const loader = document.getElementById('page-loader');
  const loaderBar = document.getElementById('loader-bar');

  let barProgress = 0;
  const fillBar = setInterval(() => {
    barProgress = Math.min(barProgress + (Math.random() * 8 + 3), 90);
    if (loaderBar) loaderBar.style.width = barProgress + '%';
  }, 80);

  function hideLoader() {
    clearInterval(fillBar);
    if (loaderBar) loaderBar.style.width = '100%';
    setTimeout(() => {
      if (loader) {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        setTimeout(() => {
          loader.style.display = 'none';
          startHeroAnimations();
        }, 700);
      }
    }, 300);
  }

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 1400);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 900));
    setTimeout(hideLoader, 3000); // safety timeout
  }

  /* ============================================================
     HERO ENTRANCE ANIMATIONS
     (called after loader hides)
     ============================================================ */
  function startHeroAnimations() {
    const isMobile = window.innerWidth < 768;

    const badge    = document.getElementById('anim-badge');
    const title    = document.getElementById('anim-title');
    const subtitle = document.getElementById('anim-subtitle');
    const ctas     = document.getElementById('anim-ctas');
    const metrics  = document.getElementById('anim-metrics');
    const drop     = document.getElementById('anim-drop');
    const fc1      = document.getElementById('float-card-1');
    const fc2      = document.getElementById('float-card-2');
    const fc3      = document.getElementById('float-card-3');
    const pill1    = document.getElementById('anim-pill-1');
    const pill2    = document.getElementById('anim-pill-2');
    const pill3    = document.getElementById('anim-pill-3');
    const trust    = document.getElementById('anim-trust');
    const chips    = document.getElementById('anim-chips');

    // Staggered entrance — slightly faster on mobile
    const speed = isMobile ? 0.85 : 1;

    if (badge)    revealEl(badge,    700 * speed,  20, 80);
    if (title)    revealEl(title,    900 * speed,  40, 250);
    if (subtitle) revealEl(subtitle, 800 * speed,  30, 480);
    if (ctas)     revealEl(ctas,     700 * speed,  25, 660);
    if (metrics)  revealEl(metrics,  700 * speed,  20, 860);

    if (isMobile) {
      // Mobile: drop comes in after metrics, trust badges after drop
      if (drop) revealEl(drop, 800, 30, 700, true);
      if (trust) {
        setTimeout(() => {
          trust.style.transition = 'opacity 0.5s, transform 0.5s';
          trust.style.opacity = '1';
          trust.style.transform = 'translateY(0)';
        }, 1050);
      }
      if (chips) {
        setTimeout(() => {
          chips.style.transition = 'opacity 0.5s';
          chips.style.opacity = '1';
        }, 1250);
      }
    } else {
      // Desktop: drop comes in alongside text
      if (drop) revealEl(drop, 1000, 50, 380, true);
      if (fc1) revealFromX(fc1, 600, -30, 850);
      if (fc2) revealFromX(fc2, 600, -30, 1050);
      if (fc3) revealFromX(fc3, 600, 30, 1250);
      const fadeIn = (el, delay) => {
        if (!el) return;
        setTimeout(() => { el.style.transition = 'opacity 0.5s'; el.style.opacity = '1'; }, delay);
      };
      fadeIn(pill1, 1500);
      fadeIn(pill2, 1700);
      fadeIn(pill3, 1900);
    }

    // WhatsApp button
    const wa = document.getElementById('whatsapp-float');
    if (wa) {
      setTimeout(() => {
        tween(600, ease.outBack, (p) => {
          wa.style.opacity = p;
          wa.style.transform = `scale(${p})`;
        });
      }, isMobile ? 1800 : 2200);
    }
  }

  /* ============================================================
     PARTICLE CANVAS
     ============================================================ */
  function initParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const GOLD = [200, 169, 110];
    const BLUE = [74, 159, 212];
    const SILVER = [176, 217, 245];

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0003,
      vy: -Math.random() * 0.0006 - 0.0002,
      size: Math.random() * 2.5 + 0.5,
      opacity: 0,
      maxOpacity: Math.random() * 0.7 + 0.2,
      life: 0,
      maxLife: Math.random() * 300 + 200,
      color: [GOLD, BLUE, SILVER][Math.floor(Math.random() * 3)],
    }));

    function resetParticle(p) {
      p.x = Math.random();
      p.y = 0.9 + Math.random() * 0.1;
      p.vx = (Math.random() - 0.5) * 0.0003;
      p.vy = -Math.random() * 0.0008 - 0.0003;
      p.size = Math.random() * 2.5 + 0.5;
      p.life = 0;
      p.maxLife = Math.random() * 280 + 180;
      p.maxOpacity = Math.random() * 0.6 + 0.15;
      p.color = [GOLD, BLUE, SILVER][Math.floor(Math.random() * 3)];
    }

    particles.forEach((p, i) => {
      p.life = Math.random() * p.maxLife; // stagger start
    });

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const W = canvas.width, H = canvas.height;

      particles.forEach(p => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        if (p.life > p.maxLife || p.y < -0.05) {
          resetParticle(p);
          return;
        }

        const lifeFrac = p.life / p.maxLife;
        const alpha = lifeFrac < 0.2
          ? (lifeFrac / 0.2) * p.maxOpacity
          : lifeFrac > 0.75
            ? ((1 - lifeFrac) / 0.25) * p.maxOpacity
            : p.maxOpacity;

        const [r, g, b] = p.color;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ============================================================
     CONTINUOUS FLOAT for drop frame (JS-driven extra)
     ============================================================ */
  function initDropParallax() {
    const dropScene = document.getElementById('anim-drop');
    if (!dropScene || window.innerWidth < 768) return;

    let targetX = 0, targetY = 0, currentX = 0, currentY = 0;

    window.addEventListener('mousemove', (e) => {
      const mx = (e.clientX / window.innerWidth - 0.5);
      const my = (e.clientY / window.innerHeight - 0.5);
      targetX = mx * 18;
      targetY = my * 12;
    }, { passive: true });

    function updateParallax() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      // Only apply parallax if the drop is visible and the base animation is done
      if (parseFloat(dropScene.style.opacity) > 0.9) {
        dropScene.style.transform = `translateX(${currentX}px) translateY(${currentY}px)`;
      }
      requestAnimationFrame(updateParallax);
    }
    requestAnimationFrame(updateParallax);

    // Also subtle parallax on float cards
    const fc1 = document.getElementById('float-card-1');
    const fc2 = document.getElementById('float-card-2');
    const fc3 = document.getElementById('float-card-3');

    window.addEventListener('mousemove', (e) => {
      const mx = (e.clientX / window.innerWidth - 0.5);
      const my = (e.clientY / window.innerHeight - 0.5);
      if (fc1 && parseFloat(fc1.style.opacity) > 0.8) {
        fc1.style.transform = `translateY(-${Math.abs(my * 8)}px)`;
      }
      if (fc2 && parseFloat(fc2.style.opacity) > 0.8) {
        fc2.style.transform = `translateY(${Math.abs(my * 6)}px)`;
      }
      if (fc3 && parseFloat(fc3.style.opacity) > 0.8) {
        fc3.style.transform = `translateY(-${Math.abs(my * 7)}px)`;
      }
    }, { passive: true });
  }

  /* ============================================================
     FLOATING ANIMATION for cards (JS continuous)
     ============================================================ */
  function initFloatingCards() {
    const cards = [
      { id: 'float-card-1', amplitude: 10, speed: 3500, phase: 0 },
      { id: 'float-card-2', amplitude: 8,  speed: 4200, phase: 1.2 },
      { id: 'float-card-3', amplitude: 9,  speed: 3800, phase: 0.7 },
    ];

    cards.forEach(({ id, amplitude, speed, phase }) => {
      const el = document.getElementById(id);
      if (!el) return;
      let startTime = null;
      const tick = (now) => {
        if (!startTime) startTime = now;
        const t = (now - startTime) / speed;
        const baseY = Math.sin((t * Math.PI * 2) + phase) * amplitude;
        // Only override transform Y if no parallax (mobile/no hover)
        if (window.innerWidth < 1024) {
          el.style.transform = `translateY(${baseY}px)`;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ============================================================
     METRIC CARDS hover micro-interaction
     ============================================================ */
  function initMetricCards() {
    document.querySelectorAll('.metric-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        tween(250, ease.outBack, (p) => {
          card.style.transform = `translateY(-4px) scale(${1 + 0.03 * p})`;
        });
      });
      card.addEventListener('mouseleave', () => {
        tween(250, ease.outExpo, (p) => {
          card.style.transform = `translateY(${-4 * (1 - p)}px) scale(${1.03 - 0.03 * p})`;
        });
      });
    });
  }

  /* ============================================================
     SCROLL REVEAL with IntersectionObserver
     ============================================================ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    items.forEach(el => obs.observe(el));
  }

  /* ============================================================
     STAT COUNTER ANIMATION
     ============================================================ */
  function initCounters() {
    const band = document.querySelector('.stats-band');
    if (!band) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.stat-band-number').forEach(el => {
            const target = parseInt(el.dataset.target || el.textContent);
            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';
            tween(1800, ease.outExpo, (p) => {
              el.textContent = prefix + Math.round(target * p) + suffix;
            });
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.5 });
    obs.observe(band);
  }

  /* ============================================================
     NAVBAR scroll behavior
     ============================================================ */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (window.scrollY > 50) navbar.classList.add('scrolled');
          else navbar.classList.remove('scrolled');
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ============================================================
     MOBILE MENU
     ============================================================ */
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('hidden');
      if (isOpen) {
        menu.classList.add('hidden');
        iconOpen?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      } else {
        menu.classList.remove('hidden');
        iconOpen?.classList.add('hidden');
        iconClose?.classList.remove('hidden');
      }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
        iconOpen?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      });
    });
  }

  /* ============================================================
     SMOOTH SCROLL
     ============================================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ============================================================
     SCROLL INDICATOR fade out
     ============================================================ */
  function initScrollIndicator() {
    const indicator = document.getElementById('scroll-indicator');
    if (!indicator) return;
    window.addEventListener('scroll', () => {
      indicator.style.opacity = Math.max(0, 1 - window.scrollY / 200);
    }, { passive: true });
  }

  /* ============================================================
     ACTIVE NAV LINK on scroll
     ============================================================ */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      links.forEach(l => {
        l.style.color = l.getAttribute('href') === `#${current}` ? 'var(--gold-400)' : '';
      });
    }, { passive: true });
  }

  /* ============================================================
     PROCESS STEPS: animate on scroll
     ============================================================ */
  function initProcessSteps() {
    const section = document.querySelector('.process-steps');
    if (!section) return;
    const steps = section.querySelectorAll('.process-step');
    steps.forEach(s => { s.style.opacity = '0'; s.style.transform = 'translateY(30px)'; });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          steps.forEach((step, i) => {
            setTimeout(() => {
              tween(700, ease.outBack, (p) => {
                step.style.opacity = p;
                step.style.transform = `translateY(${30 * (1 - p)}px)`;
              });
            }, 300 + i * 120);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.2 });
    obs.observe(section);
  }

  /* ============================================================
     MINERAL CARDS: stagger on scroll
     ============================================================ */
  function initMineralCards() {
    const section = document.getElementById('catalogo');
    if (!section) return;
    const cards = section.querySelectorAll('.mineral-card');
    cards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(40px) scale(0.97)'; });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          cards.forEach((card, i) => {
            setTimeout(() => {
              tween(700, ease.outBack, (p) => {
                card.style.opacity = p;
                card.style.transform = `translateY(${40 * (1 - p)}px) scale(${0.97 + 0.03 * p})`;
              });
            }, 200 + i * 90);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.1 });
    obs.observe(section);
  }

  /* ============================================================
     LOGISTICS CARDS: stagger
     ============================================================ */
  function initLogisticsCards() {
    const section = document.querySelector('.logistics-section');
    if (!section) return;
    const cards = section.querySelectorAll('.logistics-card');
    cards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(30px)'; });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          cards.forEach((card, i) => {
            setTimeout(() => {
              tween(600, ease.outExpo, (p) => {
                card.style.opacity = p;
                card.style.transform = `translateY(${30 * (1 - p)}px)`;
              });
            }, 300 + i * 100);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.2 });
    obs.observe(section);
  }

  /* ============================================================
     ORBIT ITEMS in benefits
     ============================================================ */
  function initOrbitItems() {
    const section = document.getElementById('beneficios');
    if (!section) return;
    const items = section.querySelectorAll('.orbit-item');
    items.forEach(el => { el.style.opacity = '0'; el.style.transform = 'scale(0)'; });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          items.forEach((el, i) => {
            setTimeout(() => {
              tween(600, ease.outBack, (p) => {
                el.style.opacity = p;
                el.style.transform = `scale(${p})`;
              });
            }, 400 + i * 180);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    obs.observe(section);
  }

  /* ============================================================
     BENEFIT ITEMS slide in
     ============================================================ */
  function initBenefitItems() {
    const items = document.querySelectorAll('.benefit-item');
    items.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateX(-20px)'; });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tween(600, ease.outExpo, (p) => {
            entry.target.style.opacity = p;
            entry.target.style.transform = `translateX(${-20 * (1 - p)}px)`;
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    items.forEach(el => obs.observe(el));
  }

  /* ============================================================
     CONTACT FORM
     ============================================================ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();

      const val = name => (form.querySelector(`[name="${name}"]`)?.value || '').trim();
      const nombre   = val('nombre');
      const empresa  = val('empresa');
      const telefono = val('telefono');
      const correo   = val('correo');
      const material = val('material');
      const detalles = val('detalles');

      const msg = [
        '🏭 *Nueva Solicitud de Cotización — JC-MEX Minerales*',
        '',
        `👤 *Nombre:* ${nombre}`,
        empresa  ? `🏢 *Empresa:* ${empresa}`   : '',
        `📞 *Teléfono / WhatsApp:* ${telefono}`,
        correo   ? `✉️ *Correo:* ${correo}`      : '',
        material ? `⚗️ *Material de interés:* ${material}` : '',
        detalles ? `📋 *Detalles del pedido:*\n${detalles}` : '',
      ].filter(Boolean).join('\n');

      const btn = form.querySelector('.btn-form-submit');
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `
        <svg class="w-5 h-5" style="animation:spin 1s linear infinite" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-dasharray="30 60" stroke-linecap="round"/>
        </svg>
        Abriendo WhatsApp...`;

      if (!document.getElementById('spin-style')) {
        const s = document.createElement('style');
        s.id = 'spin-style';
        s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(s);
      }

      setTimeout(() => {
        window.open('https://wa.me/5218113497545?text=' + encodeURIComponent(msg), '_blank');

        btn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> ¡Redirigiendo a WhatsApp!`;
        btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
        tween(400, ease.outBack, (p) => {
          btn.style.transform = `scale(${1 + 0.05 * Math.sin(p * Math.PI)})`;
        });
        setTimeout(() => {
          btn.innerHTML = original;
          btn.style.background = '';
          btn.style.transform = '';
          btn.disabled = false;
          form.reset();
        }, 3000);
      }, 700);
    });
  }

  /* ============================================================
     GLOW EFFECT on hero canvas: pulse on click
     ============================================================ */
  function initHeroClickEffect() {
    const hero = document.getElementById('inicio');
    if (!hero) return;
    hero.addEventListener('click', (e) => {
      const ripple = document.createElement('div');
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripple.style.cssText = `
        position:absolute;
        left:${x}px;top:${y}px;
        width:0;height:0;
        border-radius:50%;
        background:rgba(200,169,110,0.15);
        transform:translate(-50%,-50%);
        pointer-events:none;
        z-index:5;
      `;
      hero.appendChild(ripple);
      tween(600, ease.outExpo, (p) => {
        const size = 300 * p;
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.opacity = (1 - p) * 0.8;
      }, () => ripple.remove());
    });
  }

  /* ============================================================
     DROP IMAGE ERROR FALLBACK
     ============================================================ */
  function initDropImageFallback() {
    const img = document.getElementById('drop-img-main');
    if (img) {
      img.addEventListener('error', () => {
        const fallback = img.parentElement?.querySelector('.drop-img-fallback');
        if (fallback) {
          fallback.style.background = `linear-gradient(160deg,rgba(74,159,212,0.6) 0%,rgba(13,43,78,0.95) 50%,rgba(4,13,26,1) 100%)`;
        }
        img.style.display = 'none';
      });
    }

    // Mobile backdrop fallback
    const mobileImg = document.getElementById('mobile-backdrop-img');
    if (mobileImg) {
      mobileImg.addEventListener('error', () => {
        const parent = mobileImg.closest('.hero-mobile-backdrop');
        if (parent) parent.style.display = 'none';
      });
    }
  }

  /* ============================================================
     MOBILE-SPECIFIC ANIMATIONS
     ============================================================ */
  function initMobileAnimations() {
    const isMobile = window.innerWidth < 768;
    if (!isMobile) return;

    const trust = document.getElementById('anim-trust');
    const chips = document.getElementById('anim-chips');

    if (trust) {
      setTimeout(() => {
        tween(600, ease.outExpo, (p) => {
          trust.style.opacity = p;
          trust.style.transform = `translateY(${10 * (1 - p)}px)`;
        });
      }, 1600);
    }
    if (chips) {
      setTimeout(() => {
        tween(600, ease.outExpo, (p) => {
          chips.style.opacity = p;
        });
      }, 1900);
    }
  }

  /* ============================================================
     BUTTON HOVER micro-interactions (mineral-card-cta)
     ============================================================ */
  function initCardCtaHovers() {
    document.querySelectorAll('.mineral-card-cta').forEach(el => {
      el.addEventListener('mouseenter', () => {
        el.style.letterSpacing = '0.03em';
        el.style.transition = 'all 0.2s';
      });
      el.addEventListener('mouseleave', () => {
        el.style.letterSpacing = '';
      });
    });
  }

  /* ============================================================
     INIT ALL
     ============================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollIndicator();
    initActiveNav();
    initParticles();
    initDropParallax();
    initFloatingCards();
    initMetricCards();
    initScrollReveal();
    initCounters();
    initProcessSteps();
    initMineralCards();
    initLogisticsCards();
    initOrbitItems();
    initBenefitItems();
    initContactForm();
    initHeroClickEffect();
    initDropImageFallback();
    initCardCtaHovers();
    initMobileAnimations();
  });

})();
