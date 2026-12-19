
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Success() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem("shopzy-last-order");
      setOrder(savedOrder ? JSON.parse(savedOrder) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  if (!order) {
    return (
      <main className="success-page">
        <h2>No recent order found.</h2>
        <Link to="/products" className="continue-btn">
          Continue Shopping
        </Link>
      </main>
    );
  }

  const orderDate = new Date(order.orderDate);
  const deliveryDate = new Date(orderDate);
  deliveryDate.setDate(deliveryDate.getDate() + 5);

  const formattedDate = (date) =>
    date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const handleContinueShopping = () => {
    localStorage.removeItem("shopzy-last-order");
  };

  return (
    <main className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>
        <p className="success-message">
          Thank you for shopping with Shopzy.
          Your order has been confirmed.
        </p>

        <div className="order-id-box">
          <span>Order ID</span>
          <strong>{order.orderId}</strong>
        </div>

        <div className="success-details">
          <div>
            <span>Order Date</span>
            <strong>{formattedDate(orderDate)}</strong>
          </div>

          <div>
            <span>Estimated Delivery</span>
            <strong>{formattedDate(deliveryDate)}</strong>
          </div>

          <div>
            <span>Payment Method</span>
            <strong>{order.paymentMethod}</strong>
          </div>

          <div>
            <span>Amount Paid / Due</span>
            <strong>₹{order.amount}</strong>
          </div>
        </div>

        <div className="success-address">
          <h3>Delivery Address</h3>
          <p>{order.address.name}</p>
          <p>{order.address.house}, {order.address.area}</p>
          <p>{order.address.city} - {order.address.pincode}</p>
          <p>Phone: {order.address.phone}</p>
        </div>

        <div className="success-items">
          <h3>Order Items</h3>

          {order.items.map((item) => (
            <div
              className="success-item"
              key={`${item.id}-${item.selectedVariant}`}
            >
              <img src={item.image} alt={item.name} />

              <div>
                <strong>{item.name}</strong>
                <p>Option: {item.selectedVariant}</p>
                <p>Quantity: {item.quantity}</p>
              </div>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}
        </div>

        <p className="success-note">
          {order.paymentMethod === "COD"
            ? "Please pay when your order is delivered."
            : "This is a simulated payment confirmation. No real payment was processed."}
        </p>

        <Link
          to="/products"
          className="continue-btn"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default Success;
