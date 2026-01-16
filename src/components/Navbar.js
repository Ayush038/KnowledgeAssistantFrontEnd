import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="navbar-left" onClick={() => navigate("/workspace")}>
        <img src="/Logo.png" alt="Logo" className="app-logo" />
        <span className="app-title">Knowledge Assistant</span>
      </div>

      {/* CENTER (DESKTOP ONLY) */}
      <div className="navbar-center">
        <div className="nav-toggle">
          <button
            className={`nav-btn ${
              location.pathname === "/workspace" ? "active" : ""
            }`}
            onClick={() => navigate("/workspace")}
          >
            Workspace
          </button>

          {user?.role === "admin" && (
            <button
              className={`nav-btn ${
                location.pathname === "/admin" ? "active" : ""
              }`}
              onClick={() => navigate("/admin")}
            >
              Admin
            </button>
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div className="navbar-right" ref={dropdownRef}>
        <button
          className="user-trigger"
          onClick={() => setOpen((prev) => !prev)}
        >
          👤 {user?.username}
        </button>

        {open && (
          <div className="user-dropdown">
            {/* NAVIGATION (TABLET + MOBILE) */}
            <button
              className="dropdown-nav-btn"
              onClick={() => navigate("/workspace")}
            >
              Workspace
            </button>

            {user?.role === "admin" && (
              <button
                className="dropdown-nav-btn"
                onClick={() => navigate("/admin")}
              >
                Admin
              </button>
            )}

            <div className="dropdown-divider" />

            <div className="user-row">
              <span className="label">User</span>
              <span className="value">{user?.username}</span>
            </div>

            <div className="user-row">
              <span className="label">Role</span>
              <span className="value">{user?.role}</span>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;