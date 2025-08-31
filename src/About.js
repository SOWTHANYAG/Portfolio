import React from 'react';
import Header from './components/Header';
import './About.css';

const About = () => {
  return (
    <>
      <Header />
      <div className="about-container">
        <h1> About Me</h1>
      <h2> <span>Sowthanya Gunasekar</span></h2>
      <p style={{color:"white"}}>
        I am a dedicated and aspiring <strong>Full Stack Developer</strong>, skilled in building responsive and dynamic
        web applications using modern technologies like <strong>React, Node.js, Java</strong>, and <strong>MySQL</strong>.
      </p>

      <p style={{color:"white"}}>
        As a fresher, I’ve spent time mastering full-stack development through self-driven projects and consistent practice.
        My learning approach emphasizes writing clean code, solving real-world problems, and adapting to new tools and frameworks.
      </p>

      <h3>Learning Highlights:</h3>
      <ul style={{color:"white"}}>
        <li>Hands-on experience with React.js, Node.js, Express, and Java</li>
        <li>Created multiple personal projects that demonstrate real-time functionality</li>
        <li>Strong grasp of front-end styling using HTML5, CSS3, and JavaScript</li>
        <li>Understanding of Git, REST APIs, and responsive design principles</li>
      </ul>

      <h3>What I Offer:</h3>
      <ul style={{color:"white"}}>
        <li>Enthusiasm to learn and contribute</li>
        <li>A problem-solving mindset</li>
        <li>Strong communication and collaboration skills</li>
        <li>Commitment to continuous improvement</li>
      </ul>

      <p style={{color:"white"}}>
        I am excited to bring a fresh perspective, creativity, and determination to a development team where I can grow and make a meaningful impact.
      </p>
      </div>
    </>
  );
};

export default About;
