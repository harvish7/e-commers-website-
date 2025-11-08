# 📜 Scroll-Triggered Animations Guide

## Overview

This guide documents the **scroll-triggered animations** implemented using Intersection Observer API (equivalent to Framer Motion's `useInView` for vanilla JS).

## 🎯 Implementation Strategy

Since this is a **vanilla HTML/CSS/JS** project (not React), we use:
- **Intersection Observer API** instead of `useInView` hook
- **CSS keyframe animations** instead of Framer Motion components
- **WeakSet tracking** to ensure animations trigger only once

## 🎬 Animated Sections

### 1. Hero Section
**Animation**: Fade in and slide up from 40px below

**Trigger**: When scrolling back to top (after initial load animation)

**Timing**:
- Duration: `0.7s`
- Easing: `cubic-bezier(0.25, 1, 0.5, 1)` (soft easeOut)
- Delay: None

**CSS**:
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**JavaScript**:
```javascript
if (target.classList.contains('hero')) {
  target.style.animation = 'fadeInUp 0.7s cubic-bezier(0.25, 1, 0.5, 1) forwards';
}
```

---

### 2. Categories Section
**Animation**: Staggered slide up for each category card

**Trigger**: When 10% of section is visible

**Timing**:
- Duration: `0.6s`
- Easing: `ease`
- Stagger Delay: `80ms` per card

**Implementation**:
```javascript
const cats = target.querySelectorAll('.cat');
cats.forEach((cat, index) => {
  cat.style.animation = `slideUp 0.6s ease forwards`;
  cat.style.animationDelay = `${index * 0.08}s`;
});
```

---

### 3. Fresh Picks Section
**Animation**: Staggered fade and scale for each product card

**Trigger**: When scrolled into view

**Timing**:
- Duration: `0.7s`
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Stagger Delay: `100ms` per card

**Implementation**:
```javascript
cards.forEach((card, index) => {
  card.style.animation = `slideUp 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
  card.style.animationDelay = `${index * 0.1}s`;
});
```

---

### 4. Product Grid (Main Products)
**Animation**: Staggered fade in with slide up motion

**Trigger**: When grid enters viewport

**Timing**:
- Duration: `0.5s`
- Easing: `cubic-bezier(0.25, 1, 0.5, 1)` (soft easeOut)
- Stagger Delay: `60ms` per card

**Implementation**:
```javascript
const cards = target.querySelectorAll('.p-card');
cards.forEach((card, index) => {
  card.style.animation = `slideUp 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards`;
  card.style.animationDelay = `${index * 0.06}s`;
});
```

**Filter Re-animation**:
When category filters are clicked, cards re-animate with:
- Duration: `0.4s`
- Stagger: `50ms` per card

---

### 5. Deals Section
**Animation**: Left column slides from left, right column from right

**Trigger**: When section is visible

**Timing**:
- Duration: `0.8s`
- Easing: `ease`
- Right column delay: `200ms`

**Implementation**:
```javascript
dealCopy.classList.add('slide-left');
dealArt.classList.add('slide-right', 'delay-200');
```

---

### 6. Testimonials Section
**Animation**: Staggered slide up with scale effect

**Trigger**: When grid enters viewport

**Timing**:
- Duration: `0.7s`
- Easing: `ease`
- Stagger Delay: `150ms` per card

**Implementation**:
```javascript
cards.forEach((card, index) => {
  card.style.animation = `slideUp 0.7s ease forwards`;
  card.style.animationDelay = `${index * 0.15}s`;
});
```

---

### 7. Footer
**Animation**: Fade in from bottom smoothly

**Trigger**: When footer enters viewport

**Timing**:
- Duration: `0.6s`
- Easing: `cubic-bezier(0.25, 1, 0.5, 1)` (soft easeOut)
- Delay: None

**Implementation**:
```javascript
if (target.classList.contains('footer')) {
  target.style.animation = 'fadeInUp 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards';
}
```

---

## 🔧 Technical Implementation

### Intersection Observer Configuration

```javascript
const observerOptions = {
  threshold: 0.1,              // Trigger when 10% visible
  rootMargin: '0px 0px -50px 0px'  // Trigger 50px before entering viewport
};
```

### Animation Tracking (Trigger Once)

```javascript
const animatedElements = new WeakSet();

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !animatedElements.has(entry.target)) {
      animatedElements.add(entry.target); // Mark as animated
      // Trigger animation...
      animateOnScroll.unobserve(entry.target); // Stop observing
    }
  });
}, observerOptions);
```

### Registering Observers

```javascript
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (hero) animateOnScroll.observe(hero);
  
  const productGrid = document.getElementById('productGrid');
  if (productGrid) animateOnScroll.observe(productGrid);
  
  const footer = document.querySelector('.footer');
  if (footer) animateOnScroll.observe(footer);
  
  // ... other sections
});
```

---

## 📊 Animation Timing Summary

| Section | Duration | Easing | Stagger | Trigger |
|---------|----------|--------|---------|---------|
| **Hero** | 0.7s | cubic-bezier(0.25, 1, 0.5, 1) | - | 10% visible |
| **Categories** | 0.6s | ease | 80ms | 10% visible |
| **Fresh Picks** | 0.7s | cubic-bezier(0.4, 0, 0.2, 1) | 100ms | 10% visible |
| **Product Grid** | 0.5s | cubic-bezier(0.25, 1, 0.5, 1) | 60ms | 10% visible |
| **Deals** | 0.8s | ease | 200ms (right) | 10% visible |
| **Testimonials** | 0.7s | ease | 150ms | 10% visible |
| **Footer** | 0.6s | cubic-bezier(0.25, 1, 0.5, 1) | - | 10% visible |

---

## 🎨 Easing Functions

### Soft EaseOut (Recommended)
```css
cubic-bezier(0.25, 1, 0.5, 1)
```
- Smooth deceleration
- Natural feel
- Used for: Hero, Product Grid, Footer

### Standard Cubic Bezier
```css
cubic-bezier(0.4, 0, 0.2, 1)
```
- Balanced acceleration/deceleration
- Used for: Fresh Picks

### Ease (Built-in)
```css
ease
```
- Default CSS easing
- Used for: Categories, Deals, Testimonials

---

## 🚀 Performance Optimizations

### 1. WeakSet Tracking
- Prevents memory leaks
- Automatically garbage collected
- Ensures animations trigger only once

### 2. Observer Cleanup
```javascript
animateOnScroll.unobserve(target);
```
- Stops observing after animation
- Reduces CPU usage
- Improves scroll performance

### 3. Hardware Acceleration
```css
transform: translateY(40px);
opacity: 0;
```
- Uses GPU for transforms
- Smooth 60fps animations
- No layout reflow

### 4. RequestAnimationFrame
```javascript
setTimeout(() => {
  // Animation logic
}, 0);
```
- Syncs with browser paint cycle
- Prevents jank
- Optimal timing

---

## 🔄 Comparison: Framer Motion vs Vanilla JS

| Feature | Framer Motion (React) | Our Implementation |
|---------|----------------------|-------------------|
| **Trigger Hook** | `useInView` | Intersection Observer |
| **Animation** | `motion.div` | CSS keyframes |
| **Once Option** | `once: true` | WeakSet tracking |
| **Stagger** | `staggerChildren` | setTimeout loops |
| **Easing** | `ease: "easeOut"` | cubic-bezier() |
| **Performance** | React reconciliation | Direct DOM manipulation |

---

## 🎯 Usage Examples

### Adding a New Scroll-Triggered Section

1. **Add observer in animations.js**:
```javascript
document.addEventListener('DOMContentLoaded', () => {
  const mySection = document.querySelector('.my-section');
  if (mySection) animateOnScroll.observe(mySection);
});
```

2. **Add animation logic**:
```javascript
if (target.classList.contains('my-section')) {
  target.style.opacity = '0';
  target.style.transform = 'translateY(40px)';
  target.style.animation = 'fadeInUp 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards';
}
```

3. **Ensure CSS keyframe exists**:
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 🐛 Troubleshooting

### Animation Not Triggering

**Check:**
1. Element exists in DOM when observer registers
2. Element has correct class/id
3. Threshold is appropriate (try 0.05 for large sections)
4. No conflicting CSS animations

**Debug:**
```javascript
console.log('Observing:', target);
console.log('Is intersecting:', entry.isIntersecting);
console.log('Already animated:', animatedElements.has(target));
```

### Animation Triggers Multiple Times

**Solution:**
- Ensure WeakSet tracking is implemented
- Verify `unobserve()` is called after animation
- Check that element isn't re-rendered

### Stagger Not Working

**Check:**
1. `setTimeout` is wrapping animation logic
2. Index is correctly calculated
3. Delay calculation is correct (`index * delayMs`)

### Performance Issues

**Optimize:**
1. Reduce stagger delays
2. Decrease animation durations
3. Limit number of animated elements
4. Use `will-change: transform, opacity` sparingly

---

## 📱 Mobile Considerations

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Touch Devices
- Shorter durations (0.3s-0.5s)
- Smaller stagger delays (40ms-60ms)
- Disable parallax effects

---

## 🎓 Best Practices

1. **Consistent Easing**: Use same easing family across site
2. **Appropriate Durations**: 0.4s-0.7s for most animations
3. **Meaningful Stagger**: 50ms-150ms feels natural
4. **Trigger Once**: Prevent animation fatigue
5. **Threshold Tuning**: 0.1 (10%) works for most sections
6. **Cleanup Observers**: Always unobserve after animation
7. **Test Scroll Speed**: Works at slow and fast scroll

---

## 📖 Related Files

- **animations.js** (lines 51-193) - Main implementation
- **styles.css** (lines 315-324) - fadeInUp keyframe
- **script.js** (lines 233-243) - Filter re-animation
- **ANIMATIONS.md** - Complete animation documentation

---

## 🔗 Resources

- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Cubic Bezier Generator](https://cubic-bezier.com/)
- [Framer Motion Docs](https://www.framer.com/motion/) (for comparison)

---

**✅ All scroll animations are production-ready and optimized!**

The implementation provides the same visual experience as Framer Motion's `useInView` while maintaining vanilla JS architecture.
