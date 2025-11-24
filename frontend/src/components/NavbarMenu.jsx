// src/components/NavbarMenu.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NavbarMenu() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">

        {/* Brand */}
        <Link className="navbar-brand" to="/">
          PsychSupport
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Chat
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/screening">
                Screening
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/appointments">
                Appointments
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/forum">
                Forum
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/resources">
                Resources
              </Link>
            </li>

            {/* Admin Section */}
            <li className="nav-item">
              <Link className="nav-link" to="/admin">
                Admin
              </Link>
            </li>

          </ul>

          {/* Right side: Login / Logout */}
          <ul className="navbar-nav">
            {token ? (
              <li className="nav-item">
                <button
                  className="btn btn-light"
                  onClick={logout}
                >
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
