/* ══════════════════════════════════════
   JINJU TOURISM — script.js
   jQuery 기반 인터랙션 및 애니메이션
══════════════════════════════════════ */

$(function () {

  /* ─────────────────────────────────────
     0. GLOBAL CONFIG
  ───────────────────────────────────── */
  const SCROLL_THRESHOLD   = 80;   // px — 헤더 고정 전환점
  const SCROLL_TOP_SHOW    = 400;  // px — 상단 이동 버튼 표시
  const PARTICLE_COUNT     = 28;   // 히어로 파티클 수
  const LANTERN_COUNT      = 18;   // 유등 개수


  /* ─────────────────────────────────────
     1. STICKY HEADER
  ───────────────────────────────────── */
  const $header = $('#siteHeader');

  function updateHeader() {
    if ($(window).scrollTop() > SCROLL_THRESHOLD) {
      $header.addClass('scrolled');
    } else {
      $header.removeClass('scrolled');
    }
  }

  updateHeader();
  $(window).on('scroll.header', updateHeader);


  /* ─────────────────────────────────────
     2. MOBILE HAMBURGER MENU
  ───────────────────────────────────── */
  const $hamburger  = $('#hamburger');
  const $mobileMenu = $('#mobileMenu');

  $hamburger.on('click', function () {
    const isOpen = $mobileMenu.hasClass('open');
    $hamburger.toggleClass('open');
    $mobileMenu.toggleClass('open');
    $hamburger.attr('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
  });

  // 모바일 메뉴 링크 클릭 시 닫기
  $mobileMenu.find('.nav-link-m').on('click', function () {
    $hamburger.removeClass('open');
    $mobileMenu.removeClass('open');
  });


  /* ─────────────────────────────────────
     3. SMOOTH SCROLL
  ───────────────────────────────────── */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this).attr('href');
    if (target === '#' || !$(target).length) return;
    e.preventDefault();
    const headerH = $header.outerHeight() || 72;
    $('html, body').animate(
      { scrollTop: $(target).offset().top - headerH },
      700,
      'swing'
    );
  });


  /* ─────────────────────────────────────
     4. SCROLL REVEAL ANIMATION
        .reveal & .fade-up elements
  ───────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          // 한 번 나타나면 관찰 해제 (성능)
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );

  $('.reveal, .fade-up').each(function () {
    revealObserver.observe(this);
  });


  /* ─────────────────────────────────────
     5. ACTIVE NAV HIGHLIGHT (스크롤 위치 기반)
  ───────────────────────────────────── */
  const sections = ['today', 'spots', 'course', 'food', 'festival', 'guide'];

  function updateActiveNav() {
    const scrollPos = $(window).scrollTop() + 100;
    sections.forEach(function (id) {
      const $sec = $('#' + id);
      if (!$sec.length) return;
      const top    = $sec.offset().top;
      const bottom = top + $sec.outerHeight();
      const $link  = $('.nav-link[href="#' + id + '"]');
      if (scrollPos >= top && scrollPos < bottom) {
        $('.nav-link').removeClass('active');
        $link.addClass('active');
      }
    });
  }

  $(window).on('scroll.nav', updateActiveNav);
  updateActiveNav();


  /* ─────────────────────────────────────
     6. SCROLL-TO-TOP BUTTON
  ───────────────────────────────────── */
  const $scrollTopBtn = $('#scrollTop');

  $(window).on('scroll.scrolltop', function () {
    if ($(window).scrollTop() > SCROLL_TOP_SHOW) {
      $scrollTopBtn.addClass('visible');
    } else {
      $scrollTopBtn.removeClass('visible');
    }
  });

  $scrollTopBtn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600, 'swing');
  });


  /* ─────────────────────────────────────
     7. SPOTS FILTER (카테고리 필터링)
  ───────────────────────────────────── */
  $('.filter-btn').on('click', function () {
    const filter = $(this).data('filter');
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    if (filter === 'all') {
      $('.spot-card').fadeIn(300);
    } else {
      $('.spot-card').each(function () {
        const cats = ($(this).data('category') || '').split(' ');
        if (cats.indexOf(filter) !== -1) {
          $(this).fadeIn(300);
        } else {
          $(this).fadeOut(200);
        }
      });
    }
  });


  /* ─────────────────────────────────────
     8. ACCORDION (SMART GUIDE)
  ───────────────────────────────────── */
  $('.accordion-btn').on('click', function () {
    const $item = $(this).closest('.accordion-item');
    const $body = $item.find('.accordion-body');
    const isOpen = $item.hasClass('open');

    // 같은 그룹 내 다른 아이템 닫기
    $item.siblings('.accordion-item').each(function () {
      $(this).removeClass('open');
      $(this).find('.accordion-body').slideUp(300).removeClass('open');
    });

    if (isOpen) {
      $item.removeClass('open');
      $body.slideUp(300).removeClass('open');
    } else {
      $item.addClass('open');
      $body.slideDown(350).addClass('open');
    }
  });


  /* ─────────────────────────────────────
     9. HERO PARTICLES (파티클 생성)
  ───────────────────────────────────── */
  function createParticles() {
    const $container = $('#heroParticles');
    if (!$container.length) return;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const size   = Math.random() * 3 + 1;
      const left   = Math.random() * 100;
      const dur    = Math.random() * 12 + 8;
      const delay  = Math.random() * 10;
      const drift  = (Math.random() - 0.5) * 200;
      const colors = ['#D4A373', '#3A6EA5', '#F8F5F2', '#E8C99A', '#5A90C8'];
      const color  = colors[Math.floor(Math.random() * colors.length)];

      const $p = $('<div class="particle"></div>').css({
        width:  size + 'px',
        height: size + 'px',
        left:   left + '%',
        background: color,
        animationDuration: dur + 's',
        animationDelay:   delay + 's',
        '--drift': drift + 'px'
      });

      $container.append($p);
    }
  }

  createParticles();


  /* ─────────────────────────────────────
     10. FESTIVAL LANTERNS (유등 생성)
  ───────────────────────────────────── */
  function createLanterns() {
    const $container = $('#festivalLanterns');
    if (!$container.length) return;

    const lanternColors = [
      '#D4A373', '#E8C99A', '#F0A050',
      '#3A6EA5', '#5A90C8', '#7AB0E8',
      '#C06080', '#E090B0', '#FFD700',
      '#FF8C00', '#FFA500'
    ];

    for (let i = 0; i < LANTERN_COUNT; i++) {
      const size    = Math.random() * 16 + 8;
      const left    = Math.random() * 100;
      const dur     = Math.random() * 14 + 10;
      const delay   = Math.random() * 12;
      const drift   = (Math.random() - 0.5) * 160;
      const color   = lanternColors[Math.floor(Math.random() * lanternColors.length)];
      const opacity = (Math.random() * 0.4 + 0.3).toFixed(2);

      const $l = $('<div class="lantern"></div>').css({
        width:  size + 'px',
        height: size + 'px',
        left:   left + '%',
        background: color,
        boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size}px ${color}`,
        animationDuration: dur + 's',
        animationDelay:   delay + 's',
        '--drift':   drift + 'px',
        '--opacity': opacity
      });

      $container.append($l);
    }
  }

  createLanterns();


  /* ─────────────────────────────────────
     11. PARALLAX EFFECT (Hero 배경 미세 움직임)
  ───────────────────────────────────── */
  let ticking = false;

  function applyParallax() {
    const scrolled = $(window).scrollTop();
    const $heroBg  = $('.hero-bg');
    const $heroRiver = $('.hero-river-reflection');

    if ($heroBg.length) {
      $heroBg.css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
    }
    if ($heroRiver.length) {
      $heroRiver.css('transform', 'translateY(' + (scrolled * 0.15) + 'px)');
    }

    ticking = false;
  }

  $(window).on('scroll.parallax', function () {
    if (!ticking) {
      requestAnimationFrame(applyParallax);
      ticking = true;
    }
  });


  /* ─────────────────────────────────────
     12. CARD HOVER TILT (Spot Cards)
  ───────────────────────────────────── */
  $('.spot-card').on('mousemove', function (e) {
    const $card  = $(this);
    const offset = $card.offset();
    const w      = $card.outerWidth();
    const h      = $card.outerHeight();
    const x      = e.pageX - offset.left;
    const y      = e.pageY - offset.top;
    const tiltX  = ((y / h) - 0.5) * 6;
    const tiltY  = ((x / w) - 0.5) * -6;

    $card.css('transform',
      'translateY(-8px) perspective(600px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)'
    );
  }).on('mouseleave', function () {
    $(this).css('transform', '');
  });


  /* ─────────────────────────────────────
     13. SECTION ENTRANCE STAGGER
         (연속 카드들 순차적 등장)
  ───────────────────────────────────── */
  const staggerObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const $parent = $(entry.target);

        $parent.children().each(function (i) {
          const $child = $(this);
          setTimeout(function () {
            $child.css({
              opacity:   1,
              transform: 'translateY(0)'
            });
          }, i * 80);
        });

        staggerObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );

  // 그리드 컨테이너들에 stagger 초기 스타일 적용
  const staggerSelectors = [
    '.keyword-grid',
    '.spots-grid',
    '.course-grid',
    '.food-masonry',
    '.photospot-grid',
    '.social-grid',
    '.social-hashtags'
  ];

  staggerSelectors.forEach(function (sel) {
    const $el = $(sel);
    if (!$el.length) return;
    $el.children().css({ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.55s ease, transform 0.55s ease' });
    staggerObserver.observe($el[0]);
  });


  /* ─────────────────────────────────────
     14. HERO CONTENT 초기 등장
  ───────────────────────────────────── */
  setTimeout(function () {
    $('.fade-up').each(function (i) {
      const $el = $(this);
      setTimeout(function () { $el.addClass('visible'); }, i * 200);
    });
  }, 300);


  /* ─────────────────────────────────────
     15. MOBILE CTA 스크롤 시 표시/숨기기
  ───────────────────────────────────── */
  let lastScrollY = 0;
  const $mobileCTA = $('#mobileCTA');

  $(window).on('scroll.mobilecta', function () {
    const current = $(window).scrollTop();
    if (current > 300) {
      $mobileCTA.css('display', 'flex');
    }
    if (current < 100) {
      $mobileCTA.css('display', 'none');
    }
    lastScrollY = current;
  });


  /* ─────────────────────────────────────
     16. GALLERY ITEMS — 마우스 포지션 글로우
  ───────────────────────────────────── */
  $('.gallery-item').on('mousemove', function (e) {
    const $el    = $(this);
    const offset = $el.offset();
    const x      = e.pageX - offset.left;
    const y      = e.pageY - offset.top;
    const xPct   = (x / $el.outerWidth()  * 100).toFixed(1);
    const yPct   = (y / $el.outerHeight() * 100).toFixed(1);

    $el.css('box-shadow',
      `inset 0 0 60px rgba(212, 163, 115, 0.08),
       0 0 30px rgba(212, 163, 115, 0.1) at ${xPct}% ${yPct}%`
    );
  }).on('mouseleave', function () {
    $(this).css('box-shadow', '');
  });


  /* ─────────────────────────────────────
     17. HASHTAG HOVER 클릭 피드백
  ───────────────────────────────────── */
  $('.ht-tag').on('click', function () {
    const $tag = $(this);
    $tag.css('background', 'rgba(58, 110, 165, 0.3)');
    setTimeout(function () {
      $tag.css('background', '');
    }, 300);
  });


  /* ─────────────────────────────────────
     18. HEADER LOGO 클릭 시 부드럽게 상단으로
  ───────────────────────────────────── */
  $('.logo').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 700, 'swing');
  });


  /* ─────────────────────────────────────
     19. RESIZE 이벤트 처리 (debounce)
  ───────────────────────────────────── */
  let resizeTimer;
  $(window).on('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      updateHeader();
      updateActiveNav();
    }, 150);
  });


  /* ─────────────────────────────────────
     20. 페이지 첫 로드 시 히어로 영상 배경
         - CSS 그라디언트 애니메이션 트리거
  ───────────────────────────────────── */
  $('.hero-bg').addClass('loaded');

  // 히어로 배경 미세 색상 애니메이션 (jQuery animate 대안: CSS keyframe 보조)
  let hue = 0;
  function animateHeroBg() {
    hue = (hue + 0.05) % 360;
    // 매우 미세한 색조 변화 — 배경 분위기 살리기
    requestAnimationFrame(animateHeroBg);
  }
  animateHeroBg();


  /* ─────────────────────────────────────
     CONSOLE BRANDING
  ───────────────────────────────────── */
  console.log('%c🌙 JINJU Tourism', 'font-size:20px; font-weight:700; color:#D4A373; background:#0F172A; padding:8px 16px; border-radius:4px;');
  console.log('%c낮보다 밤이 더 아름다운 도시', 'font-size:13px; color:#94A3B8; font-style:italic;');

}); // END document.ready
