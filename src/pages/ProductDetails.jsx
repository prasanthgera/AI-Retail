import React from 'react'
import { useParams, Link } from 'react-router-dom'
import products from '../assets/products'

export default function ProductDetails(){
  const { id } = useParams()
  const product = products.find(p => p.id === id)

  if (!product) return <div><h1>Product not found</h1></div>

  return (
    <div>
      <h1>{product.name}</h1>
      <div style={{display:'flex', gap:16}}>
        <img src={product.image} alt={product.name} style={{width:320, height:220, objectFit:'cover', borderRadius:8}} />
        <div>
          <div style={{fontSize:20, fontWeight:700}}>${product.price}</div>
          <p style={{color:'#555'}}>{product.description}</p>
          <div style={{display:'flex', gap:8}}>
            <button style={{padding:'8px 12px', background:'#0d6efd', color:'#fff', border:'none', borderRadius:6}}>Add to cart</button>
            <Link to="/products">Back to products</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
