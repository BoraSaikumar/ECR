import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";
import { CartContext } from "../Context/CartContext";

// Import images
import img1 from "../Components/Assets/product_15.png";
import img2 from "../Components/Assets/product_16.png";
import img3 from "../Components/Assets/product_17.png";
import img4 from "../Components/Assets/product_18.png";
import img5 from "../Components/Assets/product_19.png";

function AiAgent() {
  const { addToCart } = useContext(CartContext);

  const courses = [
    { title: "Smart Learning with AI Teaching Agents", desc: "Experience how AI teaching agents provide personalized learning support and enhance student engagement.", img: img1, price: 199 },
    { title: "Revolutionizing Education with AI Tutors", desc: "Discover how AI tutors transform traditional education with adaptive guidance and instant feedback.", img: img2, price: 149 },
    { title: "AI-Driven Teaching for Personalized Learning", desc: "Explore AI tools that tailor lessons to individual learning styles and needs.", img: img3, price: 249 },
    { title: "Intelligent Teaching Agents: The Future of Education", desc: "Learn how intelligent agents are shaping the next generation of interactive and effective teaching.", img: img4, price: 299 },
    { title: "Transforming Classrooms with AI Teaching Assistant", desc: "See how AI teaching assistants support educators and enrich classroom learning experiences.", img: img5, price: 199 },
  ];

  return (
    <div className="home-container">
      <h2 className="page-heading">AI-Powered Teaching Agents</h2>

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

export default AiAgent;
