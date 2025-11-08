// Framer Motion-inspired animations using Intersection Observer and CSS animations

// Hero section animations on load
document.addEventListener('DOMContentLoaded', () => {
  // Animate hero elements
  const heroPill = document.querySelector('.hero .pill');
  const heroH1 = document.querySelector('.hero h1');
  const heroP = document.querySelector('.hero p');
  const heroSearch = document.querySelector('.hero .search');
  const heroTrust = document.querySelector('.hero .trust');
  const heroArt = document.querySelector('.hero-art');

  if (heroPill) {
    heroPill.classList.add('fade-in');
  }
  
  if (heroH1) {
    heroH1.classList.add('slide-up', 'delay-100');
  }
  
  if (heroP) {
    heroP.classList.add('slide-up', 'delay-200');
  }
  
  if (heroSearch) {
    heroSearch.classList.add('slide-up', 'delay-300');
  }
  
  if (heroTrust) {
    heroTrust.classList.add('fade-in', 'delay-400');
  }
  
  if (heroArt) {
    heroArt.classList.add('slide-right', 'delay-200');
  }

  // Animate product cards with stagger
  animateProductCards();
});

// Function to animate product cards with staggered delay
function animateProductCards() {
  const productCards = document.querySelectorAll('.p-card');
  productCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('animate-in');
    }, index * 80); // Stagger by 80ms
  });
}

// Intersection Observer for scroll-triggered animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

// Track animated elements to ensure animations trigger only once
const animatedElements = new WeakSet();

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !animatedElements.has(entry.target)) {
      const target = entry.target;
      animatedElements.add(target); // Mark as animated
      
      // Categories
      if (target.classList.contains('cat-grid')) {
        const cats = target.querySelectorAll('.cat');
        cats.forEach((cat, index) => {
          setTimeout(() => {
            cat.style.opacity = '0';
            cat.style.transform = 'translateY(20px)';
            cat.style.animation = `slideUp 0.6s ease forwards`;
            cat.style.animationDelay = `${index * 0.08}s`;
          }, 0);
        });
      }
      
      // Fresh Picks
      if (target.classList.contains('fresh-grid')) {
        const cards = target.querySelectorAll('.fresh-card');
        cards.forEach((card, index) => {
          setTimeout(() => {
            if (!card.classList.contains('animate-in')) {
              card.style.opacity = '0';
              card.style.transform = 'translateY(30px) scale(0.95)';
              card.style.animation = `slideUp 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
              card.style.animationDelay = `${index * 0.1}s`;
            }
          }, 0);
        });
      }
      
      // Deals section - slide from left
      if (target.classList.contains('deals')) {
        const dealCopy = target.querySelector('.deal-copy');
        const dealArt = target.querySelector('.deal-art');
        
        if (dealCopy) {
          dealCopy.classList.add('slide-left');
        }
        if (dealArt) {
          dealArt.classList.add('slide-right', 'delay-200');
        }
      }
      
      // Section headers
      if (target.classList.contains('section-head')) {
        target.classList.add('slide-up');
      }
      
      // Testimonials
      if (target.classList.contains('testimonial-grid')) {
        const cards = target.querySelectorAll('.t-card');
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.95)';
            card.style.animation = `slideUp 0.7s ease forwards`;
            card.style.animationDelay = `${index * 0.15}s`;
          }, 0);
        });
      }
      
      // Hero section (when scrolling back up)
      if (target.classList.contains('hero') && target.hasAttribute('data-scroll-animate')) {
        target.style.opacity = '0';
        target.style.transform = 'translateY(40px)';
        target.style.animation = 'fadeInUp 0.7s cubic-bezier(0.25, 1, 0.5, 1) forwards';
      }
      
      // Product Grid (main products section)
      if (target.id === 'productGrid') {
        const cards = target.querySelectorAll('.p-card');
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.animation = `slideUp 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards`;
            card.style.animationDelay = `${index * 0.06}s`;
          }, 0);
        });
      }
      
      // Footer
      if (target.classList.contains('footer')) {
        target.style.opacity = '0';
        target.style.transform = 'translateY(50px)';
        target.style.animation = 'fadeInUp 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards';
      }
      
      animateOnScroll.unobserve(target);
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
  // Observe hero section (for scroll-back animation)
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.setAttribute('data-scroll-animate', 'true');
    animateOnScroll.observe(hero);
  }
  
  // Observe categories
  const catGrid = document.querySelector('.cat-grid');
  if (catGrid) animateOnScroll.observe(catGrid);
  
  // Observe fresh picks
  const freshGrid = document.querySelector('.fresh-grid');
  if (freshGrid) animateOnScroll.observe(freshGrid);
  
  // Observe deals section
  const deals = document.querySelector('.deals');
  if (deals) animateOnScroll.observe(deals);
  
  // Observe section headers
  const sectionHeads = document.querySelectorAll('.section-head');
  sectionHeads.forEach(head => animateOnScroll.observe(head));
  
  // Observe product grid
  const productGrid = document.getElementById('productGrid');
  if (productGrid) animateOnScroll.observe(productGrid);
  
  // Observe testimonials
  const testimonialGrid = document.querySelector('.testimonial-grid');
  if (testimonialGrid) animateOnScroll.observe(testimonialGrid);
  
  // Observe footer
  const footer = document.querySelector('.footer');
  if (footer) animateOnScroll.observe(footer);
});

// Re-animate product cards when filter changes
const originalRender = window.render;
if (originalRender) {
  window.render = function(list) {
    originalRender(list);
    setTimeout(() => {
      animateProductCards();
    }, 10);
  };
}

// Add bounce animation to buttons on hover (Framer Motion style)
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.btn-primary');
  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.animation = 'bounce 0.6s ease';
    });
    btn.addEventListener('animationend', function() {
      this.style.animation = '';
    });
  });
});

// Bounce keyframe animation
const style = document.createElement('style');
style.textContent = `
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    25% { transform: translateY(-8px); }
    50% { transform: translateY(-4px); }
    75% { transform: translateY(-6px); }
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
`;
document.head.appendChild(style);

// Add floating animation to hero art
document.addEventListener('DOMContentLoaded', () => {
  const heroCard = document.querySelector('.card-primary');
  if (heroCard) {
    heroCard.style.animation = 'float 6s ease-in-out infinite';
  }
  
  const floatingTags = document.querySelectorAll('.floating-tags span');
  floatingTags.forEach((tag, index) => {
    tag.style.animation = `float 4s ease-in-out infinite`;
    tag.style.animationDelay = `${index * 0.3}s`;
  });
});

// Float animation
const floatStyle = document.createElement('style');
floatStyle.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
`;
document.head.appendChild(floatStyle);

// Parallax effect on scroll for hero section
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const scrolled = window.pageYOffset;
      const heroArt = document.querySelector('.hero-art');
      if (heroArt && scrolled < 600) {
        heroArt.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
});

// Add ripple effect on card click
document.addEventListener('click', (e) => {
  const card = e.target.closest('.p-card, .cat, .t-card');
  if (card) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(46, 204, 113, 0.3);
      width: 100px;
      height: 100px;
      margin-left: -50px;
      margin-top: -50px;
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    
    const rect = card.getBoundingClientRect();
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }
});

// Ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    from {
      opacity: 1;
      transform: scale(0);
    }
    to {
      opacity: 0;
      transform: scale(4);
    }
  }
`;
document.head.appendChild(rippleStyle);

console.log('🎨 Framer Motion-style animations loaded!');
