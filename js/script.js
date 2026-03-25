$(document).ready(function () {

  /* ── Tooltips ────────────────────────────────────────────── */
  const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach(el => new bootstrap.Tooltip(el));

  /* ── Navbar scroll effect ────────────────────────────────── */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('.navbar').addClass('scrolled');
    } else {
      $('.navbar').removeClass('scrolled');
    }

    // Active nav link on scroll
    $('section[id]').each(function () {
      const top    = $(this).offset().top - 100;
      const bottom = top + $(this).outerHeight();
      const id     = $(this).attr('id');
      if ($(window).scrollTop() >= top && $(window).scrollTop() < bottom) {
        $('.nav-link').removeClass('active');
        $(`.nav-link[href="#${id}"]`).addClass('active');
      }
    });

    // Skill bar animation on scroll
    animateSkills();

    // Reveal on scroll
    revealOnScroll();
  });

  /* ── Smooth scroll for nav links ────────────────────────── */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 70 }, 600, 'swing');
    }
  });

  /* ── Skill bar animation ─────────────────────────────────── */
  let skillsAnimated = false;
  function animateSkills() {
    const skillsSection = $('#skills');
    if (!skillsSection.length || skillsAnimated) return;
    const top = skillsSection.offset().top;
    if ($(window).scrollTop() + $(window).height() > top + 100) {
      skillsAnimated = true;
      $('.skill-fill').each(function () {
        const target = $(this).data('width');
        $(this).animate({ width: target + '%' }, 1200);
      });
    }
  }

  /* ── Reveal on scroll ────────────────────────────────────── */
  function revealOnScroll() {
    $('.reveal').each(function () {
      const top = $(this).offset().top;
      if ($(window).scrollTop() + $(window).height() > top + 60) {
        $(this).addClass('visible');
      }
    });
  }
  revealOnScroll(); // run once on load

  /* ── Contact form submit ─────────────────────────────────── */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const btn = $(this).find('.btn-submit');
    btn.text('Sending...').prop('disabled', true);
    setTimeout(() => {
      btn.html('<i class="bi bi-check-circle me-2"></i>Message Sent!');
      setTimeout(() => {
        btn.text('Send Message').prop('disabled', false);
        this.reset();
      }, 2500);
    }, 1200);
  });

  /* ── Button click log ────────────────────────────────────── */
  $('button').on('click', function () {
    console.log('Button clicked:', $(this).text().trim());
  });

  /* ── Typewriter effect on hero ───────────────────────────── */
  const roles = ['Aspiring Developer', 'AI Enthusiast', 'Problem Solver', 'Creative Thinker'];
  let ri = 0, ci = 0, deleting = false;
  const typeEl = document.getElementById('typewriter');

  function type() {
    if (!typeEl) return;
    const current = roles[ri];
    if (!deleting) {
      typeEl.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; setTimeout(type, 1500); return; }
    } else {
      typeEl.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 60 : 90);
  }
  type();

  /* ── Animated counter ────────────────────────────────────── */
  let countersRun = false;
  function runCounters() {
    if (countersRun) return;
    const heroStats = $('#hero');
    if (!heroStats.length) return;
    countersRun = true;
    $('.counter').each(function () {
      const target = +$(this).data('target');
      $({ n: 0 }).animate({ n: target }, {
        duration: 1800,
        step: function () { $(this).target ? '' : ''; }
      });
      let start = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        start = Math.min(start + step, target);
        $(this).text(start + ($(this).data('suffix') || ''));
        if (start >= target) clearInterval(timer);
      }, 30);
    });
  }
  setTimeout(runCounters, 500);

});
