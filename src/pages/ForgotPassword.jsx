import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ForgotPassword(){
  const [email, setEmail] = useState('')
  const [error, setError] = useState(null)
  const [status, setStatus] = useState(null)
  const navigate = useNavigate()

  const validateEmail = (e) => {
    // simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    setError(null)
    setStatus(null)
    if (!email) return setError('Please enter your email')
    if (!validateEmail(email)) return setError('Please enter a valid email address')

    // simulate async send
    setStatus('sending')
    setTimeout(() => {
      // mock: store a reset token (for demo only)
      const token = Math.random().toString(36).slice(2, 10)
      // store a tiny record so the demo can show token existence (not secure)
      localStorage.setItem('resetToken:' + email, token)
      setStatus('sent')
    }, 900)
  }

  return (
    <div style={{height:'100vh', position:'relative', overflow:'hidden'}}>
      {/* fixed background layer (fills viewport and stays fixed) */}
      <div style={{position:'fixed', inset:0, zIndex:0}} aria-hidden>
        <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg,#0f172a,#021124)', backgroundSize:'cover', backgroundPosition:'center'}} />
        <div style={{position:'absolute', inset:0, background:'rgba(0,0,0,0.35)'}} />
      </div>

      {/* content overlay */}
      <div style={{position:'relative', zIndex:2, height:'100%', display:'flex', alignItems:'center', justifyContent:'center'}}>
        <div style={{width:'92%', maxWidth:520, padding:28, borderRadius:12, background:'rgba(255,255,255,0.03)', color:'#fff', boxShadow:'0 10px 30px rgba(2,6,23,0.6)'}}>
          <h2 style={{marginTop:0}}>Reset your password</h2>
          <p style={{marginTop:6, marginBottom:18, color:'rgba(255,255,255,0.8)'}}>Enter the email address associated with your account and we'll send a reset link if an account exists.</p>

          <form onSubmit={handleSubmit}>
            <div style={{marginBottom:12}}>
              <label style={{display:'block', marginBottom:6}}>Email address</label>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" style={{width:'100%', padding:10, borderRadius:8, border:'1px solid rgba(255,255,255,0.08)', background:'rgba(255,255,255,0.02)', color:'#fff'}} />
            </div>

            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <button type="submit" style={{background:'linear-gradient(90deg,#06b6d4,#4f46e5)', color:'#fff', padding:'10px 16px', border:'none', borderRadius:8}} disabled={status==='sending'}>
                {status === 'sending' ? 'Sending...' : 'Send reset link'}
              </button>

              <button type="button" onClick={()=>navigate('/login')} style={{background:'transparent', color:'rgba(255,255,255,0.85)', padding:'8px 12px', borderRadius:8, border:'1px solid rgba(255,255,255,0.06)'}}>Back to login</button>
            </div>

            {error && <div style={{color:'#ffb4b4', marginTop:12}}>{error}</div>}

            {status === 'sent' && (
              <div style={{marginTop:12, color:'rgba(144,238,144,0.9)'}}>
                If an account exists for <strong style={{color:'#fff'}}>{email}</strong>, a password reset link has been sent. Check your inbox (and spam).
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
