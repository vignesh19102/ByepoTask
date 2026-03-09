/* eslint-disable */
import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const currentPath = location.pathname;

  const navbarTxt = () => {
    switch (currentPath) {
      case "/":
      case "/":
        return "Dashboard";

      case "/user":
      case "/userForm":
        return "User";

         case "/feature":
        return "feature";
      case "/featureForm":
        return "Feature";

      default:
        return "User";
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-primary px-4"
      style={{ height: "8vh" }}
    >
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="#">
          <i className="bi bi-grid-3x3-gap-fill me-2"></i>
          {navbarTxt()}
        </a>
        <div className="d-flex align-items-center">
          <div className="position-relative me-3">
            <i className="bi bi-bell text-white fs-5"></i>
          </div>
          <div className="position-relative me-3">
            <button
              className="btn text-white"
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <i className="bi bi-person-circle me-2"></i>
            </button>
            {menuOpen && (
              <ul
                className="dropdown-menu dropdown-menu-end show"
                style={{ position: "absolute", right: 0 }}
              >
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      localStorage.clear();
                      window.location.href = "/";
                    }}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
