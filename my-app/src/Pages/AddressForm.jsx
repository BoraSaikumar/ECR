import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddressForm.css";

const AddressForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Address saved successfully!");
    // Navigate to payment page or order confirmation
    navigate("/payments");
  };

  return (
    <div className="address-container">
      <div className="address-card">
        <h2>Shipping Address</h2>
        <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <label>Full Name</label>
          </div>
          <div className="input-group">
          <input
            type="text"
            name="addressLine1"
            placeholder="Address Line 1"
            value={formData.addressLine1}
            onChange={handleChange}
            required
          />
          <label>Address Line 1</label>
          </div>
          <div className="input-group">
          <input
            type="text"
            name="addressLine2"
            placeholder="Address Line 2"
            value={formData.addressLine2}
            onChange={handleChange}
          />
          <label>Address Line 2</label>
          </div>
          <div className="input-group">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />
          <label>City</label>
          </div>
          <div className="input-group">
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
          />
          <label>State</label>
          </div>
          <div className="input-group">
          <input
            type="text"
            name="zip"
            placeholder="ZIP / Postal Code"
            value={formData.zip}
            onChange={handleChange}
            required
          />
          <label>ZIP Code</label>
          </div>
          <div className="input-group">
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <label>Phone Number</label>
          </div>
          <button type="submit">Save & Continue</button>
        </form>
      </div>
    </div>
  );
};

export default AddressForm;
