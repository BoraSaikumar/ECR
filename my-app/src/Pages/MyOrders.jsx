import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import "./MyOrders.css";

const MyOrders = () => {
  const { orders } = useContext(CartContext);

  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>

      {orders.length === 0 ? (
        <p className="empty-orders">You have no orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const total = order.items.reduce(
              (sum, item) => sum + item.price * item.quantity,
              0
            );

            return (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <h3>Order ID: {order.id}</h3>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
                <p className="order-date">Date: {order.date}</p>
                <div className="order-items">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item">
                      <span>{item.title}</span>
                      <span>
                        ₹{item.price} × {item.quantity}
                      </span>
                      <span>Subtotal: ₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <h4 className="order-total">Total: ₹{total}</h4>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
