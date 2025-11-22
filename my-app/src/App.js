import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Shop from "./Pages/Shop";
import Product from "./Pages/Product";
import Services from "./Pages/Services.jsx";
import Solutions from "./Pages/Solutions.jsx";
import Pricing from "./Pages/Pricing.jsx";
import LoginSignup from "./Pages/LoginSignup";
import Cart from "./Pages/Cart";
import GenAI from "./Pages/GenAi.jsx";
import { CartProvider } from "./Context/CartContext.jsx";
import Checkout from "./Pages/Checkout.jsx";
import AiAgent from "./Pages/AiAgent.jsx";
import Robotics from "./Pages/Robotics.jsx";
import Web from "./Pages/WebCreation.jsx";
import IoT from "./Pages/Iot.jsx";
import AddressForm from "./Pages/AddressForm.jsx";
import Payments from "./Pages/Payments.jsx";
import MyOrders from "./Pages/MyOrders.jsx";
import OrderSuccess from "./Pages/OrderSuccess.jsx";

const App = () => {
  return (
    <CartProvider>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/products" element={<Product />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/services" element={<Services/>} />
        <Route path="/solutions" element={<Solutions/>} />
        <Route path="/pricing" element={<Pricing/>} />
        <Route path="/gen-ai" element={<GenAI/>} />
        <Route path="/ai-teaching" element={<AiAgent/>} />
        <Route path="/robotics" element={<Robotics/>} />
        <Route path="/web-workshop" element={<Web/>} />
        <Route path="/iot" element={<IoT/>} />  
        <Route path="/address" element={<AddressForm/>} />  
        <Route path="/payments" element={<Payments/>} />  
        <Route path="/my-orders" element={<MyOrders/>} /> 
        <Route path="/order-success" element={<OrderSuccess/>} />  
        <Route path="/checkout" element={<Checkout/>} />
      </Routes>
    </Router>
    </CartProvider>
  );
};

export default App;
