# Rajan Aqua - Water Purifier Website

A modern, fully responsive single-page website for Rajan Aqua water purifier company, built with React and Material-UI.

## 🎯 Project Overview

Rajan Aqua is a professional frontend-only website showcasing 12 water purifier models with direct WhatsApp integration for customer inquiries. Users can browse products, view detailed specifications, and send WhatsApp messages without any backend requirements.

## ✨ Key Features

- **Clean, Professional UI** - Built with Material-UI for polished design
- **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- **Product Showcase** - 12 water purifier models displayed as interactive cards
- **WhatsApp Integration** - Direct WhatsApp messaging with pre-filled product details
- **Modal Details View** - Full product specifications in an elegant modal
- **Static Data** - All products stored in JavaScript file (no database needed)
- **Smooth Navigation** - Anchor-based scrolling between sections
- **Modern Styling** - Gradient backgrounds, hover effects, smooth transitions

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Navigation bar with company logo
│   ├── Hero.jsx             # Main banner section
│   ├── ProductCard.jsx      # Individual product card component
│   ├── ProductSection.jsx   # Product grid layout
│   ├── ProductModal.jsx     # Product details modal with WhatsApp button
│   ├── About.jsx            # Company information section
│   └── Footer.jsx           # Contact info and links
├── data/
│   ├── products.js          # 12 product models with details
│   └── constants.js         # Company info, navigation items
├── pages/
│   └── Home.jsx             # Main page combining all components
├── App.jsx                  # Root app component
└── main.jsx                 # Entry point
```

## 🛠️ Technology Stack

- **React** 18+ - UI library
- **Vite** - Modern build tool
- **Material-UI (MUI)** - Component library and styling
- **Emotion** - CSS-in-JS styling solution

## 📦 Product Catalog

12 water purifier models included:

1. Aqua Pure RO Basic - ₹8,499
2. Aqua Pure RO Premium - ₹12,999
3. UV Aqua Guard - ₹5,999
4. Aqua Combo Max - ₹15,499
5. Alkaline Water Pro - ₹18,999
6. Compact RO Mini - ₹6,999
7. Smart Aqua IQ - ₹22,499
8. Industrial RO 200L - ₹45,999
9. Portable RO Travel - ₹4,499
10. Aqua Pure Under Sink - ₹11,499
11. Copper+Zinc Guard - ₹9,999
12. Aqua Pure Elite - ₹28,999

## 🌐 Website Sections

### Header
- Company logo/name (Rajan Aqua)
- Navigation menu (Home, Products, About, Contact)
- Sticky navbar for easy access

### Hero Section
- Main heading: "Pure Water for Healthy Life"
- Subheading: "Best RO Water Purifiers in Chennai"
- CTA button to explore products

### Products Section
- Grid layout (4 columns on desktop, 2 on tablet, 1 on mobile)
- Product cards with image, name, description, price
- "Details" button to open modal

### Product Modal
- Full product image
- Complete description
- Feature tags
- Price display
- **"Chat on WhatsApp" button** - Opens WhatsApp with pre-filled message:
  ```
  Hi, I want this water purifier.
  Model: [Product Name]
  Price: [Product Price]
  Details: [Product Description]
  ```

### About Section
- Company introduction
- Experience and service quality details
- Why choose Rajan Aqua

### Contact Section / Footer
- WhatsApp: 7010777680
- Phone: +91 70107 77680
- Location: Chennai
- Quick navigation links
- Copyright information

## 🚀 Getting Started

### Installation

1. Navigate to the project directory:
   ```bash
   cd c:\Users\Murali\Desktop\aqua
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Open browser to: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This generates optimized files in the `dist/` folder.

## 🔧 Customization Guide

### Adding More Products

Edit `src/data/products.js` and add new product objects:

```javascript
{
  id: 13,
  modelName: "Your Model Name",
  description: "Description here",
  price: "₹XX,XXX",
  image: "https://image-url.jpg",
  features: ["Feature 1", "Feature 2", "Feature 3"],
}
```

### Changing Company Information

Edit `src/data/constants.js`:

```javascript
export const COMPANY_INFO = {
  name: "Your Company",
  whatsappNumber: "YOUR_NUMBER",
  phone: "+91 XXXXXXXXXX",
  location: "Your City",
  // ... more fields
};
```

### Updating Colors/Theme

Edit `src/App.jsx` theme configuration:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: "#YOUR_COLOR",
    },
  },
});
```

### Replacing Product Images

Replace Unsplash URLs in `src/data/products.js` with your own image URLs or local image paths.

## 📱 Responsive Design

- **Mobile (< 600px)**: Single column layout
- **Tablet (600px - 960px)**: Two column layout
- **Desktop (> 960px)**: Four column layout

All MUI components automatically adapt to screen size using breakpoints (xs, sm, md, lg).

## 💬 WhatsApp Integration

The WhatsApp integration uses the `wa.me` API:
- Opens WhatsApp Web on desktop
- Opens WhatsApp app on mobile
- Pre-fills message with product details
- No authentication required

Button function in `ProductModal.jsx`:
```javascript
const handleWhatsAppClick = () => {
  window.open(getWhatsAppUrl(), "_blank");
};
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🔐 Security Notes

- No backend API calls
- No database
- All data is static (visible in source)
- No sensitive information stored
- Safe for public deployment

## 🚀 Deployment

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Vercel auto-deploys on every push

### Option 2: Netlify
1. Push code to GitHub
2. Connect to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Option 3: Any Static Host
1. Run `npm run build`
2. Upload `dist/` folder contents to hosting
3. Configure server to redirect to `index.html` for SPA routing

## ✅ What's Included

✓ 12 water purifier products with realistic data
✓ Material-UI responsive components
✓ WhatsApp integration with pre-filled messages
✓ Product modal with full details
✓ Smooth scroll navigation
✓ Mobile-optimized design
✓ Professional color scheme
✓ Hover effects and transitions
✓ Contact information section
✓ About us section with company details

## 🔄 Future Enhancements (Optional)

- Product search and filtering
- Product comparison feature
- Customer testimonials section
- Image gallery for products
- Product specifications table
- Blog section
- Newsletter signup
- Product reviews

## 📞 Support

WhatsApp: 7010777680 | Location: Chennai

---

**Built with ❤️ using React, Vite, and Material-UI**
