/**
 * AURA Digital Agency - Premium Interaction Engine (ES6 Module)
 */

import {
  heroTypingWords,
  clients,
  services,
  aboutTimeline,
  portfolioProjects,
  statistics,
  testimonials,
  pricingPlans,
  faqs,
  blogs,
  contactInfo,
  skillsData
} from './data.js';

// Global State
let canvasActive = true;
let isYearlyBilling = false;
let testimonialIndex = 0;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let ringX = cursorX;
let ringY = cursorY;

// Initialize System once DOM is fully parsed
document.addEventListener('DOMContentLoaded', () => {
  renderAllSections();
  initInteractionSystem();
  startTypewriter();
});

// -------------------------------------------------------------
// 1. Dynamic Rendering Engine
// -------------------------------------------------------------
function renderAllSections() {
  renderClients();
  renderServices();
  renderAboutTimeline();
  renderSkillsProgress();
  renderPortfolio();
  renderStatistics();
  renderTestimonials();
  renderPricing();
  renderBlogs();
  renderFAQs();
  renderContactInfo();
}

// Clients Section Render (Looping Marquee)
function renderClients() {
  const container = document.getElementById('clients-logos-grid');
  if (!container) return;
  // Duplicate clients array to ensure a seamless infinite sliding marquee
  const marqueeHtml = [...clients, ...clients].map(client => `
    <div class="client-logo-item" aria-label="${client.name} partner logo">
      ${client.logo}
    </div>
  `).join('');
  container.innerHTML = marqueeHtml;
}

// Skills / Channel Expertise Progress Render
function renderSkillsProgress() {
  const container = document.getElementById('skills-progress-container');
  if (!container) return;
  container.innerHTML = skillsData.map(skill => `
    <div class="skill-bar-group">
      <div class="skill-bar-header">
        <span>${skill.label}</span>
        <span class="skill-val-pct">${skill.percentage}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-percentage="${skill.percentage}"></div>
      </div>
    </div>
  `).join('');
}

// Services Section Render
function renderServices() {
  const container = document.getElementById('services-grid');
  if (!container) return;
  container.innerHTML = services.map(service => `
    <div class="service-card reveal reveal-scale" 
         id="card-${service.id}" 
         style="--local-accent: ${service.accentColor};" 
         tabindex="0"
         role="button"
         aria-label="${service.title} card click for details">
      <div class="service-icon-box" aria-hidden="true">
        ${service.icon}
      </div>
      <h3 class="service-title">${service.title}</h3>
      <p class="service-desc">${service.description}</p>
      <ul class="service-features-list">
        ${service.features.map(f => `
          <li class="service-feature-item">
            <svg class="service-feature-checkmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>
      <span class="service-card-btn">
        ${service.buttonText} 
        <span class="service-card-btn-arrow" aria-hidden="true">&rarr;</span>
      </span>
    </div>
  `).join('');
}

// About Timeline Render
function renderAboutTimeline() {
  const container = document.getElementById('timeline-milestones-wrapper');
  if (!container) return;
  container.innerHTML = aboutTimeline.map(m => `
    <div class="timeline-item">
      <div class="timeline-node" aria-hidden="true"></div>
      <div class="timeline-header">
        <span class="timeline-year">${m.year}</span>
        <span class="timeline-icon" role="img" aria-label="Milestone theme icon">${m.icon}</span>
      </div>
      <h3 class="timeline-title">${m.title}</h3>
      <p class="timeline-desc">${m.description}</p>
    </div>
  `).join('');
}

// Portfolio Section Render
function renderPortfolio() {
  const container = document.getElementById('portfolio-grid');
  if (!container) return;
  container.innerHTML = portfolioProjects.map(proj => `
    <div class="portfolio-card show" data-category="${proj.category}" tabindex="0" role="article" aria-label="Case Study: ${proj.client}">
      <div class="portfolio-image-wrapper">
        <div class="portfolio-mock-img" style="background: ${proj.image};">
          <span class="portfolio-card-industry">${proj.industry}</span>
          <div class="portfolio-card-client">${proj.client}</div>
        </div>
      </div>
      
      <div class="portfolio-hover-overlay">
        <h3 class="portfolio-overlay-title">${proj.client} Metrics</h3>
        <p class="portfolio-overlay-desc">${proj.description}</p>
        <div class="portfolio-overlay-results">
          ${proj.results.map(r => `
            <div class="portfolio-result-row">
              <svg class="portfolio-result-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
              <span class="portfolio-result-value">${r}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// Statistics Section Render
function renderStatistics() {
  const container = document.getElementById('stats-grid');
  if (!container) return;
  container.innerHTML = statistics.map(stat => `
    <div class="stat-card reveal reveal-scale" id="${stat.id}">
      <div class="stat-card-icon" aria-hidden="true">
        ${stat.icon}
      </div>
      <div class="stat-number-wrapper">
        <span class="stat-prefix">${stat.prefix}</span><span class="stat-counter-num" data-target="${stat.value}">0</span><span class="stat-suffix">${stat.suffix}</span>
      </div>
      <div class="stat-card-label">${stat.label}</div>
    </div>
  `).join('');
}

// Testimonials Slider Render
function renderTestimonials() {
  const track = document.getElementById('testimonials-track');
  const dotsWrapper = document.getElementById('slider-dots-wrapper');
  if (!track || !dotsWrapper) return;
  
  track.innerHTML = testimonials.map(t => {
    // Generate Stars SVG
    const stars = Array(t.rating).fill(`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    `).join('');

    return `
      <div class="testimonial-slide">
        <div class="testimonial-glass-card">
          <div class="testimonial-rating" aria-label="Rated ${t.rating} stars out of 5">
            ${stars}
          </div>
          <blockquote class="testimonial-quote">
            "${t.review}"
          </blockquote>
          <div class="testimonial-author-wrapper">
            <div class="testimonial-avatar" aria-hidden="true">${t.photo}</div>
            <div class="testimonial-author-details">
              <div class="testimonial-author-name">${t.name}</div>
              <div class="testimonial-author-comp">${t.company}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Slider Indicators
  dotsWrapper.innerHTML = testimonials.map((_, idx) => `
    <button class="slider-dot ${idx === 0 ? 'active' : ''}" 
            data-index="${idx}" 
            aria-label="Go to testimonial slide ${idx + 1}"
            aria-selected="${idx === 0 ? 'true' : 'false'}"></button>
  `).join('');
}

// Pricing Section Render
function renderPricing() {
  const container = document.getElementById('pricing-grid');
  if (!container) return;
  
  container.innerHTML = pricingPlans.map(plan => {
    const currentPrice = isYearlyBilling ? plan.priceYearly : plan.priceMonthly;
    return `
      <div class="pricing-card ${plan.popular ? 'popular reveal reveal-scale' : 'reveal reveal-scale'}">
        ${plan.popular ? '<div class="pricing-popular-badge">Most Popular</div>' : ''}
        <h3 class="pricing-plan-name">${plan.name}</h3>
        <p class="pricing-plan-desc">${plan.description}</p>
        <div class="pricing-value-box">
          <span class="pricing-currency">$</span>
          <span class="pricing-number" id="price-${plan.name.replace(/\s+/g, '-')}">${currentPrice}</span>
          <span class="pricing-period">/mo</span>
        </div>
        
        <ul class="pricing-features-list">
          ${plan.features.map(f => `
            <li class="pricing-feature-item">
              <svg class="pricing-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
        
        <div class="pricing-btn-wrapper">
          <button class="btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}" aria-label="Select ${plan.name} plan">
            ${plan.buttonText}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Blogs Section Render
function renderBlogs() {
  const container = document.getElementById('blog-grid');
  if (!container) return;
  container.innerHTML = blogs.map(post => `
    <article class="blog-card reveal reveal-up">
      <div class="blog-img-box">
        <div class="blog-graphic-placeholder" style="background: ${post.image};"></div>
        <span class="blog-category-badge">${post.category}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-date">${post.date}</div>
        <h3 class="blog-title">${post.title}</h3>
        <p class="blog-summary">${post.summary}</p>
        <div class="blog-footer-row">
          <div class="blog-author">
            <div class="blog-author-avatar" aria-hidden="true">${post.author.avatar}</div>
            <span class="blog-author-name">${post.author.name}</span>
          </div>
          <span class="blog-readtime">${post.readingTime}</span>
        </div>
      </div>
    </article>
  `).join('');
}

// FAQ Section Render
function renderFAQs() {
  const container = document.getElementById('faq-wrapper');
  if (!container) return;
  container.innerHTML = faqs.map(faq => `
    <div class="faq-item" id="${faq.id}">
      <button class="faq-header-btn" 
              role="button" 
              aria-expanded="false" 
              aria-controls="answer-${faq.id}"
              aria-label="Toggle answer for question: ${faq.question}">
        <span class="faq-question">${faq.question}</span>
        <svg class="faq-icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div class="faq-answer-wrapper" id="answer-${faq.id}" role="region">
        <div class="faq-answer-inner">
          <div class="faq-answer">
            <p>${faq.answer}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// Contact Info Cards Render
function renderContactInfo() {
  const container = document.getElementById('contact-details-grid');
  if (!container) return;
  container.innerHTML = contactInfo.map(info => `
    <div class="contact-info-card" id="${info.id}">
      <div class="contact-card-icon" aria-hidden="true">
        ${info.icon}
      </div>
      <div class="contact-card-title">${info.type}</div>
      <div class="contact-card-value">${info.value}</div>
      <div class="contact-card-sub">${info.subtext}</div>
    </div>
  `).join('');
}

// -------------------------------------------------------------
// 2. Typewriter Effect
// -------------------------------------------------------------
async function startTypewriter() {
  const target = document.getElementById('typing-target');
  if (!target) return;
  
  let wordIndex = 0;
  while (true) {
    const currentWord = heroTypingWords[wordIndex];
    // Type Word
    for (let i = 0; i <= currentWord.length; i++) {
      target.textContent = currentWord.substring(0, i);
      await delay(100);
    }
    // Pause on complete word
    await delay(2000);
    // Erase Word
    for (let i = currentWord.length; i >= 0; i--) {
      target.textContent = currentWord.substring(0, i);
      await delay(50);
    }
    // Pause before typing next word
    await delay(500);
    wordIndex = (wordIndex + 1) % heroTypingWords.length;
  }
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// -------------------------------------------------------------
// 3. Interaction Framework Setup
// -------------------------------------------------------------
function initInteractionSystem() {
  initLoader();
  initCursorFollower();
  initCanvasParticles();
  initScrollEffects();
  initServicesTilt();
  initPortfolioFilters();
  initStatistics();
  initTestimonialSlider();
  initPricingToggle();
  initFAQAccordion();
  initContactForm();
  initKeyboardNav();
  // Premium Upgrades
  initThemeToggle();
  initSkillsObserver();
  initBeforeAfterSlider();
  initROICalculator();
  initMagneticButtons();
  initScrollProgress();
  initTimelineProgress();
}

// Loader Screen
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
      document.body.classList.remove('loading');
    }, 600); // Allow logo SVG drawing completion
  });
}

// Mouse Follower lerping
function initCursorFollower() {
  const dot = document.getElementById('js-cursor-dot');
  const ring = document.getElementById('js-cursor-ring');
  if (!dot || !ring) return;

  // Track coordinates
  window.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    
    // Instantly position the small dot
    dot.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    dot.style.opacity = '1';
  });

  // Lerping animation loop for ring
  function animateRing() {
    ringX += (cursorX - ringX) * 0.15;
    ringY += (cursorY - ringY) * 0.15;
    
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    ring.style.opacity = '1';
    
    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  // Link Hover effects
  const interactiveSelector = 'a, button, [role="button"], .filter-tab, .faq-header-btn, .logo, #js-scroll-indicator';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('hovered');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.remove('hovered');
    }
  });
}

// Canvas floating particles
function initCanvasParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  const maxParticles = 40;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Setup Particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.1
    });
  }
  
  // Render loop
  function drawParticles() {
    if (!canvasActive) return; // Halt loop when visibility is inactive
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw and connect particles
    for (let i = 0; i < maxParticles; i++) {
      const p1 = particles[i];
      p1.x += p1.vx;
      p1.y += p1.vy;
      
      // Boundary check
      if (p1.x < 0 || p1.x > canvas.width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > canvas.height) p1.vy *= -1;
      
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${p1.opacity})`;
      ctx.fill();
      
      // Connect nearby nodes
      for (let j = i + 1; j < maxParticles; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - dist/120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  
  requestAnimationFrame(drawParticles);
  
  // Visibility Pause System
  document.addEventListener('visibilitychange', () => {
    canvasActive = document.visibilityState === 'visible';
    if (canvasActive) requestAnimationFrame(drawParticles);
  });
  
  // Scroll Pause: pause rendering canvas past hero section
  window.addEventListener('scroll', () => {
    canvasActive = window.scrollY < window.innerHeight;
    if (canvasActive) requestAnimationFrame(drawParticles);
  }, { passive: true });
}

// Scroll Effects (Sticky Header, Scroll Reveal, Back-to-top, Indicator click)
function initScrollEffects() {
  const header = document.getElementById('main-header');
  const scrollIndicator = document.getElementById('js-scroll-indicator');
  const backToTopBtn = document.getElementById('back-to-top');
  
  // 1. Sticky Navigation class toggle
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  }, { passive: true });
  
  // 2. Active navigation link indicator
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      if (window.scrollY >= secTop) {
        currentSectionId = sec.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
    });
  }, { passive: true });
  
  // 3. Scroll Indicator Click
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    });
  }
  
  // 4. Back to top button visibility and click
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    }, { passive: true });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  // 5. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed to keep layout lean
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(el => observer.observe(el));
  
  // 6. Navigation Hamburger Mobile Menu
  const menuBtn = document.getElementById('menu-toggle-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    
    // Close mobile nav on menu link selection
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

// 3D Card Tilt Effect on Services
function initServicesTilt() {
  const cards = document.querySelectorAll('.service-card');
  if (window.matchMedia('(hover: none)').matches) return; // Deactivate on touch screens
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Set coordinate custom variables for radial hover glow
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      // Calculate rotation ratios
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = -((e.clientY - rect.top - centerY) / centerY) * 10;
      const rotateY = ((e.clientX - rect.left - centerX) / centerX) * 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// Portfolio Category Filters
function initPortfolioFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.portfolio-card');
  
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle Tab focus attributes
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
      
      const filterValue = tab.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterValue === 'all' || cat === filterValue) {
          card.classList.remove('hide');
          // Add brief timer to execute smooth fade transition
          setTimeout(() => card.classList.add('show'), 50);
        } else {
          card.classList.remove('show');
          card.classList.add('hide');
        }
      });
    });
  });
}

// Statistics count-up Observer
function initStatistics() {
  const statNumbers = document.querySelectorAll('.stat-counter-num');
  
  const countUp = (numEl) => {
    const target = parseFloat(numEl.getAttribute('data-target'));
    const isFloat = target % 1 !== 0;
    const duration = 1500; // ms
    const startTime = performance.now();
    
    function updateNum(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease Out cubic progression curve
      const ease = 1 - Math.pow(1 - progress, 3);
      
      const current = ease * target;
      
      if (isFloat) {
        numEl.textContent = current.toFixed(1);
      } else {
        numEl.textContent = Math.floor(current);
      }
      
      if (progress < 1) {
        requestAnimationFrame(updateNum);
      } else {
        numEl.textContent = target;
      }
    }
    requestAnimationFrame(updateNum);
  };
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numbers = entry.target.querySelectorAll('.stat-counter-num');
        numbers.forEach(countUp);
        // Deactivate observer after execution
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid) statsObserver.observe(statsGrid);
}

// Testimonials Slider
function initTestimonialSlider() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const dots = document.querySelectorAll('.slider-dot');
  
  if (!track || !prevBtn || !nextBtn) return;
  
  const slides = document.querySelectorAll('.testimonial-slide');
  const totalSlides = slides.length;
  
  function updateSlider(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    
    testimonialIndex = index;
    track.style.transform = `translateX(-${testimonialIndex * 100}%)`;
    
    // Update Dots indicator attributes
    dots.forEach((dot, idx) => {
      const isActive = idx === testimonialIndex;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      dot.setAttribute('tabindex', isActive ? '0' : '-1');
    });
  }
  
  prevBtn.addEventListener('click', () => {
    resetAutoplay();
    updateSlider(testimonialIndex - 1);
  });
  
  nextBtn.addEventListener('click', () => {
    resetAutoplay();
    updateSlider(testimonialIndex + 1);
  });
  
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      resetAutoplay();
      updateSlider(parseInt(dot.getAttribute('data-index')));
    });
  });
  
  // Autoplay loop setup
  let autoPlayTimer = setInterval(() => {
    updateSlider(testimonialIndex + 1);
  }, 5000);
  
  function resetAutoplay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => {
      updateSlider(testimonialIndex + 1);
    }, 6000); // Give user extra time after manual interaction
  }
}

// Pricing switch monthly / yearly toggle
function initPricingToggle() {
  const toggleMonthly = document.getElementById('toggle-monthly');
  const toggleYearly = document.getElementById('toggle-yearly');
  const sliderBg = document.getElementById('pricing-slider-bg');
  
  if (!toggleMonthly || !toggleYearly || !sliderBg) return;
  
  function setBilling(yearlyState) {
    isYearlyBilling = yearlyState;
    
    // Toggle Active CSS properties
    toggleMonthly.classList.toggle('active', !isYearlyBilling);
    toggleYearly.classList.toggle('active', isYearlyBilling);
    sliderBg.style.transform = isYearlyBilling ? 'translateX(100%)' : 'translateX(0)';
    
    // Slide transition for price values
    pricingPlans.forEach(plan => {
      const priceText = document.getElementById(`price-${plan.name.replace(/\s+/g, '-')}`);
      if (!priceText) return;
      
      const newPrice = isYearlyBilling ? plan.priceYearly : plan.priceMonthly;
      
      priceText.classList.add('price-update-out');
      setTimeout(() => {
        priceText.textContent = newPrice;
        priceText.classList.remove('price-update-out');
        priceText.classList.add('price-update-in');
        setTimeout(() => priceText.classList.remove('price-update-in'), 200);
      }, 150);
    });
  }
  
  toggleMonthly.addEventListener('click', () => setBilling(false));
  toggleYearly.addEventListener('click', () => setBilling(true));
}

// FAQ Accordion Expand Collapse
function initFAQAccordion() {
  const accordionHeaders = document.querySelectorAll('.faq-header-btn');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all other open items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-header-btn').setAttribute('aria-expanded', 'false');
      });
      
      if (!isActive) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.remove('active');
        header.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Contact Form validations & dynamic overlays
function initContactForm() {
  const form = document.getElementById('consultation-form');
  const overlay = document.getElementById('success-overlay');
  const successText = document.getElementById('success-msg-text');
  
  if (!form || !overlay) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    
    let isFormValid = true;
    
    // Clear previous error structures
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      input.classList.remove('error');
      input.parentElement.classList.remove('shake');
    });
    
    // Validate Name
    if (nameInput.value.trim() === '') {
      setError(nameInput);
      isFormValid = false;
    }
    
    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      setError(emailInput);
      isFormValid = false;
    }
    
    // Validate Subject
    if (subjectInput.value.trim() === '') {
      setError(subjectInput);
      isFormValid = false;
    }
    
    // Validate Message
    if (messageInput.value.trim() === '') {
      setError(messageInput);
      isFormValid = false;
    }
    
    if (isFormValid) {
      // Simulate Successful API Dispatch
      successText.innerHTML = `Thank you, <strong>${nameInput.value.trim()}</strong>! Our growth executives will contact you at <strong>${emailInput.value.trim()}</strong> within 4 business hours to lock in your diagnostic consultation.`;
      overlay.classList.add('active');
      
      // Lock success overlay view
      form.reset();
      
      // Auto dismiss success screen after 6 seconds
      setTimeout(() => {
        overlay.classList.remove('active');
      }, 7000);
    }
  });
  
  function setError(inputEl) {
    inputEl.classList.add('error');
    inputEl.parentElement.classList.add('shake');
    
    // Reset shaking animation after completed cycle
    setTimeout(() => {
      inputEl.parentElement.classList.remove('shake');
    }, 400);
  }
}

// Button Click Ripple Animation
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  
  // Set ripple size to envelope entire card
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  
  btn.appendChild(ripple);
  
  // Remove element after keyframe completion
  setTimeout(() => ripple.remove(), 600);
});

// -------------------------------------------------------------
// 4. Accessibility Keyboard Support
// -------------------------------------------------------------
function initKeyboardNav() {
  // Translate Space/Enter key down events into click handlers on custom elements
  const keyTriggers = '.filter-tab, .faq-header-btn, .slider-dot, .slider-control-btn, .logo, #js-scroll-indicator, .service-card, .portfolio-card';
  
  document.addEventListener('keydown', (e) => {
    const el = e.target.closest(keyTriggers);
    if (!el) return;
    
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.click();
    }
  });
}

// -------------------------------------------------------------
// 5. Upgrades & Premium Enhancements
// -------------------------------------------------------------

// Dark/Light Mode Theme Toggle
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;
  
  // Set initial theme based on local storage or system preference
  const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// Skill progress bars IntersectionObserver filling
function initSkillsObserver() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  if (fills.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const pct = fill.getAttribute('data-percentage');
        fill.style.width = `${pct}%`;
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.1 });
  
  fills.forEach(fill => observer.observe(fill));
}

// Drag-and-slide Before/After Case Study comparison slider
function initBeforeAfterSlider() {
  const slider = document.getElementById('before-after-slider');
  const afterLayer = document.getElementById('after-layer-mask');
  const handle = document.getElementById('slider-handle');
  if (!slider || !afterLayer || !handle) return;
  
  let isDragging = false;
  
  function updatePosition(x) {
    const rect = slider.getBoundingClientRect();
    let percentage = ((x - rect.left) / rect.width) * 100;
    
    // Clamp between 0% and 100%
    percentage = Math.max(0, Math.min(100, percentage));
    
    afterLayer.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
    slider.setAttribute('aria-valuenow', Math.round(percentage));
  }
  
  // Mouse Events
  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    updatePosition(e.clientX);
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  });
  
  window.addEventListener('mouseup', () => {
    isDragging = false;
  });
  
  // Touch Events (mobile support)
  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    updatePosition(e.touches[0].clientX);
  }, { passive: true });
  
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updatePosition(e.touches[0].clientX);
  }, { passive: true });
  
  window.addEventListener('touchend', () => {
    isDragging = false;
  });
  
  // Keyboard accessibility triggers for screen-readers & keyboard users
  slider.addEventListener('keydown', (e) => {
    const currentPct = parseFloat(handle.style.left) || 50;
    let targetPct = currentPct;
    
    if (e.key === 'ArrowLeft') {
      targetPct = Math.max(0, currentPct - 5);
    } else if (e.key === 'ArrowRight') {
      targetPct = Math.min(100, currentPct + 5);
    } else {
      return;
    }
    
    e.preventDefault();
    afterLayer.style.width = `${targetPct}%`;
    handle.style.left = `${targetPct}%`;
    slider.setAttribute('aria-valuenow', Math.round(targetPct));
  });
}

// ROI Interactive Calculator
function initROICalculator() {
  const spendInput = document.getElementById('calc-spend');
  const covInput = document.getElementById('calc-cov');
  const modeInput = document.getElementById('calc-mode');
  
  const spendText = document.getElementById('spend-val-text');
  const covText = document.getElementById('cov-val-text');
  
  const resConversions = document.getElementById('calc-res-conversions');
  const resRevenue = document.getElementById('calc-res-revenue');
  const resROI = document.getElementById('calc-res-roi');
  
  if (!spendInput || !covInput || !modeInput) return;
  
  function calculate() {
    const spend = parseFloat(spendInput.value);
    const cov = parseFloat(covInput.value);
    const mode = modeInput.value;
    
    // Update labels text
    spendText.textContent = `$${spend.toLocaleString()}`;
    covText.textContent = `$${cov.toLocaleString()}`;
    
    // Core conversion variables based on selected industry
    let conversionRate = 0.025;
    let cpa = 35;
    
    if (mode === 'ecommerce') {
      conversionRate = 0.035;
      cpa = spend * 0.003;
      cpa = Math.max(15, Math.min(45, cpa));
    } else if (mode === 'saas') {
      conversionRate = 0.015;
      cpa = Math.max(60, Math.min(200, spend * 0.008));
    } else if (mode === 'fintech') {
      conversionRate = 0.020;
      cpa = Math.max(25, Math.min(75, spend * 0.005));
    }
    
    // Formulas
    const conversions = Math.round(spend / cpa);
    const revenue = Math.round(conversions * cov);
    const netProfit = revenue - spend;
    
    let roi = 0;
    if (spend > 0) {
      roi = Math.round((netProfit / spend) * 100);
    }
    
    // Update numeric outputs with dynamic easing count-up values
    resConversions.textContent = conversions.toLocaleString();
    resRevenue.textContent = `$${revenue.toLocaleString()}`;
    resROI.textContent = `${roi > 0 ? '+' : ''}${roi}%`;
  }
  
  spendInput.addEventListener('input', calculate);
  covInput.addEventListener('input', calculate);
  modeInput.addEventListener('change', calculate);
  
  // Initialize calculations
  calculate();
}

// Magnetic Button offset transitions on mouse hover
function initMagneticButtons() {
  const btns = document.querySelectorAll('.btn');
  if (window.matchMedia('(hover: none)').matches) return; // Touch device safety check
  
  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - rect.width / 2;
      const mouseY = e.clientY - rect.top - rect.height / 2;
      
      // Pull buttons offsets smoothly towards coordinate vectors
      btn.style.transform = `translate3d(${mouseX * 0.35}px, ${mouseY * 0.35}px, 0)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

// Scroll Progress bar percentage calculations
function initScrollProgress() {
  const progress = document.getElementById('scroll-progress');
  if (!progress) return;
  
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (window.scrollY / docHeight) * 100;
    progress.style.width = `${scrollPercent}%`;
  }, { passive: true });
}

// Milestones Timeline central bar height progress filling on scroll visibility
function initTimelineProgress() {
  const timeline = document.getElementById('timeline-milestones-wrapper');
  if (!timeline) return;
  
  window.addEventListener('scroll', () => {
    const rect = timeline.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    // Determine visible bounds
    const topVisible = rect.top < viewportHeight;
    const bottomVisible = rect.bottom > 0;
    
    if (topVisible && bottomVisible) {
      const totalHeight = rect.height;
      const scrolledIn = viewportHeight - rect.top;
      let pct = (scrolledIn / totalHeight) * 100;
      pct = Math.max(0, Math.min(100, pct));
      
      // Adjust the CSS timeline custom variable
      timeline.style.setProperty('--timeline-height', `${pct}%`);
    }
  }, { passive: true });
}
