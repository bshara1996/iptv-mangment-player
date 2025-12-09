import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../lib/api";
import "./Profile.css";

const Profile = () => {
  const { user } = useAuth();
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    try {
      await api.put("/me/password", { currentPassword: password, newPassword });
      setMessage("Password updated successfully");
      setPassword("");
      setNewPassword("");
    } catch (error) {
      setMessage("Failed to update password");
    }
  };

  return (
    <div className="profile-container">
      <h2 className="profile-title">Profile</h2>
      <div className="profile-info">
        <p className="profile-info-item">
          <strong>Name:</strong> {user?.name}
        </p>
        <p className="profile-info-item">
          <strong>Email:</strong> {user?.email}
        </p>
        <p className="profile-info-item">
          <strong>Role:</strong> {user?.role}
        </p>
      </div>

      <h3 className="profile-subtitle">Change Password</h3>
      <form onSubmit={handlePasswordChange} className="profile-form">
        <div className="profile-form-group">
          <label className="profile-label">Current Password</label>
          <input
            type="password"
            className="profile-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="profile-form-group">
          <label className="profile-label">New Password</label>
          <input
            type="password"
            className="profile-input"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="profile-submit-btn">
          Update Password
        </button>
      </form>
      {message && <p className="profile-message">{message}</p>}
    </div>
  );
};

export default Profile;
