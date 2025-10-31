import { BrowserRouter, Routes, Route, useNavigationType, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { ProductDetail } from './pages/ProductDetail'
import { Cart } from './pages/Cart'
import { Checkout } from './pages/Checkout'
import { useEffect, useRef } from 'react'
import './styles/globals.css'

// Hook to enable View Transitions for route changes
function useViewTransition() {
  const navigationType = useNavigationType()
  const location = useLocation()
  const prevLocationRef = useRef(location)

  useEffect(() => {
    // Only run transition if location actually changed
    if (prevLocationRef.current.pathname !== location.pathname) {
      // Check if View Transitions API is supported
      if ('startViewTransition' in document) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(document as any).startViewTransition(() => {
          // React Router will handle the navigation
          prevLocationRef.current = location
        })
      } else {
        prevLocationRef.current = location
      }
    }
  }, [location, navigationType])
}

function AppRoutes() {
  useViewTransition()
  
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
