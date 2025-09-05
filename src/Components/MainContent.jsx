import React from 'react';
import '../assets/css/MainContent.css'; // Corrected path
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from 'react-icons/md';

function MainContent() {
  return (
    <div className="main-content">
      <div className="sidebar">
        <ul className="sidebar-menu">
          <li>MEN</li>
          <li>WOMEN</li>
          <li>KIDS</li>
        </ul>
        <div className="search-box-sidebar">
          <FiSearch className="search-icon-sidebar" />
          <input type="text" placeholder="Search" className="search-input-sidebar" />
        </div>
      </div>

      <div className="content-area">
        <div className="new-collection-section">
          <h1 className="new-collection-title">NEW COLLECTION</h1>
          <p className="new-collection-subtitle">Summer</p>
          <p className="new-collection-year">2024</p>
          <button className="go-to-shop-button">
            Go To Shop <FiArrowRight className="arrow-icon" />
          </button>
          <div className="collection-navigation">
            <MdKeyboardArrowLeft className="nav-arrow" />
            <MdKeyboardArrowRight className="nav-arrow" />
          </div>
        </div>

        <div className="product-display">
          <div className="product-card">
            <img src="https://via.placeholder.com/250x350/E0E0E0/000000?text=Product+Image" alt="Product 1" />
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/250x350/000000/FFFFFF?text=Product+Image" alt="Product 2" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainContent;