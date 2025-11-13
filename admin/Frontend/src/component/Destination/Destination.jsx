import React, { useEffect, useRef, useState } from "react";
import "./Destination.css";
import {
  getDestinations,
  postDestination,
  updateDestination,
  deleteDestination,
} from "../../service/destination";
import { Link } from "react-router-dom";

function Destination() {
  const [destinations, setDestinations] = useState([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("India");
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const indiaRef = useRef();
  const worldRef = useRef();

  // ✅ Fetch destinations on mount
  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const data = await getDestinations();
      setDestinations(data || []); // fallback to []
    } catch (error) {
      console.error("Error fetching destinations:", error);
    }
  };

  // ✅ Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !slug || !image || !category) {
      alert("Please fill in all fields");
      return;
    }

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      image: image.trim(),
      category,
    };

    try {
      if (editMode && editId) {
        await updateDestination(editId, payload);
        alert("Destination updated successfully");
      } else {
        await postDestination(payload);
        alert("Destination added successfully");
      }

      await fetchDestinations();
      resetForm();
    } catch (error) {
      console.error("Error adding/updating destination:", error);
    }
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this destination?"
    );
    if (!confirmDelete) return;

    try {
      await deleteDestination(id);
      setDestinations((prev) => prev.filter((item) => item._id !== id));
      alert("Destination deleted");
    } catch (error) {
      console.error("Error deleting destination:", error);
    }
  };

  // ✅ Reset form fields
  const resetForm = () => {
    setName("");
    setSlug("");
    setImage("");
    setCategory("India");
    setEditId(null);
    setEditMode(false);
  };

  // ✅ Carousel scroll
  const scrollCarousel = (ref, direction, amount = 270) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  // ✅ Render carousel with edit/delete buttons
  const renderCarousel = (filteredDestinations, ref) => {
    if (filteredDestinations.length === 0) return <p>No destinations found.</p>;

    return (
      <div className="destination-carousel-container">
        <button
          className="destination-nav-button left"
          onClick={() => scrollCarousel(ref, "left")}
        >
          &lt;
        </button>
        <div className="destination-carousel" ref={ref}>
          {filteredDestinations.map((dest) => (
            <Link
              key={dest._id} // ✅ moved key here
              to={`/destination/${dest.slug}`} // ✅ use slug
              className="destination-link"
            >
              <div
                className="destination-carousel-card"
                style={{ backgroundImage: `url(${dest.image})` }}
              >
                <div className="destination-card-overlay">
                  <h3>{dest.name}</h3>
                </div>

                <div className="destination-card-actions">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault(); // ✅ prevent Link navigation when editing
                      setEditId(dest._id);
                      setEditMode(true);
                      setName(dest.name);
                      setSlug(dest.slug);
                      setImage(dest.image);
                      setCategory(dest.category);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault(); // ✅ prevent Link navigation when deleting
                      handleDelete(dest._id);
                    }}
                    style={{ backgroundColor: "#dc3545" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <button
          className="destination-nav-button right"
          onClick={() => scrollCarousel(ref, "right")}
        >
          &gt;
        </button>
      </div>
    );
  };

  // ✅ Filter destinations
  const indianDestinations = destinations.filter(
    (d) => d.category?.toLowerCase() === "india"
  );
  const worldDestinations = destinations.filter(
    (d) => d.category?.toLowerCase() === "world"
  );

  return (
    <div>
      {/* ✅ Admin Form */}
      <div className="styled-title">
        <h2>Destination Form</h2>
        <div className="custom-underline"></div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="container">
          <div className="box">
            <label className="title">Name</label>
            <input
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label className="title">Slug</label>
            <input
              type="text"
              className="input"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />

            <label className="title">Category</label>
            <select
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="India">India</option>
              <option value="World">World</option>
            </select>

            <label className="title">Image URL</label>
            <input
              type="text"
              className="input"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />

            <input
              type="submit"
              className="submit"
              value={editMode ? "Update" : "Add"}
            />
          </div>
        </div>
      </form>

      {/* ✅ Indian Destinations */}
      <div className="container">
        <div className="styled-title">
          <h2>Popular Indian Destinations</h2>
          <p className="subtitle">Crafted Adventures Across Incredible India</p>
          <div className="custom-underline"></div>
        </div>
        {renderCarousel(indianDestinations, indiaRef)}
      </div>

      {/* ✅ World Destinations */}
      <div className="container">
        <div className="styled-title">
          <h2>Popular International Destinations</h2>
          <p className="subtitle">Handpicked Adventures to Global Hotspots</p>
          <div className="custom-underline"></div>
        </div>
        {renderCarousel(worldDestinations, worldRef)}
      </div>
    </div>
  );
}

export default Destination;
