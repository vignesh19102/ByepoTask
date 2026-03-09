import { Link, useLocation } from "react-router-dom";

export default function SideBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="p-3" style={{ minHeight: "92vh" }}>
      <ul className="nav nav-pills flex-column">
        <li className="nav-item mb-2">
          <Link
            to="/"
            className={`nav-link text-white ${
              currentPath === "/" ? "active bg-primary" : ""
            }`}
          >
            <i className="bi bi-house-door me-2"></i>
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link
            to="/endUser"
            className={`nav-link text-white ${
              currentPath === "/endUser" ? "active bg-primary" : ""
            }`}
          >
            <i className="bi bi-search me-2"></i>
            End User
          </Link>
        </li>
      </ul>
    </div>
  );
}
