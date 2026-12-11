import { useCart } from "../context/CartContext"

export default function PopularDishes({ id, name, image, price, rating }) {
  const {addToCart} = useCart()
  const product = {id, name, image, price, rating}

  return (
    <section className="card-custom">
      <img src={image} alt={name} />
      <h5 className="my-1">{name}</h5>
      <span className="text"><i className="fa-solid fa-star text-warning"></i> {rating}</span>
      <div className="d-flex justify-content-between align-items-center">
        <p className="my-3">₹{price}</p>
        <div>
          <button className="my-btn" onClick={() => addToCart(product)}>Order Now</button>
        </div>
      </div>
    </section>
  )
}
