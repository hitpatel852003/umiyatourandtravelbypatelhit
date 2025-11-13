import React, { useEffect, useState } from 'react';
import './ImageSlide.css';
import Slider from 'react-slick';
import { getimageslider } from '../../services/tourandtravelsservices';

function ImageSlide() {
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    const fetchImageSlides = async () => {
      try {
        const data = await getimageslider();
        setSlides(data?.ImageSlider || []); // Capital S matches backend
      } catch (error) {
        console.error('Error loading slides:', error);
      }
    };
    fetchImageSlides();
  }, []);

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    cssEase: 'ease-in-out',
    fade: false,
    pauseOnHover: false,
  };

  return (
    <div className="hero-carousel">
      {Array.isArray(slides) && slides.length > 0 ? (
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index} className="slide">
              <img src={slide.image} alt={`slide-${index}`} className="slide-image" />
              <div className="slide-text">
                <h1>{slide.title}</h1>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <p>No slides found</p>
      )}
    </div>
  );
}

export default ImageSlide;
