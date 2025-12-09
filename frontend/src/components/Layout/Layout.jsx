import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Layout.css";

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="layout-container">
      <nav className="layout-nav">
        <div className="layout-nav-content">
          <Link to="/" className="layout-logo">
            IPTV Portal
          </Link>
          <div className="layout-nav-links">
            <Link to="/" className="layout-nav-link">
              TV Channels
            </Link>
            <Link to="/vod" className="layout-nav-link">
              VOD
            </Link>
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link to="/admin" className="layout-admin-link">
                    Admin
                  </Link>
                )}
                <Link to="/profile" className="layout-nav-link">
                  Profile
                </Link>
                <button onClick={handleLogout} className="layout-logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="layout-nav-link">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
