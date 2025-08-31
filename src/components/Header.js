import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header>
      <nav>
        <div className="nav-left">
          <h2 className="logo">
            <span>the.</span> Sowthanya
          </h2>
        </div>
        <ul className="nav-links">
          <li><Link to="/" className="nav-link">Home</Link></li>
<li><Link to="/about" className="nav-link">About Me</Link></li>
<li><Link to="/skills" className="nav-link">Skills</Link></li>
<li><Link to="/projects" className="nav-link">Projects</Link></li>
<li><Link to="/contact" className="nav-link">Contact</Link></li>

          
        </ul>
      </nav>
    </header>
  );
};

export default Header;
