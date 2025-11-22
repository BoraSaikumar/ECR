import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";
import { CartContext } from "../Context/CartContext";

// Import images
import img1 from "../Components/Assets/product_20.png";
import img2 from "../Components/Assets/product_21.png";
import img3 from "../Components/Assets/product_22.png";
import img4 from "../Components/Assets/product_23.png";
import img5 from "../Components/Assets/product_24.png";

function Robotics() {
  const { addToCart } = useContext(CartContext);

  const courses = [
    { title: "Hands-On Robotics Workshop", desc: "Gain practical experience in building and controlling robots through interactive exercises.", img: img1, price: 199 },
    { title: "Building and Programming Robots", desc: "Learn to design, assemble, and code robots for real-world applications.", img: img2, price: 149 },
    { title: "Robotics in Action: Training Session", desc: "Explore robotics concepts and see how automated systems work in practice.", img: img3, price: 249 },
    { title: "Explore Automation with Robotics", desc: "Discover how robotics drives automation and innovative solutions across industries.", img: img4, price: 299 },
    { title: "Innovative Robotics Learning Lab", desc: "Engage in experiments and projects that enhance skills in robotics and automation.", img: img5, price: 199 },
  ];

  return (
    <div className="home-container">
      <h2 className="page-heading">Robotics Workshops & Training Sessions</h2>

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

export default Robotics;
