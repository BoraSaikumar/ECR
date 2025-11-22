import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import "./Shop.css";
import img1 from "../Components/Assets/GENAI.jpeg";
import img2 from "../Components/Assets/AI3.jpeg";
import img3 from "../Components/Assets/robotic.jpg";
import img4 from "../Components/Assets/WebDes.jpg";
import img5 from "../Components/Assets/IOT.jpeg";

const Shop = () => {
  const cards = [
    {
      img: img1,
      title: "Gen AI Awareness Sessions",
      desc: "An interactive session on Generative AI covering its applications, benefits, and ethical aspects. Gain practical insights, real-world examples, and best practices to use Gen AI effectively in work and daily life.",
      link: "/gen-ai", // ✅ Route path
    },
    {
      img: img2,
      title: "AI-Powered Teaching Agents",
      desc: "AI-powered teaching agents leverage advanced algorithms to deliver adaptive, interactive, and personalized learning experiences. They transform traditional education by supporting both learners and educators.",
      link: "/ai-teaching",
    },
    {
      img: img3,
      title: "Robotics Workshops & Training Sessions",
      desc: "Hands-on sessions designed to explore the fundamentals of robotics, programming, and automation. Participants will gain practical experience in building, coding, and controlling robots for real-world applications",
      link: "/robotics",
    },
    {
      img: img4,
      title: "Website Creation Workshop",
      desc: "A practical session to learn how to design and build websites from scratch. Covers essential tools, modern design practices, and hands-on development to create interactive and responsive websites.",
      link: "/web-workshop",
    },
    {
      img: img5,
      title: "IoT Exploration",
      desc: "An engaging session to explore the world of the Internet of Things, its applications, and real-life use cases. Learn how connected devices communicate, collect data, and drive smarter solutions",
      link: "/iot",
    },
  ];

  return (
    <div className="home-container">
      <div className="grid-container">
        {cards.map((card, index) => (
          <div className="grid-card" key={index}>
            <img src={card.img} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.desc}</p>

            {/* ✅ Use Link instead of <a> */}
            <Link to={card.link} className="learn-more">
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
