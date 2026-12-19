
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const {
    cartItems,
    subtotal,
    selectedCoupon,
    clearCart,
    removeCoupon,
  } = useCart();

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [bank, setBank] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const [address, setAddress] = useState({
    name: "Vaishnavi Bovane",
    phone: "",
    house: "",
    area: "",
    city: "Mumbai",
    pincode: "",
  });

  const couponDiscount = selectedCoupon
    ? selectedCoupon.type === "percentage"
      ? Math.min(
          Math.round((subtotal * selectedCoupon.value) / 100),
          selectedCoupon.maxDiscount
        )
      : selectedCoupon.value
    : 0;

  const deliveryFee = subtotal > 999 ? 0 : 49;
  const payable = subtotal - couponDiscount + deliveryFee;

  const codAvailable = payable < 5000;

  const validUPI = /^[\w.-]+@[\w.-]+$/.test(upiId);
  const validCardNumber = cardNumber.replace(/\s/g, "").length === 16;
  const validExpiry = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
  const validCVV = /^\d{3}$/.test(cvv);

  const addressValid =
    address.name.trim() &&
    /^\d{10}$/.test(address.phone) &&
    address.house.trim() &&
    address.area.trim() &&
    address.city.trim() &&
    /^\d{6}$/.test(address.pincode);

  const paymentValid =
    paymentMethod === "UPI"
      ? validUPI
      : paymentMethod === "Card"
      ? validCardNumber && cardName.trim() && validExpiry && validCVV
      : paymentMethod === "Net Banking"
      ? Boolean(bank)
      : paymentMethod === "COD"
      ? codAvailable
      : false;

  
const handlePlaceOrder = () => {
  if (!addressValid || !paymentValid || cartItems.length === 0) {
    return;
  }

  setIsProcessing(true);

  const order = {
    orderId: "SHZ" + Date.now(),
    items: cartItems,
    subtotal,
    couponDiscount,
    deliveryFee,
    amount: payable,
    paymentMethod,
    address,
    orderDate: new Date().toISOString(),
  };

  setTimeout(() => {
    const paymentFailed =
      paymentMethod === "UPI" &&
      upiId.trim().toLowerCase() === "fail@upi";

    if (paymentFailed) {
      localStorage.setItem(
        "shopzy-failed-order",
        JSON.stringify(order)
      );

      setIsProcessing(false);
      navigate("/payment-failed");
      return;
    }

    localStorage.setItem(
      "shopzy-last-order",
      JSON.stringify(order)
    );

    clearCart();
    removeCoupon();

    navigate("/success");
  }, 1200);
};


  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <h2>Your bag is empty.</h2>
        <Link to="/products">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>
      <p className="checkout-subtitle">
        Complete your delivery and payment details.
      </p>

      <div className="checkout-layout">
        <section className="checkout-main">

          <div className="checkout-section">
            <h2>1. Delivery Address</h2>

            <div className="address-form">
              <input
                placeholder="Full Name"
                value={address.name}
                onChange={(e) =>
                  setAddress({ ...address, name: e.target.value })
                }
              />

              <input
                placeholder="10-digit Mobile Number"
                maxLength="10"
                value={address.phone}
                onChange={(e) =>
                  setAddress({ ...address, phone: e.target.value.replace(/\D/g, "") })
                }
              />

              <input
                placeholder="House / Flat / Building"
                value={address.house}
                onChange={(e) =>
                  setAddress({ ...address, house: e.target.value })
                }
              />

              <input
                placeholder="Area / Street"
                value={address.area}
                onChange={(e) =>
                  setAddress({ ...address, area: e.target.value })
                }
              />

              <input
                placeholder="City"
                value={address.city}
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
              />

              <input
                placeholder="6-digit PIN Code"
                maxLength="6"
                value={address.pincode}
                onChange={(e) =>
                  setAddress({ ...address, pincode: e.target.value.replace(/\D/g, "") })
                }
              />
            </div>

            {!addressValid && (
              <p className="checkout-hint">
                Please complete all address fields with a valid phone number and PIN code.
              </p>
            )}
          </div>

          <div className="checkout-section">
            <h2>2. Select Payment Method</h2>

            <div className="payment-options">
              {["UPI", "Card", "Net Banking", "COD"].map((method) => (
                <button
                  key={method}
                  className={paymentMethod === method ? "payment-option active" : "payment-option"}
                  disabled={method === "COD" && !codAvailable}
                  onClick={() => setPaymentMethod(method)}
                >
                  {method === "UPI" ? "UPI" :
                   method === "Card" ? "Credit / Debit Card" :
                   method === "Net Banking" ? "Net Banking" : "Cash on Delivery"}
                </button>
              ))}
            </div>

            {paymentMethod === "UPI" && (
              <div className="payment-form">
                <label>Enter your UPI ID</label>
                <input
                  placeholder="example@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                {upiId && !validUPI && (
                  <p className="checkout-error">Enter a valid UPI ID.</p>
                )}
                <p className="checkout-hint">
                  Mock payment only. No real transaction will happen.
                </p>
              </div>
            )}

            {paymentMethod === "Card" && (
              <div className="payment-form">
                <label>Cardholder Name</label>
                <input
                  placeholder="Name on card"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />

                <label>Card Number</label>
                <input
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 16)
                        .replace(/(\d{4})(?=\d)/g, "$1 ")
                    )
                  }
                />

                <div className="card-small-fields">
                  <div>
                    <label>Expiry (MM/YY)</label>
                    <input
                      placeholder="MM/YY"
                      maxLength="5"
                      value={expiry}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "").slice(0, 4);
                        setExpiry(
                          value.length > 2
                            ? value.slice(0, 2) + "/" + value.slice(2)
                            : value
                        );
                      }}
                    />
                  </div>

                  <div>
                    <label>CVV</label>
                    <input
                      placeholder="123"
                      type="password"
                      maxLength="3"
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
                      }
                    />
                  </div>
                </div>

                <p className="checkout-hint">
                  Demo only: use fictional test details. Never enter real card information.
                  These fields are not stored.
                </p>
              </div>
            )}

            {paymentMethod === "Net Banking" && (
              <div className="payment-form">
                <label>Select your bank</label>
                <select value={bank} onChange={(e) => setBank(e.target.value)}>
                  <option value="">Choose a bank</option>
                  <option value="SBI">State Bank of India</option>
                  <option value="HDFC">HDFC Bank</option>
                  <option value="ICICI">ICICI Bank</option>
                  <option value="Axis">Axis Bank</option>
                  <option value="Kotak">Kotak Mahindra Bank</option>
                </select>
              </div>
            )}

            {paymentMethod === "COD" && (
              <p className="checkout-hint">
                Pay ₹{payable} when your order is delivered.
              </p>
            )}

            {!codAvailable && (
              <p className="checkout-error">
                Cash on Delivery is unavailable for orders of ₹5,000 or more.
              </p>
            )}
          </div>
        </section>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="checkout-product" key={`${item.id}-${item.selectedVariant}`}>
              <img src={item.image} alt={item.name} />
              <div>
                <strong>{item.name}</strong>
                <p>Qty: {item.quantity} · {item.selectedVariant}</p>
                <span>₹{item.price * item.quantity}</span>
              </div>
            </div>
          ))}

          <hr />

          <div><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div><span>Coupon Discount</span><span>-₹{couponDiscount}</span></div>
          <div>
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
          </div>

          <hr />

          <div className="checkout-total">
            <strong>Payable Amount</strong>
            <strong>₹{payable}</strong>
          </div>

          <button
            className="checkout-btn"
            onClick={handlePlaceOrder}
            disabled={!addressValid || !paymentValid || isProcessing}
          >
            {isProcessing ? "Processing..." : `Place Order · ₹${payable}`}
          </button>

          <p className="checkout-hint">
            This is a simulated checkout. No real payment will be collected.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
