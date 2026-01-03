import React from "react";
import "./Header.css";

function Header() {
    const logo="https://edueklavya.com/assets/frontend/images/logo.png"
  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="Institute Logo" className="header-logo" />
        <h1 className="header-title">Eklavya Institute Of Education</h1>
      </div>

      {/* Optional navigation */}
      <nav className="header-nav">
        <ul>
          <li>Home</li>
          <li>Courses</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
