import React, { useState } from 'react';
import './Navbar.css';
import {Routes, Route, Link} from 'react-router-dom'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="container">
      {/* Logo (always left in the main nav) */}
      <img src="/logo.png" alt="Company Logo" className="logo" />

      {/* Hamburger (only shows when menu closed) */}
      {!isOpen && (
        <div className="hamburger" onClick={() => setIsOpen(true)}>
          <div className="bar1"></div>
          <div className="bar2"></div>
          <div className="bar3"></div>
        </div>
      )}
      
      {/* Slide-in menu */}
      <div className={`left ${isOpen ? 'active' : ''}`}>
        {/* Top row inside the menu: logo + X */}
        <div className="menu-header">
          <img src="/logo.png" alt="Company Logo" className="logo second-logo" />
          <div className="close-icon" onClick={() => setIsOpen(false)}>
            ✕
          </div>
        </div>

        {/* Links */}
        <ul className="nav-links">
          <li>
            <Link to='/' className="link slide-link">Home</Link>
          </li>
          <li>
            <Link to='/about' className="link slide-link">About</Link>
          </li>
          <li>
            <Link to='/subsidiary' className="link slide-link">Our Subsidiaries</Link>
          </li>
          <li>
            <Link to='/contact' className="link slide-link">Contact Us</Link>
          </li>
          {/*<li><a href="#home" className="link slide-link">Home</a></li>
          <li><a href="#about" className="link slide-link">About Us</a></li>
          <li><a href="#subsidiary" className="link slide-link">Our Subsidiaries</a></li>
          <li><a href="#ContactUs" className="link slide-link">Contact Us</a></li>*/}
        </ul>
        <button className="btn">Get In Touch</button>
      </div>
    </nav>
  );
};

export default Navbar;
