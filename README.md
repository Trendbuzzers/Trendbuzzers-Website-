# TrendBuzzers PDF Marketplace

A modern, minimal PDF marketplace built for Gen Z professionals. Sell digital PDF products on AI tools, productivity, and knowledge resources.

## 🚀 Features

- **Clean, Minimal Design** - Professional UI with teal accent color
- **Responsive** - Mobile-first design that works on all devices
- **Shopping Cart** - Add products and manage cart
- **Secure Checkout** - Razorpay payment integration
- **User Authentication** - Login/signup system
- **User Dashboard** - Access purchased PDFs and view history
- **Scalable** - Easy to add more products

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Razorpay account (for payment processing)

## 🛠️ Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd pdf-marketplace
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Razorpay credentials:
   - Get your keys from [Razorpay Dashboard](https://dashboard.razorpay.com/)
   - Use test keys for development

4. **Update Razorpay key in checkout.js:**
   Open `js/checkout.js` and replace the placeholder key:
   ```javascript
   const RAZORPAY_KEY = 'your_razorpay_key_id';
   ```

## 🏃 Running the Application

### Development Mode

Start the Vite development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
pdf-marketplace/
├── index.html              # Homepage
├── product.html            # Product detail page
├── cart.html              # Shopping cart
├── checkout.html          # Checkout with payment
├── login.html             # Login/Signup
├── dashboard.html         # User dashboard
├── css/
│   ├── styles.css         # Main design system
│   ├── product.css        # Product page styles
│   ├── cart.css           # Cart page styles
│   ├── checkout.css       # Checkout styles
│   ├── auth.css           # Auth page styles
│   └── dashboard.css      # Dashboard styles
├── js/
│   ├── main.js            # Main entry point
│   ├── carousel.js        # Banner carousel
│   ├── cart.js            # Cart management
│   ├── products.js        # Product data & rendering
│   ├── product-detail.js  # Product detail page
│   ├── cart-page.js       # Cart page logic
│   ├── checkout.js        # Payment integration
│   ├── auth.js            # Authentication
│   └── dashboard.js       # Dashboard logic
├── assets/
│   └── logo-placeholder.svg  # Logo (replace with yours)
└── package.json
```

## 🎨 Design System

### Color Palette
- **Background:** `#FAFAFA`
- **Surface:** `#FFFFFF`
- **Text Primary:** `#1A1A1A`
- **Text Secondary:** `#6B6B6B`
- **Accent (Teal):** `#14B8A6`

### Typography
- **Font Family:** Inter (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

## 🔐 Adding Your Logo

Replace the placeholder logo at `assets/logo-placeholder.svg` with your actual TrendBuzzers logo. The logo should be:
- SVG format (recommended) or PNG
- Approximately 200x60px
- Transparent background

## 📦 Adding More Products

Edit `js/products.js` and add products to the array:

```javascript
{
  id: 2,
  title: 'Your Product Title',
  description: 'Product description',
  price: 599,
  icon: '📚',
  benefits: [
    'Benefit 1',
    'Benefit 2',
    'Benefit 3'
  ]
}
```

## 💳 Payment Testing

Use Razorpay test cards:
- **Card Number:** 4111 1111 1111 1111
- **CVV:** Any 3 digits
- **Expiry:** Any future date

## 🚀 Deployment

### Netlify / Vercel

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Set environment variables in hosting platform

### Custom Server

1. Build: `npm run build`
2. Serve the `dist` folder with any static file server
3. Ensure environment variables are set

## 📝 License

© 2024 TrendBuzzers. All rights reserved.

## 🆘 Support

For support, email support@trendbuzzers.com

---

Built with ❤️ using Vite + Vanilla JavaScript
