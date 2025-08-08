import { createContext, useContext, useState } from "react";
const CartContext = createContext()
const useCartContext = () => useContext(CartContext)
export default useCartContext;

const products = [
    {
        id:1,
        name:'Phone',
        price:'$1000'
    },
    {
        id:2,
        name:'Laptop',
        price:'$3000'
    },
    {
        id:3,
        name:'Baigan',
        price:'$2'
    },
    {
        id:4,
        name:'Hara Baigan',
        price:'$3'
    },
    {
        id:5,
        name:'Baingani Baigan',
        price:'$5'
    },
]

export function CartProvider({children}){
    const [cartCount, setCartCount] = useState(0)
    const [cartProducts, setCartProducts] = useState([])
function addProduct(selected) {
  const alreadyInCart = cartProducts.some(item => item.id === selected);
  if (alreadyInCart) return;

  const productToAdd = products.find(product => product.id === selected);
  if (productToAdd) {
  setCartProducts(prev => {
    const updatedCart = [...prev, productToAdd];
    setCartCount(updatedCart.length);
    return updatedCart;
  });
}
}
  return (
   <CartContext.Provider value={{cartCount, products, cartProducts, addProduct}}>
    {children}
   </CartContext.Provider>
  )
}

