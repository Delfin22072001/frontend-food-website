import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom"

export default function Navbar({themeChange, isDark}) {
  const {getCartCount} = useCart()

  return (
    <>
      <header>
        <nav className="container py-3 d-flex justify-content-between align-items-center">
          <a href="/" className="nav-brand fs-3">Spice<span className="nav-title">Haven</span></a>
          <div className="icons d-flex align-items-center gap-3">
            <button className="theme-btn" onClick={themeChange}>{isDark ? '☀️ Light' : '🌙 Dark'}</button>
            <Link className="my-cart" to="/cart">Cart ({getCartCount()})</Link>
          </div>
        </nav>
      </header>
    </>
  )
}
