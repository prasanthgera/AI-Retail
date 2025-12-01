import React from 'react'
import { Link } from 'react-router-dom'

export default function Cart(){
  return (
    <div>
      <h1>Cart</h1>
      <p>Cart is empty (placeholder).</p>
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  )
}
