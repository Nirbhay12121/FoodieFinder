import { useState, useEffect } from "react";
import { api } from "../services/api";

function Profile() {
  const [user, setUser] = useState({});
  const [name, setName] = useState("");

  useEffect(() => {
    api.get(`/users/${localStorage.getItem("userId")}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error("Error fetching profile", err));
  }, []);

  const updateProfile = async () => {
    try {
      await api.put(`/users/${localStorage.getItem("userId")}`, { name });
      alert("Profile updated!");
    } catch (error) {
      console.error("Profile update failed", error.response.data);
    }
  };

  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
      <input type="text" placeholder="New Name" onChange={(e) => setName(e.target.value)} />
      <button onClick={updateProfile}>Update</button>
    </div>
  );
}

export default Profile;
