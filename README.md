# TanTransition

A modern React e-commerce demo app showcasing smooth route transitions using the native View Transitions API. Built with TypeScript, TailwindCSS, and modern React features.

## Features

- 🎨 **Smooth Transitions**: Leverages the native View Transitions API for buttery-smooth page navigation
- 🛍️ **E-Commerce Flow**: Complete shopping experience with product listing, detail pages, cart, and checkout
- 📱 **Responsive Design**: Mobile-first design that works beautifully on all screen sizes
- 🎯 **TypeScript**: Fully typed for better developer experience
- 🎨 **TailwindCSS**: Modern utility-first CSS framework for rapid UI development
- 🔄 **React Router**: Client-side routing with seamless integration with View Transitions
- 📦 **Mock Data**: Local JSON data for products - no backend required

## Tech Stack

- **React 18**: Latest React with hooks and modern features
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool and dev server
- **React Router**: Declarative routing for React
- **TailwindCSS**: Utility-first CSS framework
- **View Transitions API**: Native browser API for smooth page transitions

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Nesuarg/tanTransition.git
cd tanTransition
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable React components
│   ├── Header.tsx   # Navigation header with cart count
│   └── ProductCard.tsx  # Product card component
├── data/            # Mock data and stores
│   ├── products.ts  # Product catalog data
│   └── cart.ts      # Shopping cart store
├── pages/           # Page components
│   ├── Home.tsx     # Product listing page
│   ├── ProductDetail.tsx  # Individual product page
│   ├── Cart.tsx     # Shopping cart page
│   └── Checkout.tsx # Checkout page
├── styles/          # Global styles
│   └── globals.css  # TailwindCSS and View Transitions styles
├── utils/           # Utility functions
│   └── viewTransition.ts  # View Transitions helper
├── App.tsx          # Main app component with routing
└── main.tsx         # Application entry point
```

## View Transitions API

This project demonstrates the native View Transitions API for smooth page navigation. The implementation:

1. **Browser Support Detection**: Checks if the browser supports the View Transitions API
2. **Graceful Degradation**: Falls back to instant navigation in unsupported browsers
3. **Automatic Integration**: Automatically triggers transitions on route changes
4. **Customizable Animations**: CSS-based animations can be customized in `globals.css`

### Browser Support

The View Transitions API is currently supported in:
- Chrome 111+
- Edge 111+
- Opera 97+

For other browsers, the app provides instant navigation as a fallback.

## Features Showcase

### Product Listing
- Grid layout of products with images, names, prices, and categories
- Hover effects and smooth transitions
- Stock availability indicators

### Product Detail
- Full product information
- Add to cart functionality
- Visual feedback on actions
- Smooth back navigation

### Shopping Cart
- Item management (add, remove, update quantities)
- Real-time total calculations
- Persistent cart state
- Empty cart state

### Checkout
- Multi-step form with validation
- Order summary sidebar
- Simulated payment processing
- Success confirmation page

## Customization

### Adding Products

Edit `src/data/products.ts` to add or modify products:

```typescript
{
  id: 9,
  name: 'Your Product',
  description: 'Product description',
  price: 99.99,
  image: 'https://example.com/image.jpg',
  category: 'Category',
  inStock: true,
}
```

### Modifying Transitions

Customize transition animations in `src/styles/globals.css`:

```css
::view-transition-old(root) {
  animation: your-custom-animation 0.3s ease-in-out;
}
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or as a starting point for your own projects.

## Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Routing with [React Router](https://reactrouter.com/)
- Images from [Unsplash](https://unsplash.com/)

