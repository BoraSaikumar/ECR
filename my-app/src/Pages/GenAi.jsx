import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";
import { CartContext } from "../Context/CartContext";

// Import images
import img1 from "../Components/Assets/product_10.png";
import img2 from "../Components/Assets/product_11.png";
import img3 from "../Components/Assets/product_12.png";
import img4 from "../Components/Assets/product_13.png";
import img5 from "../Components/Assets/product_14.png";

function GenAI() {
  const { addToCart } = useContext(CartContext);

  const courses = [
    { title: "Introduction to Generative AI", desc: "Understand the fundamentals of Gen AI.", img: img1, price: 199 },
    { title: "Ethical Use of AI", desc: "Learn responsible and safe AI practices.", img: img2, price: 149 },
    { title: "Gen AI for Business", desc: "Discover how Gen AI transforms industries.", img: img3, price: 249 },
    { title: "AI in Healthcare", desc: "Applications of AI in medical diagnosis and research.", img: img4, price: 299 },
    { title: "AI Tools & Frameworks", desc: "Hands-on with TensorFlow, PyTorch, and more.", img: img5, price: 199 },
  ];

  return (
    <div className="home-container">
      <h2 className="page-heading">Gen AI Awareness Courses</h2>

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

export default GenAI;
