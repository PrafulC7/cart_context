import React from 'react'
import useCartContext from '../contexts/CartContext'
const Cart = () => {
    const {cartProducts} = useCartContext()
  return (
    <div className='app'>
       <h1>Cart</h1>
       {cartProducts.length>0?cartProducts.map(product=>(
        <li key={product.id}>{product.name} - {product.price}</li>
       )):<p>Cart empty</p>}
        </div>
  )
}

export default Cart