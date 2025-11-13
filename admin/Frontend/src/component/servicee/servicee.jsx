import React, { useEffect, useState } from 'react';
import { getservice, postservice, deleteservice, updateservice } from '../../service/service';
import './service.css';

function Service() {
  // State
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('');
  const [editId, setEditId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const data = await getservice();
      setServices(data);
    } catch (error) {
      console.log("Error fetching services:", error);
    }
  };

  // Add / Update service
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, description, icon };

    try {
      if (editMode && editId) {
        await updateservice(editId, payload);
        alert("Service updated successfully");
      } else {
        await postservice(payload);
        alert("Service added successfully");
      }

      fetchServices();
      setEditId(null);
      setEditMode(false);
      setTitle('');
      setDescription('');
      setIcon('');
    } catch (error) {
      console.log("Error submitting service:", error);
    }
  };

  // Delete service
  const handleDelete = async (id) => {
    try {
      await deleteservice(id);
      setServices((prev) => prev.filter((service) => service._id !== id));
    } catch (error) {
      console.log("Error deleting service:", error);
    }
  };

  return (
    <div>
      <section className="services-section">
        <div className="services-container">
          <div className="styled-title">
            <h2>Our Premium Services Form</h2>
            <div className="custom-underline"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="container">
              <div className="box">
                <label className="title">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />

                <label className="title">Description</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />

                <label className="title">Icon</label>
                <input type="text" value={icon} onChange={(e) => setIcon(e.target.value)} />

                <input type="submit" value={editMode ? "Update" : "Add"} />
              </div>
            </div>
          </form>

          {/* Services Data */}
          <div className="styled-title">
            <h2>Our Premium Services Data</h2>
            <div className="custom-underline"></div>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card" key={service._id}>
                <i className={`${service.icon} icon`}></i>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <button
                  type="button"
                  style={{
                    backgroundColor: 'blue',
                    color: 'white',
                    padding: '8px 16px',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    setEditId(service._id);
                    setEditMode(true);
                    setTitle(service.title);
                    setDescription(service.description);
                    setIcon(service.icon);
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(service._id)}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    padding: '8px 16px',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Service;
