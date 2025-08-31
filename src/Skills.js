import React from 'react';
import Header from './components/Header';
import './Skills.css';
import { FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaPython, FaCode } from 'react-icons/fa';

function Skills() {
  return (
    <>
      <Header />
      <div className="skills-container">
        <h2>My Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <FaHtml5 className="skill-icon" />
            <h3>HTML</h3>
            <p>Used to create the structure of web pages.</p>
          </div>
          <div className="skill-card">
            <FaCss3Alt className="skill-icon" />
            <h3>CSS</h3>
            <p>Styles HTML elements with layouts, colors, and fonts.</p>
          </div>
          <div className="skill-card">
            <FaJs className="skill-icon" />
            <h3>JavaScript</h3>
            <p>Adds interactivity and logic to web applications.</p>
          </div>
          <div className="skill-card">
            <FaDatabase className="skill-icon" />
            <h3>MySQL</h3>
            <p>Stores and manages data using structured queries.</p>
          </div>
          <div className="skill-card">
            <FaPython className="skill-icon" />
            <h3>Python (Basics)</h3>
            <p>Easy-to-learn scripting language for automation and logic.</p>
          </div>
          <div className="skill-card">
            <FaCode className="skill-icon" />
            <h3>C Programming</h3>
            <p>Introduces memory management and programming fundamentals.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Skills;
