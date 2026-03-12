# Furnex - Premium Furniture Store

A modern, responsive furniture e-commerce website built with HTML, Tailwind CSS, and JavaScript.

## Features

- **Modern Design**: Clean 2026-style interface with red and yellow brand colors
- **66 Premium Products**: Comprehensive catalog with great value pricing
- **Product Categories**: Sofas, Chairs, Tables, Beds, Storage, Office, and Outdoor furniture
- **Smart Pagination**: Easy navigation through products (12 items per page)
- **Shopping Cart**: Add, remove, and manage items with quantity controls
- **WhatsApp Checkout**: Direct ordering via WhatsApp integration
- **Responsive Design**: Fully mobile-friendly layout
- **Smooth Animations**: Modern transitions and hover effects
- **Category Filtering**: Instantly filter products by category

## Technologies Used

- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Boxicons for icons
- Unsplash for product images

## Setup

1. Clone or download this repository
2. Open `index.html` in your web browser
3. No build process required - runs directly in the browser

## WhatsApp Integration

Orders are sent directly to WhatsApp number: **07072132898**

The checkout system automatically formats the order details and opens WhatsApp with a pre-filled message.

## Project Structure

```
Furniture-Website-main/
├── index.html          # Main HTML file with Tailwind CSS
├── App.js              # JavaScript for functionality
├── README.md           # Project documentation
└── img/                # Image assets (legacy - now using Unsplash)
```

## Customization

### Change Brand Colors
Edit the Tailwind config in `index.html`:
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#DC2626',    // Red
                secondary: '#FBBF24',  // Yellow
            }
        }
    }
}
```

### Change WhatsApp Number
Edit the phone number in `App.js`:
```javascript
const phoneNumber = '2347072132898'; // Format: country code + number
```

### Add More Products
Add products to the `products` array in `App.js`:
```javascript
{ 
    id: 51, 
    name: "Product Name", 
    category: "sofas", 
    price: 999, 
    image: "image-url", 
    rating: 4.5 
}
```

## Categories

- **Sofas**: 12 products (from $549 to $1,799)
- **Chairs**: 15 products (from $149 to $899)
- **Tables**: 13 products (from $129 to $999)
- **Beds**: 10 products (from $649 to $1,899)
- **Storage**: 8 products (from $149 to $899)
- **Office**: 4 products (from $299 to $899)
- **Outdoor**: 4 products (from $249 to $1,299)

**Total: 66 Premium Products**

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Free to use for personal and commercial projects.

## Contact

For orders and inquiries:
- Phone: 07072132898
- WhatsApp: Direct checkout integration

---

Built with ❤️ by Furnex Team - 2026
