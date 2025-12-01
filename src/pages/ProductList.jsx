import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import products from '../assets/products'

export default function ProductList(){
  const categories = useMemo(() => {
    const set = new Set(products.map(p => p.category))
    return ['all', ...Array.from(set)]
  }, [])

  // Default to showing `children` products per request
  const [category, setCategory] = useState('children')

  const visible = useMemo(() => {
    return category === 'all' ? products : products.filter(p => p.category === category)
  }, [category])

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h1 style={{margin:0}}>Products</h1>
        <div>
          <label htmlFor="category" style={{marginRight:8}}>Category:</label>
          <select id="category" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:16}}>
        {visible.map(p => (
          <div key={p.id} style={{border:'1px solid #eee', borderRadius:8, overflow:'hidden', background:'#fff'}}>
            <img src={p.image} alt={p.name} style={{width:'100%', height:140, objectFit:'cover'}} loading="lazy" />
            <div style={{padding:12}}>
              <h4 style={{margin:0, marginBottom:8}}>{p.name}</h4>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div style={{fontWeight:700}}>${p.price}</div>
                <Link to={`/products/${p.id}`}>View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
