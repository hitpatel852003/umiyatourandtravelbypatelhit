// src/Profile.jsx
import React, { useEffect, useState } from 'react';
import { getProfile } from '../../services/authservices'; // ✅ correct name

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await getProfile(); // ✅ correct function name
        setUser(res.data);
      } catch (err) {
        console.error("Profile fetch error:", err.response?.data?.message || err.message);
      }
    };

    fetchProfileData();
  }, []);

  if (!user) return <p>Loading profile...</p>;

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default Profile;
