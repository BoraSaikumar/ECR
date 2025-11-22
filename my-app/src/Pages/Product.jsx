import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Product.css";

import p1 from "../Components/Assets/Water-level.jpg";
import p2 from "../Components/Assets/car.jpg";
import p3 from "../Components/Assets/p1_product_i2.png";
import p4 from "../Components/Assets/p1_product_i3.png";
import p5 from "../Components/Assets/p1_product_i4.png";

const Product = () => {
  const { addToCart } = useContext(CartContext); // ✅ use addToCart from context
  const navigate = useNavigate();

  const products = [
    { id: 1, title: "Arduino Water Level Device", price: 1200, img: p1 },
    { id: 2, title: "Obstacle-Sensing Car", price: 800, img: p2 },
    { id: 3, title: "Bluetooth Speaker", price: 1500, img: p3 },
    { id: 4, title: "Portable Fan", price: 700, img: p4 },
    { id: 5, title: "Smart Watch", price: 2500, img: p5 },
  ];

  return (
    <div className="product-container">
      <h1 className="product-title">Our Electronics</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.img} alt={product.title} className="product-img" />
            <h3>{product.title}</h3>
            <p>Price: ₹{product.price}</p>
            <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <button className="go-to-cart-btn" onClick={() => navigate("/cart")}>
        Go to Cart
      </button>
    </div>
  );
};

export default Product;
