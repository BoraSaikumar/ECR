import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const getIdentifier = (item) => (item.id ? item.id : item.title);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Checkout Page</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="checkout-items">
          {cart.map((item) => (
            <div key={getIdentifier(item)} className="checkout-item">
              <img src={item.img} alt={item.title} className="checkout-img" />
              <div className="checkout-details">
                <h3>{item.title}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p className="checkout-subtotal">
                  Subtotal: ₹{item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <div className="checkout-summary">
          <h3>Total: ₹{total}</h3>
          <button
            className="checkout-btn"
            onClick={() => navigate("/address")}
          >
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
}

export default Checkout;
