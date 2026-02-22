import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <a href="/" className="logo">
          B&W <span className="logo-dot"></span>
        </a>
        <nav className="nav-links">
          <a href="/" className="nav-link">Journal</a>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
