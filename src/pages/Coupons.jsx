
import React, { useState } from "react";


const coupons = [
  {
    code: "SAVE10",
    title: "Get 10% OFF",
    description: "Save 10% on your entire order.",
    minimum: 999,
    type: "percent",
    discount: 10,
    color: "purple",
    tag: "POPULAR",
  },
  {
    code: "FLAT100",
    title: "Flat ₹100 OFF",
    description: "Get instant savings on your shopping.",
    minimum: 1499,
    type: "flat",
    discount: 100,
    color: "orange",
    tag: "SPECIAL",
  },
  {
    code: "WELCOME15",
    title: "Welcome Offer",
    description: "Enjoy 15% OFF on your first order.",
    minimum: 1999,
    type: "percent",
    discount: 15,
    maxDiscount: 300,
    color: "pink",
    tag: "NEW USER",
  },
  {
    code: "SHOP50",
    title: "Flat ₹50 OFF",
    description: "Enjoy ₹50 off on your shopping.",
    minimum: 499,
    type: "flat",
    discount: 50,
    color: "green",
    tag: "EASY SAVINGS",
  },
  {
    code: "BIGDEAL",
    title: "Get 20% OFF",
    description: "Get up to ₹500 discount on your order.",
    minimum: 2499,
    type: "percent",
    discount: 20,
    maxDiscount: 500,
    color: "blue",
    tag: "BIG SAVINGS",
  },
];

function Coupons() {
  const [cartTotal] = useState(0);
  const [copiedCode, setCopiedCode] = useState("");
  const [activeTab, setActiveTab] = useState("All Offers");

  const filteredCoupons = coupons.filter((coupon) => {
    if (activeTab === "Available") {
      return cartTotal >= coupon.minimum;
    }
    if (activeTab === "Unavailable") {
      return cartTotal < coupon.minimum;
    }
    return true;
  });

  const copyCoupon = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(""), 2000);
    } catch {
      alert("Unable to copy coupon code.");
    }
  };

  const applyCoupon = (coupon) => {
    if (cartTotal < coupon.minimum) return;

    localStorage.setItem("appliedCoupon", coupon.code);
    window.location.href = "/bag";
  };

  return (
    <div className="coupons-page">

      <section className="coupon-hero">
        <div className="coupon-hero-content">
          <span className="hero-label">SHOP MORE. SAVE MORE.</span>
          <h1>Exclusive Offers & Coupons</h1>
          <p>
            Discover amazing deals and enjoy extra savings
            on everything you love.
          </p>
          <div className="hero-note">
            <span>🎁</span>
            Special deals are waiting for you!
          </div>
        </div>
        <div className="coupon-hero-icon">🏷️</div>
      </section>

      <section className="coupon-content">

        <div className="coupon-heading">
          <div>
            <span className="section-label">HANDPICKED FOR YOU</span>
            <h2>Available Coupons</h2>
            <p>Choose an offer and save more on your shopping.</p>
          </div>
          <span className="coupon-count">
            {coupons.length} Offers
          </span>
        </div>

        <div className="coupon-tabs">
          {["All Offers", "Available", "Unavailable"].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="coupon-grid">
          {filteredCoupons.map((coupon) => {
            const remaining = Math.max(
              0,
              coupon.minimum - cartTotal
            );
            const available = remaining === 0;
            const progress = Math.min(
              100,
              (cartTotal / coupon.minimum) * 100
            );

            return (
              <article
                className={`coupon-card ${coupon.color}`}
                key={coupon.code}
              >
                <div className="coupon-card-top">
                  <span className="coupon-tag">{coupon.tag}</span>
                  <span className="coupon-status">
                    {available ? "✓ Available" : "○ Locked"}
                  </span>
                </div>

                <div className="coupon-main">
                  <div className="discount-icon">
                    {coupon.type === "percent" ? (
                      <>{coupon.discount}%</>
                    ) : (
                      <>₹{coupon.discount}</>
                    )}
                    <small>OFF</small>
                  </div>

                  <div className="coupon-details">
                    <h3>{coupon.title}</h3>
                    <p>{coupon.description}</p>
                    <span>
                      Minimum order: ₹{coupon.minimum.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {!available && (
                  <div className="coupon-progress">
                    <div className="progress-info">
                      <span>Order progress</span>
                      <strong>
                        Add ₹{remaining.toLocaleString("en-IN")} more
                      </strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="coupon-divider">
                  <span />
                  <span />
                </div>

                <div className="coupon-bottom">
                  <button
                    className="coupon-code"
                    onClick={() => copyCoupon(coupon.code)}
                  >
                    <span>{coupon.code}</span>
                    <small>
                      {copiedCode === coupon.code ? "COPIED ✓" : "COPY"}
                    </small>
                  </button>

                  <button
                    className="apply-btn"
                    disabled={!available}
                    onClick={() => applyCoupon(coupon)}
                  >
                    {available ? "Apply Coupon →" : "Add More"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="coupon-help">
          <span>💡</span>
          <div>
            <h3>More savings, more happiness!</h3>
            <p>
              Add more products to your bag to unlock exciting
              discounts and exclusive offers.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}

export default Coupons;
