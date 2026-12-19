
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Bag() {
  const {
    cartItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    updateVariant,
    selectedCoupon,
    removeCoupon,
  } = useCart();

  const variantOptions = {
  Fashion: ["S", "M", "L", "XL"],
  Footwear: ["6", "7", "8", "9", "10"],
  Electronics: ["Black", "White"],
  Accessories: ["Black", "Brown", "Beige"],
  "Home & Living": ["White", "Natural"],
};

  const totalMRP = cartItems.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const productDiscount = totalMRP - subtotal;
const deliveryFee = subtotal > 999 ? 0 : 49;

// Calculate coupon discount
const couponDiscount = selectedCoupon
  ? selectedCoupon.type === "percentage"
    ? Math.min(
        Math.round((subtotal * selectedCoupon.value) / 100),
        selectedCoupon.maxDiscount
      )
    : selectedCoupon.value
  : 0;

// Final payable amount
const payable = subtotal - couponDiscount + deliveryFee;
  const amountForFreeDelivery = Math.max(0, 1000 - subtotal);

  if (cartItems.length === 0) {
    return (
      <main className="bag-page">
        <div className="empty-bag">
          <h2>Your bag is empty!</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="continue-btn">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bag-page">
      <h1>Shopping Bag</h1>
      <p className="bag-subtitle">
        You have {cartItems.length} different items in your bag.
      </p>

      <div className="bag-layout">
        <section className="bag-items">
          {cartItems.map((item) => (
            <div
              className="bag-item"
              key={`${item.id}-${item.selectedVariant}`}
            >
              <img src={item.image} alt={item.name} />

              <div className="bag-item-info">
                <span>{item.brand}</span>
                <h3>{item.name}</h3>
                <label className="variant-label">
  Change Option:
</label>

<select
  className="variant-select"
  value={item.selectedVariant}
  onChange={(e) =>
    updateVariant(
      item.id,
      item.selectedVariant,
      e.target.value
    )
  }
>
  {(variantOptions[item.category] || ["Standard"]).map((option) => (
    <option key={option} value={option}>
      {option}
    </option>
  ))}
</select>
                <strong>₹{item.price}</strong>

                <div className="quantity-control">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.selectedVariant,
                        item.quantity - 1
                      )
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.selectedVariant,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(item.id, item.selectedVariant)
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </section>

        <aside className="price-summary">
          <h2>Price Details</h2>

          <div><span>Total MRP</span><span>₹{totalMRP}</span></div>
          <div><span>Product Discount</span><span>-₹{productDiscount}</span></div>
          <div>
  <span>Coupon Discount</span>
  <span>-₹{couponDiscount}</span>
</div>

{selectedCoupon && (
  <div className="applied-coupon">
    <span>Applied: {selectedCoupon.code}</span>
    <button onClick={removeCoupon}>Remove</button>
  </div>
)}

<Link to="/coupons" className="coupon-link">
  View Available Coupons
</Link>
          <div>
            <span>Delivery Fee</span>
            <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
          </div>

          <hr />

          <div className="payable-total">
            <strong>Total Amount</strong>
            <strong>₹{payable}</strong>
          </div>

          {amountForFreeDelivery > 0 && (
            <p className="delivery-message">
              Add ₹{amountForFreeDelivery} more for free delivery!
            </p>
          )}

          <Link to="/checkout" className="checkout-btn">
            Continue to Checkout
            </Link>

          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default Bag;
