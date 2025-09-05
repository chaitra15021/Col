import React, { useState } from 'react';
import '../assets/css/Navbar.css'; // Corrected path
import { FiMenu, FiSearch, FiShoppingBag, FiUser } from 'react-icons/fi';
import { IoDiamondOutline } from "react-icons/io5";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <FiMenu />
        </button>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#collections">Collections</a></li>
          <li><a href="#new">New</a></li>
        </ul>
      </div>

      <div className="navbar-center">
        <IoDiamondOutline className="diamond-icon" />
      </div>

      <div className="navbar-right">
        <div className="icon-wrapper">
          <FiSearch />
        </div>
        <div className="icon-wrapper cart-icon">
          <FiShoppingBag />
          <span className="cart-count">1</span>
        </div>
        <div className="icon-wrapper">
          <FiUser />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;