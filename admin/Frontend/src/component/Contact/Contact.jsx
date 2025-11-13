import React, { useEffect, useState } from 'react';
import { getcontact, deletecontact } from '../../service/contactservice';
import './Contact.css';

function Contact() {
  const [contact, setContact] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data on mount
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const data = await getcontact();
        setContact(data || []);
      } catch (err) {
        console.log("Failed to fetch contacts:", err);
        setError("Failed to fetch contacts");
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  // Delete data
  const handelDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    try {
      await deletecontact(id);
      setContact((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log("Failed to delete contact:", err);
      alert("Failed to delete contact");
    }
  };

  if (loading) {
    return <div className="loading">Loading contacts...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <div className="styled-title">
        <h2>Contact Data</h2>
        <div className="custom-underline"></div>
      </div>

      {contact.length === 0 ? (
        <p>No contacts available.</p>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>#</th>
              <th className="col-id">ID</th>
              <th className="col-name">Name</th>
              <th className="col-email">Email</th>
              <th className="col-subject">Subject</th>
              <th className="col-message">Message</th>
              <th className="col-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {contact.map((item, index) => (
              <tr key={item._id}>
                <td className="text-center">{index + 1}</td>
                <td>{item._id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.subject}</td>
                <td>{item.message}</td>
                <td className="text-center">
                  <button
                    type="button"
                    onClick={() => handelDelete(item._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Contact;
