import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import "./Payments.css";

const Payments = () => {
  const navigate = useNavigate();
  const { placeOrder } = useContext(CartContext);

  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  placeOrder(formData); // save order
  navigate("/order-success"); // redirect to success page
};




  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>Payment Information</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="cardName"
              value={formData.cardName}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Cardholder Name</label>
          </div>

          <div className="input-group">
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder=" "
              maxLength="16"
              required
            />
            <label>Card Number</label>
          </div>

          <div className="input-row">
            <div className="input-group">
              <input
                type="text"
                name="expiry"
                value={formData.expiry}
                onChange={handleChange}
                placeholder=" "
                maxLength="5"
                required
              />
              <label>Expiry (MM/YY)</label>
            </div>
            <div className="input-group">
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder=" "
                maxLength="3"
                required
              />
              <label>CVV</label>
            </div>
          </div>

          <button type="submit">Pay Now</button>
        </form>
      </div>
    </div>
  );
};

export default Payments;
