import { useCart } from "../context/CartContext"

export default function MenuDishes({ id, name, image, price }) {
  const {addToCart} = useCart()
  const menu = {id, name, image, price }

  return (
      <section className="card-custom">
        <img src={image} alt={name} />
        <h5 className="my-1">{name}</h5>
        <div className="d-flex justify-content-between align-items-center">
          <p className="my-3">₹{price}</p>
          <div>
            <button className="my-btn" onClick={() => addToCart(menu)}>Order Now</button>
          </div>
        </div>
      </section>
  )
}
