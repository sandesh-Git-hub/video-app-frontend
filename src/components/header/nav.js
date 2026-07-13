import { Link } from "react-router-dom";
import { useCallback } from "react";

export const Nav = ({ toggleSidebar, activePath, isMobile }) => {
  const onLinkClick = useCallback(() => {
    if (isMobile && toggleSidebar) {
      toggleSidebar();
    }
  });

  return (
    <div className="nav">
      <nav>
        <ul className="nav-list flex-container">
          <li className={`nav-item ${activePath === "/" ? "active-item" : ""}`}>
            <Link onClick={onLinkClick} to="/">
              Home
            </Link>
          </li>
          <li
            className={`nav-item ${activePath === "/pricing" ? "active-item" : ""}`}
          >
            <Link onClick={onLinkClick} to="/pricing">
              Pricing
            </Link>
          </li>
          <li
            className={`nav-item ${activePath === "/about" ? "active-item" : ""}`}
          >
            <Link onClick={onLinkClick} to="/about">
              About
            </Link>
          </li>
          {isMobile && (
            <li>
              <Link onClick={onLinkClick} to="/logout">
                Logout
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
};
