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
            to="/user"
            className={`nav-link text-white ${
              currentPath === "/user" || currentPath === "/userForm"
                ? "active bg-primary"
                : ""
            }`}
          >
            <i className="bi bi-people me-2"></i>
            Users
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link
            to="/feature"
            className={`nav-link text-white ${
              currentPath.startsWith("/feature") ||
              currentPath === "/featureForm"
                ? "active bg-primary"
                : ""
            }`}
          >
            <i className="bi bi-people me-2"></i>
            Feature
          </Link>
        </li>
      </ul>
    </div>
  );
}
