import React from 'react';
import Header from './components/Header';
import './Projects.css';
import calcImg from './assets/calculator.png';
import typingImg from './assets/typing-game.png';
import foodImg from './assets/food-waste.png';

function Projects() {
  return (
    <>
      <Header />
      <div className="projects-section">
        <h2 style={{color:"white"}}>My Projects</h2>
        <div className="project-grid">
          {/* Calculator Project */}
          <a
  href="https://sowthanyag.github.io/calculator/"
  target="_blank"
  rel="noopener noreferrer"
  className="project-card"
>
  <img src={calcImg} alt="Calculator" />
  <h3>Calculator</h3>
</a>
          {/* Typing Game */}
          
          <a
            href="https://sowthanyag.github.io/TypingGame/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <img src={typingImg} alt="Typing Game" />
            <h3>Typing Game</h3>
          </a>

          {/* Food Waste Management */}
          <a
            href="https://sowthanyag.github.io/FoodWasteManagement/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <img src={foodImg} alt="Food Waste Management" />
            <h3>Food Waste Management</h3>
          </a>
        </div>
      </div>
    </>
  );
}

export default Projects;
