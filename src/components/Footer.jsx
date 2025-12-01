import React from 'react'

export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid #eee', padding:12, textAlign:'center', fontSize:14, background:'#fff'}}>
      <div>© {new Date().getFullYear()} AI Mood-Based</div>
      <div style={{color:'#666', marginTop:6}}>Built with React + Vite</div>
    </footer>
  )
}
