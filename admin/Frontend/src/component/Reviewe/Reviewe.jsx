import React, { useEffect, useState, useRef } from 'react';
import './Reviewe.css';
import { getreview, postreview, deletereview, updatereview } from '../../service/reviewservice';

function Reviewe() {
  // State for fetched reviews
  const [reviewsList, setReviewsList] = useState([]);

  // Form state
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState('');
  const [image, setImage] = useState('');
  const [avatar, setAvatar] = useState('');
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Ref for horizontal scroll
  const reviewscrollRef = useRef(null);

  // Fetch all reviews
  const fetchReviewData = async () => {
    try {
      const data = await getreview();
      if (Array.isArray(data)) setReviewsList(data);
    } catch (error) {
      console.log("Failed to fetch reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviewData();
  }, []);

  // Handle form submit (Add / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, location, review: reviewText, rating: Number(rating), image, avatar };

    try {
      if (editMode && editId) {
        await updatereview(editId, payload);
        alert("Review updated successfully!");
      } else {
        await postreview(payload);
        alert("Review added successfully!");
      }

      // Reset form
      setName('');
      setLocation('');
      setReviewText('');
      setRating('');
      setImage('');
      setAvatar('');
      setEditId(null);
      setEditMode(false);

      // Refresh review list
      fetchReviewData();
    } catch (error) {
      console.log("Error submitting review:", error);
      alert("Failed to submit review");
    }
  };

  // Delete review
  const handleDelete = async (id) => {
    try {
      await deletereview(id);
      setReviewsList((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.log("Failed to delete review:", error);
    }
  };

  // Horizontal scroll function
  const reviewScroll = (direction) => {
    const { current } = reviewscrollRef;
    const scrollAmount = 300;
    if (current) {
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Form Section */}
      <div className="styled-title">
        <h2>Review Form</h2>
        <div className="custom-underline"></div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='container'>
          <div className='box'>
            <label className='title'>Name</label>
            <input type="text" className='input' value={name} onChange={(e) => setName(e.target.value)} />

            <label className='title'>Location</label>
            <input type="text" className='input' value={location} onChange={(e) => setLocation(e.target.value)} />

            <label className='title'>Review</label>
            <input type="text" className='input' value={reviewText} onChange={(e) => setReviewText(e.target.value)} />

            <label className='title'>Rating</label>
            <input type="number" className='input' value={rating} onChange={(e) => setRating(e.target.value)} />

            <label className='title'>Image URL / Name</label>
            <input type="text" className='input' value={image} onChange={(e) => setImage(e.target.value)} />

            <label className='title'>Avatar URL / Name</label>
            <input type="text" className='input' value={avatar} onChange={(e) => setAvatar(e.target.value)} />

            <input type="submit" value={editMode ? "Update" : "Add"} />
          </div>
        </div>
      </form>

      {/* Review Display Section */}
      <div className="styled-title">
        <h2>Review Data</h2>
        <div className="custom-underline"></div>
      </div>

      <div className="container">
        <div className="testimonial-wrapper">
          <button className="arrow left" onClick={() => reviewScroll('left')}>&lt;</button>
          <div className="testimonial-carousel" ref={reviewscrollRef}>
            {Array.isArray(reviewsList) && reviewsList.map((item) => (
              <div className="testimonial-card" key={item._id}>
                <img className="review-image" src={item.image} alt="trip" />
                <div className="stars">{'⭐'.repeat(item.rating)}</div>
                <p className="review-text">{item.review}</p>
                <p className="readmore">Read more...</p>
                <div className="user-info">
                  <img className="avatar" src={item.avatar} alt={item.name} />
                  <div>
                    <strong>{item.name}</strong><br />
                    <span className="location">{item.location}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => {
                    setName(item.name);
                    setLocation(item.location);
                    setReviewText(item.review);
                    setRating(item.rating);
                    setImage(item.image);
                    setAvatar(item.avatar);
                    setEditId(item._id);
                    setEditMode(true);
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
          <button className="arrow right" onClick={() => reviewScroll('right')}>&gt;</button>
        </div>
      </div>
    </div>
  );
}

export default Reviewe;
