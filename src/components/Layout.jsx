import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children, onNavClick, bg }){
  const logged = typeof window !== 'undefined' && localStorage.getItem('loggedIn') === 'true'

  return (
    <div style={{display:'flex', minHeight:'100vh', flexDirection:'column', position:'relative'}}>
      {/* background overlay that fades when `bg` changes */}
      <div aria-hidden style={{position:'fixed', inset:0, zIndex:-1}}>
        <div className="bg-overlay" style={{backgroundImage: bg ? `url(${bg})` : 'none'}} />
      </div>

      {/* only show navigation and footer when authenticated */}
      {logged && <Navbar onNavClick={onNavClick} />}

      <main style={{flex:1, width:'100%', maxWidth:1200, margin:'0 auto', padding:16}}>
        {children}
      </main>

      {logged && <Footer />}
    </div>
  )
}
