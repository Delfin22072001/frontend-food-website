import { useCart } from "../context/CartContext"

export default function Cart() {
  const {cart, removeFromCart, getCartTotal} = useCart()
  
  if(cart.length === 0) return <h4 className="empty-cart text-center my-5">Your cart is empty</h4>

  return(
    <section className="container d-flex flex-column align-items-center">
      <h2 className="mb-5">Your Cart</h2>
      {
        cart.map(item => (
          <div className="my-cart-contents d-flex align-items-center gap-5 mb-5 mx-5" key={item.id}>
            <img src={item.image} alt={item.name} width={100} />
            <p>Qty: {item.quantity}</p>
            <p>${(item.price * item.quantity).toFixed(2)}</p>
            <button className="my-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))
      }
      <h3>Total: ${getCartTotal()}</h3>
    </section>
  )
}
