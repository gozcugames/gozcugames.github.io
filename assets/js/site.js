/* ==========================================================================
   GozcuGames — Shared Interactive Script
   Multilingual (EN / TR / AR + RTL), Starlight Canvas, Interactive Village
   ========================================================================== */

(function () {
  const SUPPORTED = ['en', 'tr', 'ar'];
  const STORAGE_KEY = 'gozcugames_lang';

  const COMMON_I18N = {
    en: {
      dir: 'ltr',
      navHome: 'Home',
      navPrivacy: 'Privacy Policy',
      navContact: 'Contact',
      brandSub: 'Alif Ba Adventure',
      footerRights: 'All rights reserved.',
      storeAppKicker: 'Download on the',
      storePlayKicker: 'Get it on',
      copied: 'Copied!',
      copyEmail: 'Copy email'
    },
    tr: {
      dir: 'ltr',
      navHome: 'Ana Sayfa',
      navPrivacy: 'Gizlilik Politikası',
      navContact: 'İletişim',
      brandSub: 'Elif Ba Macerası',
      footerRights: 'Tüm hakları saklıdır.',
      storeAppKicker: 'iOS için indir',
      storePlayKicker: 'Android için indir',
      copied: 'Kopyalandı!',
      copyEmail: 'E-postayı kopyala'
    },
    ar: {
      dir: 'rtl',
      navHome: 'الرئيسية',
      navPrivacy: 'سياسة الخصوصية',
      navContact: 'تواصل معنا',
      brandSub: 'مغامرة ألف باء',
      footerRights: 'جميع الحقوق محفوظة.',
      storeAppKicker: 'حمّل من',
      storePlayKicker: 'متوفر على',
      copied: 'تم النسخ!',
      copyEmail: 'نسخ البريد'
    }
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (SUPPORTED.includes(q)) return q;

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
      if (SUPPORTED.includes(saved)) return saved;
    } catch (_) {}

    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(nav)) return nav;
    return 'en';
  }

  let currentLang = detectInitialLang();

  function getMergedDict(lang) {
    const pageI18n = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    return Object.assign({}, COMMON_I18N[lang], pageI18n);
  }

  function applyLang(lang, persist) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    currentLang = lang;

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    }

    const dict = getMergedDict(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || 'ltr';

    if (dict.pageTitle) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    document.querySelectorAll('.lang-block').forEach(function (el) {
      el.classList.toggle('active', el.id === 'block-' + lang);
    });

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if (typeof window.onSiteLangChange === 'function') {
      window.onSiteLangChange(lang, dict);
    }
  }

  window.GozcuSite = {
    getLang: function () { return currentLang; },
    getDict: function (lang) { return getMergedDict(lang || currentLang); },
    setLang: function (lang) { applyLang(lang, true); }
  };

  /* Bind language switchers */
  document.querySelectorAll('.lang-switch button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.dataset.lang, true);
    });
  });

  applyLang(currentLang, false);

  /* ========================================================================
     Starlight & Golden Firefly Canvas
     ======================================================================== */
  const canvas = document.getElementById('starfield-canvas');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    let stars = [];
    let fireflies = [];
    let meteor = null;
    let rafId = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(95, Math.max(42, Math.floor((w * h) / 16000)));
      stars = Array.from({ length: starCount }, function () {
        return {
          x: Math.random() * w,
          y: Math.random() * h * 0.85,
          r: Math.random() * 1.45 + 0.35,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.018,
          warm: Math.random() > 0.45
        };
      });

      const flyCount = Math.min(18, Math.max(8, Math.floor(w / 95)));
      fireflies = Array.from({ length: flyCount }, function () {
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2 + 1.1,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.12 - Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2
        };
      });
    }

    function maybeSpawnMeteor() {
      if (!meteor && Math.random() < 0.004) {
        meteor = {
          x: Math.random() * w * 0.75 + w * 0.15,
          y: Math.random() * h * 0.25 + 20,
          vx: -6.5 - Math.random() * 3,
          vy: 2.6 + Math.random() * 1.4,
          life: 0,
          maxLife: 34
        };
      }
    }

    function tick() {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? 'rgba(255, 232, 165,' + alpha.toFixed(3) + ')'
          : 'rgba(218, 236, 255,' + (alpha * 0.85).toFixed(3) + ')';
        ctx.fill();
      }

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        f.x += f.vx + Math.sin(f.phase * 0.5) * 0.12;
        f.y += f.vy;
        f.phase += 0.02;
        if (f.y < -10) { f.y = h + 10; f.x = Math.random() * w; }
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;

        const a = 0.16 + 0.34 * (0.5 + 0.5 * Math.sin(f.phase));
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4.5);
        grad.addColorStop(0, 'rgba(255, 216, 107,' + a.toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(255, 216, 107, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      maybeSpawnMeteor();
      if (meteor) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life += 1;
        const t = 1 - meteor.life / meteor.maxLife;
        const tailX = meteor.x - meteor.vx * 7;
        const tailY = meteor.y - meteor.vy * 7;
        const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        grad.addColorStop(0, 'rgba(255, 244, 200,' + (t * 0.85).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(255, 216, 107, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        if (meteor.life >= meteor.maxLife) meteor = null;
      }

      rafId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    rafId = requestAnimationFrame(tick);
  }

  /* ========================================================================
     Subtle 3D Tilt on Hero Frame (Desktop)
     ======================================================================== */
  const tiltEl = document.querySelector('[data-tilt-stage]');
  if (tiltEl && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    tiltEl.addEventListener('mousemove', function (e) {
      const rect = tiltEl.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      tiltEl.style.transform = 'rotateY(' + (px * 6).toFixed(2) + 'deg) rotateX(' + (-py * 5).toFixed(2) + 'deg)';
    });
    tiltEl.addEventListener('mouseleave', function () {
      tiltEl.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ========================================================================
     Scroll Reveal
     ======================================================================== */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ========================================================================
     Copy Email Button
     ======================================================================== */
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {});
      }
      const dict = getMergedDict(currentLang);
      btn.textContent = dict.copied || 'Copied!';
      setTimeout(function () {
        const d = getMergedDict(currentLang);
        btn.textContent = d.copyEmail || 'Copy email';
      }, 1800);
    });
  });
})();
