import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";
import { CartContext } from "../Context/CartContext";

// Import images
import img1 from "../Components/Assets/product_25.png";
import img2 from "../Components/Assets/product_26.png";
import img3 from "../Components/Assets/product_27.png";
import img4 from "../Components/Assets/product_28.png";
import img5 from "../Components/Assets/product_29.png";

function Web() {
  const { addToCart } = useContext(CartContext);

  const courses = [
    { title: "Build Your First Website: Hands-On Workshop", desc: "Learn to create your very first website with practical, step-by-step guidance.", img: img1, price: 199 },
    { title: "From Idea to Website: Interactive Web Development", desc: "Transform ideas into fully functional websites through an engaging, hands-on session.", img: img2, price: 149 },
    { title: "Modern Web Design & Development Workshop", desc: "Explore current web design trends and development techniques to build responsive sites.", img: img3, price: 249 },
    { title: "Create Stunning Websites: Step-by-Step Training", desc: "Gain practical skills to design visually appealing and interactive websites from scratch.", img: img4, price: 299 },
    { title: "Web Development Bootcamp: Learn by Doing", desc: "Master essential web development tools and frameworks through immersive, project-based learning.", img: img5, price: 199 },
  ];

  return (
    <div className="home-container">
      <h2 className="page-heading">Website Creation Workshop</h2>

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

export default Web;
