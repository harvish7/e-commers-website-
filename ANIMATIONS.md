# 🎨 Framer Motion-Style Animations Guide

This document explains all the smooth animations implemented in the Gromuse grocery shopping website.

## 📦 Technologies Used

- **Framer Motion CDN** (v11.0.8) - Loaded via script tag
- **CSS Animations** - Custom keyframes for smooth transitions
- **Intersection Observer API** - Scroll-triggered animations
- **RequestAnimationFrame** - Smooth parallax effects

## 🎬 Animation Features

> **📜 NEW**: Comprehensive scroll-triggered animations added! See [SCROLL-ANIMATIONS-GUIDE.md](SCROLL-ANIMATIONS-GUIDE.md) for details.

### 1. Hero Section Animations (On Page Load)

**Elements Animated:**
- **Pill Badge**: Fades in immediately
- **Heading (h1)**: Slides up with 100ms delay
- **Paragraph**: Slides up with 200ms delay  
- **Search Bar**: Slides up with 300ms delay
- **Trust Section**: Fades in with 400ms delay
- **Hero Art**: Slides in from right with 200ms delay

**Implementation:**
```javascript
// Automatically triggers on DOMContentLoaded
heroH1.classList.add('slide-up', 'delay-100');
```

### 2. Button Animations

**Primary Buttons:**
- **Hover**: Lifts up 2px with enhanced shadow + bounce animation
- **Active**: Returns to original position
- **Bounce Effect**: 6-stage bounce animation on hover

**CSS:**
```css
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 24px rgba(34,197,94,.35);
}
```

### 3. Product Cards

**On Load:**
- Each card fades in with staggered 80ms delay
- Slides up from 20px below
- Smooth cubic-bezier easing

**On Hover:**
- Lifts 8px and scales to 1.05
- Enhanced shadow (0 20px 40px)
- Image zooms to 1.1 scale
- Border color brightens

**On Click:**
- Ripple effect emanates from click point
- Green ripple expands and fades

**Implementation:**
```javascript
// Staggered animation
productCards.forEach((card, index) => {
  setTimeout(() => {
    card.classList.add('animate-in');
  }, index * 80);
});
```

### 4. Category Cards

**Scroll-Triggered:**
- Fade in when scrolled into view
- Slide up animation
- Staggered by 80ms per card

**On Hover:**
- Lifts 6px and scales to 1.02
- Image zooms to 1.05
- Enhanced shadow

### 5. Deals/Offer Section

**Scroll-Triggered:**
- **Left Column (Copy)**: Slides in from left
- **Right Column (Image)**: Slides in from right with 200ms delay
- Creates a "reveal from sides" effect

**Image Hover:**
- Scales to 1.05 and rotates 1 degree
- Smooth 400ms transition

### 6. Section Headers

**Scroll-Triggered:**
- Slide up animation when entering viewport
- Threshold: 10% visible
- Root margin: -50px from bottom

### 7. Testimonial Cards

**Scroll-Triggered:**
- Fade in with slide up
- Scale from 0.95 to 1.0
- Staggered by 150ms per card
- Creates a "wave" effect

### 8. Special Effects

#### Floating Animation
- **Hero Card**: Gentle 6s float cycle (±10px)
- **Floating Tags**: 4s float with staggered delays

#### Parallax Effect
- **Hero Art**: Moves at 0.3x scroll speed
- Only active in first 600px of scroll
- Uses requestAnimationFrame for smooth 60fps

#### Ripple Effect
- Triggers on any card click
- Green ripple (rgba(46, 204, 113, 0.3))
- Expands to 4x size over 600ms
- Auto-removes after animation

## 🎯 Animation Classes

### Utility Classes

```css
.fade-in         /* Fade in over 0.6s */
.slide-up        /* Slide up from 30px */
.slide-left      /* Slide from left (-40px) */
.slide-right     /* Slide from right (40px) */
.scale-in        /* Scale from 0.9 to 1.0 */
```

### Delay Classes

```css
.delay-100       /* 0.1s delay */
.delay-200       /* 0.2s delay */
.delay-300       /* 0.3s delay */
.delay-400       /* 0.4s delay */
.delay-500       /* 0.5s delay */
.delay-600       /* 0.6s delay */
.delay-700       /* 0.7s delay */
.delay-800       /* 0.8s delay */
```

## 📝 Custom Keyframes

```css
@keyframes fadeIn       /* Opacity 0 → 1 */
@keyframes slideUp      /* TranslateY(30px) → 0 */
@keyframes slideLeft    /* TranslateX(-40px) → 0 */
@keyframes slideRight   /* TranslateX(40px) → 0 */
@keyframes scaleIn      /* Scale(0.9) → 1 */
@keyframes bounce       /* 4-stage bounce effect */
@keyframes float        /* Gentle up/down motion */
@keyframes ripple       /* Expand and fade */
```

## 🔧 Customization

### Change Animation Speed

**In `styles.css`:**
```css
.p-card {
  transition: all .3s cubic-bezier(0.4, 0, 0.2, 1);
  /* Change .3s to your preferred duration */
}
```

### Change Stagger Delay

**In `animations.js`:**
```javascript
setTimeout(() => {
  card.classList.add('animate-in');
}, index * 80); // Change 80 to adjust stagger
```

### Disable Specific Animations

**Remove animation classes in `animations.js`:**
```javascript
// Comment out to disable hero animations
// heroH1.classList.add('slide-up', 'delay-100');
```

### Change Easing

**In `styles.css`:**
```css
transition: all .3s cubic-bezier(0.4, 0, 0.2, 1);
/* Try: ease, ease-in, ease-out, ease-in-out */
/* Or custom: cubic-bezier(x1, y1, x2, y2) */
```

## 🎨 Animation Timing

| Element | Trigger | Duration | Delay | Easing |
|---------|---------|----------|-------|--------|
| Hero Pill | Load | 0.6s | 0ms | ease |
| Hero H1 | Load | 0.8s | 100ms | ease |
| Hero P | Load | 0.8s | 200ms | ease |
| Search Bar | Load | 0.8s | 300ms | ease |
| Product Cards | Load | 0.3s | 80ms/card | cubic-bezier |
| Categories | Scroll | 0.6s | 80ms/card | ease |
| Deals | Scroll | 0.8s | 0-200ms | ease |
| Testimonials | Scroll | 0.7s | 150ms/card | ease |

## 🚀 Performance

- **Intersection Observer**: Only animates when elements are visible
- **RequestAnimationFrame**: Smooth 60fps parallax
- **CSS Transforms**: Hardware-accelerated animations
- **Will-change**: Optimized for transform/opacity changes
- **Debounced Scroll**: Prevents excessive calculations

## 🐛 Troubleshooting

**Animations not working?**
1. Check browser console for errors
2. Ensure `animations.js` loads after `script.js`
3. Verify Framer Motion CDN is accessible
4. Check that elements have correct classes

**Animations too fast/slow?**
- Adjust duration in CSS transition properties
- Modify stagger delays in `animations.js`

**Scroll animations not triggering?**
- Check Intersection Observer threshold (default: 0.1)
- Adjust rootMargin in `observerOptions`

## 📚 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [CSS Animations Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Cubic Bezier Generator](https://cubic-bezier.com/)

---

**Created for Gromuse Grocery Shopping Website**  
All animations are production-ready and optimized for performance.
