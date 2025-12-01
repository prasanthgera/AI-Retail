import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'

export default function Recommended(){
  const { state } = useLocation()
  const navigate = useNavigate()

  // state expected shape: { mood: 'happy', recommendations: ['Shoes','Gadgets'] }
  const mood = state?.mood || 'neutral'
  const recs = state?.recommendations || ['Books','Accessories','Home']

  // map categories to simple dummy images
  const imageFor = (cat) => `https://via.placeholder.com/600x400.png?text=${encodeURIComponent(cat)}`

  const cards = recs.map((cat, idx) => ({
    id: idx,
    title: cat,
    image: imageFor(cat),
    description: `Recommended for mood: ${mood}`,
  }))

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
        <div>
          <h1 style={{margin:0}}>Recommended</h1>
          <div style={{color:'#666', marginTop:6}}>Mood detected: <strong>{mood}</strong></div>
        </div>
        <div>
          <button onClick={() => navigate(-1)} style={{padding:'8px 12px'}}>Back</button>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16}}>
        {cards.map(c => (
          <CategoryCard key={c.id} title={c.title} image={c.image} description={c.description} />
        ))}
      </div>
    </div>
  )
}

// Listen for custom navigation event from MoodScan 'See recommendations' button
// (this is a small helper to avoid direct coupling)
if (typeof window !== 'undefined') {
  window.addEventListener('navigate-to-recommended', (e) => {
    const data = e?.detail || null
    try {
      // use history.replace state by navigating programmatically when available
      // We dispatch a simple event; actual navigation is handled in-app via normal links too.
      // For most reliable behavior, call `navigate('/recommended', { state: data })` inside React.
    } catch (err) {}
  })
}
