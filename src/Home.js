import React from 'react';
import { useNavigate } from 'react-router-dom';
import sowthImage from './assets/sowth.jpg';
import './App.css';
import VantaBackground from './components/vantaBackground';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ position: "relative" }} className="home-container">
      <VantaBackground />
      <div className="home1">
        <p style={{color:"white"}}>Hey There! I'm</p>
        <h2><span>SOWTHANYA GUNASEKAR</span></h2>
        <h3 style={{color:"wheat"}}><span>FullStack Developer</span></h3>
        <p id="para2" style={{color:"white"}}>
          A passionate Full Stack Developer with a deep interest in creating modern, responsive, and performance-driven
          web applications. As a fresher, I’ve dedicated my time to learning full stack technologies like React, Node.js,
          Java, and MySQL through hands-on projects. I enjoy transforming ideas into code and continuously exploring new
          tools and frameworks to expand my skill set. I’m excited to bring energy, curiosity, and a problem-solving
          mindset to my first professional role.
        </p>
        <button className="hire-btn" onClick={() => navigate('/contact')}>HIRE ME</button>
      </div>
      <div className="home-image">
        <img src={sowthImage} alt="Sowthanya" />
      </div>
    </div>
  );
};

export default Home;
