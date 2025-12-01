import React, { useRef, useEffect, useState } from 'react'
import products from '../assets/products'

function CategoryCarousel({ title, items }){
  const sliderRef = useRef(null)
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [cardW, setCardW] = useState(0)
  const GAP = 12
  // Auto-move delay for slides: 5 seconds (5000 ms)
  // To change: set to <seconds> * 1000 (e.g. 15 * 1000 for 15s)
  const AUTO_MOVE_MS = 5 * 1000

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex(i => (i + 1) % items.length), AUTO_MOVE_MS)
    return () => clearInterval(t)
  }, [paused, items.length])

  useEffect(() => {
    const slider = sliderRef.current
    const track = trackRef.current
    if (!slider || !track) return
    const containerW = slider.clientWidth
    const targetW = Math.min(520, Math.round(containerW * 0.6))
    setCardW(targetW)
    const offset = Math.max(0, Math.round((containerW - targetW) / 2))
    const move = offset + index * (targetW + GAP)
    track.style.transition = 'transform 500ms ease'
    track.style.transform = `translateX(-${move}px)`
    track.style.paddingLeft = offset + 'px'
    track.style.paddingRight = offset + 'px'
  }, [index, items.length])

  useEffect(() => {
    const onResize = () => {
      const slider = sliderRef.current
      const track = trackRef.current
      if (!slider || !track) return
      const containerW = slider.clientWidth
      const targetW = Math.min(520, Math.round(containerW * 0.6))
      setCardW(targetW)
      const offset = Math.max(0, Math.round((containerW - targetW) / 2))
      const move = offset + index * (targetW + GAP)
      track.style.transition = 'transform 0ms'
      track.style.transform = `translateX(-${move}px)`
      track.style.paddingLeft = offset + 'px'
      track.style.paddingRight = offset + 'px'
    }
    window.addEventListener('resize', onResize)
    onResize()
    return () => window.removeEventListener('resize', onResize)
  }, [index])

  return (
    <div style={{marginBottom:28}}>
      <h3 style={{margin:'0 0 12px 8px'}}>{title}</h3>
      <div ref={sliderRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} style={{overflow:'hidden', width:'100%'}}>
        <div ref={trackRef} style={{display:'flex', gap:GAP + 'px', alignItems:'center'}}>
          {items.map((p,i) => (
            <div key={p.id} style={{width: cardW || '60vw', flex:'0 0 auto', borderRadius:12, overflow:'hidden', boxShadow:'0 8px 24px rgba(0,0,0,0.12)', background:'#fff'}}>
              <div style={{height:220, overflow:'hidden'}}>
                <img src={p.image} alt={p.name} style={{width:'100%', height:'220px', objectFit:'cover', display:'block'}} />
              </div>
              <div style={{padding:12}}>
                <div style={{fontWeight:700}}>{p.name}</div>
                <div style={{color:'#666', fontSize:13, marginTop:6}}>{p.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Home(){
  // group products by category
  const byCat = products.reduce((acc, p) => {
    acc[p.category] = acc[p.category] || []
    acc[p.category].push(p)
    return acc
  }, {})

  return (
    <div style={{padding:20}}>
      <h1 style={{marginTop:0}}>Products</h1>

      {/* show Shoes first, then Clothes, then Furniture */}
      <CategoryCarousel title="Shoes" items={byCat['shoes'] || []} />
      <CategoryCarousel title="Clothes" items={byCat['clothes'] || []} />
      <CategoryCarousel title="Furniture" items={byCat['furniture'] || []} />
      <CategoryCarousel title="Phones" items={byCat['phones'] || []} />
      {/* <CategoryCarousel title="Home Lightings" items={byCat['home-lightings'] || []} /> */}
      <CategoryCarousel title="Cars" items={byCat['cars'] || []} />
    </div>
  )
}
