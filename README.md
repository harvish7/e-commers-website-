# 🥬 Gromuse - Grocery Shopping Website

A modern, fully-animated grocery shopping website with smooth Framer Motion-style animations, interactive cart, and responsive design.

## ✨ Features

### 🎨 Smooth Animations
- **Hero Section**: Fade in, slide up animations with staggered delays
- **Product Cards**: Staggered fade-in on load, lift & scale on hover
- **Categories**: Scroll-triggered animations with stagger effect
- **Deals Section**: Left-to-right reveal animation
- **Buttons**: Bounce animation on hover
- **Special Effects**: Floating animations, parallax scrolling, ripple effects

### 🛒 Shopping Features
- **Product Grid**: Filterable by category (Fruits, Vegetables, Dairy, Snacks, etc.)
- **Search**: Live search with overlay and instant results
- **Cart Drawer**: Slide-in cart with quantity controls
- **Cart Management**: Add, remove, adjust quantities
- **Auto-calculated Totals**: Subtotal, delivery fee (free over $25), total
- **Empty State**: Beautiful empty cart illustration

### 📱 Responsive Design
- **Mobile Menu**: Hamburger menu with slide-in navigation
- **Adaptive Grids**: 6→3→2 columns on desktop→tablet→mobile
- **Touch-Friendly**: Large tap targets, smooth interactions
- **Mobile-First**: Optimized for all screen sizes

### 🎯 Interactive Elements
- **Category Filters**: Click chips to filter products
- **Category Cards**: Click to jump to filtered products
- **Search Overlay**: Full-screen search with live results
- **Hover Effects**: Enhanced shadows, lifts, and scales
- **Ripple Effect**: Click feedback on all cards

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in your browser
2. Browse products, add to cart, and explore animations
3. Try the search overlay (search icon in header)
4. Open cart drawer (cart icon with badge)
5. On mobile, use hamburger menu for navigation

### File Structure
```
d:/yo/
├── index.html              # Main page
├── styles.css              # All styles and animations
├── script.js               # Core functionality (cart, filters, search)
├── animations.js           # Framer Motion-style animations
├── animation-demo.html     # Animation showcase page
├── ANIMATIONS.md           # Complete animation documentation
├── README.md               # This file
└── assets/
    └── README.txt          # Asset folder instructions
```

## 🎨 Animation System

### On Page Load
- Hero heading slides up with fade
- Search bar animates in
- Product cards stagger in (80ms delay each)
- Hero art slides from right

### On Scroll
- Categories fade in when visible
- Deals section reveals from left/right
- Testimonials cascade in
- Section headers slide up

### On Hover
- Cards lift 8px and scale to 1.05
- Images zoom to 1.1
- Buttons bounce and lift
- Enhanced shadows appear

### On Click
- Ripple effect emanates from click point
- Smooth state transitions
- Cart drawer slides in

**See [ANIMATIONS.md](ANIMATIONS.md) for complete documentation**

## 🛠️ Customization

### Change Brand Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary: #2ecc71;      /* Main green */
  --primary-600: #22c55e;  /* Lighter green */
  --primary-700: #16a34a;  /* Darker green */
  --bg: #0b0f0e;           /* Background */
  --panel: #111614;        /* Card background */
  --text: #e6f2ec;         /* Text color */
  --muted: #98a2b3;        /* Muted text */
}
```

### Add Products
Edit the `products` array in `script.js`:
```javascript
const products = [
  {
    id: 9,
    title: 'Your Product',
    cat: 'fruits',
    unit: '1kg',
    price: 5.99,
    img: 'https://your-image-url.jpg',
    tag: 'New'
  },
  // ... more products
];
```

### Modify Animations
Edit timing in `animations.js`:
```javascript
// Change stagger delay (default: 80ms)
setTimeout(() => {
  card.classList.add('animate-in');
}, index * 80);

// Change animation duration in styles.css
.p-card {
  transition: all .3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Change Delivery Threshold
Edit in `script.js` line 74:
```javascript
const delivery = subtotal >= 25 ? 0 : 4.99;
// Change 25 to your threshold
```

## 📦 Dependencies

- **Framer Motion CDN** (v11.0.8) - For animation inspiration
- **Google Fonts** - Poppins font family
- **Unsplash Images** - Placeholder product images

All dependencies are loaded via CDN - no npm install required!

## 🎯 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🌟 Key Technologies

- **Vanilla JavaScript** - No frameworks, pure JS
- **CSS Grid & Flexbox** - Modern layout system
- **CSS Animations** - Hardware-accelerated transforms
- **Intersection Observer** - Scroll-triggered animations
- **RequestAnimationFrame** - Smooth 60fps parallax
- **CSS Custom Properties** - Easy theming

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+ (6 category columns, 4 product columns)
- **Tablet**: 640px-1024px (3 category columns, 3 product columns)
- **Mobile**: <640px (2 category columns, 2 product columns)

## 🎨 Design Features

- **Dark Theme**: Modern dark UI with green accents
- **Glassmorphism**: Frosted glass effects on overlays
- **Soft Shadows**: Layered shadows for depth
- **Rounded Corners**: 12-18px border radius throughout
- **Gradient Buttons**: Subtle gradients on primary actions
- **Backdrop Blur**: Blurred backgrounds on modals

## 🚀 Performance

- **Lazy Animations**: Only animate visible elements
- **Hardware Acceleration**: CSS transforms for smooth 60fps
- **Debounced Scroll**: Optimized parallax calculations
- **Minimal Repaints**: Transform/opacity only
- **Efficient Observers**: Auto-disconnect after animation

## 📖 Documentation

- **[ANIMATIONS.md](ANIMATIONS.md)** - Complete animation guide
- **[animation-demo.html](animation-demo.html)** - Live animation showcase
- **Inline Comments** - Code is well-documented

## 🎓 Learning Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Cubic Bezier Generator](https://cubic-bezier.com/)

## 🐛 Troubleshooting

**Animations not working?**
- Check browser console for errors
- Ensure `animations.js` loads after `script.js`
- Verify internet connection (CDN dependencies)

**Cart not updating?**
- Check that `cartCount` and `cartItemCount` elements exist
- Verify product IDs are unique

**Mobile menu not appearing?**
- Resize browser to <640px width
- Check that `menuBtn` element exists

## 📄 License

Free to use for personal and commercial projects.

## 🤝 Contributing

Feel free to fork, modify, and enhance! Some ideas:
- Add user authentication
- Implement real payment gateway
- Add product detail modals
- Create wishlist feature
- Add product reviews
- Implement real-time inventory

## 📞 Support

For questions or issues:
1. Check [ANIMATIONS.md](ANIMATIONS.md) for animation help
2. Review inline code comments
3. Test in [animation-demo.html](animation-demo.html)

---

**Built with ❤️ using Vanilla JavaScript, CSS Animations, and Framer Motion inspiration**

🌟 **Star this project if you found it helpful!**
