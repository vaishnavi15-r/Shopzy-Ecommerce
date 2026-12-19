
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          Shopzy<span>.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/products?category=Fashion">Fashion</Link>
          <Link to="/products?category=Electronics">Electronics</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/bag" className="cart-link">
            🛍️ Bag
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
