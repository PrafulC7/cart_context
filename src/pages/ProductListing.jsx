import React from 'react'
import useCartContext from '../contexts/CartContext'
const ProductListing = () => {
   const {products, addProduct} = useCartContext()
  return (
    <div className='app'>
      <h1>Products List</h1>
      {products.map(product=>(
        <li key={product.id}>{product.name} - {product.price} <button onClick={()=>addProduct(product.id)}>Add to Cart</button></li>
      ))}
        </div>
  )
}

export default ProductListing