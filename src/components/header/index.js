import "../../styles/header.scss";
import Search from "./search";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { UserProfile } from "./userProfile";
import { Nav } from "./nav";
import useIsMobile from "../../customHooks/useIsMobile";

export default function Header() {
  const [showSidebar, setShowSidebar] = useState(false);
  const location = useLocation();
  const [activePath, setActivePath] = useState(location.pathname);
  const isMobile = useIsMobile();

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location]);

  const toggleSidebar = useCallback(
    () => setShowSidebar((preVal) => !preVal),
    [],
  );

  function closeSidebar() {
    setShowSidebar(false);
  }

  return (
    <header className="app-header">
      <div className="sidebar-nav">
        <div className="hamburger" onClick={toggleSidebar}>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className={`sidebar ${showSidebar ? "open" : ""}`} id="sidebar">
          <UserProfile isMobile={isMobile} />
          <Nav
            toggleSidebar={toggleSidebar}
            activePath={activePath}
            isMobile={isMobile}
          />
        </div>
        <div
          className={`overlay ${showSidebar ? "show" : ""}`}
          id="overlay"
          onClick={closeSidebar}
        ></div>
      </div>
      <div className="top-nav flex-container">
        <div className="left-nav flex-container">
          <div className="app-title">
            <Link to="/">
              <span>Video App</span>
            </Link>
          </div>
          <Nav activePath={activePath} isMobile={isMobile} />
        </div>
        <div className="right-nav flex-container">
          <Search />
          <UserProfile isMobile={isMobile} />
        </div>
      </div>
    </header>
  );
}
