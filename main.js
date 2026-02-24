import mermaid from 'mermaid';

// === MERMAID INIT ===
mermaid.initialize({
  startOnLoad: true,
  theme: 'dark', // Optimized for dark mode executive reporting
  themeVariables: {
    fontFamily: '"JetBrains Mono", "Courier New", monospace',
    fontSize: '12px',
    primaryColor: '#050505',
    primaryTextColor: '#e0e0e0',
    primaryBorderColor: '#0ea5e9',
    lineColor: '#f97316',
    secondaryColor: '#0a0a0c',
    tertiaryColor: '#101012',
  },
  flowchart: {
    htmlLabels: true,
    curve: 'linear', // Clean, technical aesthetic
    padding: 16,
    nodeSpacing: 40,
    rankSpacing: 50,
    useMaxWidth: true
  }
});

// === SCROLL REVEAL ===
function initScrollReveal() {
  const sections = document.querySelectorAll('.section-inner');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

// === NUMBER COUNTER ANIMATION ===
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    observer.observe(counter);
  });
}

function animateCounter(el, target) {
  const duration = 1000; // Faster, terminal-like snap
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.round(progress * target); // Linear scaling for strict data readout feel
    el.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// === TOPBAR SCROLL EFFECT ===
function initTopbar() {
  const topbar = document.querySelector('.topbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      topbar.style.borderBottomColor = 'rgba(249, 115, 22, 0.4)';
      topbar.style.background = 'rgba(5, 5, 5, 0.95)';
      topbar.style.boxShadow = '0 2px 15px rgba(249, 115, 22, 0.1)';
    } else {
      topbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.12)';
      topbar.style.background = 'rgba(5, 5, 5, 0.85)';
      topbar.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// === ROI BAR ANIMATIONS ===
function initRoiBars() {
  const bars = document.querySelectorAll('.roi-bar');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach((bar) => {
    bar.style.animationPlayState = 'paused';
    observer.observe(bar);
  });
}

// === TIMELINE ANIMATIONS ===
function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelector('.timeline-content').style.opacity = '1';
          entry.target.querySelector('.timeline-content').style.transform = 'translateX(0)';
          entry.target.querySelector('.timeline-marker').style.transform = 'scale(1) rotate(45deg)';
        }
      });
    },
    { threshold: 0.3 }
  );

  items.forEach((item) => {
    const content = item.querySelector('.timeline-content');
    const marker = item.querySelector('.timeline-marker');
    content.style.opacity = '0';
    content.style.transform = 'translateX(20px)';
    content.style.transition = 'opacity 0.4s linear, transform 0.4s linear'; // Stiff/robotic
    marker.style.transform = 'scale(0) rotate(45deg)';
    marker.style.transition = 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)';
    observer.observe(item);
  });
}

// === TERMINAL TEXT ANIMATION EFFECT ===
function initTerminalText() {
  const headers = document.querySelectorAll('.section h2');
  
  headers.forEach(header => {
    header.addEventListener('mouseover', () => {
      const original = header.innerText;
      if(header.dataset.glitching) return;
      
      header.dataset.glitching = "true";
      let iterations = 0;
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      
      const interval = setInterval(() => {
        header.innerText = original.split("")
          .map((letter, index) => {
            if(index < iterations) return original[index];
            return letters[Math.floor(Math.random() * 26)];
          })
          .join("");
        
        if(iterations >= original.length){ 
          clearInterval(interval);
          header.dataset.glitching = "";
        }
        iterations += 1 / 3;
      }, 30);
    });
  });
}

// === SIDE NAV HIGHLIGHTING ===
function initSideNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.side-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.dataset.section === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    observer.observe(section);
  });
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCounters();
  initTopbar();
  initRoiBars();
  initTimeline();
  initTerminalText();
  initSideNav();
});
