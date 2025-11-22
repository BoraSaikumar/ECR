import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const { lastOrder } = useContext(CartContext);

  if (!lastOrder) {
    return (
      <div className="success-container">
        <h2>No recent order found.</h2>
        <Link to="/">Go Back to Shop</Link>
      </div>
    );
  }

  const total = lastOrder.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="success-container">
      <div className="success-card">
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Your order ID: <strong>{lastOrder.id}</strong></p>

        <div className="summary">
          <h3>Order Summary</h3>
          {lastOrder.items.map((item) => (
            <div key={item.id} className="summary-item">
              <span>{item.title} (x{item.quantity})</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <h3 className="summary-total">Total: ₹{total}</h3>
        </div>

        <div className="payment-summary">
          <h3>Payment Info</h3>
          <p><strong>Cardholder:</strong> {lastOrder.payment.cardName}</p>
          <p><strong>Card Number:</strong> **** **** **** {lastOrder.payment.cardNumber.slice(-4)}</p>
          <p><strong>Expiry:</strong> {lastOrder.payment.expiry}</p>
        </div>

        <Link to="/my-orders" className="btn">View My Orders</Link>
        <Link to="/" className="btn secondary">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
