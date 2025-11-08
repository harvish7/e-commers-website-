# 🎨 Hover & Color Transition Effects Guide

## Overview

This guide documents all the **subtle hover and color transition effects** implemented across the Gromuse grocery website. All effects use consistent timing (0.2s-0.3s) with `ease-out` easing for a premium, elegant feel.

## 🎯 Design Philosophy

- **Minimal & Elegant**: Subtle movements, not flashy
- **Consistent Timing**: 0.2s for quick interactions, 0.3s for larger elements
- **Soft Easing**: `ease-out` for natural deceleration
- **Premium Feel**: Glows, shadows, and smooth color shifts
- **Accessible**: Clear visual feedback without overwhelming motion

---

## 🔘 Buttons

### Primary Buttons (`.btn-primary`)

**Default State:**
- Green gradient background
- Soft shadow

**Hover State:**
- ✅ Background: Darker green gradient (`#16a34a` → `#0f8a3d`)
- ✅ Transform: `translateY(-2px) scale(1.03)`
- ✅ Shadow: Enhanced glow (`rgba(34,197,94,.4)`)
- ✅ Duration: `0.2s`
- ✅ Easing: `ease-out`

**Active State:**
- Returns to original position with scale

**CSS:**
```css
.btn-primary:hover {
  background: linear-gradient(180deg, var(--primary-700), #0f8a3d);
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 14px 24px rgba(34,197,94,.4);
}
```

---

### Secondary Buttons (`.btn-secondary`)

**Hover State:**
- ✅ Background: Lighter (`rgba(255,255,255,.15)`)
- ✅ Color: Pure white
- ✅ Transform: `translateY(-2px) scale(1.03)`
- ✅ Border: Brighter (`rgba(255,255,255,.2)`)

---

## 🛒 Product Cards (`.p-card`)

### Card Container

**Hover State:**
- ✅ Transform: `translateY(-8px) scale(1.05)`
- ✅ Border: Green glow (`rgba(46,204,113,.3)`)
- ✅ Shadow: Enhanced depth + green outline
- ✅ Background: Slightly lighter
- ✅ Duration: `0.3s ease-out`

### Product Image

**Hover State:**
- ✅ Transform: `scale(1.05)`
- ✅ Duration: `0.3s ease-out`
- ✅ Smooth zoom effect

### Product Title

**Hover State:**
- ✅ Color: Pure white (`#fff`)
- ✅ Duration: `0.2s ease-out`

### Product Meta (Unit/Category)

**Hover State:**
- ✅ Color: Lighter gray (`#c5d0dc`)
- ✅ Duration: `0.2s ease-out`

**CSS:**
```css
.p-card:hover {
  transform: translateY(-8px) scale(1.05);
  border-color: rgba(46,204,113,.3);
  box-shadow: 0 20px 40px rgba(0,0,0,.4), 0 0 0 1px rgba(46,204,113,.2);
  background: rgba(255,255,255,.06);
}

.p-card:hover .p-media img {
  transform: scale(1.05);
}

.p-card:hover .p-title {
  color: #fff;
}
```

---

## 🥬 Fresh Picks Cards (`.fresh-card`)

### Card Container

**Hover State:**
- ✅ Transform: `translateY(-10px) scale(1.05)`
- ✅ Border: Green glow
- ✅ Shadow: Triple-layer (depth + outline + glow)
- ✅ Background: Lighter

### Image

**Hover State:**
- ✅ Transform: `scale(1.05)` (subtle, not rotated)
- ✅ Duration: `0.3s ease-out`

### Category Label

**Hover State:**
- ✅ Color: Bright green (`#3eff8b`)

### Title

**Hover State:**
- ✅ Color: Pure white

### Star Rating

**Hover State:**
- ✅ Color: Brighter yellow (`#fcd34d`)

### Rating Count

**Hover State:**
- ✅ Color: Lighter gray

### Price

**Hover State:**
- ✅ Color: Bright green (`#3eff8b`)
- ✅ Transform: `scale(1.05)`

### Add Button

**Hover State:**
- ✅ Background: Darker gradient
- ✅ Color: Pure white
- ✅ Transform: `scale(1.03)`
- ✅ Shadow: Enhanced glow
- ✅ Border: Brighter green

**CSS:**
```css
.fresh-card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 20px 40px rgba(0,0,0,.5), 
              0 0 0 1px rgba(46,204,113,.3), 
              0 0 20px rgba(46,204,113,.15);
}

.fresh-card:hover .fresh-price {
  color: #3eff8b;
  transform: scale(1.05);
}
```

---

## 📂 Category Cards (`.cat`)

**Hover State:**
- ✅ Transform: `translateY(-6px) scale(1.05)`
- ✅ Border: Green tint
- ✅ Shadow: Enhanced with green outline
- ✅ Background: Lighter
- ✅ Image: `scale(1.05)`
- ✅ Text: Green color

**CSS:**
```css
.cat:hover {
  transform: translateY(-6px) scale(1.05);
  border-color: rgba(46,204,113,.25);
  box-shadow: 0 12px 24px rgba(0,0,0,.35), 0 0 0 1px rgba(46,204,113,.15);
  background: rgba(255,255,255,.06);
}

.cat:hover span {
  color: var(--primary);
}
```

---

## 🔗 Navigation Links (`.nav a`)

**Hover State:**
- ✅ Color: Green (`var(--primary)`)
- ✅ Background: Subtle green tint
- ✅ Underline: Animated from center (scaleX)
- ✅ Duration: `0.3s ease-out`

**Underline Animation:**
```css
.nav a::after {
  content: '';
  position: absolute;
  bottom: 2px;
  height: 2px;
  background: var(--primary);
  transform: scaleX(0);
  transition: transform .3s ease-out;
}

.nav a:hover::after {
  transform: scaleX(1);
}
```

---

## 🔍 Header Buttons

### Search Button (`.icon-btn`)

**Hover State:**
- ✅ Border: Green
- ✅ Background: Green tint
- ✅ Color: Green
- ✅ Transform: `scale(1.03)`

### Cart Button (`.cart-btn`)

**Hover State:**
- ✅ Border: Green
- ✅ Background: Green tint
- ✅ Transform: `scale(1.03)`
- ✅ Badge: `scale(1.1)` + brighter green

**CSS:**
```css
.cart-btn:hover .badge {
  transform: scale(1.1);
  background: var(--primary);
}
```

---

## 💬 Testimonial Cards (`.t-card`)

**Hover State:**
- ✅ Transform: `translateY(-4px) scale(1.02)`
- ✅ Border: Green tint
- ✅ Background: Lighter
- ✅ Shadow: Enhanced depth
- ✅ Text: Pure white
- ✅ Avatar: `scale(1.1)`
- ✅ Name: Green color

**CSS:**
```css
.t-card:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: rgba(46,204,113,.2);
  box-shadow: 0 12px 24px rgba(0,0,0,.3);
}

.t-card:hover .t-user img {
  transform: scale(1.1);
}

.t-card:hover .t-user strong {
  color: var(--primary);
}
```

---

## 🔗 Section Links (`.link`)

**Hover State:**
- ✅ Color: Bright green (`#3eff8b`)
- ✅ Underline: Animated from left (scaleX)
- ✅ Duration: `0.3s ease-out`

**CSS:**
```css
.link::after {
  height: 1px;
  background: var(--primary);
  transform: scaleX(0);
  transition: transform .3s ease-out;
}

.link:hover::after {
  transform: scaleX(1);
}
```

---

## 📱 Footer Elements

### Footer Links

**Hover State:**
- ✅ Color: Green
- ✅ Transform: `translateX(4px)` (slide right)
- ✅ Duration: `0.2s ease-out`

### App Store Buttons (`.store`)

**Hover State:**
- ✅ Background: Green tint
- ✅ Border: Green
- ✅ Transform: `scale(1.03)`

### Footer Bottom Links

**Hover State:**
- ✅ Color: Green
- ✅ Duration: `0.2s ease-out`

---

## 🎨 Color Palette

### Hover Colors

| Element | Default | Hover |
|---------|---------|-------|
| Primary Text | `#e6f2ec` | `#fff` (pure white) |
| Muted Text | `#98a2b3` | `#c5d0dc` (lighter) |
| Primary Green | `#2ecc71` | `#3eff8b` (brighter) |
| Category Label | `#2ecc71` | `#3eff8b` |
| Star Rating | `#fbbf24` | `#fcd34d` (brighter) |

### Shadow & Glow Effects

```css
/* Standard shadow */
box-shadow: 0 20px 40px rgba(0,0,0,.4);

/* With green outline */
box-shadow: 0 20px 40px rgba(0,0,0,.4), 
            0 0 0 1px rgba(46,204,113,.2);

/* With green glow */
box-shadow: 0 20px 40px rgba(0,0,0,.5), 
            0 0 0 1px rgba(46,204,113,.3), 
            0 0 20px rgba(46,204,113,.15);
```

---

## ⏱️ Timing Standards

| Interaction Type | Duration | Easing | Use Case |
|-----------------|----------|--------|----------|
| **Quick** | 0.2s | ease-out | Buttons, text colors, small elements |
| **Standard** | 0.3s | ease-out | Cards, images, most interactions |
| **Slow** | 0.4s | ease-out | Large images, complex animations |

---

## 🎯 Transform Patterns

### Lift & Scale
```css
/* Small elements */
transform: translateY(-2px) scale(1.03);

/* Medium elements */
transform: translateY(-4px) scale(1.02);

/* Large elements (cards) */
transform: translateY(-8px) scale(1.05);
```

### Image Zoom
```css
/* Subtle zoom */
transform: scale(1.05);

/* Standard zoom */
transform: scale(1.1);

/* With rotation (special cases) */
transform: scale(1.05) rotate(1deg);
```

### Slide Animations
```css
/* Slide right */
transform: translateX(4px);

/* Slide up */
transform: translateY(-2px);
```

---

## 🎨 Underline Animations

### Expand from Center
```css
.element::after {
  transform: scaleX(0);
  transform-origin: center;
}
.element:hover::after {
  transform: scaleX(1);
}
```

### Expand from Left
```css
.element::after {
  transform: scaleX(0);
  transform-origin: left;
}
```

---

## 🔧 Implementation Checklist

- ✅ All buttons have scale + lift on hover
- ✅ All cards have lift + shadow glow
- ✅ All images zoom on parent hover
- ✅ All text shifts to richer tones
- ✅ All links have underline animation
- ✅ All transitions use `ease-out`
- ✅ All durations are 0.2s-0.3s
- ✅ Green accent color used consistently
- ✅ Shadows enhanced with green glow
- ✅ Transform patterns consistent

---

## 📱 Mobile Considerations

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    transition-duration: 0.01ms !important;
  }
}
```

### Touch Devices
- Hover effects still visible on tap
- No sticky hover states
- Quick transitions (0.2s max)

---

## 🎓 Best Practices

1. **Consistent Easing**: Always use `ease-out` for natural deceleration
2. **Appropriate Duration**: 0.2s for quick, 0.3s for standard
3. **Subtle Scale**: 1.03-1.05 for premium feel
4. **Green Accents**: Use primary green for hover states
5. **Shadow Layers**: Combine depth + outline + glow
6. **Text Contrast**: Shift to pure white on hover
7. **Transform Origin**: Center for scale, left for underlines
8. **Transition All**: Use `transition: all` for comprehensive coverage

---

## 🐛 Troubleshooting

**Hover not working?**
- Check `transition` property is set
- Verify `:hover` selector specificity
- Ensure element is not disabled

**Jerky animations?**
- Use `transform` instead of `top`/`left`
- Add `will-change: transform` for heavy animations
- Check for conflicting transitions

**Colors not changing?**
- Verify color values are correct
- Check parent element isn't overriding
- Ensure sufficient contrast

---

## 📖 Related Files

- **styles.css** - All hover effect implementations
- **ANIMATIONS.md** - General animation guide
- **SCROLL-ANIMATIONS-GUIDE.md** - Scroll-triggered animations

---

**✨ All hover effects are production-ready and provide a premium, elegant user experience!**

The implementation follows modern web design patterns with consistent timing, soft easing, and subtle motion that feels refined rather than flashy.
