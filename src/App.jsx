import React, { useEffect, useState, useCallback } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import MoodScan from './pages/MoodScan'
import Recommended from './pages/Recommended'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import Layout from './components/Layout'

function RequireAuth({ children }){
  const logged = localStorage.getItem('loggedIn') === 'true'
  const location = useLocation()
  if (!logged) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export default function App(){
  const [bg, setBg] = useState(null)
  // map nav keys to placeholder background images
  const bgMap = {
    home: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=2000&q=90&auto=format&fit=crop',
    'mood-scan': 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=2000&q=90&auto=format&fit=crop',
    recommended: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=2000&q=90&auto=format&fit=crop',
    products: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=2000&q=90&auto=format&fit=crop',
    cart: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=2000&q=90&auto=format&fit=crop',
  }

  const handleNavClick = useCallback((key) => {
    const url = bgMap[key] || null
    setBg(url)
  }, [])

  const location = useLocation()

  // when the route changes, update the background automatically
  useEffect(() => {
    const path = location.pathname || '/' 
    // map pathname to a bgMap key
    let key = null
    if (path === '/home' || path === '/') key = 'home'
    else if (path.startsWith('/mood-scan')) key = 'mood-scan'
    else if (path.startsWith('/recommended')) key = 'recommended'
    else if (path.startsWith('/products')) key = 'products'
    else if (path.startsWith('/cart')) key = 'cart'

    setBg(key ? bgMap[key] : null)
  }, [location])

  useEffect(() => {
    // apply background to body
    if (bg) {
      document.body.style.backgroundImage = `url(${bg})`
      document.body.style.backgroundSize = 'cover'
      document.body.style.backgroundPosition = 'center'
      document.body.style.backgroundRepeat = 'no-repeat'
      // keep background fixed so it fills the viewport smoothly
      document.body.style.backgroundAttachment = 'fixed'
      // subtle dark fallback for readability
      document.body.style.backgroundColor = '#0b1220'
    } else {
      document.body.style.backgroundImage = 'none'
      document.body.style.backgroundAttachment = ''
    }
    return () => {
      // do not clear here to allow Login to set its own background
    }
  }, [bg])

  return (
    <Layout onNavClick={handleNavClick}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* default root -> redirect to login (so opening site loads login) */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/home" element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        } />

        <Route path="/mood-scan" element={<RequireAuth><MoodScan/></RequireAuth>} />
        <Route path="/recommended" element={<RequireAuth><Recommended/></RequireAuth>} />
        <Route path="/products" element={<RequireAuth><ProductList/></RequireAuth>} />
        <Route path="/products/:id" element={<RequireAuth><ProductDetails/></RequireAuth>} />
        <Route path="/cart" element={<RequireAuth><Cart/></RequireAuth>} />
        <Route path="/checkout" element={<RequireAuth><Checkout/></RequireAuth>} />

        {/* fallback -> login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Layout>
  )
}
