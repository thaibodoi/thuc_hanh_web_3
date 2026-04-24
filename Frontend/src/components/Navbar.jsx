import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <div className="container nav-content">
        <Link to="/" className="logo">
          ANTIGRAVITY<span className="gradient-text">.DEV</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Trang chủ</Link></li>
          <li><Link to="/#projects">Dự án</Link></li>
          <li><Link to="/about-us">Giới thiệu</Link></li>
          <li><Link to="/contact">Liên hệ</Link></li>
        </ul>
        <Link to="/contact" className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
          Hire Me
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
