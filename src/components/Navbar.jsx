import React from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'

export default function Navbar({ onNavClick = () => {} }){
  const navigate = useNavigate()
  const logged = typeof window !== 'undefined' && localStorage.getItem('loggedIn') === 'true'
  const style = {display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 20px', backgroundColor:'#0d6efd', color:'#fff'}

  const handleLogoClick = (e) => {
    e.preventDefault()
    // clear client-side login state and go to login page
    try { localStorage.removeItem('loggedIn') } catch (e) {}
    navigate('/login')
    onNavClick('home')
  }

  const activeStyle = ({ isActive }) => ({
    color: isActive ? '#fffb' : '#fff',
    textDecoration: 'none',
    padding: '6px 8px',
    borderRadius: 6,
    background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent'
  })

  if (!logged) {
    // Minimal header for unauthenticated users: clickable logo leading to login
    return (
      <nav style={style}>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <a href="/login" onClick={handleLogoClick} style={{fontWeight:700, color:'#fff', textDecoration:'none'}}>AI Mood-Based</a>
        </div>
        <div />
      </nav>
    )
  }

  return (
    <nav style={style}>
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <a href="/login" onClick={handleLogoClick} style={{fontWeight:700, color:'#fff', textDecoration:'none'}}>AI Mood-Based</a>
      </div>

      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <NavLink to="/home" style={activeStyle} onClick={() => onNavClick('home')}>Home</NavLink>
        <NavLink to="/mood-scan" style={activeStyle} onClick={() => onNavClick('mood-scan')}>Mood Scan</NavLink>
        <NavLink to="/recommended" style={activeStyle} onClick={() => onNavClick('recommended')}>Recommended</NavLink>
        <NavLink to="/products" style={activeStyle} onClick={() => onNavClick('products')}>Products</NavLink>
        <NavLink to="/cart" style={activeStyle} onClick={() => onNavClick('cart')}>Cart</NavLink>

        {/* visible logout button */}
        <button onClick={() => { localStorage.removeItem('loggedIn'); navigate('/login') }} style={{marginLeft:12, padding:'6px 10px', borderRadius:6, border:'none', cursor:'pointer'}}>Logout</button>
      </div>
    </nav>
  )
}
