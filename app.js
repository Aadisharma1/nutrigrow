/* ===================================================================
   NutriGrow AI — Slide Presentation Engine (Fixed)
   =================================================================== */

(function () {
  'use strict';

  const TOTAL_SLIDES = 12;
  let currentSlide = 0;
  let isTransitioning = false;
  const TRANSITION_DURATION = 750;

  const slides = document.querySelectorAll('.slide');
  const slideNav = document.getElementById('slideNav');
  const slideCounter = document.getElementById('slideCounter');
  const keyHint = document.getElementById('keyHint');

  // ── Build Navigation Dots ──
  for (let i = 0; i < TOTAL_SLIDES; i++) {
    const dot = document.createElement('button');
    dot.className = 'slide-nav__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', function () { goToSlide(i); });
    slideNav.appendChild(dot);
  }

  const dots = slideNav.querySelectorAll('.slide-nav__dot');

  // ── Go to slide ──
  function goToSlide(index, direction) {
    if (isTransitioning || index === currentSlide || index < 0 || index >= TOTAL_SLIDES) return;
    isTransitioning = true;

    var dir = direction || (index > currentSlide ? 'down' : 'up');
    var oldSlide = slides[currentSlide];
    var newSlide = slides[index];

    // Hide old slide
    oldSlide.classList.remove('active');
    oldSlide.classList.add(dir === 'down' ? 'exiting-up' : 'exiting-down');

    // Show new slide
    newSlide.classList.add('active');

    // Update dots
    dots[currentSlide].classList.remove('active');
    dots[index].classList.add('active');

    // Update counter
    var num = String(index + 1).padStart(2, '0');
    slideCounter.innerHTML = '<span class="slide-counter__current">' + num + '</span> / ' + TOTAL_SLIDES;

    // Trigger counters on the new slide after animations settle
    setTimeout(function () {
      triggerCounters(newSlide);
    }, 500);

    // Clean up old slide
    setTimeout(function () {
      oldSlide.classList.remove('exiting-up', 'exiting-down');
      currentSlide = index;
      isTransitioning = false;
    }, TRANSITION_DURATION);

    // Hide keyboard hint
    if (keyHint && !keyHint.classList.contains('hidden')) {
      keyHint.classList.add('hidden');
    }
  }

  function nextSlide() {
    if (currentSlide < TOTAL_SLIDES - 1) goToSlide(currentSlide + 1, 'down');
  }

  function prevSlide() {
    if (currentSlide > 0) goToSlide(currentSlide - 1, 'up');
  }

  // ── Keyboard ──
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault(); nextSlide();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault(); prevSlide();
    } else if (e.key === 'Home') {
      e.preventDefault(); goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault(); goToSlide(TOTAL_SLIDES - 1);
    }
  });

  // ── Mouse Wheel ──
  var lastWheelTime = 0;
  document.addEventListener('wheel', function (e) {
    e.preventDefault();
    var now = Date.now();
    if (now - lastWheelTime < 900) return;
    lastWheelTime = now;
    if (e.deltaY > 0) nextSlide();
    else if (e.deltaY < 0) prevSlide();
  }, { passive: false });

  // ── Touch ──
  var touchStartY = 0;
  document.addEventListener('touchstart', function (e) {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    var diff = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  // ── Counter Animation ──
  function animateCounter(el) {
    if (el.getAttribute('data-animated') === 'true') return;
    el.setAttribute('data-animated', 'true');

    var target = parseFloat(el.getAttribute('data-target'));
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    var isFloat = target % 1 !== 0;
    var duration = 1800;
    var start = Date.now();

    function tick() {
      var elapsed = Date.now() - start;
      var progress = Math.min(elapsed / duration, 1);
      // easeOutQuad
      progress = progress * (2 - progress);
      var current = target * progress;

      if (isFloat) {
        el.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        el.textContent = prefix + Math.round(current) + suffix;
      }

      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + (isFloat ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(tick);
  }

  function triggerCounters(slide) {
    var counters = slide.querySelectorAll('.counter');
    counters.forEach(function (el, i) {
      setTimeout(function () { animateCounter(el); }, i * 200);
    });
  }

  // ── Card Tilt ──
  document.querySelectorAll('.stat-card, .solution-card, .tech-card, .team-member, .hunger-stat, .impact-col, .future-card, .flow-step, .dt-step__card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(600px) rotateY(' + (x * 5) + 'deg) rotateX(' + (-y * 5) + 'deg) translateY(-3px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  // ── Init: trigger counters on first slide ──
  setTimeout(function () {
    triggerCounters(slides[0]);
  }, 900);

})();
