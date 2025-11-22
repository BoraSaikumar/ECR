import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";
import { CartContext } from "../Context/CartContext";

// Import images
import img1 from "../Components/Assets/product_30.png";
import img2 from "../Components/Assets/product_31.png";
import img3 from "../Components/Assets/product_32.png";
import img4 from "../Components/Assets/product_33.png";
import img5 from "../Components/Assets/product_34.png";

function IoT() {
  const { addToCart } = useContext(CartContext);

  const courses = [
    { title: "Discover the World of IoT", desc: "Explore how IoT connects devices and enables smarter, data-driven solutions.", img: img1, price: 199 },
    { title: "IoT Innovations: Hands-On Exploration", desc: "Gain practical experience with innovative IoT applications and technologies.", img: img2, price: 149 },
    { title: "Connected Devices and Smart Solutions", desc: "Learn how connected devices communicate and create intelligent solutions in real life.", img: img3, price: 249 },
    { title: "IoT in Action: Learning Workshop", desc: "Understand IoT concepts through interactive, project-based demonstrations.", img: img4, price: 299 },
    { title: "Exploring the Internet of Things", desc: "Dive into IoT fundamentals and see how smart devices transform everyday life.", img: img5, price: 199 },
  ];

  return (
    <div className="home-container">
      <h2 className="page-heading">IoT Exploration</h2>

      <div className="grid-container">
        {courses.map((course, index) => (
          <div className="grid-card" key={index}>
            <img src={course.img} alt={course.title} className="course-img" />
            <h3>{course.title}</h3>
            <p>{course.desc}</p>
            <p className="course-price">Price: ₹{course.price}</p>
            <button className="subscribe-btn" onClick={() => addToCart(course)}>
              Subscribe
            </button>
          </div>
        ))}
      </div>

      <div className="back-btn-container">
        <Link to="/" className="back-btn">⬅ Back to Home</Link>
      </div>
    </div>
  );
}

export default IoT;
