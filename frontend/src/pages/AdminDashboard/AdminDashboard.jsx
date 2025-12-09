import React, { useEffect, useState } from "react";
import api from "../../lib/api";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [channels, setChannels] = useState([]);
  const [activeTab, setActiveTab] = useState("users");

  useEffect(() => {
    if (activeTab === "users") {
      api
        .get("/admin/users")
        .then((res) => setUsers(res.data))
        .catch(console.error);
    } else if (activeTab === "channels") {
      api
        .get("/channels")
        .then((res) => setChannels(res.data))
        .catch(console.error);
    }
  }, [activeTab]);

  return (
    <div className="admin-container">
      <h2 className="admin-title">Admin Dashboard</h2>
      <div className="admin-tabs">
        <button
          className={`admin-tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
        <button
          className={`admin-tab-btn ${
            activeTab === "channels" ? "active" : ""
          }`}
          onClick={() => setActiveTab("channels")}
        >
          Channels
        </button>
      </div>

      {activeTab === "users" && (
        <div className="admin-panel">
          <h3 className="admin-panel-title">Users</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "channels" && (
        <div className="admin-panel">
          <h3 className="admin-panel-title">Channels</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Enabled</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((channel) => (
                <tr key={channel.id}>
                  <td>{channel.name}</td>
                  <td>{channel.category}</td>
                  <td>{channel.enabled ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
