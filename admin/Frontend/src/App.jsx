import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Navbar from './component/navbar/NavBar'
import Imageslide from './component/Imageslide/ImageSlide';
import Service from './component/servicee/servicee';
import Blog from './component/Blog/Blog';
import Review from './component/Reviewe/Reviewe';
import Team from './component/Team/Team';
import Contact from './component/Contact/Contact';
import Destination from './component/Destination/Destination';
import PackageCard from './component/PackageCard/PackageCard';
import PackageDetails from './component/PackageDetials/PackageDetils'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Imageslide />} />
        <Route path='/service' element={<Service />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/review' element={<Review />} />
        <Route path='/team' element={<Team />} />
        <Route path='/contact' element={<Contact />} />

        {/* Destination list page */}
        <Route path='/destination' element={<Destination />} />

        {/* Packages by destination (dynamic slug) */}
        <Route path='/destination/:slug' element={<PackageCard />} />

        {/* Package details by slug */}
        <Route path='/package/:slug' element={<PackageDetails />} />
      </Routes>
    </Router>
  )
}

export default App