import React, { useEffect, useRef, useState } from 'react'
import './Trips.css';
import Footer from '../Footer/Footer';
import { getpackage } from '../../services/tourandtravelsservices'
import { Link } from "react-router-dom";


function Trips() {
  const [destination, setdestination] = useState([]);
  const [worlddestinations, setworlddestinations] = useState([]);

  useEffect(() => {
    const packageDataFetch = async () => {
      const data = await getpackage();
      setdestination(data?.Destination || []);
      setworlddestinations(data?.Destination || []);
    }

    packageDataFetch();
  }, [])

  // this is packeage slide
  // india
  const carouselRef = useRef();

  const indiascroll = (direction) => {
    const scrollAmount = 200; // Adjust for speed/distance
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  }

  const uniqueDestinations = Object.values(
    destination.reduce((acc, item) => {
      if (!acc[item.slug]) acc[item.slug] = item;
      return acc;
    }, {})
  );


  //world 
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 270;
    if (direction === "left") {
      current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const uniqueDestinations1 = Object.values(
    worlddestinations.reduce((acc, item) => {
      if (!acc[item.slug]) acc[item.slug] = item;
      return acc;
    }, {})
  );

  return (
    <div>
      <br />
      {/* india pacekage start*/}
      <div className='container'>
        <div className="styled-title">
          <h2>Popular Indian Destination</h2>
          <p className="subtitle">Crafted Adventures Across Incredible India</p>
          <div className="custom-underline"></div>
        </div>
        <div className="destination-carousel-container">
          <button className="destination-nav-button left" onClick={() => indiascroll("left")}>&lt;</button>
          <div className="destination-carousel" ref={carouselRef}>
            {uniqueDestinations
              .filter(dest => dest.category?.toLowerCase() === 'india')
              .map((dest, index) => {
                if (!dest.slug) return null;
                return (
                  <Link
                    className="destination-carousel-card"
                    to={`/destination/${dest.slug}`}
                    key={dest.slug}
                    style={{ backgroundImage: `url(${dest.image})` }}
                    loading="lazy"
                  >
                    <div className="destination-card-overlay">
                      <h3>{dest.name}</h3>
                    </div>
                  </Link>
                );
              })}
          </div>
          <button className="destination-nav-button right" onClick={() => indiascroll("right")}>&gt;</button>
        </div>
      </div>
      {/* india pacekage end */}
      <br />
      {/* world pacekage end */}
      <div className="container">
        <div className="styled-title">
          <h2>Popular International Destinations</h2>
          <p className="subtitle">Handpicked Adventures to Global Hotspots</p>
          <div className="custom-underline"></div>
        </div>

        <div className="destination-carousel-container">
          <button className="destination-nav-button left" onClick={() => scroll("left")}>&lt;</button>
          <div className="destination-carousel" ref={scrollRef}>
            {uniqueDestinations1
              .filter(dest => dest.category?.toLowerCase() === 'world')
              .map((dest, index) => {
                if (!dest.slug) return null;
                return (
                  <Link
                    className="destination-carousel-card"
                    to={`/destination/${dest.slug}`}  // ✅ FIXED
                    key={dest.slug}
                    style={{ backgroundImage: `url(${dest.image})` }}
                    loading="lazy"
                  >
                    <div className="destination-card-overlay">
                      <h3>{dest.name}</h3>
                    </div>
                  </Link>
                );
              })}
          </div>
          <button className="destination-nav-button right" onClick={() => scroll("right")}>&gt;</button>
        </div>
      </div>
      {/* world pacekage end */}
    </div>

  )
}

export default Trips





