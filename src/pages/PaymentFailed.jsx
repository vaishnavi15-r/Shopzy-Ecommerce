
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function PaymentFailed() {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem("shopzy-failed-order");
      setOrder(savedOrder ? JSON.parse(savedOrder) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  const handleRetry = () => {
    navigate("/checkout");
  };

  if (!order) {
    return (
      <main className="success-page">
        <h2>No failed payment found.</h2>
        <Link to="/products" className="continue-btn">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="success-page">
      <div className="success-card">
        <div className="failure-icon">✕</div>

        <h1>Payment Failed!</h1>

        <p className="success-message">
          Unfortunately, your payment could not be completed.
          Please try again.
        </p>

        <div className="order-id-box">
          <span>Payment Attempt ID</span>
          <strong>{order.orderId}</strong>
        </div>

        <div className="success-details">
          <div>
            <span>Payment Method</span>
            <strong>{order.paymentMethod}</strong>
          </div>

          <div>
            <span>Amount</span>
            <strong>₹{order.amount}</strong>
          </div>

          <div>
            <span>Status</span>
            <strong className="failure-text">Failed</strong>
          </div>
        </div>

        <div className="failure-message-box">
          <strong>Reason for failure</strong>
          <p>
            Your UPI transaction was declined.
            No money has been deducted from your account.
          </p>
        </div>

        <p className="success-note">
          Your bag and applied coupon are safe.
          You can retry your payment.
        </p>

        <button className="continue-btn" onClick={handleRetry}>
          Retry Payment
        </button>

        <Link to="/bag" className="back-bag-btn">
          Back to Bag
        </Link>
      </div>
    </main>
  );
}

export default PaymentFailed;
