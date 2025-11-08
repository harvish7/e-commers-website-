# Checkout System Guide

## Overview
Complete checkout flow with customer information collection, payment options, and order printing functionality.

## Features Implemented

### 1. **3-Step Checkout Process**
   - **Step 1: Customer Details**
     - Full Name (required)
     - Phone Number (required)
     - Email (optional)
     - Delivery Address (required)
     - City (required)
     - Pincode (required)
   
   - **Step 2: Payment Method**
     - Cash on Delivery (COD)
     - Google Pay / UPI
     - Credit/Debit Card
   
   - **Step 3: Order Review**
     - Customer information summary
     - Selected payment method
     - Order items with images
     - Total amount calculation

### 2. **Order Confirmation**
   - Success animation with checkmark
   - Complete order details including:
     - Unique order number (GRO + timestamp)
     - Order date and time
     - Customer information
     - Delivery address
     - Payment method
     - Itemized list with quantities and prices
     - Subtotal, delivery charges, and total

### 3. **Print Functionality**
   - Print-optimized order receipt
   - Professional layout with company branding
   - All order and customer details
   - Support contact information
   - Clean print styles (removes unnecessary UI elements)

### 4. **User Experience**
   - Step indicator showing progress
   - Form validation for required fields
   - Back/forward navigation between steps
   - Smooth animations and transitions
   - Mobile-responsive design
   - Escape key to close modals
   - Cart automatically clears after order placement

## How to Use

### For Customers:
1. Add items to cart
2. Click "Proceed to Checkout"
3. Fill in delivery details
4. Select payment method
5. Review order
6. Place order
7. Print receipt (optional)

### Payment Options:
- **Cash on Delivery**: Pay when order is delivered
- **Google Pay/UPI**: Digital payment via UPI apps
- **Card**: Credit or Debit card payment

### Delivery Charges:
- Free delivery on orders ₹2000 and above
- ₹50 delivery charge for orders below ₹2000

## Technical Details

### Files Modified:
1. **index.html** - Added checkout modal and order confirmation HTML
2. **styles.css** - Added checkout styling and print media queries
3. **script.js** - Implemented checkout logic and order processing

### Key Functions:
- `updateCheckoutStep(step)` - Manages step navigation
- `generateOrderReview()` - Creates order summary
- `checkoutForm.submit` - Processes order and generates receipt
- Print functionality via `window.print()`

### Data Collected:
- Customer name, phone, email
- Delivery address, city, pincode
- Payment method preference
- Order items with quantities
- Order timestamp

## Customization

### To modify payment options:
Edit the payment options in `index.html` (lines 154-185)

### To change delivery charges:
Modify the delivery calculation in `script.js`:
```javascript
const delivery = subtotal >= 2000 ? 0 : 50;
```

### To customize order number format:
Edit the order number generation in `script.js`:
```javascript
const orderNumber = 'GRO' + Date.now().toString().slice(-8);
```

## Future Enhancements
- Email order confirmation
- SMS notifications
- Order tracking
- Payment gateway integration
- Order history
- Save delivery addresses
- Multiple delivery addresses
- Schedule delivery time

## Support
For any issues or questions, refer to the main README.md or contact support.
