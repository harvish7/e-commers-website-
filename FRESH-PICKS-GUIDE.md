# 🥬 Fresh Picks Section - Complete Guide

## Overview

The **"Our Fresh Picks"** section showcases 10 premium grocery items with enhanced animations, ratings, and interactive features.

## 📦 Features

### Visual Design
- **Square product images** (1:1 aspect ratio)
- **Category badges** with gradient backgrounds
- **Star ratings** with review counts
- **Price display** in prominent green color
- **Add to cart button** with shopping cart icon
- **Hover effects** - Lift, scale, and image zoom

### Animations
- **On Load**: Staggered fade-in with scale (100ms delay per card)
- **On Scroll**: Re-animates when scrolled into view
- **On Hover**: Lifts 10px, scales to 1.05, image zooms to 1.15 with 2° rotation
- **On Click**: Button shows checkmark and "Added" feedback for 1.2s

### Responsive Grid
- **Desktop (1024px+)**: 4 columns
- **Tablet (640px-1024px)**: 3 columns
- **Mobile (<640px)**: 2 columns

## 🎨 Product Data Structure

Each item in the `freshPicks` array has:

```javascript
{
  id: 101,                    // Unique identifier
  name: 'Organic Avocados',   // Product name
  category: 'Fruits',         // Category label
  price: 5.99,                // Price in dollars
  rating: 4.8,                // Rating (0-5)
  ratingCount: 342,           // Number of reviews
  img: 'https://...',         // Image URL
  badge: 'Organic'            // Badge text
}
```

## 📋 Current Products

1. **Organic Avocados** - Fruits, $5.99, 4.8★ (342 reviews) - Badge: Organic
2. **Fresh Strawberries** - Fruits, $6.49, 4.9★ (528 reviews) - Badge: Best Seller
3. **Baby Spinach** - Vegetables, $3.29, 4.7★ (215 reviews) - Badge: Fresh
4. **Cherry Tomatoes** - Vegetables, $4.79, 4.6★ (189 reviews) - Badge: Local
5. **Almond Milk** - Dairy, $4.99, 4.5★ (412 reviews) - Badge: Vegan
6. **Artisan Cheese** - Dairy, $8.99, 4.9★ (276 reviews) - Badge: Premium
7. **Multigrain Bread** - Bakery, $5.49, 4.7★ (334 reviews) - Badge: Healthy
8. **Organic Eggs** - Dairy, $6.99, 4.8★ (567 reviews) - Badge: Farm Fresh
9. **Mixed Berries** - Fruits, $7.99, 4.9★ (445 reviews) - Badge: Seasonal
10. **Quinoa Pack** - Grains, $9.49, 4.6★ (298 reviews) - Badge: Superfood

## 🎬 Animation Details

### Staggered Entry Animation
```javascript
// 100ms delay between each card
cards.forEach((card, index) => {
  setTimeout(() => {
    card.classList.add('animate-in');
  }, index * 100);
});
```

### Hover Animation (CSS)
```css
.fresh-card:hover {
  transform: translateY(-10px) scale(1.05);
  border-color: rgba(46,204,113,.35);
  box-shadow: 0 20px 40px rgba(0,0,0,.4);
}

.fresh-card:hover .fresh-img {
  transform: scale(1.15) rotate(2deg);
}
```

### Scroll-Triggered Animation
- Uses Intersection Observer
- Threshold: 10% visible
- Re-animates if not already animated
- 100ms stagger delay per card

## 🛒 Cart Integration

### Add to Cart Flow
1. User clicks "Add" button
2. Item is converted to cart format
3. Cart state updates
4. Button shows checkmark + "Added" text
5. After 1.2s, button resets to original state
6. Cart badge updates with new count

### Cart Item Format
```javascript
{
  id: item.id,
  title: item.name,
  unit: item.category,
  price: item.price,
  img: item.img,
  qty: 1
}
```

## 🎨 Styling Classes

| Class | Purpose |
|-------|---------|
| `.fresh-picks` | Section container |
| `.fresh-grid` | Product grid layout |
| `.fresh-card` | Individual product card |
| `.fresh-img-wrap` | Image container with overflow hidden |
| `.fresh-img` | Product image |
| `.fresh-badge` | Top-right badge (Organic, Premium, etc.) |
| `.fresh-body` | Card content area |
| `.fresh-category` | Category label (uppercase) |
| `.fresh-title` | Product name |
| `.fresh-rating` | Star rating + count container |
| `.stars-fresh` | Star icons (★★★★☆) |
| `.rating-count` | Review count text |
| `.fresh-foot` | Bottom section with price + button |
| `.fresh-price` | Price display |
| `.fresh-add` | Add to cart button |

## 🔧 Customization

### Add New Products
Edit `freshPicks` array in `script.js`:
```javascript
freshPicks.push({
  id: 111,
  name: 'Your Product',
  category: 'Category',
  price: 4.99,
  rating: 4.5,
  ratingCount: 100,
  img: 'https://your-image-url.jpg',
  badge: 'New'
});
```

### Change Animation Speed
In `script.js`, modify stagger delay:
```javascript
}, index * 100);  // Change 100 to your preferred delay (ms)
```

### Modify Hover Effect
In `styles.css`:
```css
.fresh-card:hover {
  transform: translateY(-10px) scale(1.05);
  /* Adjust values as needed */
}
```

### Change Grid Columns
In `styles.css`:
```css
.fresh-grid {
  grid-template-columns: repeat(4, 1fr);
  /* Change 4 to desired column count */
}
```

### Update Badge Styles
In `styles.css`:
```css
.fresh-badge {
  background: rgba(34,197,94,.95);
  /* Change color, padding, etc. */
}
```

## 📱 Responsive Behavior

### Desktop (1024px+)
- 4 columns
- Full hover effects
- Smooth animations

### Tablet (640px-1024px)
- 3 columns
- Touch-friendly tap targets
- Maintained animations

### Mobile (<640px)
- 2 columns
- Larger touch areas
- Optimized for small screens

## 🎯 Performance

- **Lazy Loading**: Images load on demand
- **Hardware Acceleration**: CSS transforms for 60fps
- **Efficient Observers**: Disconnect after animation
- **Optimized Stagger**: 100ms delay prevents overwhelming

## 🐛 Troubleshooting

**Cards not animating?**
- Check that `animations.js` loads after `script.js`
- Verify `freshGrid` element exists
- Check browser console for errors

**Images not loading?**
- Verify image URLs are accessible
- Check network tab in DevTools
- Ensure CORS allows image loading

**Hover not working?**
- Check CSS is loaded correctly
- Verify no conflicting styles
- Test in different browser

**Add button not working?**
- Check event listener is attached
- Verify cart functions are defined
- Check console for JavaScript errors

## 🎨 Design Tokens

```css
/* Colors */
--primary: #2ecc71          /* Green accent */
--text: #e6f2ec             /* Light text */
--muted: #98a2b3            /* Muted text */
--border: rgba(255,255,255,.08)  /* Card borders */

/* Spacing */
padding: 14px 16px          /* Card body */
gap: 18px                   /* Grid gap */

/* Timing */
transition: .3s             /* Hover transitions */
animation-delay: 100ms      /* Stagger delay */

/* Shadows */
box-shadow: 0 20px 40px rgba(0,0,0,.4)  /* Hover shadow */
```

## 📊 Animation Timing

| Element | Trigger | Duration | Delay | Easing |
|---------|---------|----------|-------|--------|
| Card Entry | Load | 0.7s | 100ms/card | cubic-bezier |
| Card Hover | Hover | 0.3s | 0ms | cubic-bezier |
| Image Zoom | Hover | 0.4s | 0ms | ease |
| Button Click | Click | 0.2s | 0ms | ease |
| Scroll Trigger | Scroll | 0.7s | 100ms/card | cubic-bezier |

## 🔗 Related Files

- **HTML**: `index.html` (lines 189-199)
- **CSS**: `styles.css` (lines 90-165)
- **JavaScript**: `script.js` (lines 10-117)
- **Animations**: `animations.js` (lines 75-88, 132-134)

## ✨ Best Practices

1. **Image Optimization**: Use WebP format, compress to <100KB
2. **Consistent Sizing**: All images should be square (1:1 ratio)
3. **Meaningful Badges**: Use badges to highlight key features
4. **Accurate Ratings**: Keep ratings and counts realistic
5. **Clear Pricing**: Always show 2 decimal places
6. **Accessible**: Include alt text for all images
7. **Performance**: Limit to 10-12 items for optimal load time

## 🎓 Learning Resources

- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [CSS Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)
- [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

---

**Created for Gromuse Grocery Shopping Website**  
Fresh Picks section is production-ready with full animation support!
