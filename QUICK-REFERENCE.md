# 🎨 Animation Quick Reference Card

## 🚀 Animation Classes

| Class | Effect | Duration | Use Case |
|-------|--------|----------|----------|
| `.fade-in` | Opacity 0→1 | 0.6s | Subtle reveals |
| `.slide-up` | Move up 30px | 0.8s | Hero elements |
| `.slide-left` | Move from right | 0.8s | Left column content |
| `.slide-right` | Move from left | 0.8s | Right column content |
| `.scale-in` | Scale 0.9→1.0 | 0.6s | Cards, modals |

## ⏱️ Delay Classes

```css
.delay-100  /* 0.1s */
.delay-200  /* 0.2s */
.delay-300  /* 0.3s */
.delay-400  /* 0.4s */
.delay-500  /* 0.5s */
.delay-600  /* 0.6s */
.delay-700  /* 0.7s */
.delay-800  /* 0.8s */
```

## 🎯 Usage Examples

### Hero Section
```javascript
heroH1.classList.add('slide-up', 'delay-100');
heroP.classList.add('slide-up', 'delay-200');
```

### Staggered Cards
```javascript
cards.forEach((card, index) => {
  setTimeout(() => {
    card.classList.add('animate-in');
  }, index * 80);
});
```

### Scroll-Triggered
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('slide-up');
    }
  });
});
```

## 🎨 CSS Hover Effects

### Product Cards
```css
.p-card:hover {
  transform: translateY(-8px) scale(1.05);
  box-shadow: 0 20px 40px rgba(0,0,0,.4);
}
```

### Buttons
```css
.btn-primary:hover {
  transform: translateY(-2px);
  animation: bounce 0.6s ease;
}
```

### Categories
```css
.cat:hover {
  transform: translateY(-6px) scale(1.02);
}
```

## 📊 Animation Timing

| Element | Trigger | Delay | Duration |
|---------|---------|-------|----------|
| Hero H1 | Load | 100ms | 800ms |
| Hero P | Load | 200ms | 800ms |
| Search | Load | 300ms | 800ms |
| Products | Load | 80ms/card | 300ms |
| Categories | Scroll | 80ms/card | 600ms |
| Deals | Scroll | 0-200ms | 800ms |
| Testimonials | Scroll | 150ms/card | 700ms |

## 🔧 Quick Customization

### Change Speed
```css
/* In styles.css */
.p-card {
  transition: all .3s ease;
  /* Change .3s to .5s for slower */
}
```

### Change Stagger
```javascript
// In animations.js
index * 80  // Change to 120 for slower stagger
```

### Change Easing
```css
cubic-bezier(0.4, 0, 0.2, 1)  /* Default */
ease-in-out                    /* Smooth */
ease-out                       /* Fast start */
cubic-bezier(0.68, -0.55, 0.265, 1.55)  /* Bounce */
```

## 🎬 Special Effects

### Floating
```css
animation: float 6s ease-in-out infinite;
```

### Parallax
```javascript
element.style.transform = `translateY(${scrolled * 0.3}px)`;
```

### Ripple
```javascript
// Auto-triggered on card click
// See animations.js for implementation
```

## 🎯 Intersection Observer Config

```javascript
const observerOptions = {
  threshold: 0.1,           // 10% visible
  rootMargin: '0px 0px -50px 0px'  // Trigger 50px early
};
```

## 📱 Mobile Considerations

- Reduce motion on mobile: `prefers-reduced-motion`
- Shorter durations: 200-300ms instead of 600-800ms
- Fewer stagger delays
- Disable parallax on touch devices

## 🎨 Color Variables

```css
--primary: #2ecc71;
--primary-600: #22c55e;
--primary-700: #16a34a;
--ring: rgba(46, 204, 113, 0.35);
```

## 🚀 Performance Tips

✅ Use `transform` and `opacity` only  
✅ Add `will-change: transform` for heavy animations  
✅ Use `requestAnimationFrame` for scroll effects  
✅ Disconnect observers after animation  
✅ Debounce scroll handlers  

❌ Avoid animating `width`, `height`, `top`, `left`  
❌ Don't animate too many elements at once  
❌ Avoid long animation chains  

## 📖 Files Reference

- **styles.css** - Animation classes & keyframes
- **animations.js** - JavaScript animation logic
- **script.js** - Core app functionality
- **ANIMATIONS.md** - Full documentation

---

**Quick Tip**: Test animations in `animation-demo.html` before implementing!
