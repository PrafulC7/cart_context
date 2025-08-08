import useCartContext from "../contexts/CartContext"
const CartCount = () => {
    const {cartCount} = useCartContext()
  return (
    <span>({cartCount})</span>
  )
}

export default CartCount