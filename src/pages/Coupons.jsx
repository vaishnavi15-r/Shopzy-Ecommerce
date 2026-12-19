
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import coupons from "../data/coupons";

function Coupons() {
  const { subtotal, selectedCoupon, applyCoupon } = useCart();
  const navigate = useNavigate();

  const handleApply = (coupon) => {
    if (subtotal < coupon.minOrder) return;

    applyCoupon(coupon);
    navigate("/bag");
  };

  return (
    <main className="coupons-page">
      <h1>Available Coupons</h1>
      <p className="coupons-subtitle">
        Choose an offer and save more on your shopping.
      </p>

      <div className="coupon-list">
        {coupons.map((coupon) => {
          const eligible = subtotal >= coupon.minOrder;
          const alreadyApplied = selectedCoupon?.code === coupon.code;

          return (
            <div className="coupon-card" key={coupon.code}>
              <div className="coupon-card-top">
                <div>
                  <h2>{coupon.title}</h2>
                  <p>{coupon.description}</p>
                </div>
                <span className="coupon-tag">{coupon.code}</span>
              </div>

              <div className="coupon-card-bottom">
                <span>
                  Minimum order: ₹{coupon.minOrder}
                </span>

                {alreadyApplied ? (
                  <button disabled className="applied-btn">
                    Applied ✓
                  </button>
                ) : (
                  <button
                    disabled={!eligible}
                    onClick={() => handleApply(coupon)}
                  >
                    {eligible ? "Apply Coupon" : "Add more to use"}
                  </button>
                )}
              </div>

              {!eligible && (
                <p className="coupon-unavailable">
                  Add ₹{coupon.minOrder - subtotal} more to use this coupon.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <Link to="/bag" className="back-to-bag">
        Back to Shopping Bag
      </Link>
    </main>
  );
}

export default Coupons;
