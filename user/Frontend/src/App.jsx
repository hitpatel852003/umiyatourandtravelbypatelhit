import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/navbar/NavBar'
import Footer from './component/Footer/Footer'
import ImageSlide from './component/imageslide/ImageSlide'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Home from './component/Home/Home';
import About from './component/About/About';
import Trips from './component/Trips/Trips';
import Blog from './component/Blog/Blog';
import Contact from './component/Contact/Contact';
import PackageCard from './component/PackageCard/PackageCard'
import PackageDetails from './component/PackageDetails/PackageDetails'
import Login from './component/Login/Login'
import Register from './component/Register/Register'
import Profile from './component/Profile/Profile'
import PrivateRoute from './component/PrivateRoute/PrivateRoute'
import 'bootstrap/dist/css/bootstrap.min.css';

// In your App.jsx or index.js
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Navbar />
      <ImageSlide/>
      <Routes>
        {/* <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} /> */}

        <Route path="/" element={<Home />} />
        <Route path="/destination/:slug" element={<PackageCard />} />
        <Route path='/package/:slug' element={<PackageDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
