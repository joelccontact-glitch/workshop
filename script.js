/* ================================================================
   다음정보시스템즈 2026 워크숍 랜딩페이지 – Scripts
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar Scroll Effect ──
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero');

  const handleNavScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ── Active Nav Link Highlighting ──
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const updateActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ── Mobile Nav Toggle ──
  const navToggle = document.getElementById('nav-toggle');
  const navLinksContainer = document.getElementById('nav-links');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
  });

  // Close mobile nav on link click
  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinksContainer.classList.remove('open');
    });
  });

  // ── Scroll Reveal Animations ──
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });

  // ── Hero Particles ──
  const particlesContainer = document.getElementById('hero-particles');
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero-particle';
    const size = Math.random() * 6 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 12 + 8}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    particlesContainer.appendChild(particle);
  }

  // ── Smooth Scroll for Anchor Links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── Timeline Cards Hover Sound (subtle transform) ──
  const timelineCards = document.querySelectorAll('.timeline-card');
  timelineCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease';
    });
  });

  // ── Parallax Effect on Hero (subtle) ──
  const heroBg = document.querySelector('.hero-bg');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      const offset = window.scrollY * 0.3;
      heroBg.style.transform = `scale(1.08) translateY(${offset}px)`;
    }
  }, { passive: true });

  // ── Counter Animation for Overview Values ──
  const animateValue = (el, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      el.textContent = value;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = end;
      }
    };
    window.requestAnimationFrame(step);
  };

  // Observe the "45명" card for counter animation
  const participantCard = document.querySelectorAll('.overview-value')[2];
  if (participantCard) {
    const participantObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const original = participantCard.textContent;
          const numberMatch = original.match(/\d+/);
          if (numberMatch) {
            const targetNum = parseInt(numberMatch[0]);
            const prefix = original.split(numberMatch[0])[0];
            const suffix = original.split(numberMatch[0])[1];
            let startTs = null;
            const animate = (ts) => {
              if (!startTs) startTs = ts;
              const progress = Math.min((ts - startTs) / 1200, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * targetNum);
              participantCard.textContent = `${prefix}${current}${suffix}`;
              if (progress < 1) requestAnimationFrame(animate);
              else participantCard.textContent = original;
            };
            requestAnimationFrame(animate);
          }
          participantObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    participantObserver.observe(participantCard);
  }

  // ── Leaflet Maps Initialization ──
  function initMap() {
    const mapContainer = document.getElementById('map-area');
    if (!mapContainer || typeof L === 'undefined') return;

    const konjiamCoords = [37.338, 127.291];
    
    const map = L.map('map-area').setView(konjiamCoords, 16);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    L.marker(konjiamCoords).addTo(map)
      .bindPopup(`
        <div style="font-family:'Noto Sans KR', sans-serif;">
          <h4 style="margin:0 0 5px; font-size:14px;">곤지암리조트</h4>
          <p style="margin:0; font-size:12px;">경기도 광주시 도척면 도척윗로 278</p>
        </div>
      `)
      .openPopup();
  }

  // Final trigger
  window.addEventListener('load', initMap);
  setTimeout(initMap, 500);
});
