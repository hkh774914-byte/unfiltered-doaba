/* ==========================================================================
   MAIN APPLICATION SCRIPT (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal-on-scroll, .stagger-parent');

  const revealVisibleNow = () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('is-revealed');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.05
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // Immediate check on load
  revealVisibleNow();
  window.addEventListener('load', revealVisibleNow);

  // --- Smooth Scroll for in-page anchors ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Dynamic Stat Number Counting Animation ---
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimatedStats = false;

  const animateStats = () => {
    if (hasAnimatedStats) return;
    statNumbers.forEach(stat => {
      const text = stat.textContent.trim();
      const numStr = text.replace(/[^0-9]/g, '');
      if (numStr.length > 0) {
        const num = parseInt(numStr, 10);
        if (isNaN(num) || num <= 0) return;
        let start = 0;
        const duration = 1200;
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = num / steps;

        const timer = setInterval(() => {
          start += increment;
          if (start >= num) {
            stat.textContent = text;
            clearInterval(timer);
          } else {
            const suffix = text.replace(/[0-9]/g, '');
            stat.textContent = Math.floor(start) + suffix;
          }
        }, stepTime);
      }
    });
    hasAnimatedStats = true;
  };

  const heroStatsEl = document.querySelector('.hero-stats-glass');
  if (heroStatsEl && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(heroStatsEl);
  } else {
    animateStats();
  }

  // --- 3D Liquid Glass Interactive Tilt on Desktop ---
  const heroCard = document.getElementById('heroGlassCard');
  const heroSection = document.getElementById('hero');

  if (heroCard && heroSection && window.innerWidth > 1024) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      let isHovered = false;
      let targetRotateX = 0;
      let targetRotateY = 0;
      let currentRotateX = 0;
      let currentRotateY = 0;
      let rafId = null;

      const updateCardTilt = () => {
        currentRotateX += (targetRotateX - currentRotateX) * 0.08;
        currentRotateY += (targetRotateY - currentRotateY) * 0.08;

        heroCard.style.transform = `perspective(1000px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) translateY(${isHovered ? -6 : 0}px)`;

        if (isHovered || Math.abs(targetRotateX - currentRotateX) > 0.05 || Math.abs(targetRotateY - currentRotateY) > 0.05) {
          rafId = requestAnimationFrame(updateCardTilt);
        } else {
          heroCard.style.transform = '';
          rafId = null;
        }
      };

      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        targetRotateY = ((mouseX - centerX) / centerX) * 8; // max 8 deg
        targetRotateX = -((mouseY - centerY) / centerY) * 8;

        if (!rafId) {
          rafId = requestAnimationFrame(updateCardTilt);
        }
      });

      heroCard.addEventListener('mouseenter', () => {
        isHovered = true;
      });

      heroSection.addEventListener('mouseleave', () => {
        isHovered = false;
        targetRotateX = 0;
        targetRotateY = 0;
      });
    }
  }
});
