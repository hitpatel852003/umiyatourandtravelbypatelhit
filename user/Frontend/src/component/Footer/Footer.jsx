import React from 'react';
import './Footer.css';

import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPaperPlane } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <div className="footer-logo-title">
            <img src="/image/umiyalogo.jpg" alt="Umiya Logo" className="footer-logo" />
            <span className="brand-text">
              <span className="brand-umiya">UMIYA</span>{' '}
              <span className="brand-tour">TOUR&TRAVELS</span>
            </span>
          </div>
          <p>
            Creating extraordinary travel experiences and unforgettable memories since 2025.
          </p>
          <div className="footer-social">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/package">Packages</a></li>
            <li><a href="/blog">Travel Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            <li>Flight Booking</li>
            <li>Hotel Booking</li>
            <li>Group Booking</li>
            <li>Ticket Booking</li>
            <li>Holiday Packages</li>
            <li>Destination Wedding</li>
            <li>Mice</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Newsletter</h4>
          <p>Subscribe to get special offers and travel inspiration</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button type="submit">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 Umiya Tour&Travels. All rights reserved. |
          <a href="#"> Privacy Policy</a> |
          <a href="#"> Terms of Service</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
