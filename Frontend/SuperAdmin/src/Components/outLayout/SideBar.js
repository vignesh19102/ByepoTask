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
            to="/organization"
            className={`nav-link text-white ${
              currentPath === "/organization" ||
              currentPath === "/organizationForm"
                ? "active bg-primary"
                : ""
            }`}
          >
            <i className="bi bi-bar-chart me-2"></i>
            Organization
          </Link>
        </li>
      </ul>
    </div>
  );
}
