import React, { useEffect, useState } from 'react';
import './ImageSlide.css';
import Slider from 'react-slick';
import { getimageslide, postimageslide, deleteimageslide, updateimageslide } from '../../service/imageslideservice';

function ImageSlide() {
  const [slides, setSlides] = useState([]);
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSlides = async () => {
    try {
      const data = await getimageslide();
      setSlides(data || []);
    } catch (error) {
      console.log("Error fetching slides:", error);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = { title, image };
    try {
      if (editMode && editId) {
        await updateimageslide(editId, payload);
        alert('Slide updated successfully');
      } else {
        await postimageslide(payload);
        alert('Slide added successfully');
      }
      await fetchSlides();
      setTitle('');
      setImage('');
      setEditMode(false);
      setEditId(null);
    } catch (error) {
      console.log("Error adding/updating slide:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slide?")) return;
    setLoading(true);
    try {
      await deleteimageslide(id);
      setSlides(prev => prev.filter(slide => slide._id !== id));
      alert('Slide deleted successfully');
    } catch (error) {
      console.log("Error deleting slide:", error);
    } finally {
      setLoading(false);
    }
  };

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
    <div>
      <form onSubmit={handleSubmit}>
        <div className='container'>
          <div className="styled-title">
            <h2>Image Slider</h2>
            <div className="custom-underline"></div>
          </div>
          <div className='box'>
            <label className='title'>Title</label>
            <input
              type="text"
              className='input'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <label className='title'>Image URL</label>
            <input
              type="text"
              className='input'
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {editMode ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </form>

      <div className="hero-carousel">
        <Slider {...settings}>
          {slides?.map((slide, index) => (
            <div key={slide._id} className="slide">
              <img src={slide.image} alt={`slide-${index}`} className="slide-image" />
              <div className="slide-text">
                <h1>{slide.title}</h1>
              </div>
              <button
                type="button"
                style={{ backgroundColor: 'blue', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' }}
                onClick={() => {
                  setEditId(slide._id);
                  setEditMode(true);
                  setImage(slide.image);
                  setTitle(slide.title);
                }}
                disabled={loading}
              >
                Edit
              </button>
              <button
                type="button"
                style={{ backgroundColor: '#dc3545', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                onClick={() => handleDelete(slide._id)}
                disabled={loading}
              >
                Delete
              </button>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default ImageSlide;
