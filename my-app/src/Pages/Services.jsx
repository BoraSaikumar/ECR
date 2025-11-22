import React from "react";
import "./Services.css";

// Example images (replace with actual paths if you have)
import genAIImg from "../Components/Assets/GENAI.jpeg";
import aiAgentImg from "../Components/Assets/AI3.jpeg";
import roboticsImg from "../Components/Assets/robotic.jpg";
import websiteImg from "../Components/Assets/WebDes.jpg";
import iotImg from "../Components/Assets/IOT.jpeg";
import waterLevelImg from "../Components/Assets/Water-level.jpg";
import obstacleCarImg from "../Components/Assets/car.jpg";

const Services = () => {
  const workshops = [
    {
      title: "Gen AI Awareness Sessions",
      description: "Interactive sessions to explore the fundamentals, applications, and ethics of Generative AI.",
      img: genAIImg,
    },
    {
      title: "AI-Powered Teaching Agents",
      description: "Learn how AI can transform teaching and create smart virtual assistants.",
      img: aiAgentImg,
    },
    {
      title: "Robotics Workshops & Training",
      description: "Hands-on robotics sessions including Arduino-based projects and simulations.",
      img: roboticsImg,
    },
    {
      title: "Website Creation Workshop",
      description: "Build fully functional websites using HTML, CSS, JavaScript, and frameworks.",
      img: websiteImg,
    },
    {
      title: "IoT Exploration Courses",
      description: "Learn about IoT devices, sensors, and real-time data monitoring.",
      img: iotImg,
    },
  ];

  const products = [
    {
      title: "Arduino Water Level Device",
      description: "Monitor water levels automatically with Arduino-based electronics.",
      img: waterLevelImg,
    },
    {
      title: "Obstacle-Sensing Car",
      description: "A smart car that detects obstacles and moves forward/back automatically.",
      img: obstacleCarImg,
    },
  ];

  return (
    <div className="services-container">
      <h1 className="services-title">Our Services & Products</h1>

      <h2 className="section-title">Workshops & Courses</h2>
      <div className="cards-grid">
        {workshops.map((service, index) => (
          <div key={index} className="service-card">
            <img src={service.img} alt={service.title} className="service-img" />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">Products & Electronics</h2>
      <div className="cards-grid">
        {products.map((product, index) => (
          <div key={index} className="service-card">
            <img src={product.img} alt={product.title} className="service-img" />
            <h3>{product.title}</h3>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
