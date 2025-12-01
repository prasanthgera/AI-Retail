import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Login(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Lock document scroll while Login page is mounted
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previousOverflow || ''
    }
  }, [])

  const validateEmail = (value) => {
    if (!value || typeof value !== 'string') return false
    // basic email validation: local@domain.tld (accepts common TLDs like .com, .in, etc.)
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)
    if (!username || !password) {
      setError('Please enter Email and password')
      return
    }

    if (!validateEmail(username)) {
      setError('Please enter a valid email address (e.g. user@example.com)')
      return
    }

    // For now accept any credentials
    localStorage.setItem('loggedIn','true')

    // navigate to intended page or home
    const redirectTo = location.state?.from?.pathname || '/home'
    navigate(redirectTo, { replace: true })
  }

  const handleForgot = (e) => {
    e.preventDefault()
    // navigate to the Forgot Password page
    navigate('/forgot-password')
  }

  // Use a simple styled logo element instead of an inline SVG data URL

  return (
    <div style={{height:'100vh', position:'relative', overflow:'hidden'}}>
      {/* attractive full-screen background inside component to avoid body style conflicts */}
      <div className="login-bg">
        <div className="login-bg__image" />
        <div className="login-bg__gradient" />
        <div className="login-bg__blob b1" />
        <div className="login-bg__blob b2" />
        <div className="login-bg__blob b3" />
      </div>

      <div style={{position:'absolute', inset:0, zIndex:2}}>
        <div style={{position:'fixed', top:'50%', left:'50%', transform:'translate(-50%, -50%)', width:'90%', maxWidth:420, background:'rgba(255,255,255,0.08)', padding:28, borderRadius:12, boxShadow:'0 14px 40px rgba(0,0,0,0.25)', textAlign:'center', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.12)'}}>
          <div
            role="img"
            aria-label="AI Mood-Based"
            title="AI Mood-Based"
            style={{
              width:120,
              height:120,
              display:'flex',
              alignItems:'center',
              justifyContent:'center',
              margin:'0 auto 12px',
              borderRadius:18,
              color:'#fff',
              fontWeight:700,
              background: 'linear-gradient(90deg,#0366d6,#7b61ff)'
            }}
          >
            AI Retailing  
              
          </div>
          <h2 style={{marginTop:0, marginBottom:8, color:'#fff'}}>Sign in</h2>
          <p style={{marginTop:0, color:'rgba(255,255,255,0.85)', marginBottom:16}}>Enter your username and password to continue.</p>

        <form onSubmit={handleSubmit}>
          <div style={{marginBottom:12}}>
            <label style={{display:'block', marginBottom:6}}>Email</label>
            <input type="email" placeholder="you@example.com" value={username} onChange={e=>setUsername(e.target.value)} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid rgba(255,255,255,0.12)', background:'rgba(255,255,255,0.04)', color:'#fff'}} />
          </div>

          <div style={{marginBottom:8}}>
            <label style={{display:'block', marginBottom:6}}>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid rgba(255,255,255,0.12)', background:'rgba(255,255,255,0.04)', color:'#fff'}} />
          </div>

          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
            <a href="#" onClick={handleForgot} style={{fontSize:13, color:'rgba(255,255,255,0.9)'}}>Forgot password?</a>
            <button type="submit" style={{background:'linear-gradient(90deg,#4f46e5,#06b6d4)', color:'#fff', padding:'10px 16px', border:'none', borderRadius:8}}>Login</button>
          </div>

          {error && <div style={{color:'#ffb4b4', marginTop:8}}>{error}</div>}
        </form>
      </div>
    </div>
  </div>
  )
}
