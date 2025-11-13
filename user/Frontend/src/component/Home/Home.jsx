import React, { useEffect, useRef, useState } from 'react';
import { gethome } from '../../services/tourandtravelsservices';
import './Home.css';
import { Link } from "react-router-dom";
import axios from "axios";
import Blog from '../Blog/Blog';
import Trips from '../Trips/Trips';


function Home() {
  const [servicess, setServices] = useState([]);
  const [destination, setDestination] = useState([]);
  const [worlddestinations, setWorldDestinations] = useState([]);
  // const [blogs, setBlogs] = useState([]);
  const [review, setReview] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const data = await gethome();
        setServices(data?.Services || []);
        setDestination(data?.Destination || []);
        setWorldDestinations(data?.Destination || []);
        // setBlogs(data?.Blog || []);
        setReview(data?.Review || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const carouselRef = useRef();
  const scrollRef = useRef(null);


  const scrollCarousel = (ref, direction, amount = 270) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth"
      });
    }
  };

  const uniqueDestinations = Object.values(
    destination.reduce((acc, item) => {
      if (!acc[item.slug]) acc[item.slug] = item;
      return acc;
    }, {})
  );

  const uniqueDestinations1 = Object.values(
    worlddestinations.reduce((acc, item) => {
      if (!acc[item.slug]) acc[item.slug] = item;
      return acc;
    }, {})
  );

  //  review
  const reviewRef = useRef(null);

  const scrollCarousel1 = (direction) => {
    if (direction === "left") {
      reviewRef.current.scrollBy({ left: -320, behavior: "smooth" });
    } else {
      reviewRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  // whatapp funcation 
  const whatsappNumber = "919998223672"; // your business number

  const handleClick = async (serviceName) => {
    try {
      await axios.post("http://localhost:3007/api/inquiries/new", {
        service: serviceName,
      });

      const message = `Hi, I'm interested in the ${serviceName}, Please provide me a Detilas`;
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;
      window.open(whatsappURL, "_blank");
    } catch (error) {
      alert("Error saving inquiry. Please try again.");
      console.error(error);
    }
  };


  return (
    <>
      <br />
      {/* service start */}
      <div className="container">
        <div className="styled-title">
          <h2>Our Premium Services</h2>
          <p className="subtitle">Tailor-made experiences for unforgettable journeys</p>
          <div className="custom-underline"></div>
        </div>
        <section className="services-section">
          <div className="services-container">
            <div className="services-grid">
              {servicess.map((service, index) => (
                <div className="service-card" key={index} onClick={() => handleClick(service.title)}>
                  <i className={service.icon + ' icon'}></i>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      {/* service end */}
      {/* destination start */}
      <Trips></Trips>
      {/* indian start */}
      {/* <div className="destination-section-bg">
        <div className='container'>
          <div className="styled-title">
            <h2>Popular Indian Destination</h2>
            <p className="subtitle">Crafted Adventures Across Incredible India</p>
            <div className="custom-underline"></div>
          </div>
          <div className="destination-carousel-container">
            <button className="destination-nav-button left" onClick={() => scrollCarousel(carouselRef, "left", 200)}>&lt;</button>
            <div className="destination-carousel" ref={carouselRef}>
              {uniqueDestinations
                .filter(dest => dest.category?.toLowerCase() === 'india')
                .map(dest => (
                  <Link
                    className="destination-carousel-card"
                    to={`/destination/${dest.slug}`}
                    key={dest.slug}
                    style={{ backgroundImage: `url(${dest.image})` }}
                  >
                    <div className="destination-card-overlay">
                      <h3>{dest.name}</h3>
                    </div>
                  </Link>
                ))}
            </div>
            <button className="destination-nav-button right" onClick={() => scrollCarousel(carouselRef, "right", 200)}>&gt;</button>
          </div>
        </div>
      </div> */}
      {/* indian end */}
      {/* world start */}
      {/* <div className="container">
        <div className="styled-title">
          <h2>Popular International Destinations</h2>
          <p className="subtitle">Handpicked Adventures to Global Hotspots</p>
          <div className="custom-underline"></div>
        </div>
        <div className="destination-carousel-container">
          <button className="destination-nav-button left" onClick={() => scrollCarousel(scrollRef, "left", 200)}>&lt;</button>
          <div className="destination-carousel" ref={scrollRef}>
            {uniqueDestinations1
              .filter(dest => dest.category?.toLowerCase() === 'world')
              .map(dest => (
                <Link
                  className="destination-carousel-card"
                  to={`/destination/${dest.slug}`}
                  key={dest.slug}
                  style={{ backgroundImage: `url(${dest.image})` }}
                >
                  <div className="destination-card-overlay">
                    <h3>{dest.name}</h3>
                  </div>
                </Link>
              ))}
          </div>
          <button className="destination-nav-button right" onClick={() => scrollCarousel(scrollRef, "right", 200)}>&gt;</button>
        </div>
      </div> */}
      {/* world end */}
      {/* destination end */}
      {/* blog start */}
      <Blog></Blog>
      {/* <div className="blog-section-bg">
        <div className="styled-title">
          <h2>Blog</h2>
          <p className="subtitle">Discover Handpicked Journeys to the Hottest Global Destinations.</p>
          <div className="custom-underline"></div>
        </div>
        <section className="blog-section">
          {blogs.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </section>
      </div> */}
      {/* blog end */}
      {/* review start */}
      <div className="container">
        <div className="styled-title">
          <h2>Review</h2>
          <p className="subtitle">What Our Guests Are Saying</p>
          <div className="custom-underline"></div>
        </div>
        <div className="testimonial-wrapper">
          {/* <button className="arrow left" onClick={() => scrollCarousel1("left")}>
            &lt;
          </button> */}

          <div className="testimonial-carousel" ref={reviewRef}>
            {review.map((item) => (
              <div className="testimonial-card" key={item._id}>
                <img className="review-image" src={item.image} alt="trip" />
                <div className="stars">{"⭐".repeat(item.rating)}</div>
                <p className="review-text">{item.review}</p>
                <div className="user-info">
                  <div>
                    <strong>{item.name}</strong>
                    <br />
                    <span className="location">{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <button className="arrow right" onClick={() => scrollCarousel1("right")}>
            &gt;
          </button> */}
        </div>
      </div>
      {/* review end */}
    </>
  );
}

export default Home;
