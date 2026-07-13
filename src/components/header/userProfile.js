import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "../../styles/userProfile.scss";

export const UserProfile = ({ isMobile }) => {
  const [isOpen, setIsOpen] = useState(false);
  const userFullName = useSelector(
    (state) => state?.userAuthInfo?.userInfo?.userFullName,
  );

  return (
    <>
      {userFullName ? (
        <div className="user flex-container">
          <i className="fa fa-user-circle" aria-hidden="true"></i>
          <div
            className="menu-container"
            onMouseEnter={() => !isMobile && setIsOpen(true)}
            onMouseLeave={() => !isMobile && setIsOpen(false)}
          >
            <div className="menu-trigger"> {userFullName}</div>

            {isOpen && (
              <div className="menu-popup">
                <Link to="/logout" className="menu-item logout">
                  Logout
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
};
