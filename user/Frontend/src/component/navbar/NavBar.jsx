import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { getProfile, logout } from '../../services/authservices';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    getProfile()
      .then(res => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    setMenuOpen(false); // Close mobile menu on route change
  }, [location]);

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate('/login');
  };

  // Example WhatsApp Business link with pre-filled message
  const whatsappNumber = '919998223672'; // Replace with your business number (with country code)
  const message = encodeURIComponent("Hello! I am interested in your tour packages, Please provide me a Package Detilas");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <nav className="navbar-glass">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          <img src="/image/umiyalogo.jpg" alt="logo" className="logo-icon" />
          <span className="brand-text">
            <span className="brand-umiya">UMIYA</span>{' '}
            <span className="brand-tour">TOUR&TRAVELS</span>
          </span>
        </NavLink>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/trips" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Packages
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/blog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Blog
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Contact
            </NavLink>
          </li>
          <li className="nav-item">
            <a href={whatsappLink} className="btn-nav" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </li>
          <li className="nav-item nav-icon-right">
            <img src="/image/umiya_mataji.jpg" alt="mataji" className="logo-icon-right" />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;