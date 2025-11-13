import React, { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import "./PackageCard.css";
import {
  getPackageCards,
  postPackageCard,
  updatePackageCard,
  deletePackageCard,
} from "../../service/packeageCard";
import { getDestinations, getPackagesByDestination } from "../../service/destination";

function PackageCard() {
  const { slug } = useParams();
  const [packages, setPackages] = useState([]);
  const [name, setName] = useState("");
  const [slugValue, setSlugValue] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [destination, setDestination] = useState("");
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // For dropdown destinations
  const [destinations, setDestinations] = useState([]);

  // Fetch destinations for dropdown on mount
  useEffect(() => {
    async function fetchDestinations() {
      const data = await getDestinations();
      if (Array.isArray(data)) setDestinations(data);
      else setDestinations([]);
    }
    fetchDestinations();
  }, []);

  // Fetch packages for selected destination slug
  const fetchPackages = useCallback(async () => {
    try {
      const data = await getPackagesByDestination(slug);
      if (Array.isArray(data)) {
        setPackages(data);
      } else if (data?.packages && Array.isArray(data.packages)) {
        setPackages(data.packages);
      } else {
        setPackages([]);
        console.warn("API did not return array, got:", data);
      }
    } catch (error) {
      console.error("Error fetching packages:", error);
      setPackages([]);
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      fetchPackages();
      // If you want to automatically select the destination with the matching slug:
      const destObj = destinations.find(d => d.slug === slug);
      if (destObj) setDestination(destObj._id);
    }
  }, [slug, fetchPackages, destinations]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !slugValue || !image || !price || !duration || !destination) {
      alert("Please fill in all fields");
      return;
    }
    const payload = { name, slug: slugValue, image, price: Number(price), duration, destination };
    try {
      if (editMode && editId) {
        await updatePackageCard(editId, payload);
        alert("Package updated successfully");
      } else {
        await postPackageCard(payload);
        alert("Package added successfully");
      }
      fetchPackages();
      resetForm();
    } catch (error) {
      console.error("Error adding/updating package:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this package?")) return;
    try {
      await deletePackageCard(id);
      setPackages((prev) => prev.filter((item) => item._id !== id));
      alert("Package deleted");
    } catch (error) {
      console.error("Error deleting package:", error);
    }
  };

  const resetForm = () => {
    setName("");
    setSlugValue("");
    setImage("");
    setPrice("");
    setDuration("");
    setDestination("");
    setEditId(null);
    setEditMode(false);
  };

  return (
    <div>
      <div className="styled-title">
        <h2>Package Card Form</h2>
        <div className="custom-underline"></div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="container">
          <div className="box">
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

            <label>Slug</label>
            <input type="text" value={slugValue} onChange={(e) => setSlugValue(e.target.value)} />

            <label>Image URL</label>
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)} />

            <label>Price</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

            <label>Duration</label>
            <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} />

            <label>Destination</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              <option value="">Select destination</option>
              {destinations.map((dest) => (
                <option key={dest._id} value={dest._id}>
                  {dest.name} - {dest._id}
                </option>
              ))}
            </select>

            <input type="submit" value={editMode ? "Update" : "Add"} />
            {editMode && (
              <button type="button" onClick={resetForm} style={{ backgroundColor: "#6c757d" }}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>

      <div className="container">
        <div className="styled-title">
          <h2>Packages for {slug}</h2>
          <div className="custom-underline"></div>
        </div>

        <div className="package-list">
          {packages.length === 0 ? (
            <p>No packages found for {slug}.</p>
          ) : (
            packages.map((pkg) => (
              <div key={pkg._id} className="package-card-wrapper">
                <Link to={`/package/${pkg.slug}`} className="destination-link">
                  <div className="package-card">
                    <img src={pkg.image} alt={pkg.name} />
                    <h3>{pkg.name}</h3>
                    <p>Price: ₹{pkg.price}</p>
                    <p>Duration: {pkg.duration}</p>
                    <p>
                      Destination: {destinations.find(d => d._id === pkg.destination)?.name || pkg.destination}
                    </p>
                  </div>
                </Link>

                <div className="actions">
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(pkg._id);
                      setEditMode(true);
                      setName(pkg.name);
                      setSlugValue(pkg.slug);
                      setImage(pkg.image);
                      setPrice(pkg.price);
                      setDuration(pkg.duration);
                      setDestination(pkg.destination);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(pkg._id)}
                    style={{ backgroundColor: "#dc3545" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default PackageCard;