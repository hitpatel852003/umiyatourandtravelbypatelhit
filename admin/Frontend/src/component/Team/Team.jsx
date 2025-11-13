import React, { useState, useEffect } from 'react';
import './Team.css';
import { getteam, postteam, deleteteam, updateteam } from '../../service/teamservice';

function Team() {
  const [team, setteam] = useState([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // Fetch all team members
  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const data = await getteam();
      setteam(data);
    } catch (error) {
      console.log("Error fetching team:", error);
    }
  };

  // Submit handler for both POST and PUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { name, image };

    try {
      if (editMode && editId) {
        await updateteam(editId, payload);
        alert("Team member updated");
      } else {
        await postteam(payload);
        alert("Team member added");
      }

      // Refresh and reset form
      fetchTeam();
      setName('');
      setImage('');
      setEditId(null);
      setEditMode(false);
    } catch (error) {
      console.error("Error in submit:", error);
    }
  };

  // Delete handler
  const handeldelete = async (id) => {
    await deleteteam(id);
    setteam((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <div>
      <section className="team-section">
        <div className="styled-title">
          <h2 className='team'>Meet Our Team</h2>
          <div className="custom-underline"></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className='container'>
            <div className='box'>
              <label className='title'>Name</label>
              <br />
              <input
                type="text"
                name='name'
                className='input'
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <br />
              <label className='title'>Choose the image</label>
              <br />
              <input
                type="text"
                name='image'
                className='input'
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
              />
              <br />
              <input type="submit" value={editMode ? "Update" : "Add"} />
            </div>
          </div>
        </form>

        <div className="team-container">
          {team.map((member) => (
            <div className="team-card" key={member._id}>
              <img src={member.image} alt={member.name} className="team-img" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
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
                  setEditId(member._id);
                  setName(member.name);
                  setImage(member.image);
                  setEditMode(true);
                }}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handeldelete(member._id)}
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
      </section>
    </div>
  );
}

export default Team;
