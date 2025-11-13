// import React, { useState, useEffect } from 'react';
// import { FaBars, FaTimes } from 'react-icons/fa';
// import { Link } from 'react-router-dom';
// import './Navbar.css';

// const Navbar = () => {
//   const [click, setClick] = useState(false);
//   const [button, setButton] = useState(true);

//   const handleClick = () => setClick(!click);
//   const closeMobileMenu = () => setClick(false);

//   const showButton = () => {
//     setButton(window.innerWidth > 960);
//   };

//   useEffect(() => {
//     showButton();
//     window.addEventListener('resize', showButton);
//     return () => window.removeEventListener('resize', showButton);
//   }, []);

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
//           Umiya T&T
//         </Link>

//         <div className="menu-icon" onClick={handleClick}>
//           {click ? <FaTimes /> : <FaBars />}
//         </div>

//         <ul className={click ? 'nav-menu active' : 'nav-menu'}>
//           <li className="nav-item">
//             <Link to="/" className="nav-links" onClick={closeMobileMenu}>
//               Home
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/about" className="nav-links" onClick={closeMobileMenu}>
//               About
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/trips" className="nav-links" onClick={closeMobileMenu}>
//               Trips
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/blog" className="nav-links" onClick={closeMobileMenu}>
//               Blog
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/contact" className="nav-links" onClick={closeMobileMenu}>
//               Contact
//             </Link>
//           </li>
//         </ul>

//         {button && (
//           <button className="btn--outline">SIGN UP</button>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState  } from 'react';
import './Navbar.css';
import { NavLink,useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // const toggleMenu = () => {
  //   setMenuOpen(!menuOpen);
  // };

    React.useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
    {/* <nav className="navbar-glass">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          Umiya Tour&Travels
        </NavLink>
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              end
            >
              ImageSlide
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/service"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Service
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/blog"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Blog
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/review"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Review
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/team"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Team
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Contact
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/destination"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Destination
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/packagecard"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              PackageCard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/packagedetails"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              PackageDetails 
            </NavLink>
          </li>
          <li className="nav-item nav-button">
            <NavLink
              to="/signup"
              className={({ isActive }) => (isActive ? 'btn-nav active' : 'btn-nav')}
            >
              SignUp
            </NavLink>
          </li>
        </ul>
      </div>
    </nav> */}
      <nav className="navbar-glass">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          {/* <img src="/image/umiyalogo.jpg" alt="logo" className="logo-icon" /> */}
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
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              end
            >
              ImageSlide
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/service"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Service
            </NavLink>
          </li>
          <li className="nav-item">
           <NavLink
              to="/blog"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Blog
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/review"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Review
            </NavLink>
          </li>
          <li className="nav-item">
             <NavLink
              to="/team"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Team
            </NavLink>
          </li>
          <li className="nav-item">
             <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Contact
            </NavLink>
          </li>
          <li className="nav-item">
             <NavLink
              to="/destination"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Destination
            </NavLink>
          </li>
          <li className="nav-item nav-icon-right">
            {/* <img src="/image/umiya_mataji.jpg" alt="mataji" className="logo-icon-right" /> */}
          </li>
        </ul>
      </div>
    </nav>
    </>
  );
};

export default Navbar;

